# V4 实测运行环境
- 2026-12-29 北京时间；Linux cloud shell，Node.js v24.24.0，Python 3.12.16。
- 受支持的本地 preview + 管理式 Chromium（确切版本未暴露），真实正常UI/键鼠与内置真实对局回放；置于单文件play.html，全部图片内嵌。
- node --check reference/core.js；node --check reference/bot.js；node --check reference/demo.js；node --check reference/game.js；node --test tests/*.test.cjs；node tests/make-fixture.cjs；node tests/check-replay.cjs；node tests/make-showcase.cjs；node tests/build-standalone.cjs。
- 自动化测试为 Node 内建 test/assert，不需要安装任何依赖或联网；浏览器测试细节见 browser-test.md。
- 真实浏览器导出再运行：browser-recorded-replay.json，返回8460帧、102:105，与预设输入完全一致。见 browser-replay-verify.log。CPU多种子模拟见 bot-simulation.log。
- 最终发布候选 npm run verify 实际输出：文件哈希校验通过（62个清单项）、10个内嵌图片和独立起始工程通过、28/28测试通过；真实浏览器回放8460帧102:105且输入一致。本次无外部需付费运行资源。 
