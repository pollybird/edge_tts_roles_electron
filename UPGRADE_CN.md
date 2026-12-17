# 更新日志

> **更名说明（2026 年 12 月）：** 本项目已由 **Edge-TTS 多角色音频生成器** 更名为 **TTS 多角色音频生成器**，仓库由 `edge_tts_roles_electron` 更名为 `tts_multivoice_audio_generator`。仅项目 / 界面显示名与仓库名变更，默认引擎仍是微软 Edge TTS，内部标识（`edge-tts-roles`）保持不变。下方历史条目保留原文措辞。

## v2.0.11

### 改进

- **Azure 降级链延伸到 Edge**：当 Azure 语音作为在线引擎、某个片段在 3 次重试（`CLOUD_MAX_ATTEMPTS`）后仍失败时，合成现在会先尝试 **Edge**（同属微软神经网络音色，仍是在线自然音），再在「在线优先」策略下回退到已下载的 **Piper** 模型。此前 Azure 失败会直接从在线自然音掉到离线机械音。Edge 回退沿用 Edge 自身的重试预算（`DEFAULT_MAX_ATTEMPTS`，15 次）与既有磁盘缓存；由于 Edge 不支持 Azure 原生的 `<mstts:express-as>`，语气会通过 `applyTone` 重新折叠。这条降级链仅针对 Azure：Azure 与 Edge 共用同一套神经网络音色目录，因此同一个音色 short name（如 `zh-CN-XiaoxiaoNeural`）在两边都能解析；而 Google / 讯飞 / 火山的音色在 Edge 中没有对应发音人，强行回退会换成不相关的人声——所以这些服务商仍保持失败即报错。Azure → Edge 触发时展示新的 `tts.edgeFallback` 进度文案（9 种语言均已本地化）。`generate` 与 `preview` 共用同一管线，降级链对两者同时生效。

### 修复

- **停顿标记范围夹取**：毫秒停顿标记 `[n]` 在 `parseText`（`src/shared/textParser.ts`）解析时被夹取到 `[10, 10000]` 毫秒，与编辑器工具栏停顿输入框的 `min` / `max` 对齐。文本粘贴路径不经 UI 校验，因此粘贴 `[9999999999]` 过去会让 `createSilence`（`src/main/audioProcessor/pcmOps.ts`）分配约 2.4 × 10¹¹ 采样的 `Float32Array`，导致进程 OOM 崩溃。`MIN_PAUSE_MS` / `MAX_PAUSE_MS` 从 `textParser.ts` 导出作为单一事实来源，`createSilence` 内部再做一次防御性夹取作为第二层保护，确保任何调用方都无法触发该崩溃。

### 工程

- **测试**：`tests/textParser.test.ts` 新增 4 个停顿夹取用例（超大值、20 位溢出、超小值、边界值 10 / 10000）；全量 **246 例单测通过**（19 个文件），`typecheck` 与 `lint` 无新增报错。

## v2.0.10

### 新功能

- **角色上限扩展至 15 个（A–O）**：发音角色由固定 4 个（A–D）扩展为最多 15 个（A–O），默认仍启用 A–D。`RoleId` 类型与角色常量扩展到 A–O，`textParser` 支持解析 A–O 角色标记，编辑器高亮正则同步覆盖 A–O。
- **动态添加 / 移除角色**：右侧「语音设置」面板改为网格布局，新增「添加角色 / 移除角色」按钮；达到 15 个上限时禁用添加并提示。编辑区工具栏新增「更多角色」下拉，可快速插入 E–O 角色标记。
- **角色配置跨重启持久化**：启用的角色集合（`activeRoleIds`）与每个角色的发音人 / 语速 / 音量 / 音调（`roleSettings`）写入配置文件持久保存，应用重启后自动恢复。
- **配置加载自动展开**：加载包含额外角色（E–O）的配置文件时（`normalizeRoleSettings` 返回 `activeIds`），角色列表自动展开到对应角色，无需逐个手动添加。
- **Azure 语音替换默认在线引擎（v2.0.10）**：在「设置 → 语音服务商」对话框顶部的 Azure 区块中，可启用 Azure 语音、选择区域（31 个全球区域 + 3 个中国区/21Vianet：`chinaeast2` / `chinanorth2` / `chinanorth3`）、可选填入自定义端点，并粘贴订阅密钥（带显隐切换的密码框）。一键「测试连接」会拉取 `voices/list` 并用「你好」做一次微型合成。当启用且密钥与区域/端点均有效时（`isAzureEnabled()`），默认在线 provider 由 Edge 切换为 Azure，角色发音人列表切换为 Azure 实时 `voices/list`（含每个音色的 `StyleList`）；未配置时行为不变（仍为 Edge 默认），Azure 音色列表拉取失败时回退到 Edge 列表。
- **Azure 中国区（21Vianet）主权云**：任何以 `china` 开头的区域 id 都会解析到 `*.tts.speech.azure.cn` 域名（`resolveAzureEndpoint`）；鉴权头（`Ocp-Apim-Subscription-Key`）与 REST 路径与全球云完全一致，自定义端点始终优先。密钥与区域绑定。
- **Azure 上的语气原生渲染**：六个语气标签 1:1 映射到 Azure SSML `<mstts:express-as style>`（`cheerful` / `sad` / `angry` / `gentle` / `excited` / `calm`），仅当所选音色的 `StyleList` 支持该 style 时生效；否则回退为现有的语速/音量/音调偏移（`applyTone`），使不支持该语气的音色仍以非中性方式朗读。相关逻辑放在不依赖 Electron 的纯函数模块 `src/shared/toneRender.ts` 中，便于后续复用到其他 provider。

### 工程

- **i18n**：9 种语言包（en-US / zh-CN / zh-TW / ja-JP / fr-FR / de-DE / es-ES / ru-RU / ar-SA）同步新增 `roles.*` 文案，并更新「使用帮助」对话框正文与文本编辑区 `header` / `placeholder` 提示语，以反映 15 角色能力。
- **Azure 集成细节**：仅订阅密钥通过 Electron `safeStorage`（系统钥匙串）落盘加密，与 v2.0.9 云服务商凭据使用同一机制；启用标志 / 区域 / 端点保持明文。Azure 合成最多重试 3 次（`CLOUD_MAX_ATTEMPTS`，与付费云 API 同一上限），使用独立的 `azure` 缓存键维度与 Edge 缓存隔离，且仅在存在语气时才在缓存键追加语气维度——因此既有 Edge / Piper 缓存键不变（不会失效）。失败时在「在线优先」策略下回退到已下载的 Piper 模型；「仅离线」模式下 Azure 音色隐藏（下拉切换为 Piper 模型），文本不出本机。`scripts/smoke-azure.mjs` 冒烟脚本在未设置 `AZURE_SUBSCRIPTION_KEY` 时干净跳过（exit 0），且绝不回显密钥。
- **测试**：新增 `tests/roleIds.test.ts`、`tests/toneRender.test.ts`（17 例）与 `tests/azureProvider.test.ts`（12 例，含 Azure 中国区端点解析）；`tests/textParser.test.ts` 补齐 A–O 标记解析用例。全量 **243 例单测通过**（19 个文件），`typecheck` 与 `lint` 无新增报错。

## v2.0.9

### 安全

- **云服务商凭据落盘加密**：三家云服务商的敏感凭据（Google API Key、讯飞 App ID/API Key/API Secret、火山 App ID/API Key）现通过 Electron `safeStorage`（系统钥匙串）加密后再写入 electron-store 配置文件，不再明文落盘。加解密在设置层（`cloudProviders` 的 `getSetting`/`setSetting`）透明完成，UI 对话框与 Provider 内存中仍是明文；`enabled` 启用标志保持明文布尔。`safeStorage` 不可用时（无系统钥匙串、app 未就绪、测试环境）自动回退明文；解密失败视为历史明文数据，实现无感知迁移。空串不加密。

### 工程

- **移除误装的 build 依赖**：`dependencies` 中残留的 `build@^0.1.4`（"An ant-like build program for node"）与 `build/` 目录（代码签名证书）语义混淆，且源码中无任何引用，已从 `package.json` 与 `package-lock.json` 中删除。
- **macOS 产物由 zip 改为 dmg**：macOS 构建目标改为 `.dmg` 磁盘镜像（含「拖入 /Applications」），不再产出便携 `.zip`。由于 DMG 创建依赖 macOS 专有工具链（`hdiutil`/`sips`/PyObjC，Linux 无可用替代），发布工作流拆分为两个作业：`build-linux-win` 在 `ubuntu-latest` 构建 Linux + Windows（wine、签名校验），`build-mac` 在 `macos-latest` 并依赖前者——拉取已发布的 Linux/Windows 附件，将 macOS dmg 上传到同一 Release，再统一同步到 GitCode 并输出 Gitee 提醒。`electron-builder.yml` 增加 `dmg.backgroundColor` 以禁用默认背景图（避免调用 `sips`）。`build:mac` 脚本改为仅构建 `mac dmg`，删除 `build:mac:zip`，`build:all` 改走 `build:mac`。`scripts/publish-gitcode.mjs` 的上传集增加 `.dmg`。

## v2.0.8

### 新功能

- **云语音服务商（v2.0.8）**：在 Edge TTS 与离线 Piper 引擎之外，新增三家商用云 TTS 服务支持：**Google Cloud Text-to-Speech**、**科大讯飞**、**火山引擎（豆包语音）**。在新增的「设置 → 语音服务商」对话框中自行配置凭据（启用开关 + 各自字段：API Key / App ID / API Secret——火山采用 App ID + API Key 鉴权，API Key 为新版控制台签发、替代旧版 Access Token，每张卡片附「？」按钮可展开密钥申请说明并直达控制台），并提供一键「测试连接」——用首个目录音色做一次微型合成后丢弃音频。凭据仅保存在本机（用户数据目录的 electron-store 配置文件），不上传。启用后，该服务商的音色会以独立分组出现在每个角色的发音人下拉中（`google:<name>` / `xfyun:<vcn>` / `volc:<voiceType>` 前缀命名——Google 清单实时从 `/v1/voices` 拉取，讯飞/火山使用精选目录）。合成走与 Edge/Piper 相同的 `SegmentSynthesizer` 管线与磁盘缓存（缓存键带音色维度），付费 API 重试上限 3 次，出错明确报错（含「请先配置凭据」提示）而非静默回退。**仅离线**模式下云音色隐藏，维持「文本不出本机」的保证。
- **语气标签（v2.0.8）**：六种语气标记 `[happy]` `[sad]` `[angry]` `[gentle]` `[excited]` `[calm]`，以对应的 `[/tone]` 闭合标签收尾，改变所围文本的朗读方式。语气折算为韵律偏移（语速 / 音量 / 音调），叠加在角色自身设置之上并夹取到滑块范围，因此对**所有引擎**（Edge、Piper 与三家云服务商）通用。标签可嵌套（内层优先生效），未闭合时延续到文末。编辑器工具栏新增语气下拉与「插入语气」按钮——有选区时两端包裹选区，无选区时插入空的 `[tone][/tone]` 并把光标置于两标签之间；编辑器对语气标签做独立配色高亮。

### Bug 修复

- **Edge TTS 全线合成失败（端点迁移）**：微软已将朗读合成 WebSocket 从 `wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1` 迁移至 `wss://api.msedgeservices.com/tts/cognitiveservices/websocket/v1`（鉴权参数由 `TrustedClientToken` 改为 `Ocp-Apim-Subscription-Key`，旧端点握手返回 403 导致合成必败），而依赖的 edge-tts-universal@1.4.0 尚未跟进。现通过 patch-package 在安装期打补丁（`patches/edge-tts-universal+1.4.0.patch`，覆盖该库全部 8 个 dist 产物；`postinstall` 先执行 patch-package 再做原生模块重建，CI 的 `npm ci` 同样生效）。音色清单接口保留在旧域名（实测仍正常），合成端点已实测完成真实合成（握手 101 → 音频流 → turn.end → MP3 解码通过）。上游发布修复后删除补丁即可。

### 测试

- 新增 `tests/googleProvider.test.ts`（7 例：语速/音调/音量映射、请求结构、错误传播、停止检查）、`tests/xfyunProvider.test.ts`（mock ws 覆盖 WebSocket 鉴权/载荷/音频帧/错误帧）与 `tests/volcProvider.test.ts`（10 例：二进制协议帧、gzip 错误帧、参数夹取、WAV 组装）。`tests/textParser.test.ts` 新增 9 个语气解析用例（开/闭、嵌套、跨停顿与角色切换持续、未知标签按字面保留）；`tests/applyTone.test.ts` 覆盖韵律映射（6 种语气、夹取、入参不可变）。E2E 新增 2 个编辑器用例（空对插入与光标落位、选区包裹）。

### 工程

- **Windows 安装包代码签名**：Windows 安装包（NSIS，x64/arm64）现使用自签名代码签名证书做 Authenticode 签名——主程序、卸载器与安装器统一签名（SHA-256 + DigiCert RFC3161 时间戳，证书有效期至 2046 年）；`latest.yml`/blockmap 基于签名后文件计算哈希，自动更新校验不受影响。CI 构建后用 `osslsigncode verify` 校验签名，未签名产物将使发布失败。证书 `build/win-codesign.cer` 随仓库分发：自签名无商业信任链，Windows 仍可能提示「未知发布者」——如需消除提示，可将该证书导入「受信任的根证书颁发机构」与「受信任的发布者」。构建侧注意：electron-builder 内置 osslsigncode 依赖已移除的 libssl1.1，Linux 宿主需 `USE_SYSTEM_SIGNCODE=true` 使用系统版本（已写入 `build:win` 脚本与 release.yml）。

## v2.0.7

### 新功能

- **诊断信息面板**：帮助菜单新增「诊断信息」，一键收集版本、平台、FFmpeg/Piper 引擎路径、分段缓存占用与已下载离线模型列表，支持复制到剪贴板，大幅降低报障沟通成本。9 种语言全覆盖。
- **EDGE_TTS_DEBUG 统一开关**：新增 `EDGE_TTS_DEBUG=1` 环境变量，启用后主进程控制台输出每段合成来源（edge/piper）与样本数，便于定位「哪段走了哪个引擎」的问题；向后兼容 `EDGE_TTS_DEBUG_CUES=1`（字幕对齐调试落盘 `/tmp/cues-debug.json`，v2.0.3 既有行为不变）。

### 改进

- **Piper 多说话人模型支持**：离线目录中 12 个多说话人模型（如 en_US-amy-medium 16 人、en_US-ryan-medium 125 人）合成时自动追加 `--speaker 0` 参数，不再因缺少说话人 ID 而随机选人。
- **Piper 合成直通模式**：离线引擎合成跳过 WAV 中间层编解码（`buildWav → writeFile → readFile → decodeAudioToPcm` 往返开销），Piper 直接返回原始 s16le PCM 由调用方经 `pcmFromS16le` 转换为 StereoPcm，减少临时文件 I/O。
- **Piper 目录自动化**：新增 `scripts/sync-piper-catalog.mjs` 脚本，从官方 `rhasspy/piper-voices` 仓库拉取 `voices.json` 自动生成 `catalog.ts`（53 语言族每族精选一模型），支持 `--dry-run`（预览）与 `--check`（CI 校验是否与远端一致）模式，模型体积与说话人数量实时查询。
- **Piper 模型下载加固**：支持断点续传（`.part` 文件 + HTTP Range 请求 + 镜像间失败回退）与完整性校验（目录中 MD5 优先、无 MD5 时魔数回退），进度条实时显示续传状态（`Resuming... N%`）；删除模型时清理 `.part` 拖留。
- **audioProcessor 模块拆分**：将 272 行单文件拆分为 `audioProcessor/` 目录（`index.ts` 统一导出 + `types.ts` 类型定义 + `pcmOps.ts` 纯 PCM 运算 + `ffmpegOps.ts` ffmpeg 编解码），对外导入路径不变，可测试性提升。
- **离线策略 E2E 与单元测试覆盖**：新增 3 个 E2E 用例（仅离线无模型→下载引导提示、仅离线合成→piperUnavailable 报错、仅在线→列出 Edge 语音带 optgroup）与 10 个 vitest 集成用例（Piper maxAttempts=1 不重试、Edge 重试 15 次成功/耗尽、缓存键引擎维度隔离），data-testid 选择器基础设施同步就位。

### 测试

- 新增 `tests/piperStrategy.test.ts`（10 用例）、`e2e/offline-strategy.spec.ts`（3 用例）；`tests/piperProvider.test.ts` 增 `--speaker` 参数与 `synthesizeRaw` 直通模式用例；`tests/audioProcessor.test.ts` 增 `pcmFromS16le` 转换与 `mixPcm`/`loopToLength` 边界用例。当前 **11 个测试文件、157 个用例全部通过**。

## v2.0.6

### 新功能

- **离线引擎（Piper）**：应用现可**完全离线**合成语音——内置 [Piper](https://github.com/rhasspy/piper) 运行时，无需微软 Edge 在线服务、无需联网。模型按需下载自精选目录（**每个语言族一个模型，共 53 种语言**，数据生成自官方 `rhasspy/piper-voices` 的 voices.json；以原生名展示，如「Huayan · 简体中文」）。下载走 hf-mirror.com 优先（大陆友好）、Hugging Face 回退，逐模型显示进度，并做体积下限校验（响应不足声明体积一半视为镜像错误页拒收）。离线音频与在线路径同样重采样封装，分段缓存按引擎维度隔离（`piper:<modelId>`），在线/离线片段互不冲突。
- **「设置」菜单与离线引擎对话框**：新增顶层 **设置(S)** 菜单（语言与帮助之间），打开模态对话框：全部模型列表带筛选框（匹配模型名 / 语言名 / 模型 ID）、逐模型下载/删除与进度条、参与**策略**下拉。所有改动即时生效，无需重启应用。
- **三种参与策略**（持久化）：**在线优先（推荐，默认）**——正常走在线 Edge 服务，某段在线重试仍失败时按发音人语言前缀匹配一次已下载的离线模型兜底；**仅在线**——离线引擎完全闲置；**仅离线**——所有片段本地合成，角色发音人下拉切换为已下载的离线模型（隐藏 Edge 音色），失败直接报错终止而不静默回退在线——该策略下文本绝不离开本机。
- **离线发音人语义**：仅离线模式下每个角色直接选择已下载的 Piper 模型（语速映射 Piper length_scale、音量映射输出增益；音调引擎不支持，忽略）。旧配置中的 Edge 音色 ID 在支持离线的策略下经语言前缀映射继续可用。

### 改进

- **检查更新加固**：`electron-updater` 的 error 事件不再直接转发（它会在 Promise 拒绝之外二次触发导致连弹两次提示）；所有面向用户的更新错误统一由检查/下载入口按 manual 标志收口，启动静默检查失败绝不弹窗。更新源解析改为惰性 + 10 分钟缓存，IPC handler 无条件注册（双源均不可达的启动不再导致 handler 缺失），主源失败后排除该源强制另一源重试一次，期间不提前弹窗。
- **简体中文更新源直达**：GitCode 探测请求携带空 `Private-Token` 头，绕过 WAF 对 `latest.yml` 的 no-cache 404（该 WAF 仅稳定放行 GET），保证主源可达。

### Bug 修复

- **Piper 模型落盘写成双扩展名**（`<id>.onnx.onnx`），下载状态检查的 `<id>.onnx` 永远匹配不上，新下载的模型始终显示「未下载」。落盘路径现复用管理器的模型/配置路径；新增 fetch stub 回归测试断言单扩展名。旧构建下载的文件改名即可恢复。

### 测试

- 新增 `tests/piperModels.test.ts`：53 语言目录（URL 构造、镜像顺序、最长前缀音色映射、管理器路径）与下载落盘命名回归（stub fetch）。当前 **10 个测试文件、131 个用例全部通过**。

### 工程

- **Piper 分发**：`scripts/download-piper-binaries.mjs` 拉取 5 个平台三元组的引擎到 `resources/piper/`；接入 `package-dist.mjs` piper 阶段与 pre-build 脚本；打包配置排除暂存目录；win-arm64 复用 win32-x64 二进制（与 ffmpeg 同例）。
- **确定性打包**：临时 electron-builder 配置固定 `electronDist` 指向本地 `node_modules/electron/dist`，跳过 builder 对网络敏感的 Electron 下载（此前可能静默挂起）。

## v2.0.5

### 新功能

- **字幕同步生成**：生成音频的同时可导出 **LRC / SRT 字幕**。时间戳在拼接阶段按 PCM 样本计数采集（与输出音频样本级对齐），语音段内再以能量检测定位实际发声起止；LRC 角色前缀用全角【A】（避免与增强 LRC 逐字时间标签 `<mm:ss.xx>` 的语法冲突，部分播放器会把 `<B>` 当时间标签导致整行被丢弃），SRT 用 `[A]` 前缀；前奏/尾声存在时字幕时间自动偏移。
- **更新确认弹窗**：发现新版本不再静默自动下载，而是弹出「发现新版本」对话框（**立即更新 / 稍后提示 / 不再提示此版本**）；点击「立即更新」后才开始下载并显示进度，下载完成后再次确认安装。「不再提示此版本」按版本号持久化，更高版本仍会提醒；手动「检查更新」不受该偏好影响。
- **TTS Provider 抽象层**：新增 `src/main/tts/provider/` 模块，定义 `TTSProvider` 接口与单片段合成契约；edge-tts-universal 作为默认实现经工厂函数注入 `SegmentSynthesizer`，为后续本地离线引擎回退预留扩展点，对外行为不变。

### 改进

- **默认导出格式改为 MP3**：格式下拉顺序调整为 MP3 / OGG / FLAC / WAV，默认选中 MP3。
- **MP3 统一 44.1kHz 输出**：此前 24kHz 输出属于 MPEG-2 LSF 格式，部分播放器对它的进度计算不准确（歌词/字幕漂移）；现统一重采样为 44.1kHz（MPEG-1），这是播放器兼容性最好的规格。
- **简体中文系统更新源优化**：系统语言为简体中文（zh-CN / zh-Hans*）时默认优先使用 GitCode 更新源——此类环境多位于中国大陆，直连 GitHub 不稳定且即使清单探测成功，安装包下载也很慢；GitCode 不可达时自动回退 GitHub。其余环境仍为 GitHub 优先、GitCode 回退。

### Bug 修复

- **停止任务后界面复位**：停止生成后向渲染进程发送 `task:stopped` 事件复位界面，修复此前生成按钮不恢复的问题。
- **合成完整性三重校验**：在「流收尾信号（`turn.end`）」+「服务端宣告语音终点与实际 PCM 时长交叉验证」的基础上，新增第三重独立判据——服务端逐词边界（WordBoundary）文本与源文本的**尾部对齐**（`spokenTail`）。服务端提前收尾吞字时，被吞文字的词边界不会推送，宣告终点与音频会「自洽」，时长校验无法察觉；逐词文本与源文本尾部错位是唯一不依赖服务端自宣告的先验。校验失败的片段一律丢弃重试、绝不落盘缓存；缓存键版本化至 v3，历史截断条目自动失效重合成。
- **结尾补 1 秒静音**：最终输出末尾统一追加 1 秒静音。部分播放链路（蓝牙音频延迟、播放器提前关闭音频设备）会在文件播完前截掉末尾数百毫秒有效语音（表现为「最后几个字丢失」），补静音后被截的只是静音。

### 测试

- 新增 `tests/subtitles.test.ts`（16 用例，覆盖 LRC / SRT 格式化、时间戳、角色前缀与边界）与 `tests/updatePrompt.test.ts`（4 用例，覆盖「不再提示」按版本号持久化与手动检查语义）；`ttsService` 测试补充尾部对齐判定（`isSpokenTailAligned`）；`updateFeed` 测试补充简体中文系统 GitCode 优先路径与 `prefersGitCodeFirst` 判定（+5 用例）。当前 **8 个测试文件、105 个用例全部通过**。

### 工程

- **字幕对齐调试开关**：设置环境变量 `EDGE_TTS_DEBUG_CUES=1` 时，逐段时间轴数据（段起点/段长/语音检测边界）落盘 `/tmp/cues-debug.json`，用于排查字幕与音频的时间偏差。

## v2.0.4

### 改进

- **TTS 主进程模块化**：将原 481 行的 `ttsService.ts` 按职责拆分为 4 个模块（对外 API 与单例 `ttsService` 保持不变）：
  - `src/main/tts/voiceCatalog.ts`：语音列表缓存。
  - `src/main/tts/segmentCache.ts`：PCM 磁盘缓存（`cacheDir` 延迟初始化并以 `tmpdir` 回退、SHA-256 `keyFor`、LRU 300→200 淘汰）。
  - `src/main/tts/segmentSynthesizer.ts`：单片段流式合成 + 最多 15 次重试 + 15 秒空闲看门狗。
  - `src/main/ttsService.ts`：仅做管线编排、进度上报与 `attachExtras`（约 240 行）。

### 测试

- **UI 自动化测试（Playwright / Electron）**：新增 9 个端到端用例，覆盖：
  - 首启用户协议弹窗（5 个）：全新 userData 启动时弹出对话框、ESC 与遮罩点击无法绕过、拒绝即退出应用、同意但未勾选「下次不再弹出」则重启仍弹出、同意且勾选则持久化并跳过弹窗。
  - 语言菜单切换与持久化（1 个）：通过 `app.evaluate` 驱动原生「语言」菜单，验证占位符文本变化与 `settings.locale` 跨重启持久化。
  - 文本编辑标记插入（3 个）：按点击顺序插入角色标记 `[A][C]`、自定义停顿 + 蜂鸣 + 快速停顿生成 `[A][500][R][1000]`、标记与手动输入混合 `[B]hello`。
  - 通过 `playwright.config.ts` 配置；CI 执行 `xvfb-run --auto-servernum npm run test:e2e`，失败时上传 Playwright 报告。

### Bug 修复

- **App.vue IPC 订阅时机**：原本所有 IPC 订阅（`onProgress`、`onFinished`、`onError`、`onLocaleChanged`、`onMenuAction` 等）注册在 `await window.api.listVoices()` 之后，导致语音列表网络请求未返回前 `locale:changed` 广播丢失，首启后短时间内切换语言可能不生效。改为在 `onMounted` 顶部同步注册全部订阅，异步初始化移入 IIFE。该缺陷由本次新增的 E2E 测试发现。

### 仓库治理

- **Issue / PR 模板与行为准则**：新增 Issue 模板（bug 报告、功能请求）、Pull Request 模板、Contributor Covenant v2.1 行为准则，全部采用中英双语。
- **README 完善**：添加 shields.io 徽章（Star / License / Release / CI）、「Star this repo」引导语与产品截图。
- **MANUAL 更新**：补充 `tts/` 子目录项目结构、Playwright 技术栈、E2E 测试章节与 CI 描述。

## v2.0.3

### 改进

- **语言切换持久化**：移除文本编辑区右上角的语言下拉框，语言选择移入主菜单新增的「语言(L)」菜单（位于「编辑」与「帮助」之间），9 种语言以单选项列出，当前语言打勾。所选语言会持久化保存，重启应用后自动应用；从未手动选择时仍默认跟随系统语言。
- **手动检查更新反馈**：通过「帮助 → 检查更新」手动检查且当前已是最新版本时，会明确弹出提示告知用户；启动时的后台静默检查仍保持静默，不打扰使用。
- **首次运行用户协议确认**：首次启动应用时自动弹出「用户协议」强制对话框，必须阅读全文后点击「我已阅读并同意用户协议」才能进入主界面；弹窗提供「下次不再弹出」复选框（勾选后同意状态持久化，后续启动不再弹出；不勾选则仅本次放行，下次启动继续提示），点击「不同意并退出」则直接退出应用。对话框无法通过遮罩点击、ESC 或关闭按钮绕过。

### 工程

- **更新源探测可测试化**：将网络探测逻辑从 `updater.ts` 抽离为不依赖 Electron 的纯逻辑模块 `src/main/updateFeed.ts`，支持注入 mock fetch。新增 15 个单元用例，覆盖：GitHub 主源优先（不触达 GitCode）、GitCode 回退（含 GitHub 返回 HTML 错误页时的识别）、双源失败（API 5xx / 网络异常 / 响应无 tag / 附件 404 / 附件为 HTML），以及平台到 `latest*.yml` 清单文件名的映射。
- **发版自动化（CI）**：
  - `.github/workflows/ci.yml`：推送到 main 或提交 PR 时自动执行 typecheck、lint、单元测试。
  - `.github/workflows/release.yml`：推送 `v*` 标签后，自动在 Linux Runner 上完成 Linux / Windows / macOS 双架构打包并发布 GitHub Release（全部安装包、blockmap 与 `latest*.yml` 共 17 个附件）；在仓库 Secrets 中配置 `GITCODE_TOKEN` 后，会自动把标签推送到 GitCode 并通过 `scripts/publish-gitcode.mjs` 镜像全部附件（已存在的附件自动跳过，因 GitCode 不支持覆盖）。也支持手动指定已有标签重跑。
  - Gitee 受单附件 100MB 限制，仍保持手动创建源码 Release。

## v2.0.2

### 新功能

- **阿拉伯语（ar-SA）翻译**：完整 RTL 布局支持，界面自动从右到左排版。
- **繁体中文（zh-TW）翻译**：台湾地区用语习惯。
- **运行时语言切换**：编辑器头部新增语言下拉框，支持 9 种语言即时切换；启动时默认跟随系统语言，切换仅对本次会话生效。
- **自动更新**：应用启动 5 秒后自动检查更新，菜单「帮助 → 检查更新」可手动触发；主源为 GitHub Releases，GitHub 不可达时通过 GitCode 公开 API 定位最新 Release，回退使用其附件中的 `latest*.yml`。

### Bug 修复

- **自动更新错误处理**：当更新源返回异常内容（例如 GitCode 上 `latest.yml` 尚不存在时返回 HTML 页面），原始错误内容曾被写入主界面状态栏。现在更新出错仅弹出通用的「检查更新失败」对话框，主界面不再显示任何错误内容。

### 协议

- **用户协议第 4 条修订**：原条款禁止反向工程/破解，与 AGPL-3.0 开源性质冲突；改为声明遵守 AGPL-3.0 许可、不得侵害微软等服务提供方权益。

### 内部

- 新增 `electron-updater` 依赖与 `src/main/updater.ts` 模块。
- CSS 改用逻辑属性（`margin-inline-start/end`、`text-align: end`）以兼容 RTL。
- 用户协议第 4 条在全部 9 个语言包中同步更新。

## v2.0.1

### Bug 修复

- **国际化**：试听对话框停止状态曾硬编码中文（`'已停止'`），现改用翻译键 `preview.stopped`，7 种内置语言全部生效。

### 安全

- **IPC 路径校验**：`readAudioFile` 在读取文件前先校验扩展名白名单（`mp3`、`wav`、`ogg`、`flac`、`m4a`、`aac`、`opus`、`wma`），防止渲染进程通过 IPC 通道读取任意文件。

### 测试

- **引入单元测试**：新增 [vitest](https://vitest.dev/) 4.1.11 测试框架（`npm test`）。
- **56 个通过用例**，覆盖：
  - `textParser` — 标记解析、角色切换、停顿、蜂鸣、边界情况
  - `voiceGroups` — 按系统默认语言优先的分组排序
  - `voiceDisplay` — 音色名 / 地区名 / 性别词的格式化与回退
  - `audioProcessor` — 静音生成、蜂鸣合成、PCM 拼接、循环铺满、混音硬限幅、音量缩放
  - `ttsService` — 重试退避表 ±20% 抖动、停止指令中断、片段缓存键稳定性

### 维护

- 执行 `npm run format` 统一代码格式。
- `AudioExtrasPanel.vue` 的 `handlePickFile` 异常捕获块改为输出到控制台，避免静默吞错。

---

## v2.0.0

### 新功能

- **附加音频**：可选择本地音频文件作为**前奏**、**尾声**和**背景音乐**，每路支持独立的 0–100% 音量调节；背景音乐自动循环铺满整段语音。
- **启动默认最大化**：程序打开时窗口自动最大化。

### 完整特性

- 四个可切换的说话角色（A–D），独立配置神经网络发音人 / 语速 / 音量 / 音调。
- 标记式脚本：`[A]` `[B]` `[1000]` `[R]`。
- 长文本可靠生成：每段最多 15 次重试、15 秒空闲看门狗、磁盘缓存断点续传。
- 导出 WAV / MP3 / OGG / FLAC（内置 ffmpeg，无需系统安装）。
- 内置 7 种语言：英语、简体中文、法语、德语、西班牙语、俄语、日语。
- 跨平台：Windows（x64 / arm64）、macOS（Intel / Apple Silicon）、Linux（x86_64 / arm64）。

### 基础设施

- 打包时自动下载全平台 ffmpeg 二进制，运行时按当前平台自动选择。
- Windows NSIS 安装向导展示完整的 GNU AGPL v3 协议页。
