# TTS 多角色音频生成器 v2.0.11

## 改进

- **Azure → Edge → Piper 平滑降级链**：当 Azure 语音作为在线引擎、某个片段在重试后仍失败时，合成现在会先降级到 **Edge**（同属微软神经网络音色，仍是在线自然音），再失败才回退到离线 **Piper** 引擎。此前 Azure 失败会直接从在线自然音掉到离线机械音。这条降级链仅针对 Azure——因为 Azure 与 Edge 共用同一套神经网络音色目录（如 `zh-CN-XiaoxiaoNeural` 在两边都可用）；而 Google / 讯飞 / 火山的音色在 Edge 中没有对应发音人，因此仍保持失败即报错，不会换成陌生人声。
- **停顿标记夹取到安全范围**：毫秒停顿标记 `[n]` 在脚本解析时会被夹取到 **10–10000 毫秒**，与编辑器工具栏停顿输入框的上下限对齐。文本粘贴路径不经 UI 校验，因此粘贴类似 `[9999999999]` 的越界停顿过去会因分配数 GB 的静音缓冲区而打崩程序；静音生成器内部也再做一次防御性夹取，作为第二层保护。

## 工程

- **i18n**：9 种语言包同步新增 `tts.edgeFallback` 文案，在 Azure 片段失败、回退到 Edge 时展示。
- **测试**：`tests/textParser.test.ts` 新增 4 个停顿夹取用例（超大值、20 位溢出、超小值、边界值 10 / 10000）；全量 **246 例单测通过**（19 个文件），`typecheck` 与 `lint` 无新增报错。

---

完整更新日志见 [UPGRADE_CN.md](https://gitcode.com/pollybird/tts_multivoice_audio_generator/blob/main/UPGRADE_CN.md)。
