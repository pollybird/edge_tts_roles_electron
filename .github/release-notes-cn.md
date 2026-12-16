# edge-tts-roles v2.0.10

## 新功能

- **角色上限扩展至 15 个（A–O）**：发音角色由固定 4 个（A–D）扩展为最多 15 个（A–O），默认仍启用 A–D。右侧角色设置面板改为网格布局，新增「添加角色 / 移除角色」按钮，达到上限（15）时提示；编辑区工具栏新增「更多角色」下拉，可快速插入 E–O 角色标记，编辑器对 A–O 标记统一高亮。
- **角色配置跨重启持久化**：启用的角色集合（`activeRoleIds`）以及每个角色的发音人 / 语速 / 音量 / 音调（`roleSettings`）随配置文件持久保存，应用重启后自动恢复。
- **配置加载自动展开角色**：加载包含额外角色（E–O）的配置文件时，角色列表会自动展开到相应角色，无需逐个手动添加。

## 工程

- **i18n**：9 种语言包同步新增 `roles.*` 文案，并更新「使用帮助」对话框正文与文本编辑区提示语，以反映 15 角色能力。
- **测试**：新增 `tests/roleIds.test.ts`，`tests/textParser.test.ts` 补齐 A–O 标记解析用例；全量 214 例单测通过。

---

完整更新日志见 [UPGRADE_CN.md](https://gitcode.com/pollybird/tts_multivoice_audio_generator/blob/main/UPGRADE_CN.md)。
