# 个人网站内容更新 — 2026-10-01

本地内容于 10 月 1 日完成，用户于 10 月 6 日确认发布，已上线。源码位于 `nextjs/`。

## 内容与依据

- 新增 StudyLoop、Voling 日记、Qling 出海智察三个案例，项目页共六个精选案例；首页呈现轻棋局、StudyLoop、Voling。介绍、当前方向和时间线同步。
- [StudyLoop 公开 README](https://github.com/Zzy-min/studyloop)记录 Android 学习闭环、Test Store 集成、Next Gen 参赛和演示；[9 月 30 日验收记录](https://github.com/Zzy-min/studyloop/blob/main/docs/hackathon-build/acceptance-2026-09-30.md)区分历史设备证据与商店发布事项。
- [Voling 公开 README](https://github.com/Zzy-min/voonie)记录小程序、Web、FastAPI 与产品名称；项目仍在持续开发。页面不宣称已正式发布。
- [出海智察公开 README](https://github.com/Zzy-min/qling-crossborder-insight)记录 CSV、引用校验、报告与评测工作流；12 个合成样例的模型合同检查不等同于真实市场准确率。
- [轻棋局提交 3e408eb](https://github.com/Zzy-min/Chinese-chess/commit/3e408ebfaa45e76ad69da4ac3b6f3f9f4bb92632)支持 9 月 27 日五子棋渲染及在线流程更新。
- 10 月 1 日实时读取 CSDN 个人主页，首篇仍为 [DeepSeek Harness 实践指南](https://blog.csdn.net/Zzydzyg0618/article/details/163927453)，标注日期 8 月 20 日。修正站内摘要标题与原文直达链接；列表合并相同来源的原文与摘要。
- Voling、出海智察日期采用公开仓库最近推送日期，不代表每一项功能的完成日期。
- 联系方式、现有 PDF 简历和技能熟练度声明保留。没有添加未经核实的成绩、奖项、教育资料或上线状态。

## 验证

- `npm test`：36 passed。
- `npm run lint` 与 `npx tsc --noEmit`：通过。两个旧 React 测试补充 Vitest 类型导入。
- `npm run build`：26 个静态页面。
- `npm run check:out`：94 个文件，无缺失资源或规则禁止的资产。
- `npm run e2e`：17 passed，1 skipped（桌面环境跳过手机菜单用例）。覆盖三个新增案例直接路由、首页点击、博客搜索、简历、外链属性与 375/390px 溢出。
- 截图：`nextjs/output/update-20261001/`；已检查手机首页及桌面案例渲染。缺少截图、架构和复盘数据的案例隐藏对应可选章节。
- 线上只读 HTTP 检查：首页、项目、博客、关于页均为 200 且标题不同。本轮尚未执行线上真实点击验收；应用内浏览器控制工具不可用。本地 E2E 已执行真实点击。

## 发布准备

- 包：`tmp/personal-website-20261001-content.tar.gz`，来源 `nextjs/out/`，包含原有 StudyLoop 隐私与支持页面。
- 不修改既有导航改动；不替换线上配置或无关应用。
- 获得发布确认后，上传独立 release、校验、切换 current、按既有流程重建 Caddy；保留上一 release，失败时切回。
- 上述发布准备于 10 月 1 日完成；10 月 6 日已按用户确认执行，结果如下。

## 10 月 6 日发布验收

- 发布版本：`/opt/sites/personal-website/releases/20261006-content`。发布包 SHA-256：`EEECB4F708F2B4E61CE888ED6088FCE4836511F11B842D0B66ECF381FBBDEEEF`，服务器校验一致。
- 发布前 Caddy 配置校验通过。三个新增案例、Harness 原文链接、StudyLoop 隐私和支持页均在新 release 中确认。
- `current` 已切换，新 Caddy 容器创建成功；上一版本 `20260920-1925-hard-navigation` 保留。
- 14 个公开路径均返回 200 和对应标题：首页、项目列表、StudyLoop、Voling、出海智察、轻灵、轻青、博客、Harness 摘要、关于、时间线、简历、StudyLoop 隐私和支持。
- 实际浏览器点击：首页 → 项目 → StudyLoop；StudyLoop → 博客 → Harness 摘要，URL、标题和正文一致。摘要原文链接指向 CSDN 文章 163927453。
- 手机菜单展开并点击项目成功；手机首页和项目页 `scrollWidth = clientWidth = 375`，无横向溢出。请求手机视口为 390×844，浏览器实际页面内容宽度为 375（包含滚动条差异）。
- 浏览器捕获的 error 日志为空。线上截图：`nextjs/output/release-20261006/home-mobile.png` 与 `home-desktop.png`。
- PDF 返回 `200 application/pdf`；www 跳转至主域名；轻棋局首页返回 200，Java 服务持续运行、PostgreSQL healthy。
- 本轮只发布用户确认的构建，没有更新 DNS、重建应用或数据库，也未提交或推送 Git。
