# 贡献指南

感谢你对 **TTS 多角色音频生成器** 的关注！本指南说明如何参与开发、提交问题与发起拉取请求（PR）。

在参与之前，请先阅读 [行为准则](CODE_OF_CONDUCT.md)。

## 目录

- [开始之前](#开始之前)
- [搭建开发环境](#搭建开发环境)
- [常用脚本](#常用脚本)
- [代码规范](#代码规范)
- [提交前自检](#提交前自检)
- [测试](#测试)
- [国际化（i18n）](#国际化i18n)
- [文档与升级说明](#文档与升级说明)
- [提交流程](#提交流程)
- [报告问题与建议功能](#报告问题与建议功能)
- [许可](#许可)

## 开始之前

- **Node.js**：CI 使用 Node 20，建议本地使用 Node 20 或更高 LTS 版本。
- **包管理器**：本项目使用 **npm**（仓库含 `package-lock.json`，CI 用 `npm ci` 安装），请不要混入 pnpm / yarn 的 lockfile。
- **Git**：默认分支为 `main`。
- **代码托管**：主仓库位于 [GitHub](https://github.com/pollybird/tts_multivoice_audio_generator)，并镜像到 GitCode。

## 搭建开发环境

```bash
# 1. Fork 仓库后克隆到本地
git clone https://github.com/<你的用户名>/tts_multivoice_audio_generator.git
cd tts_multivoice_audio_generator

# 2. 安装依赖（会触发 postinstall：patch-package + electron-builder install-app-deps）
npm ci

# 3. 启动开发模式（electron-vite dev，主/渲染进程热更新）
npm run dev
```

> 离线引擎（Piper）与云语音服务商的运行时二进制仅在**打包**时由 `prebuild:*` 钩子下载；普通开发调试在线 Edge TTS 无需下载。若要本地验证打包产物，见下方 [常用脚本](#常用脚本)。

项目的完整目录结构见 [MANUAL_CN.md §15 项目结构](MANUAL_CN.md)。

## 常用脚本

| 命令                                                            | 作用                                                         |
| --------------------------------------------------------------- | ------------------------------------------------------------ |
| `npm run dev`                                                   | 启动开发模式（electron-vite dev），热更新主/渲染进程         |
| `npm run start`                                                 | 预览已构建产物（electron-vite preview）                      |
| `npm run build`                                                 | 类型检查 + 构建（electron-vite build，产物在 `out/`）        |
| `npm run typecheck`                                             | 主进程 + 渲染进程类型检查（`tsc` + `vue-tsc`）               |
| `npm run lint`                                                  | ESLint 检查（`eslint.config.mjs`，忽略 `scripts/**`）        |
| `npm run format`                                                | Prettier 格式化全仓（`prettier --write .`）                  |
| `npm run test`                                                  | 运行单元测试（vitest，`tests/**/*.test.ts`）                 |
| `npm run test:e2e`                                              | 构建后运行 E2E 测试（Playwright + Electron，`e2e/`）         |
| `npm run prepare:ffmpeg`                                        | 下载全平台 ffmpeg 二进制到 `resources/`（打包前自动执行）    |
| `npm run prepare:piper`                                         | 下载全平台 Piper 引擎二进制到 `resources/`（打包前自动执行） |
| `npm run sync:piper`                                            | 从官方源同步 Piper 模型目录（`--dry-run` / `--check` 可选）  |
| `npm run build:linux` / `build:win` / `build:mac` / `build:all` | 生成对应平台安装包（`build:mac` 仅在 macOS 产出 DMG）        |
| `npm run release:gitcode`                                       | 把 Release 附件镜像到 GitCode（需 `GITCODE_TOKEN`）          |

## 代码规范

- **格式化**：使用 Prettier（配置见 `.prettierrc.yaml`：单引号、无分号、行宽 100、无尾逗号）。提交前运行 `npm run format`。
- **Lint**：使用 ESLint flat config（`eslint.config.mjs`），基于 `@electron-toolkit/eslint-config-ts` + `eslint-plugin-vue`。提交前运行 `npm run lint`，确保零警告。
- **类型检查**：提交前运行 `npm run typecheck`；`.vue` 文件的 `<script>` 必须使用 `lang="ts"`。
- **语言**：源码注释与变量命名使用英文；面向用户的界面文案走 i18n（见下），不要硬编码中英文文本。
- **依赖**：新增依赖前请评估必要性；运行时依赖放入 `dependencies`，仅开发/构建需要的放入 `devDependencies`。

## 提交前自检

发起 PR 前，请在本地确认：

- [ ] `npm run typecheck` 通过
- [ ] `npm run lint` 通过
- [ ] `npm run test` 通过
- [ ] `npm run build` 构建通过
- [ ] 如有 UI 变更，已手动验证界面表现与交互
- [ ] 涉及用户可见变更，已同步更新文档与 [UPGRADE_CN.md](UPGRADE_CN.md)
- [ ] 新增界面文案，已同步全部 9 个语言包

这些也是 [PR 模板](.github/PULL_REQUEST_TEMPLATE.md) 中的核对项。

## 测试

本项目保持较高的测试覆盖，新增逻辑应配套测试：

- **单元测试**：位于 `tests/`，使用 vitest（Node 环境，仅覆盖纯逻辑，配置见 `vitest.config.mts`）。运行 `npm run test`。
  - 适合测试：`textParser` / `roleIds` / `applyTone` / `audioProcessor` / `subtitles` / 各 TTS provider / `updateFeed` / `updatePrompt` 等无 DOM / 无 Electron 依赖的纯函数模块。
- **E2E 测试**：位于 `e2e/`，使用 Playwright 的 `_electron` 驱动加载构建产物（`out/`），无需下载浏览器。运行 `npm run test:e2e`。
  - 适合测试：协议门槛、语言菜单切换、编辑器标记插入、离线策略切换等端到端交互。
  - CI 中 E2E 在 `xvfb-run` 下运行；本地 Linux 无头环境可同样使用 `xvfb-run --auto-servernum npm run test:e2e`。

## 国际化（i18n）

界面文案通过 `src/shared/i18n/locales/` 下的语言包提供，共 **9 种语言**：

`ar-SA` `de-DE` `en-US` `es-ES` `fr-FR` `ja-JP` `ru-RU` `zh-CN` `zh-TW`

- 新增或修改任何用户可见文案时，**必须同步更新全部 9 个语言包**，保持 key 一致。
- `en-US` 与 `zh-CN` 是基准语言包，二者必须完整；其他语言若暂缺译文可先填英文，后续补齐。
- 新增的语言 key 应归入对应命名空间（如 `menu`、`roles`、`cloudProviders`、`tone` 等），并在 `src/shared/i18n/types.ts` 中保持类型定义同步。

## 文档与升级说明

本仓库的文档均为**中英文双份**，修改时两份同步：

| 中文            | 英文         | 用途         |
| --------------- | ------------ | ------------ |
| `README_CN.md`  | `README.md`  | 项目首页介绍 |
| `MANUAL_CN.md`  | `MANUAL.md`  | 用户手册     |
| `UPGRADE_CN.md` | `UPGRADE.md` | 版本升级说明 |

- 任何**用户可见的功能、界面、配置、行为变更**，都应在对应版本的 `UPGRADE_CN.md` / `UPGRADE.md` 中记录。
- 涉及界面/操作变化时，同步更新 `MANUAL`；涉及项目概览变化时，同步更新 `README`。

## 提交流程

1. **Fork 仓库**到你的账号，克隆到本地。
2. **新建分支**（建议命名如 `feature/xxx`、`fix/xxx`、`docs/xxx`）：
   ```bash
   git checkout -b feature/my-change
   ```
3. **提交修改**，保持清晰、描述性的提交信息（推荐 Conventional Commits 风格，如 `feat:` / `fix:` / `docs:` / `refactor:` / `test:`）。
4. **推送**到你的 fork：
   ```bash
   git push origin feature/my-change
   ```
5. 在 GitHub / GitCode 上**发起 PR** 到 `main` 分支，填写 [PR 模板](.github/PULL_REQUEST_TEMPLATE.md) 中的内容（变更类型、概述、关联 Issue、自检清单）。

CI 会在 PR 上自动运行 **typecheck → lint → unit test → e2e**，全部通过后方可合并。

## 报告问题与建议功能

- 发现 Bug 或有功能建议，请通过 Issue 提交，并使用对应的模板：
  - [`bug_report.md`](.github/ISSUE_TEMPLATE/bug_report.md) — 报告缺陷
  - [`feature_request.md`](.github/ISSUE_TEMPLATE/feature_request.md) — 建议新功能
- 报告 Bug 时请尽量附上：版本号、操作系统、复现步骤、期望与实际行为、错误日志；需要环境信息时，可在应用内通过「帮助 → 诊断信息」一键复制。

## 许可

本项目以 **AGPL-3.0** 许可开源（见 `LICENSE`）。提交贡献即表示你同意将其以相同许可授权。
