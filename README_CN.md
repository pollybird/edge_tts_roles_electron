# TTS 多角色音频生成器

**TTS 多角色音频生成器**——基于在线微软 Edge TTS 语音服务，将带标记的文本脚本转换为多人配音音频的桌面应用。基于 Electron + Vue 3 + TypeScript 构建。

[![GitHub stars](https://img.shields.io/github/stars/pollybird/tts_multivoice_audio_generator)](https://github.com/pollybird/tts_multivoice_audio_generator/stargazers)
[![license](https://img.shields.io/github/license/pollybird/tts_multivoice_audio_generator)](./LICENSE)
[![release](https://img.shields.io/github/v/release/pollybird/tts_multivoice_audio_generator)](https://github.com/pollybird/tts_multivoice_audio_generator/releases/latest)
[![ci](https://img.shields.io/github/actions/workflow/status/pollybird/tts_multivoice_audio_generator/ci.yml?label=ci)](https://github.com/pollybird/tts_multivoice_audio_generator/actions)

[English](./README.md) | 简体中文

> **更名说明（2026 年 12 月）：** 本项目原界面名为 **Edge-TTS 多角色音频生成器**，仓库原名为 `edge_tts_roles_electron`。现更名为 **TTS 多角色音频生成器**（仓库 `tts_multivoice_audio_generator`），以更准确地反映其支持多种语音引擎——不仅是微软 Edge，还包括 Azure、离线 Piper 引擎以及 Google / 讯飞 / 火山等云服务商。GitHub 旧地址会自动重定向，原有链接继续有效。内部标识刻意保持不变：npm 包名与安装包文件名仍为 `edge-tts-roles`，已安装用户的自动更新不受影响，**无需重装**。

> 如果这个项目对你有帮助，请在 GitHub 上 ⭐ **点个 Star**——你的支持是项目持续维护的动力。

只需在纯文本脚本中使用轻量标记（`[A]`、`[B]`、`[1000]`、`[R]`），为各角色（A–O，最多 15 个）分别指定不同的神经网络发音人，应用即可逐段合成语音，拼接停顿与蜂鸣声，并可选择性混入前奏 / 尾声 / 背景音乐，最终导出 WAV / MP3 / OGG / FLAC 音频文件，并可同步导出与音频样本级对齐的 LRC / SRT 字幕。

> 语音合成默认使用微软 Edge 在线语音服务。你可以在「设置 → 语音服务商」中接入 **Azure 语音服务**（自带密钥，支持 Azure 中国区 / 21Vianet 区域）来替换默认在线引擎；另可启用可选的离线引擎（Piper）与三家自带凭据的云服务商（Google Cloud Text-to-Speech、科大讯飞、火山引擎）。

## 产品截图

![TTS 多角色音频生成器](./docs/screenshot.png)

## 功能特性

- **最多 15 个可切换的说话角色（A–O）**——每个角色可独立配置神经网络发音人、语速、音量和音调；默认启用 A–D。
- **角色扩展（v2.0.10）**——通过「添加角色 / 移除角色」按钮可在 A–D 基础上扩展至最多 15 个角色（A–O）；启用的角色集合与各角色的发音人 / 语速 / 音量 / 音调跨重启持久化，加载含额外角色（E–O）的配置时角色列表自动展开；编辑器工具栏提供「更多角色」下拉以快速插入 E–O 标记。
- **标记式脚本格式**——不离开文本即可切换发音人、插入精确到毫秒的停顿和蜂鸣声。
- **完整 Edge TTS 音色库**——音色列表从服务端获取，按语言分组并显示本地化名称。
- **长文本可靠生成**——网络中断时每个片段自动重试（最多 15 次），内置连接空闲看门狗与自适应退避；已完成片段写入磁盘缓存，失败后重新生成可从断点续跑。合成完整性三重校验（流收尾信号、宣告终点与实际时长交叉验证、逐词文本与源文本尾部对齐）确保服务端提前收尾的截断片段不会被落盘缓存。
- **离线引擎（v2.0.6）**——通过内置的 [Piper](https://github.com/rhasspy/piper) 运行时进行神经网络语音合成：从 53 种语言的精选模型目录（**设置 → 离线引擎设置**）按需下载模型即可完全离线合成。**在线优先**（默认）在网络持续失败时逐段回退到已下载的本地模型，**仅在线**彻底停用离线引擎，**仅离线**则发音人列表切换为已下载模型且全程不访问网络。
- **云语音服务商（v2.0.8）**——自带凭据接入 **Google Cloud Text-to-Speech**、**科大讯飞**与**火山引擎**（**设置 → 语音服务商**，支持一键连接测试）。启用的服务商音色以独立分组进入发音人下拉；合成共享同一缓存/字幕管线，**仅离线**模式下云音色隐藏，文本不出本机。
- **Azure 语音引擎（v2.0.10）**——在「设置 → 语音服务商」中填入你的 Azure 语音订阅密钥，即可替换默认的 Edge 在线引擎与音色目录（音色经 Azure `voices/list` 接口实时拉取，每个音色附带其 `StyleList`）。支持 31 个全球区域，外加三个 Azure 中国区（21Vianet）区域——`chinaeast2`、`chinanorth2`、`chinanorth3`——它们会自动解析到独立的 `*.tts.speech.azure.cn` 主权云域名（自定义端点优先）。一键「测试连接」可端到端验证密钥；未配置 Azure 时，默认仍使用 Edge 引擎，行为不变。
- **更稳健的合成（v2.0.11）**——Azure 作为在线引擎时，单段重试失败后先降级到 **Edge**（同属微软神经网络音色，仍是在线自然音），再失败才回退离线 Piper，尽可能保留在线自然音；毫秒停顿标记 `[n]` 在解析时夹取到 10–10000 毫秒（与编辑器输入限制一致），粘贴含越界停顿（如 `[9999999999]`）的文本不再打崩程序。
- **语气标签（v2.0.8）**——六种语气标记（`[happy]`、`[sad]`、`[angry]`、`[gentle]`、`[excited]`、`[calm]`）配合闭合标签，对所围文本叠加语速/音量/音调偏移；偏移叠加在角色设置之上，对所有引擎通用；编辑器可对选中文本两端包裹或直接插入成对标签。在 `StyleList` 声明了对应风格的 Azure 音色上，六种语气会以 SSML `<mstts:express-as>` 原生渲染（`cheerful` / `sad` / `angry` / `gentle` / `excited` / `calm`）；否则回退为语速/音量/音调偏移。
- **字幕同步生成（v2.0.5）**——导出音频的同时生成 LRC / SRT 字幕，时间戳与输出音频样本级对齐；LRC 角色以全角【A】前缀标注（SRT 为 `[A]` 前缀），前奏 / 尾声自动偏移。
- **附加音频（v2.0.0）**——可选择本地音频文件作为**前奏**、**尾声**和**背景音乐**，每路支持独立的 0–100% 音量调节；背景音乐自动循环铺满整段语音。
- **即时试听**——导出前可在内置播放器中试听全部文本或仅试听选中文本（试听同样包含附加音频混音）。
- **四种导出格式**——WAV（32 位浮点）、MP3（44.1kHz，默认）、OGG Vorbis、FLAC，全部通过内置的 ffmpeg 二进制处理，无需系统安装 ffmpeg。
- **音色配置导入/导出**——可将启用角色的发音人 / 语速 / 音量 / 音调保存为 JSON 配置文件，在不同脚本间复用；含额外角色（E–O）的配置加载时会自动展开角色列表。
- **编辑器辅助功能**——查找替换、一键插入标记、快速停顿按钮、实时字数统计、文本文件打开/保存。
- **内置 9 种语言**——英语、简体中文、繁体中文、法语、德语、西班牙语、俄语、日语、阿拉伯语（支持 RTL 布局），界面自动跟随系统语言。
- 程序启动时窗口默认最大化。

## 标记语法

| 标记                   | 含义                                                                                                       |
| ---------------------- | ---------------------------------------------------------------------------------------------------------- |
| `[A]` … `[O]`          | 从此处起切换为角色 A–O（默认 A–D；可在「角色语音设置」中添加更多角色）                                     |
| `[1000]`               | 插入 `1000` 毫秒的停顿（任意整数均可）                                                                     |
| `[R]`                  | 插入一段 500ms / 1000Hz 的蜂鸣声                                                                           |
| `[happy]` … `[/happy]` | 语气标签——对所围文本叠加语速/音量/音调偏移；六种语气：`happy`、`sad`、`angry`、`gentle`、`excited`、`calm` |

首个角色标记之前的文本默认由角色 A 朗读。未闭合的语气标签持续生效到文末；嵌套的语气标签直接切换为内层语气。

```
[A]你好，我是角色 A。[B]我是角色 B。[1000][C]停顿 1 秒后，角色 C 出场。[E]我是角色 E。[R]
[A][sad]这一段读起来很悲伤……[/sad][excited]这一段充满兴奋！[/excited]
```

## 使用指南

1. **分配发音人**——在右侧「角色语音设置」中，为脚本中用到的每个角色选择神经网络发音人（点击「添加角色」可在 A–D 基础上扩展至最多 15 个），并按需调整语速 / 音量 / 音调。
2. **编写脚本**——在编辑器中输入或粘贴文本，使用工具栏按钮插入角色标记、停顿和蜂鸣声。
3. **（可选）添加附加音频**——在发音人设置下方的「附加音频」面板中，分别为前奏 / 尾声 / 背景音乐选择本地文件，并拖动各路音量滑块（0–100%）。
   - 前奏在语音之前播放，尾声在语音之后播放；
   - 背景音乐叠加在语音下方，时长不足时自动循环。
4. **试听**——使用「试听选中文本」/「试听全部文本」在内置播放器中预听效果。
5. **导出**——在底部选择输出格式、字幕格式（无 / LRC / SRT）和保存路径，点击「生成音频」。生成过程逐段显示进度，可随时停止。

附加音频支持格式：MP3、WAV、OGG、FLAC、M4A、AAC、OPUS、WMA（即内置 ffmpeg 可解码的格式）。混音结果统一硬限幅到 ±1.0，防止爆音。

## 键盘快捷键

| 快捷键                 | 功能                 |
| ---------------------- | -------------------- |
| `Ctrl/Cmd + O`         | 打开文本文件         |
| `Ctrl/Cmd + S`         | 保存文本             |
| `Ctrl/Cmd + Shift + O` | 加载音色配置（JSON） |
| `Ctrl/Cmd + Shift + S` | 保存音色配置（JSON） |
| `Ctrl/Cmd + F`         | 查找                 |
| `Ctrl/Cmd + H`         | 替换                 |
| `F1`                   | 帮助                 |

## 工作原理

1. **解析**——脚本被拆分为文本 / 停顿 / 蜂鸣片段（[textParser.ts](./src/shared/textParser.ts)）。
2. **合成**——每个文本片段经 `TTSProvider` 抽象层（[src/main/tts/provider](./src/main/tts/provider)，默认实现 edge-tts-universal）以 MP3 流式方式获取。每段设有空闲看门狗（15 秒）识别僵死连接；失败时最多重试 15 次并采用带抖动的退避策略；每段经三重完整性校验（流收尾信号、服务端宣告终点与实际时长交叉验证、逐词文本与源文本尾部对齐）后才写入磁盘缓存（`userData/tts-segment-cache`，按 LRU 淘汰）。
3. **解码与组装**——各片段通过内置 ffmpeg 解码为 24kHz 双声道 32 位浮点 PCM，再与生成的静音和蜂鸣音顺序拼接；字幕时间戳在拼接阶段按 PCM 样本计数采集，语音段内以能量检测定位实际发声起止。
4. **混合附加音频**——前奏/尾声按音量缩放后顺序拼接；背景音乐按音量缩放、循环至语音长度后叠加，统一做 ±1.0 限幅；字幕时间随前奏自动偏移。
5. **编码输出**——WAV 直接写入；MP3 统一重采样 44.1kHz（MPEG-1，播放器兼容性最好）；OGG / FLAC 通过 ffmpeg 编码（`libvorbis`、`flac`）。输出末尾统一补 1 秒静音，规避播放链路（蓝牙延迟、播放器提前关闭设备）截掉末尾有效语音。

## 项目结构

```
src/
├── main/                 Electron 主进程
│   ├── index.ts          应用生命周期、默认最大化主窗口
│   ├── ttsService.ts     合成管线：进度、字幕采集、附加音频混音、编码
│   ├── tts/              TTS 职责子模块（provider/ 抽象层、cloud/ 云服务商、
│   │                     piper/ 离线引擎、voiceCatalog、segmentCache 片段缓存、
│   │                     segmentSynthesizer 流式合成）
│   ├── subtitles.ts      字幕生成（LRC/SRT，样本级对齐）
│   ├── audioProcessor.ts PCM 运算 + ffmpeg 编解码（24kHz 双声道 f32）
│   ├── ipc.ts            IPC 处理、文件对话框、配置导入导出
│   ├── menu.ts           本地化应用菜单
│   ├── updater.ts        自动更新（确认弹窗、手动/静默检查）
│   └── settings.ts       electron-store 配置 schema
├── preload/
│   └── index.ts          经 contextBridge 暴露为 window.api
├── renderer/             Vue 3 渲染进程
│   └── src/
│       ├── App.vue
│       ├── components/   TextEditor、RoleSettings、AudioExtrasPanel、
│       │                 OutputPanel、PreviewDialog、UpdateDialog
│       └── composables/  useI18n
└── shared/               主进程与渲染进程共享代码
    ├── types.ts          请求/响应类型与 IPC 契约
    ├── ipc.ts            IPC 通道名
    ├── textParser.ts     标记解析器
    ├── voiceGroups.ts    音色分组与排序
    └── i18n/             i18n 核心与 9 个语言包
```

## 技术栈

- [Electron](https://www.electronjs.org/) 39 + [electron-vite](https://electron-vite.org/) 5
- [Vue](https://vuejs.org/) 3.5（组合式 API，`<script setup>`）+ TypeScript 5.9
- [edge-tts-universal](https://www.npmjs.com/package/edge-tts-universal)——Edge TTS 客户端
- [ws](https://github.com/websockets/ws)（MIT）——讯飞/火山云服务商的 WebSocket 客户端
- [ffmpeg-static](https://www.npmjs.com/package/ffmpeg-static)——内置 ffmpeg 二进制
- [Piper](https://github.com/rhasspy/piper)（MIT）——内置离线 TTS 引擎运行时（经内置的 [eSpeak NG](https://github.com/espeak-ng/espeak-ng) 完成音素化，GPL-3.0）
- [electron-builder](https://www.electron.build/)——打包（NSIS / DMG / AppImage、snap、deb）
- electron-store——带类型的本地配置存储

## 开发指南

### 环境要求

- Node.js `^20.19 || >=22.12`（推荐 LTS 版本）
- npm
- 合成时需能访问微软 Edge TTS 服务的网络环境

### 安装与运行

```bash
npm install
npm run dev
```

### 类型检查与代码规范

```bash
npm run typecheck   # tsc（主进程/preload）+ vue-tsc（渲染进程），仅检查不输出
npm run lint
npm run format
```

### 生产构建

```bash
npm run build            # 类型检查 + electron-vite 构建（产物输出到 out/）
npm run build:unpack     # 输出解包版应用到 dist/（便于本地快速验证）
npm run build:linux      # Linux x64 + arm64：AppImage、deb、rpm
npm run build:win        # Windows x64 + arm64：NSIS 安装包
npm run build:mac        # macOS x64 + arm64：DMG（需在 macOS 上运行，DMG 依赖 macOS 工具链）
npm run build:all        # 依次执行 linux + win + mac:dmg（mac 部分需在 macOS 上运行）
```

各平台脚本会自动先执行 `prepare:ffmpeg`，下载**全部**目标平台的 FFmpeg 二进制（Linux x64/arm64、Windows x64、macOS x64/arm64，合计约 320MB）到 `resources/ffmpeg/`（已被 git 忽略）。二进制与 ffmpeg-static 同源同版本（release `b6.1.1`，GPL 构建），打包时由 electron-builder 放入 `resources/ffmpeg/<platform>-<arch>/`，应用运行时按当前平台选择对应文件。GitHub 较慢时可用环境变量 `FFMPEG_BINARIES_URL` 指定镜像（脚本也会自动回退到 npmmirror 二进制镜像）。

### 自动更新

应用启动 5 秒后自动检查更新，也可通过菜单 **帮助 → 检查更新** 手动触发。发现新版本时弹出「发现新版本」对话框：**立即更新**（开始下载，完成后确认安装重启）、**稍后提示**或**不再提示此版本**（按版本号持久化，更高版本仍会提醒；手动检查更新不受影响）。

- **源优先级**：默认 GitHub Releases 优先（`/releases/latest/download/latest*.yml`）；_*系统语言为简体中文（zh-CN / zh-Hans*）时反过来 GitCode 优先_*——此类环境多位于中国大陆，直连 GitHub 不稳定且安装包下载慢。
- **回退源**：另一平台（双向回退）。GitHub 探测失败（3.5 秒超时）时，应用调用 GitCode 公开 API（`/api/v5/repos/<owner>/<repo>/releases/latest`，免认证）解析最新 Release 的 tag，再以 `/releases/download/<tag>/` 作为 feed base 拉取同名附件（GitCode 不支持 GitHub 的 latest 别名，仓库 raw 地址对缺失文件会返回 HTML，均不可直接用作 feed）。

#### 自动发版（GitHub Actions，推荐）

1. 推送 `v*` 标签触发 [release 工作流](./.github/workflows/release.yml)：`build-linux-win` 在 `ubuntu-latest` 运行（Linux 安装包 + Windows NSIS via Wine + 签名校验），随后 `build-mac` 在 `macos-latest` 运行（DMG；DMG 创建依赖 macOS 工具链）并依赖前者。全部安装包、blockmap 与三个 `latest*.yml`（共 17 个附件）发布到 GitHub Release。
2. 在仓库 **Settings → Secrets and variables → Actions** 配置 `GITCODE_TOKEN` 后，`build-mac` 作业会从已发布的 GitHub Release 拉取 Linux/Windows 附件，合并后通过 `scripts/publish-gitcode.mjs` 镜像全部附件到 GitCode，并推送标签到 GitCode（已存在的同名附件会跳过——GitCode 不支持 API 删除/覆盖）。
3. Gitee 受单附件 100MB 限制，仍需手动创建仅含源码包的 Release，并在说明中引导到 GitHub/GitCode 下载。
4. Release 的中英发布说明需在发布后在各平台网页补充（Gitee 仅中文）。推送到 main 的每次提交与 PR 会由 [ci 工作流](./.github/workflows/ci.yml) 自动执行 typecheck / lint / 单元测试。

也可在 Actions 页面对**已有标签**手动重跑 release 工作流以补传缺失附件。本地手动发版（无 CI 时）需在 Linux 上依次执行 `build:linux`、`build:win`，在 macOS 上执行 `build:mac`，再以 `GITCODE_TOKEN=xxx npm run release:gitcode` 镜像到 GitCode。

`electron-builder.yml` 已配置 `publish.provider: github`；执行 `electron-builder --publish always`（需 `GH_TOKEN`）亦可直接上传产物到 GitHub Releases（本仓库打包脚本统一使用 `--publish never`，以避免 CI 环境误触发）。

平台说明：

- 原生安装包原则上需在对应系统上构建。Linux 主机可以构建 Linux 安装包与 Windows NSIS 安装包（electron-builder 会自动使用 Wine），但 **macOS DMG 必须在 macOS 上构建**（依赖 `hdiutil`/`sips`/PyObjC）；需要 macOS 公证或 Windows 代码签名时，请在对应系统执行。
- Windows NSIS 为辅助式（非一键）安装器，安装向导会展示完整的 **GNU AGPL v3 许可协议页**，并允许用户选择安装目录。
- Windows on ARM 没有官方原生 FFmpeg 构建：arm64 安装包内附带的是 x64 版 `ffmpeg.exe`，借助 Windows 11 on ARM 内置的 x64 模拟运行；若缺失则回退使用系统 PATH 中的 ffmpeg。
- `npm run build` 会在打包前对两个 TypeScript 工程执行开启了 `noUnusedLocals` / strict 的严格检查，是最权威的校验命令。开发环境无需自行安装 ffmpeg——执行 `npm install` 时 ffmpeg-static 会自动下载当前平台的二进制。

## 国际化

全部界面文案位于 [src/shared/i18n/locales](./src/shared/i18n/locales) 下的类型化语言包：英语（基准/兜底）、简体中文、繁体中文、法语、德语、西班牙语、俄语、日语、阿拉伯语。首次启动默认跟随系统语言；用户在主菜单 **语言(L)** 中的选择会持久化保存并在重启后应用。缺失的 key 会自动回退英语。新增语言只需新增一个语言包并在 `src/shared/i18n/index.ts` 与 `availableLocales()` 中登记。

## 许可证

本项目基于 **GNU Affero 通用公共许可证 v3.0（AGPL-3.0-only）** 发布，完整协议文本见 [LICENSE](./LICENSE)。

本程序按"现状"分发，不提供任何明示或暗示的担保（包括但不限于适销性、特定用途适用性的默示担保），详见 GNU AGPL 协议条款。

由于本应用链接了使用 AGPL-3.0 协议的 [edge-tts-universal](https://www.npmjs.com/package/edge-tts-universal)，应用整体按 AGPL 发布；同时通过 ffmpeg-static 内置了 GPL 构建版 [FFmpeg](https://ffmpeg.org/)（GPL-3.0-or-later），其对应源码可在 <https://ffmpeg.org/download.html#get-sources> 获取。其他主要组件：Electron、Vue.js、ws、electron-store、@electron-toolkit/\*、Vite、electron-vite（均为 MIT）以及 TypeScript（Apache-2.0）。完整署名清单可在应用内「帮助 → 关于」中查看。

## 版权信息

版权所有 © 2026 泰州姜堰钟毓信息科技有限公司（https://www.tzzhy.cn/）。保留一切权利。

语音合成由微软 Edge 在线语音服务提供。本项目为独立客户端，与微软公司不存在任何隶属、赞助或背书关系。
