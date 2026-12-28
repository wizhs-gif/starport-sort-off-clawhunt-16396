# 客户验收对应表（订单 #16396）
2026-12-29 北京时间重新查阅订单 Brief 与五条验收标准。以下是证据索引，不是客户的最终验收结论；权利人已确认公开 V4 与 AI 模型训练、评测及改写加工授权；客户验收仍以平台为准。

|平台验收标准|交付路径和复现|当前验证状态|
|---|---|---|
|一道完整的派对小游戏 Canvas/WebGL 中等难度题；原始需求、起始工程/素材、环境、参考成品齐全|docs/REQUIREMENTS.md；starter（独立无解答工程+10份素材）；reference（完整JS与单文件HTML）；README 与 evidence/ENVIRONMENT.md|已核查完整|
|参考工程在所述环境运行、游戏可玩、任务可验收|打开 reference/play.html；本地双人或单人练习；23秒回放体验三阶段；evidence/browser-test.md|真实 Chromium 手动两队正确、错港、暂停；6×正式回放三轮终局102:105；实体双人键盘与其他浏览器未单独确认|
|至少一种验收材料，两种更佳|tests/*.test.cjs、tests/preset-match.json、tests/showcase-match.json；docs/AGENT_PLAYTEST.md、docs/RUBRIC.md|两个类型均有；28项测试实跑|
|每项验收对应原始需求，明确达标条件|docs/RUBRIC.md 的 R1–R9；各小项独立计分；测试名称对应功能|已核查分值合计100、验收条件明确|
|工程与素材来源、授权说明|docs/PROVENANCE.md；原创工程与十份自生成WebP。SHA256SUMS.txt|来源已整理；权利人已确认上述交付授权|
|加分：设计改版记录、AI开发轨迹与试玩反馈|docs/ITERATION.md；docs/DEVELOPMENT_TRACE.md；evidence/browser-test.md；测试真实输出|真实迭代、自动模拟与浏览器反馈齐全；无虚构人类受试者|

**入口**：reference/play.html 单文件无需联网；reference/index.html 完整源码版。比赛演示 default seed 20261228，3个回合结果39:42、33:33、30:30，总分102:105。实际浏览器导出记录见 evidence/browser-recorded-replay.json。

正式提交时提供可匿名取回的公开 GitHub URL 与确切 commit；公开后从匿名副本再次执行 npm run verify。平台最终验收、结算以实际订单状态为准。
