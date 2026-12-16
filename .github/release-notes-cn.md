# TTS 多角色音频生成器 v2.0.10

## 新功能

- **角色上限扩展至 15 个（A–O）**：发音角色由固定 4 个（A–D）扩展为最多 15 个（A–O），默认仍启用 A–D。右侧语音设置面板改为网格布局，新增「添加角色 / 移除角色」按钮，达到上限（15）时禁用并提示；编辑器工具栏新增「更多角色」下拉以快速插入 E–O 标记，编辑器对 A–O 标记统一高亮。
- **角色配置跨重启持久化**：启用的角色集合（`activeRoleIds`）以及每个角色的发音人 / 语速 / 音量 / 音调（`roleSettings`）写入配置文件持久保存，应用重启后自动恢复。
- **配置加载自动展开角色**：加载包含额外角色（E–O）的配置文件时，角色列表会自动展开到对应角色，无需逐个手动添加。
- **Azure 语音替换默认在线引擎**：在「设置 → 语音服务商」中接入 Azure 语音（自带订阅密钥，支持 31 个全球区域 + 3 个 Azure 中国区 / 21Vianet：`chinaeast2` / `chinanorth2` / `chinanorth3`，可填自定义端点），启用后默认在线引擎与音色目录由 Edge 切换为 Azure（音色经 `voices/list` 实时拉取，附带 `StyleList`）；未配置时行为不变，拉取失败回退到 Edge 列表。一键「测试连接」端到端验证密钥。
- **Azure 上的语气原生渲染**：六个语气标签（`[happy]` / `[sad]` / `[angry]` / `[gentle]` / `[excited]` / `[calm]`）在 `StyleList` 支持对应风格的 Azure 音色上，以 SSML `<mstts:express-as>` 原生渲染；否则回退为语速 / 音量 / 音调偏移，对所有引擎通用。

## 工程

- **i18n**：9 种语言包同步新增 `roles.*` 文案，并更新「使用帮助」对话框正文与编辑区提示语，以反映 15 角色能力。
- **测试**：全量 243 例单测通过（19 个文件），`typecheck` 与 `lint` 无新增报错。

## 项目更名

- 仓库与界面显示名由 **Edge-TTS 多角色音频生成器**（仓库 `edge_tts_roles_electron`）更名为 **TTS 多角色音频生成器**（仓库 `tts_multivoice_audio_generator`），以反映其支持多种语音引擎（Edge、Azure、Piper、Google / 讯飞 / 火山）。默认引擎仍是微软 Edge TTS；项目 / 界面显示名与安装包文件名变更，内部标识保持不变。
- 下载包文件名已更名为 **`tts_multivoice_audio_generator`**（原 `edge-tts-roles`）；npm 包名（`edge-tts-roles`）与 appId 等内部标识保持不变，已安装用户的自动更新不受影响，**无需重装**；GitHub 旧地址会自动重定向。

---

完整更新日志见 [UPGRADE_CN.md](https://gitcode.com/pollybird/tts_multivoice_audio_generator/blob/main/UPGRADE_CN.md)。
