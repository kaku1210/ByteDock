# ByteDock 开发进度与发布总账

> 本文件作为仓库内持续维护的开发进度真源，每次完成里程碑合入、上游同步或版本发布时同步更新。

## 一、当前快照（截至 2026-11-29）

| 维度                                   | 当前状态                                                                                                                                                            |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 默认分支与最新代码状态                 | `main` / `develop`（最新功能提交 `0f01eee544`，已补齐 T3/T3 Plus 一键迁移启动弹窗、双库/ACP 复制、桌面端重启 IPC、NSIS 可选安装目录向导及 `10`、`11` 两份规划归档） |
| 上游同步基线（`upstream-t3code-base`） | `534f28eb75`（`t3code-plus/develop`）                                                                                                                               |
| 最新已发布桌面版 Release               | `v0.1.0-bytedock.3`（Windows x64 NSIS；本机另有未打 Tag / 未发布的待验测试包 `bytedock.4` / `bytedock.5`，待实机验收后再决定发布）                                  |
| 上游缝隙台账（`seam-ledger.json`）     | 14 处缝隙，0 违规（`node scripts/check-seams.ts --base upstream-t3code-base` PASS）                                                                                 |
| 零遥测静态门禁                         | 0 违规（`node scripts/check-zero-telemetry.ts` PASS）                                                                                                               |
| 内置 AI 控制面 MCP 工具                | 9 个 `bytedock_*` 工具（全部经 `mcp-dynamic-bridge` 延迟发现，`layerTools` 零膨胀）                                                                                 |
| OpenSpec 活动变更                      | 4 个（`bytedock-ai-control-plane` / `bytedock-full-ai-control` / `bytedock-bots-napcat-qq` / `bytedock-official-bot-channels`，均待人工验收后归档）                 |

---

## 二、已完成里程碑记录

| 阶段                                          | 核心提交                           | 交付摘要                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --------------------------------------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Phase 0：品牌隔离与插件底座**               | `dc3ce7d2e8` (`v0.1.0-phase0`)     | 建立 `~/.bytedock/` 独立数据目录、零遥测门禁、`seam-ledger.json` + `check-seams.ts`、`@bytedock/plugin-kernel`（Revision / ScopeBroker / KV / Hooks / MCP Bridge / HotReload）与 `plugin-upstream-radar`                                                                                                                                                                                                                                                   |
| **Phase 1：防火墙与优化内核**                 | `bdea494574`                       | 落地 `builtin.egress-guard`（L1 宿主出站拦截 + Electron 代理强制拦截 + 默认拒绝遥测域名基线 + 双段 `EgressProof`）、`builtin.token-optimizer` 与会话级 Revision Pinning                                                                                                                                                                                                                                                                                    |
| **Phase 2 & 3：UI 插槽、沙箱、T3 导入与打包** | `2064a1dfe5` (`v0.1.0-bytedock.1`) | 落地 4 个前端 UI 插槽、12 冻结声明式原语与 `PluginSandboxFrame`、`builtin.bots-core` / `community.napcat-qq` / `builtin.legacy-importer`（T3 Code & T3 Code Plus 只读数据导入器）、ByteDock Control Center 与首版 Windows x64 Electron 安装包                                                                                                                                                                                                              |
| **AI 控制面一期：配置热更与审批门禁**         | `32a41840f2`                       | 落地 `~/.bytedock/userdata/plugins.yml` + `~/.bytedock/plugins/` 监听热更、`PluginControlPlane` + `PluginApprovalStore`（哈希链审计）、4 个插件控制 MCP 工具（`bytedock_config_read` / `bytedock_plugin_set_enabled` / `bytedock_plugin_config_patch` / `bytedock_plugins_reload`）、防火墙主会话独占限制与 Control Center 审批界面                                                                                                                        |
| **AI 控制面二期：全域控制与实时 UI 总线**     | `ad56c33923`                       | 新增 `HostControlService` 与 5 个全域聚合 MCP 工具（`bytedock_capabilities_catalog` / `bytedock_settings_control` / `bytedock_plugin_action` / `bytedock_ui_control` / `bytedock_system_control`），覆盖脱敏设置分级读写、快捷键、Provider 审批、安全脚手架、系统/隧道/终端审批闭环，以及基于 `plugins.subscribe` 单订阅流的前端实时 UI 控制总线                                                                                                           |
| **上游同步：`t3code-plus` 稳定性增强**        | `a143de8643` (`534f28eb75`)        | 零冲突合入 Antigravity `step_type=132` 后台命令检测与静默完成自动唤醒、`session/resume` 优先恢复、瞬时流/网络错误（含 502/503/504）有界重试、Windows Claude 输出根修复 + Antigravity `task-<idx>.log` 实时 tail 与 Web 后台活动横幅进度展示                                                                                                                                                                                                                |
| **方向 A：Token Optimizer 可观测 UI**         | `65ad7c10be`                       | 落地 `TokenOptimizerTelemetry`、`threadSummary` RPC、底部单行 TTFT/TPS/三态诚实缓存指示条、Context X-Ray 账单页、温和防挂死 Watchdog 与全量 10 语言 Web 翻译                                                                                                                                                                                                                                                                                               |
| **方向 B：Bots Core & NapCatQQ 业务闭环**     | `16d5404454`                       | 落地 `BotsCoreService`（`<stateDir>/bots/` 隔离持久化、确定性 `SOUL.md` 前缀 + Post-Compact 一次性交接、追加式 `MEMORY.md`、Decision Gate）、`NapCatChannelService` + `PluginWebhookHttp`（回环/CORS/Host 硬守卫、OneBot v11 原始体 HMAC、Fail-Closed 白名单、`ServerSecretStore` 隔离、有界异步线程桥接与 Egress 审计回发）、Control Center **Bots & QQ** 标签页及 10 语言 i18n                                                                           |
| **官方零封号 Bot 通道插件化与快捷接入**       | `f63db63e7b` (`v0.1.0-bytedock.3`) | 新增 5 个零封号官方 IM 通道插件（QQ 官方 v2 Gateway WS/Ed25519 + 本机 DeskCourier 只读探测导入、飞书/Lark 官方 PBBP2 长连接/加密 Webhook、钉钉官方 Stream 模式、Telegram 官方 Long Polling + Decision Gate 内联按钮、企业微信官方 32 字节 PKCS#7 AES-256-CBC 回调）；默认关闭全部 6 个通道插件（含 `community.napcat-qq`），抽取共用 `BotChannelRouter` 与 15 分钟一次性配对码，升级 Control Center **Bots & Channels** 快捷配置界面及 10 语言 i18n        |
| **T3 / T3 Plus 一键迁移与可选安装目录向导**   | `0f01eee544`（未打新 Release Tag） | 增强 `LegacyT3Importer` 支持 `statev2.sqlite` + `usage-estimates.sqlite` 双库与 Antigravity `acpRuntime` 只读复制及回执检测（`hasImportReceipt`）；新增桌面端 `desktop:relaunch-app` IPC；新增共用 `LegacyMigrationPanel` 与空工作区首次启动自动弹窗 `LegacyMigrationStartupPrompt` 及 10 语言 i18n；升级 `scripts/build-desktop-artifact.ts` 开启 NSIS `oneClick: false` / `allowToChangeInstallationDirectory: true` 并将默认安装目录名修正为 `bytedock` |

---

## 三、已发布版本 Release 台账

| 版本 Tag            | 对应 Commit  | 产物文件名                                                          | 大小（Bytes） | SHA256                                                             | 发布重点                                                                                                                                                                                                                                                                 |
| ------------------- | ------------ | ------------------------------------------------------------------- | ------------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `v0.1.0-bytedock.1` | `2064a1dfe5` | `ByteDock-0.1.0-bytedock.1-x64.exe`                                 |   220,807,868 | `2f3bfb53c08e3cf6c8904b8b5ab0a6a4e3ad314d8754464d071aa1b2c305a834` | Phase 0–3 首个完整可运行 Windows 安装包（含 T3 只读导入器与出站防火墙）                                                                                                                                                                                                  |
| `v0.1.0-bytedock.2` | `a143de8643` | `ByteDock-0.1.0-bytedock.2-x64.exe`（附 `.blockmap`、`latest.yml`） |   220,798,312 | `fe2971ec4a52ac8df7631d1e6efb6075ba15a710212ebcd7d7a7869996cde1b7` | 整合 AI 全面控制面（9 个 `bytedock_*` 工具 + 实时 UI 总线 + 分级审批）与 `t3code-plus` `534f28eb75` 后台命令/会话恢复修复                                                                                                                                                |
| `v0.1.0-bytedock.3` | `f63db63e7b` | `ByteDock-0.1.0-bytedock.3-x64.exe`（附 `.blockmap`、`latest.yml`） |   220,816,990 | `59a97f393af18382c9edbf1438d8d1fefd51ebc6c9f57ef3f472ec9f20b9fa39` | 整合方向 A Token Optimizer 可观测 UI（底栏 TTFT/TPS/诚实缓存 + Context X-Ray + Watchdog）、方向 B Bots Core 与 5 个零封号官方 IM 通道插件（QQ/飞书/钉钉/Telegram/企微）、默认关闭全部 6 通道插件、本机 QQ 只读一键导入与 Control Center **Bots & Channels** 快捷引导界面 |

> **本地未发布测试安装包备注（均未打 Tag / 未发 GitHub Release）**：
>
> - `release/ByteDock-0.1.0-bytedock.4-x64.exe`（`217,248,082` Bytes，SHA256 `6425e4886f91f8b4865128bf6a4aaab2f5338b2e8485963fd3f31e6555d77c9f`）：含本轮一键迁移启动弹窗、双库/ACP 复制、`relaunchApp` 与 NSIS 可选安装目录向导；因本机 Windows Defender 锁死构建期 V8 缓存预热进程，构建时启用了 `T3CODE_DESKTOP_UNTRUSTED_BUNDLE=true`（仅跳过构建期缓存预热，应用首启自动生成缓存）。
> - `release/ByteDock-0.1.0-bytedock.5-x64.exe`（`220,733,400` Bytes，SHA256 `eb468005f671c856ec564142e98a38c06f841fb9946502c9d0ad202e65b4a9e9`）：本机后续生成的未提交工作区测试包（`sourceDirty: true`），同样待人工实机验收后再按授权决定正式发布版本。

---

## 四、当前内置能力与 UI 成熟度矩阵

| 能力 / 内置插件                                           | 后端与配置热更                                                                                                                                         | MCP AI 控制                                                                                                           | 前端 UI 状态                                                                                                                                                              |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builtin.egress-guard`（出站防火墙）                      | ✅ 完整（L1 拦截 + 代理 + 审计）                                                                                                                       | ✅ 完整（主会话 + 审批 + `egress_proof`/`egress_audit`）                                                              | ✅ 完整（Control Center 面板 + KPI + `EgressProof`）                                                                                                                      |
| `builtin.legacy-importer`（T3 只读导入）                  | ✅ 完整（只读扫描 + 双库 `statev2`/`usage-estimates` 延迟安全切换 + Antigravity `acpRuntime` 复制 + 导入回执检测）                                     | ✅ 完整（`legacy_scan` + 审批制 `legacy_import`，支持 `acpRuntime`）                                                  | ✅ 完整（首次空工作区自动弹窗 `LegacyMigrationStartupPrompt` + Control Center Import 共用面板 `LegacyMigrationPanel` + `relaunchApp` 一键迁移并重启 + 10 语言 i18n）      |
| `builtin.control-plane` & `HostControlService`            | ✅ 完整（`plugins.yml` 热更 + 统一审批 + 哈希链审计）                                                                                                  | ✅ 完整（9 个 `bytedock_*` 工具）                                                                                     | ✅ 完整（审批队列、插件开关/配置编辑器、实时 UI 总线与通知横幅）                                                                                                          |
| `builtin.token-optimizer`                                 | ✅ 内核、Hook 观测（`TokenOptimizerTelemetry`）与热更就绪                                                                                              | ✅ 启停/配参/`status`/`threadSummary` + AI 唤起 `xray` 标签页                                                         | ✅ 完整（底栏 TTFT/总耗时/TPS/三态诚实缓存 + Context X-Ray 账单页 + 温和防挂死 Watchdog）                                                                                 |
| `builtin.bots-core` 与 5 官方通道 + `community.napcat-qq` | ✅ 完整（`<stateDir>/bots/` 持久化、SOUL/MEMORY hooks、6 通道默认关闭、QQ/飞书/钉钉/Telegram/企微官方协议 + 回环 NapCatQQ、SecretStore、一次性配对码） | ✅ 启停（高危审批 + 禁子代理）/只读 `status` 白名单/`openGate` + AI 唤起 `bots` 标签页（密钥/导入/配对/模拟限宿主机） | ✅ 完整（Control Center **Bots & Channels** 面板、4-KPI、5 官方通道快捷引导、本机 QQ 只读一键导入、默认关闭的 Community/NapCatQQ 风控卡片、SOUL/MEMORY 与 Decision Gate） |
| 外部本地插件（`~/.bytedock/plugins/`）                    | ✅ 自动扫描、权限指纹审批与编译热重载                                                                                                                  | ✅ `scaffold_local_plugin` + `set_enabled` 审批 + `reload`                                                            | ✅ 在 Control Center 插件列表可见可管                                                                                                                                     |

---

## 五、本会话新增开发、规划方案与 OpenSpec 验证状态总账

### 5.1 本会话最新开发改动（T3 / T3 Plus 一键迁移与可选安装目录向导）

| 验证维度                                                                                                                          | 状态      | 实测记录（2026-11-29）                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------ |
| 上游缝隙台账门禁（`node scripts/check-seams.ts --base upstream-t3code-base`）                                                     | `PASS`    | 223 个变更文件对照 14 处缝隙校验通过，0 违规                                                           |
| 零遥测静态门禁（`node scripts/check-zero-telemetry.ts`）                                                                          | `PASS`    | `apps/`、`packages/`、`plugins/`、`scripts/` 全检 0 违规                                               |
| 多语言词条一致性（`node scripts/i18n-check.ts`）                                                                                  | `PASS`    | `apps/web`、`apps/mobile`、`apps/desktop` 词条与源码一致（含全部 10 语言新增迁移文案）                 |
| 静态检查与死代码（`vp lint --quiet`、`vp run knip:check`）                                                                        | `PASS`    | `vp lint --quiet`：8,058 文件 0 error（23 既有 warning）；`knip:check`：3/3 通过                       |
| 受影响包类型检查（`vp run --filter @t3tools/contracts --filter @t3tools/desktop --filter t3 --filter @t3tools/web typecheck`）    | `PASS`    | 4/4 包类型检查通过                                                                                     |
| 服务端定向单测（`LegacyT3Importer.test.ts` / `plugins.controlPlane.test.ts` / `plugins.fullControl.test.ts`）                     | `PASS`    | 3 测试文件 8/8 用例通过（验证 `~/.t3` 与 `~/.t3-plus` 探测、双库与 `acpRuntime` 导入及源目录只读隔离） |
| Web 浏览器测试（`LegacyMigrationPanel.browser.test.tsx`）                                                                         | `PASS`    | Chromium 实测 1/1 通过（自动扫描、默认全选含 `usageDb` 与 `acpRuntime`、一键导入并调用 `relaunchApp`） |
| Windows 桌面端真机全流程验收（自定义目录安装 `D:\AI Program Files\ByteDock` + 首次启动自动弹窗一键迁移双库与 ACP + 自动重启复核） | `NOT_RUN` | 已完成本地旧版清理并备妥待验安装包，待用户实机走查确认                                                 |

### 5.2 两份新规划方案登记与状态

| 规划文档                                                                                   | 主题与范围                                                                                                                                                                                  | 当前阶段                 | 代码改动与验证状态                                                                                                                                                     |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [10-remote-client-and-relay-architecture.md](./10-remote-client-and-relay-architecture.md) | 全平台轻量化远程客户端（`apps/remote` HTML/PWA ≤ 400 KB gzip + `mobile-shell/` 极薄壳）、跨端插件与按需模块、游戏化低扰动通信、极简 Go 中转（`infra/bytedock-relay`）与 Telegram 式 UI 规格 | **规划定稿，待确认开工** | `PLAN_ONLY / NOT_STARTED`：仅文档定稿，仓库零源码改动；明确过渡期原封不动保留现有 `apps/mobile` 直至新版通过真机退役 Gate                                              |
| [11-cobyte-rebrand-plan.md](./11-cobyte-rebrand-plan.md)                                   | `CoByte` 品牌定名（公网/npm/GitHub 查重）、`cobyte.didyou.eat` 主站与 `byte.didyou.eat` 301 跳转、`kaku1210/CoByte` 个人仓库决策、`ByteDock` + `T3Code` + 图标全仓影响面盘点与 4 波次路线   | **归档留存，暂不实施**   | `PLAN_ONLY / NOT_STARTED`：仓库源码与图标零改动；配套重做的 `CoByte` 视觉审核包已另行产出至仓外独立目录 `D:/Project/AgentLearn/CoByte-Assets-Review`，待审后按指令启动 |

### 5.3 活动态 OpenSpec 变更清单（暂不执行 `openspec archive`，待人工实机验收通过后统一归档）

| OpenSpec Change                                                                                  | 任务进度 | 自动化验证 | 待补人工实机验收 Gate（`NOT_RUN`）                                                                                   | 归档策略                       |
| ------------------------------------------------------------------------------------------------ | -------- | ---------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| [bytedock-ai-control-plane](../../openspec/changes/bytedock-ai-control-plane/tasks.md)           | `14/15`  | `PASS`     | `5.2`：Electron 桌面实例人工走查普通插件启停/配置热更与防火墙审批队列交互                                            | 保持活动态，人工验收通过后归档 |
| [bytedock-full-ai-control](../../openspec/changes/bytedock-full-ai-control/tasks.md)             | `9/10`   | `PASS`     | `4.3`：桌面端实测 AI 通过 MCP 操控 UI 跳转、修改设置与审批高风险宿主操作闭环                                         | 保持活动态，人工验收通过后归档 |
| [bytedock-bots-napcat-qq](../../openspec/changes/bytedock-bots-napcat-qq/tasks.md)               | `21/22`  | `PASS`     | `6.1`：本地真实 NapCatQQ OneBot v11 客户端连入回环端口实测私聊/群 `@bot` 与 `/approve`                               | 保持活动态，人工验收通过后归档 |
| [bytedock-official-bot-channels](../../openspec/changes/bytedock-official-bot-channels/tasks.md) | `20/21`  | `PASS`     | `6.1`：桌面端 **Bots & Channels** 一键导入本机 QQ 官方配置（停用 DeskCourier 后），真机实测收发与 Decision Gate 审批 | 保持活动态，人工验收通过后归档 |

---

## 六、未执行验收项与下一阶段待办

### P0 · 近期人工验收与 OpenSpec 归档（当前状态：`NOT_RUN`）

- [ ] 在真实 Windows 桌面端完成一轮综合实机走查（合并覆盖本轮一键迁移/安装向导与上述 4 个 OpenSpec 的人工 Gate）：
  - 使用支持自定义路径的 NSIS 安装向导安装至 `D:\AI Program Files\ByteDock`，验证首次启动自动弹出迁移向导并一键完成 `~/.t3-plus` 双库（`statev2.sqlite` + `usage-estimates.sqlite`）及 Antigravity ACP 复制与自动重启；
  - 在对话中实测 AI 调用 `bytedock_ui_control`（打开控制中心、跳转设置页、弹出通知横幅）、`bytedock_settings_control`（低风险直改 + 高风险触发审批）、插件启停/配置热更与防火墙审批闭环；
  - 打开 Control Center **Bots & Channels**，确认全部 6 个通道插件默认关闭，实测官方通道（如 QQ 官方机器人本机只读一键导入 + 15 分钟一次性配对码 + 真机收发与 Decision Gate `/approve`）及按需复验 NapCatQQ 回环接入；
- [ ] 上述人工实机验收项逐一确认通过后，勾选对应 `tasks.md` 并对 4 个 OpenSpec 变更统一执行 `openspec archive` 合入 `openspec/specs/`。

### P1 · 下一阶段产品化增强

- [x] **Token Optimizer & 性能可观测 UI**：常驻单行底栏 `TTFT / 总耗时 / 有效 TPS / 缓存命中率`、单步请求延迟明细（Context X-Ray 三态诚实账单）与防挂死 Watchdog 温和提醒。
- [x] **Bots Core & NapCatQQ 业务闭环 UI**：`SOUL.md` / `MEMORY.md` 编管、ByteDock 线程绑定、Bot Decision Gate、回环 OneBot v11 Webhook/回发与本地模拟面板（真实 QQ 客户端联调保持 `NOT_RUN` 人工验收项）。
- [x] **T3 / T3 Plus 一键迁移启动弹窗与 Windows 可选目录安装向导**：首次空工作区自动探测弹窗、双库 + Antigravity ACP 复制、`relaunchApp` 一键重启与 NSIS 目录选择（桌面实机验收保持 `NOT_RUN`）。
- [ ] **工作区壳升级（Dockview 自由分屏）**：以 `Dockview` 替换静态右栏承载插件与多会话自由停靠/布局预设，复用现有 `PluginDockPanelHost` 与 `bytedock_ui_control` 接口。
- [ ] **高频快捷指令**：输入框固定快捷指令（Pinned Quick Commands）。
- [ ] **全平台轻量化远程客户端与极简自建中转（规划定稿，待确认开工）**：按 [10-remote-client-and-relay-architecture.md](./10-remote-client-and-relay-architecture.md) 推进 `infra/bytedock-relay` + `plugins/plugin-remote-gateway` + `apps/remote`；过渡期完整保留现有 `apps/mobile`。
- [ ] **CoByte 品牌更名与全量去 T3 化（归档留存，暂不实施）**：按 [11-cobyte-rebrand-plan.md](./11-cobyte-rebrand-plan.md) 分 4 波次推进，启动前需先确认内部源码脱钩粒度与仓外视觉资产审核定稿。

### P2 · 长期生态与上游演进

- [ ] **Upstream Radar 定时巡检与 `upstream-ledger.jsonl`**：对接 `pingdotgg/t3code` 上游 PR 自动分诊与按需 cherry-pick。
- [ ] **动态 Provider 插件化与原生算力舱**：扩展第三方 Provider 模板及独立可插拔算力舱模块。
