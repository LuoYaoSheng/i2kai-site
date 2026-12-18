# PET 分光盒裁切工具同步

工具由 LYS Cyber Aquarium 仓库的 `tools/pet-prism/` 维护。官网公开入口候选为 `/tools/pet-prism/`，页面链接到同源的固定版本 HTML。离线按钮下载同一份 HTML。已有的 V09 计算器及 25.4 mm 纸样仍可从项目页和 V09 指南打开。

1. 核对鱼缸仓库中的版本、源码提交、SHA-256 和发布许可。录入 `src/data/delivery/pet-prism.json`。本地候选为 `PENDING_COMMIT`。源码提交确认后填完整提交 SHA 并设为 `PINNED_COMMIT`。仅在确认匿名可达且许可明确后填入版本化的 `sourceUrl`。
2. 从官网根运行 `node scripts/sync-pet-prism.mjs /path/to/lys-cyber-aquarium`。候选读取鱼缸工作目录内的 HTML。固定提交版直接读取对应 Git 对象。两种情况均核对 SHA-256 后才写官网版本制品。
3. 运行 `npm run build`、`npm run verify:participation` 和 `npm run verify:static`。静态回归检查源码记录的哈希、官网制品和 `dist/` 的文件一致性。用浏览器检查项目页、工具页和直接下载路径。
4. 视频和开源地址经过审核后分别补入稳定工具页现有入口。已公开的版本化 HTML 保留供旧链接使用。

请在源仓库修复工具行为并生成新版本，由同步脚本更新官网制品。

V0.3 的许可为 MIT，范围限鱼缸仓库的 `tools/pet-prism/`。公开源码目标为 GitHub `LuoYaoSheng/lys-cyber-aquarium`。通过匿名访问校验固定版本与 SHA-256 后，再更新 `sourceUrl`。两域发布使用同一份经审核的 Astro 构建产物，canonical 与 Sitemap 以 i2kai.com 为准。

官网同时生成字节相同的 `.html.txt` 响应。下载以 HTML 文件名保存，在线入口核对 SHA-256 后用浏览器打开原始字节。这样可以保留独立 HTML 的许可声明和离线行为。
