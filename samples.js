// Synthetic, self-contained traces. No tool is run during playback.
const samples = (() => {
  const trace = (title, model, rates, data) => ({title,model,rates,steps:data.map(
    ([name,op,durationMs,inputTokens,outputTokens,thought,params,result,failed,retry],i)=>({
      id:'s'+(i+1),name,type:op==='thought'||op==='output'?op:'tool',
      ...(op==='thought'||op==='output'?{}:{tool:op}),durationMs,inputTokens,outputTokens,
      thought,params,result,status:failed?'error':'success',...(retry?{retryOf:'s'+retry}:{})
    }))})
  const standard={input:2.5,output:10}
  return [
    trace('修复登录表单验证异常','GPT-4o',standard,[
      ['分析任务需求','thought',2150,482,218,'用户反馈登录表单允许提交空白邮箱。先确定校验入口，再增加回归用例。',{request:'修复仅输入空格时仍能提交的问题'},['查找登录表单','统一校验和提交值','运行表单测试']],
      ['搜索相关文件','search_files',1640,324,88,'定位登录组件和已有的单元测试，缩小检查范围。',{pattern:'**/LoginForm*',cwd:'src'},['src/components/LoginForm.tsx','src/components/LoginForm.test.tsx']],
      ['读取组件源码','read_file',2480,1024,256,'查看登录表单的校验逻辑，确认邮箱和密码字段在提交前是如何处理的。',{path:'src/components/LoginForm.tsx',start_line:1,end_line:80},
      "import { useState } from 'react'\n\nexport function LoginForm() {\n  const [email, setEmail] = useState('')\n  const [password, setPassword] = useState('')\n  const submit = () => {\n    if (!email || !password) return\n    login({ email, password })\n  }\n  // …\n}"],
      ['定位异常原因','thought',2330,1368,342,'非空字符串即使只包含空格也会被视为真值。邮箱应先去除两端空格，密码需保留原值。',{line:7,case:'   '},{cause:'缺少邮箱规范化',fix:'校验和登录共用 trim 后的邮箱'}],
      ['修改验证逻辑','edit_file',2800,846,394,'只调整邮箱处理，保留密码原值，并补上空白邮箱的回归测试。',{files:['LoginForm.tsx','LoginForm.test.tsx'],patch:'const normalized = email.trim()\nif (!normalized || !password) return\nlogin({ email: normalized, password })'},{changed:2,addedTest:'blocks whitespace email'}],
      ['运行单元测试','run_tests',3340,647,185,'运行登录表单测试，检查空白输入、合法邮箱和密码边界。',{command:'npm test -- LoginForm --run'},{exitCode:0,passed:8,failed:0,duration:'3.12s'}],
      ['检查修复结果','thought',1720,920,215,'核对变更范围和用例，确认无关组件未被修改。',{changed:2,passed:8},'所有目标场景已覆盖，密码中的空格得以保留。'],
      ['生成最终回复','output',1960,780,175,'汇总修复内容与验证结果。',{language:'zh-CN'},'已修复登录表单的空白邮箱校验，提交前会清理邮箱首尾空格。8 个测试全部通过。']
    ]),
    trace('调研浏览器本地存储方案','Claude Sonnet 4',{input:3,output:15},[
      ['拆解调研问题','thought',1520,330,166,'离线笔记需要快速检索、结构化数据和较大容量。',{target:'离线笔记 Web 应用'},['容量','异步读写','数据类型']],
      ['搜索官方文档','web_search',2370,420,96,'优先查看浏览器文档中的 API 限制。',{query:'site:developer.mozilla.org IndexedDB Web Storage quotas'},['Web Storage API','IndexedDB API','Storage quotas and eviction criteria']],
      ['读取存储限制','fetch_page',2810,1240,242,'检查 Web Storage 的每源限制及容量耗尽后的行为。',{url:'https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria'},{localStorage:'5 MiB per origin',exception:'QuotaExceededError'}],
      ['查阅索引文档','fetch_page',2350,1860,202,'确认 IndexedDB 的索引和事务能力。',{url:'https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API'},{async:true,indexes:true,transactional:true}],
      ['比较读写方式','thought',2130,2130,411,'笔记正文需要异步存取，偏好设置体积小且读取频繁，可以分开存储。',{offline:true},{notes:'IndexedDB',settings:'localStorage'}],
      ['整理调研结论','output',1860,1325,368,'补充容量和持久性风险。',{format:'建议摘要'},'建议使用 IndexedDB 保存笔记，以 localStorage 保存少量设置。配额因浏览器而异，应提供导出备份并处理写入失败。']
    ]),
    trace('分析季度销售额变化','GPT-4.1',{input:2,output:8},[
      ['明确统计口径','thought',1750,240,126,'计算一季度已支付订单的月度净销售额，扣除退款。',{quarter:'2025 Q1',currency:'CNY'},'按支付月份分组，金额精确到分。'],
      ['载入订单数据','read_csv',2340,610,110,'先查看列名和记录数。',{file:'orders_q1.csv'},{rows:12640,columns:['id','paid_at','amount','refund','status']}],
      ['清洗订单记录','python',2700,1130,230,'按订单号去重后筛选已支付订单。',{code:"paid = df.drop_duplicates('id').query(\"status == 'paid'\").copy()"},{duplicates:40,excluded:600,valid:12000}],
      ['汇总月度销售','python',3480,1060,204,'金额字段以分为单位，汇总后再转为元。',{code:"net = paid.amount - paid.refund\nnet.groupby(pd.to_datetime(paid.paid_at).dt.month).sum() / 100"},{Jan:320000,Feb:288000,Mar:360000}],
      ['核对环比变化','thought',2180,590,152,'对比每月净额，核对季度合计。',{base:'上月净额'},{Feb:'-10%',Mar:'+25%',total:968000}],
      ['输出分析报告','output',1840,730,286,'说明趋势，避免从销售额推断尚未验证的原因。',{unit:'万元'},'一季度净销售额 96.8 万元。2 月环比下降 10%，3 月环比增长 25%，达到 36 万元。']
    ]),
    trace('同步商品库存接口','GPT-4o',standard,[
      ['制定同步计划','thought',1320,382,141,'使用只读分页接口拉取当日库存。',{warehouse:'SH-01'},'每页 100 条，最多重试两次。'],
      ['请求库存数据','http_get',2250,215,74,'读取仓库中的第一页库存。',{path:'/v2/stock',warehouse:'SH-01',limit:100},{status:429,error:'Too Many Requests',retryAfter:1},true],
      ['首次重试','http_get',3470,292,92,'按照 Retry-After 等待 1 秒再请求。',{path:'/v2/stock',warehouse:'SH-01',limit:100,waitMs:1000},{status:503,error:'Service Unavailable'},true,2],
      ['再次重试','http_get',4080,314,128,'等待 2 秒后重试同一页，避免重复写入。',{path:'/v2/stock',warehouse:'SH-01',limit:100,waitMs:2000},{status:200,items:82,next:null},false,3],
      ['核对库存条目','thought',1670,867,140,'确认商品编号唯一，并检查分页结束标识。',{rows:82},{unique:82,hasNext:false}],
      ['更新库存表','upsert_rows',2130,685,136,'按仓库和编号更新已有记录。',{table:'stock',keys:['warehouse','sku']},{updated:79,inserted:3}],
      ['生成同步报告','output',1520,440,135,'记录两次临时错误和恢复情况。',{warehouse:'SH-01'},'已同步全部 82 条库存。遇到限流和服务不可用，两次重试后恢复。']
    ])
  ]
})()
if (typeof module !== 'undefined') module.exports = samples
