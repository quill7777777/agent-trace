// One dependency-free parser shared by the offline UI and node:test.
const TraceCore = (() => {
  const types = ['thought', 'tool', 'output']
  const object = x => x !== null && typeof x === 'object' && !Array.isArray(x)
  const requireValue = (ok, msg) => { if (!ok) throw new Error(msg) }
  const string = (x, key, max = 120) => {
    requireValue(typeof x === 'string' && x.trim() && x.length <= max, key + ' 需要 1–' + max + ' 个字符')
    return x.trim()
  }
  const integer = (x, key, min = 0, max = 100000000) => {
    requireValue(Number.isSafeInteger(x) && x >= min && x <= max, key + ' 必须是 ' + min + '–' + max + ' 的整数')
    return x
  }
  function checkTree(x, depth = 0) {
    requireValue(depth <= 32, '嵌套过深，最多 32 层')
    if (typeof x === 'number') requireValue(Number.isFinite(x), '数值超出范围')
    if (x && typeof x === 'object') for (const child of Object.values(x)) checkTree(child, depth+1)
  }
  function parse(text) {
    requireValue(typeof text === 'string' && text.trim(), '请先粘贴 JSON')
    requireValue(text.length <= 1000000, '轨迹超过 100 万字符限制')
    let raw
    try { raw = JSON.parse(text) } catch { throw new Error('JSON 语法错误，请检查双引号、逗号和括号') }
    checkTree(raw)
    requireValue(object(raw), '顶层必须是单条轨迹对象')
    const title = string(raw.title, 'title')
    const model = string(raw.model === undefined ? '未指定模型' : raw.model, 'model', 60)
    const rates = raw.rates === undefined ? {input: 2.5, output: 10} : raw.rates
    requireValue(object(rates) && ['input','output'].every(k => Number.isFinite(rates[k]) && rates[k]>=0 && rates[k]<=100000), 'rates.input 与 rates.output 需为 0–100000 的数字')
    requireValue(Array.isArray(raw.steps) && raw.steps.length > 0 && raw.steps.length <= 500, 'steps 必须是包含 1–500 步的数组')
    const ids = new Map(), retried = new Set()
    const steps = raw.steps.map((s, index) => {
      const key = '第 '+(index+1)+' 步的 '
      requireValue(object(s), key+'内容必须是对象')
      const id = string(s.id, key+'id', 64)
      requireValue(!ids.has(id), key+'id 重复')
      const name = string(s.name, key+'name')
      requireValue(types.includes(s.type), key+'type 应为 thought、tool 或 output')
      const status = s.status === undefined ? 'success' : s.status
      requireValue(['success','error'].includes(status), key+'status 应为 success 或 error')
      const step = {id, type:s.type, name, status, durationMs:integer(s.durationMs, key+'durationMs',1,86400000)}
      for (const field of ['inputTokens','outputTokens']) step[field] = integer(s[field] === undefined ? 0 : s[field], key+field)
      if (s.type === 'tool' || s.tool !== undefined) step.tool = string(s.tool, key+'tool')
      if (s.thought !== undefined) step.thought = string(s.thought, key+'thought',50000)
      for (const field of ['params','result']) if (Object.hasOwn(s,field)) step[field] = s[field]
      if (s.retryOf !== undefined) {
        const prev = string(s.retryOf, key+'retryOf',64)
        requireValue(ids.get(prev)?.status === 'error' && !retried.has(prev), key+'retryOf 必须引用前面尚未重试的失败步骤')
        retried.add(prev)
        step.retryOf = prev
      }
      ids.set(id, step)
      return step
    })
    return {title,model,rates:{input:rates.input,output:rates.output},steps}
  }
  function stats(trace) {
    let duration = 0, input = 0, output = 0, failures = 0, retries = 0
    const groups = Object.fromEntries(types.map(t=>[t,{duration:0,tokens:0,cost:0}]))
    const chains = new Map()
    const rows = trace.steps.map((s,i) => {
      const start = duration, tokens = s.inputTokens+s.outputTokens
      const cost = (s.inputTokens*trace.rates.input+s.outputTokens*trace.rates.output)/1e6
      const chain = s.retryOf ? chains.get(s.retryOf) : []
      chain.push(i)
      chains.set(s.id,chain)
      duration += s.durationMs
      input += s.inputTokens
      output += s.outputTokens
      if (s.status==='error') failures++
      if (s.retryOf) retries++
      const g = groups[s.type]
      g.duration += s.durationMs
      g.cost += cost
      g.tokens += tokens
      return {...s,start,end:duration,cost,tokens,chain}
    })
    const inputCost = input*trace.rates.input/1e6, outputCost = output*trace.rates.output/1e6
    const unresolved = rows.some((s,i)=>s.status==='error' && s.chain.at(-1)===i)
    return {rows,groups,duration,input,output,tokens:input+output,cost:inputCost+outputCost,inputCost,outputCost,failures,retries,unresolved}
  }
  return {parse,stats,types}
})()
if (typeof module !== 'undefined') module.exports = TraceCore
