# 星港分拣赛 / Starport Sort-Off — 游戏开发题交付
中等难度 · 浏览器原生 Canvas 2D · 本地双人派对 · v4 — 三阶段星港锦标赛

## 评审30秒快速入口
- 直接打开 `reference/play.html`，点击 **23 秒高能对局**（6倍速），观察三场景与两次传送带机制升级、换港/加倍、最终比分。实测结果102:105，与独立 Node 模拟和真实浏览器导出记录一致。再选本地双人进行手动体验。
- 运行 `npm run verify`（Node >=20，无需 npm install）核查所有文件哈希、执行测试与完整回放。
- 买家五项验收的证据索引：`docs/BUYER_ACCEPTANCE.md`。

## 目录
- `docs/REQUIREMENTS.md`：可独立发给开发 Agent 的原始需求。
- `starter/`：独立的起始工程，未包含参考逻辑。
- `reference/`：完整参考成品，直接打开 index.html 或单文件 play.html，或本地 HTTP 启动。
- `tests/`：参考核心的确定性操作验收；另有预设输入回放。
- `docs/RUBRIC.md`：逐项打分条件、复现步骤和证据要求。
- `docs/AGENT_PLAYTEST.md`：Agent 的真人操作界面试玩方案。
- `docs/PROVENANCE.md`：源码和素材的来源及拟授权范围。
- `evidence/`：实际测试输出、环境、截图及局限。
- `docs/ITERATION.md`：真实开发迭代记录。

## 运行
无网络、无第三方前端依赖、无后端。V4 使用本地原创封面、三座星港场景、角色/货箱/货架贴图；play.html 内嵌全部美术和运行代码，可单文件离线运行。三阶段动态传送带参与确定性模拟，回放格式 v3；旧版拒绝，避免错误重演。保留三档单人练习、双人对战。
1. 浏览器打开 `reference/index.html`（或单文件 `reference/play.html`）；推荐 Chromium / Edge / Firefox 现代桌面版本。
2. 或在本目录运行 `python3 -m http.server 8000 --bind 127.0.0.1`，访问 `http://127.0.0.1:8000/reference/`。
3. 在大厅输入种子（默认 20261228），选择“本地双人”或“单人练习”。蓝队 WASD/F，橙队方向键/Enter。
4. 终端运行 `node --test tests/*.test.cjs`（Node 20+），无需 npm install。

本文档中的 UI 截图/实测结果以 evidence 实际文件为准。来源与适用授权见 docs/PROVENANCE.md。

### 扩展试玩
新手可打开“怎么玩”；触屏推荐单人练习，开启触控摇杆与抓/放键。桌面也可通过触控开关体验；实体移动端设备及多点触控未实际覆盖。
