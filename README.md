# AgentTrace · 智能体透视

在浏览器里回放 AI Agent 的串行执行轨迹，找出慢步骤，查看调用参数和返回值，追踪失败后的每次重试，并估算 Token 成本。

[打开在线版](https://agenttrace-lens.nativemaze65.chatgpt.site/) · [下载完整 ZIP](https://agenttrace-lens.nativemaze65.chatgpt.site/AgentTrace.zip) · [回放演示](media/replay.gif)

## 快速开始

解压后用现代浏览器打开 **dist/index.html**，保留同目录的 JS、CSS 和 SVG。页面没有运行时依赖，无需登录、构建或 API 密钥。如果浏览器限制本地文件，在解压后的项目根目录运行下方命令，然后访问 http://127.0.0.1:3000 。

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory dist
```

1. 点击左上方的任务标题切换轨迹。默认选中编码任务第 3 步，方便直接查看工具参数。点回转图标从零开始。
2. 点播放、暂停、上一步或下一步，选择 0.5×、1×、1.5×、2× 或 4×。左右方向键切换步骤，页面或播放键聚焦时可按空格播放或暂停。
3. 拖动时间刻度或点击色块定位。紫色代表思考，蓝色代表工具，绿色代表输出，红色标记失败。点击播放栏右侧的展开图标查看火焰图。图中从下至上为整个任务、连续同类步骤、单步，块宽与耗时成正比。点击分组可跳到首步。
4. 在列表中筛选类型、失败或重试链。筛选只影响列表，全轨迹统计和播放顺序保持不变。点步骤查看摘要、参数、结果、原始 JSON 和输入输出用量。手机上点步骤打开底部详情，点右上角关闭。
5. 点击页面右上方的预估成本查看统计。切到失败重试示例，依次点击重试链中的 02、03、04，可查看 HTTP 429、503 和 200 三次返回。

![重试轨迹两倍速回放](media/replay.gif)

## 四条示例

所有内容均为合成的调试样本。示例模型名和费率仅供演示。应用不调用模型，不运行文本中出现的命令，也不重发请求。思考字段使用可公开的决策摘要。

| 场景 | JSON | 步数 | 耗时 | Tokens |
| --- | --- | ---: | ---: | ---: |
| 编码任务 | [修复登录表单验证异常](examples/coding.json) | 8 | 18.42 s | 8,264 |
| 网页调研 | [调研浏览器本地存储方案](examples/research.json) | 6 | 13.04 s | 8,790 |
| 数据分析 | [分析季度销售额变化](examples/analysis.json) | 6 | 14.29 s | 5,468 |
| 失败重试 | [同步商品库存接口](examples/retry.json) | 7 | 16.44 s | 4,041 |

## 导入格式

点击「导入 JSON」，粘贴单个对象，点「导入轨迹」。也可以打开「格式说明」或「填入示例」。导入仅在当前页面内存中生效，刷新后清除。请先移除密钥、个人信息和内部地址。无效输入会提示原因，不会覆盖当前轨迹。

```json
{
  "title": "查询订单",
  "model": "GPT-4o",
  "rates": { "input": 2.5, "output": 10 },
  "steps": [
    {
      "id": "a", "type": "tool", "name": "获取订单", "tool": "get_order",
      "thought": "查询当前订单状态。",
      "params": { "id": 138 }, "result": { "status": 503 },
      "durationMs": 950, "inputTokens": 180, "outputTokens": 60,
      "status": "error"
    },
    {
      "id": "b", "type": "tool", "name": "再次查询", "tool": "get_order",
      "params": { "id": 138 }, "result": { "status": 200, "state": "已发货" },
      "durationMs": 1200, "inputTokens": 210, "outputTokens": 42,
      "retryOf": "a"
    }
  ]
}
```

| 位置 | 字段 | 类型与约束 |
| --- | --- | --- |
| 顶层 | title、steps | 必填，标题 1–120 字符，步骤数组 1–500 条，按顺序串行执行 |
| 顶层 | model、rates | 可选，模型名最多 60 字符。费率对象含 input 和 output，两者均为 0–100000 的数字，单位为美元 / 百万 Token |
| 步骤 | id、name | 必填，非空字符串，分别最多 64、120 字符，id 在本条轨迹内唯一 |
| 步骤 | type、tool | type 必填，取 thought、tool、output。类型为 tool 时需提供非空工具名 tool |
| 步骤 | durationMs | 必填，1–86400000 的整数，含等待时间 |
| 步骤 | thought、params、result | 可选，摘要为 1–50000 字符，参数和结果允许任意 JSON 值 |
| 步骤 | inputTokens、outputTokens | 可选，各为 0–100000000 的整数，默认 0 |
| 步骤 | status、retryOf | 状态默认 success，失败填 error。retryOf 引用前面尚未重试的失败步骤 id，多次重试依次指向上一轮 |

单次输入上限 100 万个 UTF-16 代码单元，嵌套深度上限 32，额外字段会忽略。原始 JSON 视图展示规范化后的单步数据，包含默认值。列表中的每一步都可单独计时，当前格式不描述并发或嵌套调用栈。

## 统计口径

- 耗时为各步 durationMs 之和。Token 总量为输入加输出，包含失败步骤、等待期间记入的用量和重试。只要有一条链最终仍然失败，任务就标记失败。
- 成本（美元）＝（输入 Token × 输入单价 ＋ 输出 Token × 输出单价）÷ 1,000,000。未传 rates 时使用 2.5 和 10。这些值不会随模型名自动调整。未计缓存折扣、第三方工具费用或税费。各项按未舍入值汇总后显示。
- 例如上述订单查询共 2.15 秒、492 Tokens，费用为 0.001995 美元，面板显示 0.0020 美元。

## 测试与文件

使用 Node.js 18 或更新版本，在项目根目录执行以下任一命令。无需安装依赖。

```sh
npm test
node --test tests/core.test.js
```

- dist/core.js 包含解析、校验、重试关联和统计，供页面与 Node 共用。
- dist/samples.js 为内置样例，examples/ 提供可直接复制的文件。
- dist/index.html、app.js、style.css、logo.svg 为页面、交互和样式资源。
- tests/core.test.js 覆盖示例一致性、统计、恢复与未恢复链、非法输入和边界。

## 实际浏览器截图

[桌面回放](media/01-replay.png) · [失败重试](media/02-retry.png) · [成本统计](media/03-cost.png) · [手机布局](media/04-mobile.png)

![桌面回放](media/01-replay.png)
