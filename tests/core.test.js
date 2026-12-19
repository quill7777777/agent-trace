const test = require('node:test')
const assert = require('node:assert/strict')
const {readFileSync} = require('node:fs')
const {parse, stats} = require('../dist/core')
const samples = require('../dist/samples')
const read = obj => parse(JSON.stringify(obj))
const step = {name:'检查', id:'a', type:'thought', durationMs:100}
const one = {title:'例子',steps:[step]}
const summary = t => stats(read(t))

test('四份示例文件与内置数据一致，规范化后可重复导入', () => {
  for(const [i,name] of ['coding','research','analysis','retry'].entries()){
    const t=parse(readFileSync('examples/'+name+'.json','utf8'))
    assert.deepEqual(t,read(samples[i]))
    assert.deepEqual(read(t),t)
  }
})
test('缺省值及任意 JSON 载荷保真', () => {
  const t=read({...one,steps:[{...step,params:null,result:[false,0,'<pre>']}]})
  assert.equal(t.steps[0].status,'success')
  assert.equal(t.steps[0].params,null)
  assert.deepEqual(t.steps[0].result,[false,0,'<pre>'])
  assert.equal(stats(t).cost,0)
  assert.deepEqual(t.rates,{input:2.5,output:10})
})
test('串行时间轴与类型统计',()=>{
  const s=summary(samples[0])
  assert.equal(s.duration,18420)
  assert.equal(s.tokens,8264)
  assert.equal(s.rows[2].start,3790)
  assert.equal(s.rows[2].end,6270)
  assert.equal(s.rows.at(-1).end,s.duration)
  assert.equal(s.groups.tool.duration,10260)
  assert.equal(s.groups.output.tokens,955)
  assert.equal(s.cost,0.0347075)
})
test('每百万输入与输出单价，失败也计费',()=>{
  const s=summary({...one,rates:{input:2,output:12},steps:[{...step,inputTokens:500000,outputTokens:250000,status:'error'}]})
  assert.equal(s.inputCost,1)
  assert.equal(s.outputCost,3)
  assert.equal(s.cost,4)
  assert.equal(s.unresolved,true)
  assert.equal(s.groups.thought.cost,4)
})
test('两次重试恢复，保留所有尝试',()=>{
  const s=summary(samples[3])
  assert.equal(s.failures,2)
  assert.equal(s.retries,2)
  assert.equal(s.unresolved,false)
  assert.deepEqual(s.rows[1].chain,[1,2,3])
  assert.deepEqual(s.rows[3].chain,[1,2,3])
  assert.equal(s.tokens,4041)
})
test('无关的成功不能掩盖失败',()=>{
  assert.equal(summary({...one,steps:[{...step,status:'error'},{...step,id:'b'}]}).unresolved,true)
})
test('语法、空值、顶层和大小错误',()=>{
  for(const bad of [null,'',' ','{','[]','null','{}','x'.repeat(1000001),'{"x":1e999}','['.repeat(34)+'0'+']'.repeat(34)])assert.throws(()=>parse(bad))
  for(const bad of [[],{},[null],Array(501).fill(step)])assert.throws(()=>read({...one,steps:bad}),/步|steps/)
})
test('拒绝错误的类型、范围及工具名',()=>{
  for(const diff of [{id:''},{name:1},{durationMs:0},{durationMs:1.3},{durationMs:'1'},{durationMs:86400001},{inputTokens:-1},{outputTokens:null},{type:'tool'},{type:'x'},{status:'ok'}]){
    assert.throws(()=>read({...one,steps:[{...step,...diff}]}),/第 1 步/)
  }
  for(const rates of [null,{}, {input:-1,output:0},{input:'1',output:1}])assert.throws(()=>read({...one,rates}),/rates/)
})
test('禁止重复 ID、前向引用、成功引用和分叉',()=>{
  const err={...step,status:'error'}, retry={...step,id:'b',retryOf:'a'}
  for(const steps of [[step,step],[retry,err],[step,retry],[err,retry,{...retry,id:'c'}]])assert.throws(()=>read({...one,steps}),/id|retryOf/)
})
