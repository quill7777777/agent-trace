'use strict'
const $ = id => document.getElementById(id)
const paths = {
  book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
  moon:'M21 13a9 9 0 0 1-10-10A9.1 9.1 0 1 0 21 13Z',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  upload:'M4 15v4q0 2 2 2h12q2 0 2-2v-4M12 16V3m-5 5 5-5 5 5',
  reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
  prev:'M6 5v14M19 5 9 12l10 7Z',next:'M18 5v14M5 5l10 7-10 7Z',
  play:'M7 4.5Q7 3.5 8 4L21 12 8 20Q7 20.5 7 19.5Z',pause:'M6 5h4v14H6ZM14 5h4v14h-4Z',
  down:'m6 9 6 6 6-6',expand:'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5',
  filter:'M3 6h18M6 12h12m-9 6h6',
  list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
  panel:'M4 3h16q1 0 1 2v14q0 2-1 2H4q-1 0-1-2V5q0-2 1-2ZM9 3v18m4-12h4m-4 5h3',
  braces:'M9 3H7q-2 0-2 3v3q0 3-3 3 3 0 3 3v3q0 3 2 3h2M15 3h2q2 0 2 3v3q0 3 3 3-3 0-3 3v3q0 3-2 3h-2',
  close:'M6 6l12 12M6 18 18 6',copy:'M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM15 5q0-2-2-2H5Q3 3 3 5v8q0 2 2 2',
  code:'m7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20',
  chart:'M4 3v17h17M9 15V9m5 6V4m5 11v-5',
  clock:'M21.5 12A9.5 9.5 0 1 1 2.5 12a9.5 9.5 0 1 1 19 0M12 6v6l4 2',
  coins:'M3 6a7 3 0 1 0 14 0 7 3 0 1 0-14 0v5q0 3 7 3m7-8v4M3 11v5q0 3 7 3m12-3a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  pie:'M10 3a9 9 0 1 0 11 11H10ZM14 2v8h8a9 9 0 0 0-8-8Z',
  cube:'m12 2 9 5v10l-9 5-9-5V7Zm0 20V12L3 7m9 5 9-5',
  token:'M12 2 3 7v10l9 5 9-5V7ZM8 10l4-2 4 2v4l-4 2-4-2Z',
  thought:'M12 5a3 3 0 0 0-6 0Q2 6 4 10a4 4 0 0 0 0 7q0 4 4 3 3 3 4-1V5a3 3 0 0 1 6 0q4 1 2 5a4 4 0 0 1 0 7q0 4-4 3-3 3-4-1M4 10q4 0 4 3m12-3q-4 0-4 3M6 5l1 2m11-2-1 2M12 15l-3 2m3-9 3 2',
  tool:'M21.6 6.5a6 6 0 0 1-7.7 7.2l-7.3 7.2a2.5 2.5 0 0 1-3.5-3.5l7.2-7.3a6 6 0 0 1 7.2-7.7L14 6l1 3 3 1Z',
  output:'M3 10 21 3l-6 18-4-8ZM11 13 21 3',
  check:'m5 12 4 4 10-10',error:'M12 7v6m0 3v.3M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
  idea:'M9 17c0-3-4-4-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8Zm1 4h4',
  right:'m9 6 6 6-6 6', input:'M13 5h6q2 0 2 2v10q0 2-2 2h-6M2 12h13m-5-5 5 5-5 5',
  result:'M11 5H5Q3 5 3 7v10q0 2 2 2h6M9 12h13m-5-5 5 5-5 5',
  file:'M14 2H5v20h14V7Zm0 0v6h5M9 12h6m-6 5h4',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  edit:'m4 16 13-13 4 4-13 13-5 1Zm10-10 4 4',
  terminal:'M4 6l6 6-6 6m8 0h8'
}
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(['prev','next','play','pause'].includes(name)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i))
const esc = x => String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const types = {thought:'思考',tool:'工具调用',output:'输出'}
const num = n => n.toLocaleString('en-US')
const sec = n => n<10 && n>0 ? n+'ms' : (n/1000).toFixed(2)+'s'
const usd = x => '$'+(x>0 && x<.0001 ? Number(x.toPrecision(3)) : x.toFixed(4))
const pad = n => String(n).padStart(2,'0')
const pretty = v => JSON.stringify(v,null,2)
const library = samples.map(t=>TraceCore.parse(pretty(t)))
const categories = ['编码任务','网页调研','数据分析','失败重试']
const signs = ['code','globe','chart','reset']
const tone = s => s.status==='error'?'error':s.type
const mobile = matchMedia('(max-width: 800px)')
const modal = $('modal')
let trace, stats, index, selected, position, playing=false, raw=false, lastTick, raf, toastTimer
function notify(msg) {
  const host=modal.open?modal:document.body
  if($('toast').parentNode!==host)host.append($('toast'))
  $('toast').textContent=msg
  $('toast').classList.add('show')
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2000)
}
async function copy(text){
  try {await navigator.clipboard.writeText(text);notify('已复制')}
  catch {
    const area=document.createElement('textarea')
    ;(modal.open?modal:document.body).append(area)
    area.value=text
    area.select()
    notify(document.execCommand('copy')?'已复制':'无法复制，请手动选择文本')
    area.remove()
  }
}
function load(i) {
  stop()
  index=i
  trace=library[i]
  stats=TraceCore.stats(trace)
  selected=i===0?2:i===3?1:0
  position=stats.rows[selected].start
  raw=false
  $('filter').value='all'
  $('title').innerHTML='<span>'+esc(trace.title)+'</span>'+icon('down')
  $('status').className='badge '+(stats.unresolved?'error':'output')
  $('status').innerHTML=(stats.unresolved?icon('error')+'失败':icon('check')+(stats.failures?'已恢复':'成功'))
  $('meta').innerHTML=icon(signs[i]||'file')+(categories[i]||'导入轨迹')+'<em></em>'+icon('cube')+esc(trace.model)+'<em></em>'+icon('list')+stats.rows.length+' 个步骤'
  $('metrics').innerHTML='<div><label>'+icon('clock')+'总耗时</label><strong>'+sec(stats.duration)+'</strong></div><div><label>'+icon('token')+'总 Tokens</label><strong>'+num(stats.tokens)+'</strong></div><button id="cost" title="查看成本统计"><label>'+icon('coins')+'预估成本</label><strong>'+usd(stats.cost)+icon('pie')+'</strong></button>'
  $('cost').onclick=costs
  drawFlame($('flame'))
  renderList()
  update()
  $('list').scrollTop=0
  $('content').scrollTop=0
}
function drawFlame(el){
  const {rows,duration}=stats
  const ticks=mobile.matches?4:8
  const brief = {'搜索相关文件':'搜索文件','检查修复结果':'检查结果','生成最终回复':'生成回复','制定同步计划':'同步计划','生成同步报告':'同步报告','核对库存条目':'核对库存'}
  const laneIcons={search_files:'search',read_file:'file',edit_file:'edit',run_tests:'terminal'}
  el.innerHTML='<div class="lanes">'+TraceCore.types.map(t=>'<span class="'+t+'">'+icon(t)+types[t]+'</span>').join('')+'</div>'+
    '<div class="rail"><div class="axis" role="slider" tabindex="0" aria-label="回放位置" aria-valuemin="0" aria-valuemax="'+duration+'"></div>'+
    Array.from({length:ticks+1},(_,i)=>'<span class="tick '+(i===ticks?'end':'')+'" style="left:'+100*i/ticks+'%"><span>'+Number((duration*i/ticks/1000).toFixed(duration<1000?3:2))+'s</span></span>').join('')+
    rows.map((s,i)=>'<button class="block '+tone(s)+' r'+TraceCore.types.indexOf(s.type)+'" data-step="'+i+'" style="left:'+100*s.start/duration+'%;width:'+100*s.durationMs/duration+'%" title="'+esc(s.name)+' · '+sec(s.durationMs)+'" aria-label="'+esc(s.name)+'"><span>'+icon(tone(s)==='error'?'error':laneIcons[s.tool]||s.type)+'<span>'+esc(brief[s.name]||s.name)+'</span></span></button>').join('')+
    '<div class="cursor"></div></div>'
  const rail=el.querySelector('.rail')
  let moving=false
  function scrub(e){
    const rect=rail.getBoundingClientRect()
    seek(Math.round(Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width))*duration))
  }
  rail.onpointerdown=e=>{
    if(e.target.closest('.block')||modal.open)return
    moving=true
    rail.setPointerCapture(e.pointerId)
    stop()
    scrub(e)
  }
  rail.onpointermove=e=>{if(moving)scrub(e)}
  rail.onlostpointercapture=()=>moving=false
  el.querySelector('.axis').onkeydown=e=>{
    if(['Home','End'].includes(e.key)){stop();seek(e.key==='Home'?0:duration)}
  }
  paint(el)
}
function renderList(){
  const f=$('filter').value
  let count=0
  $('list').innerHTML=stats.rows.map((s,i)=>{
    if(f!=='all'&&f!==s.type&&!(f==='error'&&s.status==='error')&&!(f==='retry'&&s.chain.length>1))return ''
    count++
    return '<button class="row '+tone(s)+'" data-step="'+i+'"><span class="ord">'+pad(i+1)+'</span><span class="node">'+icon(s.type)+'</span><span class="rowName"><strong>'+esc(s.name)+'</strong><small>'+esc(s.tool||types[s.type])+(s.retryOf?' · 重试 '+s.chain.indexOf(i):'')+'</small></span><span class="dur">'+sec(s.durationMs)+'</span><span class="tokens">'+icon('token')+num(s.tokens)+'</span><span class="state" aria-label="'+(s.status==='error'?'失败':'成功')+'">'+icon(s.status==='error'?'error':'check')+'</span></button>'
  }).join('')||'<div class="empty">没有符合条件的步骤</div>'
  $('count').textContent=count
  highlight()
}
function highlight(){
  document.querySelectorAll('[data-step]').forEach(el=>el.setAttribute('aria-current',String(+el.dataset.step===selected)))
}
function codeBlock(label,ico,value,lang='JSON'){
  let body=lang==='JSON'?'':esc(value)
  if(lang==='JSON'){
    const json=pretty(value)
    let offset=0
    body=''
    for(const match of json.matchAll(/"(?:\\.|[^"\\])*"|-?\d+(?:\.\d+)?(?:e[+-]?\d+)?|true|false|null/g)){
      const end=match.index+match[0].length
      const cls=match[0][0]==='"'?(json[end]===':'?'key':'str'):'number'
      body+=esc(json.slice(offset,match.index))+'<span class="'+cls+'">'+esc(match[0])+'</span>'
      offset=end
    }
    body+=esc(json.slice(offset))
  }
  return '<div class="subhead">'+icon(ico)+label+'<div class="grow"></div><small>'+lang+'</small><button class="quiet copy" aria-label="复制'+label+'">'+icon('copy')+'</button></div><pre><code>'+body+'</code></pre>'
}
function details(){
  const s=stats.rows[selected]
  const failed=s.status==='error'
  $('stepNo').textContent='#'+pad(selected+1)
  $('raw').classList.toggle('active',raw)
  $('raw').innerHTML=icon('braces')+(raw?'返回详情':'原始 JSON')
  const chain=s.chain.length<2?'':'<section class="chain"><strong>'+icon('reset')+'重试链</strong>'+s.chain.map((i,k)=>'<button data-step="'+i+'" class="badge '+(stats.rows[i].status==='error'?'error':'output')+'">'+pad(i+1)+' '+(k?'重试 '+k:'首次')+icon(stats.rows[i].status==='error'?'error':'check')+'</button>').join(icon('right'))+'</section>'
  $('content').innerHTML=raw?codeBlock('步骤数据','braces',trace.steps[selected]):
   '<div class="stepTitle '+tone(s)+'"><span class="node">'+icon(s.type)+'</span><h3>'+esc(s.tool||s.name)+'</h3><span class="badge '+s.type+'">'+types[s.type]+'</span><div class="grow"></div><span class="success">'+(failed?icon('error')+'失败':icon('check')+'成功')+'</span></div>'+
   '<div class="stepStats">'+icon('clock')+sec(s.durationMs)+'<em></em>'+icon('token')+num(s.tokens)+' Tokens<em></em>'+icon('coins')+usd(s.cost)+'</div>'+
   chain+(s.thought?'<div class="subhead">'+icon('thought')+'思考摘要</div><p>'+esc(s.thought)+'</p>':'')+
   (s.params!==undefined?codeBlock('输入参数','input',s.params):'')+
   (s.result!==undefined?codeBlock(failed?'错误返回':'返回结果','result',s.result,typeof s.result==='string'?'TEXT':'JSON'):'')+
   '<div class="breakdown">输入 '+num(s.inputTokens)+' Tokens　·　输出 '+num(s.outputTokens)+' Tokens</div>'
  $('content').scrollTop=0
}
function paint(el=$('flame')){
  el.querySelector('.cursor').style.left=(position/stats.duration*100)+'%'
  el.querySelector('.axis').setAttribute('aria-valuenow',Math.round(position))
  $('time').innerHTML='<strong>'+sec(position)+'</strong> / '+sec(stats.duration)
}
function update(){
  details()
  highlight()
  paint()
  $('prev').disabled=selected===0
  $('next').disabled=selected===stats.rows.length-1
  const row=$('list').querySelector('[aria-current=true]')
  if(row){
    const box=$('list'), y=row.offsetTop-box.offsetTop
    if(y<box.scrollTop||y+row.offsetHeight>box.scrollTop+box.clientHeight)box.scrollTop=y-80
  }
}
function seek(value){
  position=value
  const i=stats.rows.findIndex(s=>s.end>value)
  const to=i<0?stats.rows.length-1:i
  if(to!==selected){selected=to;update()}else paint()
}
function go(i){
  stop()
  if(stats.rows[i]){
    const same=i===selected
    seek(stats.rows[i].start)
    if(same)highlight()
  }
}
function stop(){
  playing=false
  cancelAnimationFrame(raf)
  $('play').innerHTML=icon('play')
  $('play').setAttribute('aria-label','播放')
  $('play').title='播放 (空格)'
}
function toggle(){
  if(playing)return stop()
  if(position>=stats.duration)seek(0)
  playing=true
  $('play').innerHTML=icon('pause')
  $('play').setAttribute('aria-label','暂停')
  $('play').title='暂停 (空格)'
  lastTick=performance.now()
  function tick(now){
    seek(Math.min(stats.duration,position+Math.max(0,now-lastTick)*Number($('speed').value)))
    lastTick=now
    if(position>=stats.duration)stop()
    else raf=requestAnimationFrame(tick)
  }
  raf=requestAnimationFrame(tick)
}
modal.onclose=()=>{ if(modal.contains($('toast')))document.body.append($('toast')) }
function popup(title,body,cls=''){
  if(modal.contains($('toast')))document.body.append($('toast'))
  stop()
  modal.className=cls
  modal.innerHTML='<div class="panelHead"><h2>'+title+'</h2><div class="grow"></div><button class="quiet" id="close" aria-label="关闭">'+icon('close')+'</button></div><div class="body">'+body+'</div>'
  $('close').onclick=()=>modal.close()
  modal.setAttribute('aria-label',title)
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
}
function costs(){
  const s=stats, r=trace.rates
  const pct=v=>s.cost?100*v/s.cost:0
  popup('成本统计','<div class="total">全轨迹预估成本（USD）<strong>'+usd(s.cost)+'</strong><div>'+num(s.tokens)+' Tokens　·　'+s.failures+' 次失败　·　'+s.retries+' 次重试</div></div>'+
   '<h4>按输入与输出</h4><table><thead><tr><th>方向</th><th>Tokens</th><th>单价 / 百万</th><th>费用</th></tr></thead><tbody>'+
   ['input','output'].map((k,i)=>'<tr><td>'+(i?'输出':'输入')+'</td><td>'+num(s[k])+'</td><td>$'+r[k]+'</td><td>'+usd(s[k+'Cost'])+'</td></tr>').join('')+'</tbody></table><h4>按步骤类型</h4>'+
   TraceCore.types.map(t=>'<div class="group '+t+'">'+types[t]+'<div><span style="width:'+pct(s.groups[t].cost)+'%"></span></div>'+usd(s.groups[t].cost)+'</div>').join('')+
   '<p>按轨迹中的输入与输出单价估算，含失败及重试。默认单价为每百万 Token 2.5 / 10 美元。各项独立四舍五入。</p>')
}
const example={title:'查询订单',model:'GPT-4o',rates:{input:2.5,output:10},steps:[
  {id:'a',type:'tool',name:'获取订单',tool:'get_order',thought:'查询当前订单状态。',params:{id:138},result:{status:503},durationMs:950,inputTokens:180,outputTokens:60,status:'error'},
  {id:'b',type:'tool',name:'再次查询',tool:'get_order',params:{id:138},result:{status:200,state:'已发货'},durationMs:1200,inputTokens:210,outputTokens:42,retryOf:'a'}
]}
function guide(fromImport=false){
  popup('JSON 格式说明','<p>每次导入一条轨迹。按 steps 数组顺序回放，时间从 0 开始累加。</p><ul><li>顶层必填 title 和 steps（1–500 步）。可选 model 和 rates，单价为美元 / 百万 Token。</li><li>每步必填唯一字符串 id、名称 name、类型 type 和正整数耗时 durationMs（毫秒）。</li><li>type 可选 thought（思考）、tool（工具调用，需填写 tool 名称）或 output（输出）。</li><li>可选 thought 公开摘要、params 参数、result 返回值。inputTokens 与 outputTokens 为非负整数，默认 0。</li><li>status 默认 success，失败填 error。retryOf 指向上一次失败步骤的 id。</li></ul>'+codeBlock('示例轨迹','braces',example)+'<button id="use" class="primary">使用示例导入</button>')
  $('use').onclick=()=>importer(pretty(example))
  if(fromImport){
    $('use').insertAdjacentHTML('beforebegin','<button class="quiet" id="returnImport">返回编辑</button> ')
    $('returnImport').onclick=()=>importer()
  }
}
let draft=''
function importer(value=draft){
  draft=value
  popup('导入 JSON 轨迹','<p>粘贴一条轨迹，仅在当前页面解析。刷新后清除。</p><div class="actions"><button id="fill">填入示例</button><button id="format">格式说明</button></div><textarea spellcheck="false" aria-label="JSON 轨迹" placeholder="请粘贴 JSON 对象"></textarea><div role="alert" id="warning"></div><div class="actions"><div class="grow"></div><button id="cancel">取消</button><button class="primary" id="submit">导入轨迹</button></div>')
  const area=modal.querySelector('textarea')
  area.value=value
  area.oninput=()=>{draft=area.value;$('warning').textContent=''}
  $('fill').onclick=()=>{area.value=pretty(example);area.oninput()}
  $('format').onclick=()=>guide(true)
  $('cancel').onclick=()=>modal.close()
  $('submit').onclick=()=>{
    let parsed
    try{parsed=TraceCore.parse(area.value)}catch(e){$('warning').textContent=e.message;return}
    library.push(parsed)
    draft=''
    modal.close()
    load(library.length-1)
    notify('轨迹已导入')
  }
  area.focus()
}
$('title').onclick=()=>{
  popup('切换轨迹',library.map((t,i)=>'<button data-id="'+i+'" class="choice '+(i===index?'chosen':'')+'">'+icon(signs[i]||'file')+'<span>'+esc(t.title)+'<small>'+(categories[i]||'本地导入')+' · '+t.steps.length+' 步 · '+sec(TraceCore.stats(t).duration)+'</small></span>'+(index===i?icon('check'):'')+'</button>').join(''))
  modal.querySelectorAll('[data-id]').forEach(el=>el.onclick=()=>{modal.close();load(+el.dataset.id)})
}
$('play').onclick=toggle
$('prev').onclick=()=>go(selected-1)
$('next').onclick=()=>go(selected+1)
$('reset').onclick=()=>go(0)
$('filter').onchange=renderList
$('raw').onclick=()=>{raw=!raw;details();highlight()}
$('guide').onclick=()=>guide()
$('import').onclick=()=>importer()
$('theme').innerHTML=icon('moon')
$('theme').onclick=()=>{$('theme').innerHTML=icon(document.body.classList.toggle('dark')?'sun':'moon')}
// Build a proportional stack without inventing parent calls for imported data.
function stackChart(){
  const phases=[]
  const bar=(label,duration,cls,idx)=>{
    const fraction=100*duration/stats.duration
    return '<button class="'+cls+'" style="width:'+fraction+'%" data-step="'+idx+'" title="'+esc(label)+' · '+sec(duration)+'">'+esc(label)+'</button>'
  }
  const leaves=stats.rows.map((s,i)=>{
    if(phases.at(-1)?.type!==s.type)phases.push({type:s.type,duration:0,i})
    phases.at(-1).duration+=s.durationMs
    return bar(s.name,s.durationMs,tone(s),i)
  })
  const groups=phases.map(g=>bar(types[g.type]+' · '+sec(g.duration),g.duration,g.type,g.i))
  return '<div class="stack"><div>'+leaves.join('')+'</div><div>'+groups.join('')+'</div><strong>'+esc(trace.title)+' · '+sec(stats.duration)+'</strong></div>'
}
$('expand').onclick=()=>{
  popup('耗时分布 · 火焰图',stackChart()+'<p>从下往上依次为整条轨迹、连续同类步骤、单个步骤。宽度代表耗时。</p><div id="ranking"></div>','wide')
  $('ranking').innerHTML=stats.rows.map((s,i)=>'<button data-step="'+i+'" class="group '+tone(s)+'"><span>'+pad(i+1)+' '+esc(s.name)+'</span><div><span style="width:'+100*s.durationMs/stats.duration+'%"></span></div>'+sec(s.durationMs)+'</button>').join('')
  highlight()
}
$('full').onclick=()=>{stop();$('detail').classList.add('fullscreen')}
function hideDetail(){$('detail').classList.remove('fullscreen','visible')}
$('back').onclick=hideDetail
modal.addEventListener('click',e=>{
  const box=modal.getBoundingClientRect()
  if(e.target===modal&&(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom))modal.close()
})
document.addEventListener('click',e=>{
  const btn=e.target.closest('button')
  if(!btn)return
  if(btn.classList.contains('copy'))copy(btn.parentElement.nextElementSibling.textContent)
  if(btn.dataset.step!==undefined){
    if(modal.open)modal.close()
    go(+btn.dataset.step)
    if(mobile.matches)$('detail').classList.add('visible')
  }
})
document.addEventListener('keydown',e=>{
  if(modal.open||e.altKey||e.metaKey||e.ctrlKey||e.target.matches('select,textarea,input'))return
  if(e.key==='Escape')hideDetail()
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(selected+(e.key==='ArrowLeft'?-1:1))}
  if(e.code==='Space'&&(!e.target.closest('button')||e.target===$('play'))){e.preventDefault();toggle()}
})
mobile.onchange=()=>{hideDetail();drawFlame($('flame'));highlight()}
load(0)
