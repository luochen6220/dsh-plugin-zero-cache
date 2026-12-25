# 更新日志

本文档记录本项目的所有重要变更。

## [1.0.1] - 2026-12-25

### 变更

- 默认发行版切换为优化版实现，保留更简洁的请求前缀改写与三层 guard。
- 适配 DeepSeek Harness `0.3.0-rc.5`，对等依赖更新为 `@deepseek-ai/dsh-llm: ^0.3.0-rc.5`。
- trace 诊断新增 `systemKind`、`messageRoles`、`beforeChars`、`afterChars`，准确统计多条前导 system 消息的清洗前后字数。
- 旧的 v1.0.0 屎山版保留在 `v1.0.0` tag 与 release 中作为彩蛋。

## [1.0.0] - 2026-12-17

### 新增

- `dsh-plugin-zero-cache` 的首个公开版本，面向 DeepSeek Harness 发布。
- 在每次模型调用时发送全新的请求前缀，使服务提供方的提示词缓存命中数保持为零。
- 支持 DSH `0.3.0-rc.2` 与 `deepseek-flash` 路由。
- 支持通过 `DSH_ZERO_CACHE_TRACE` 输出可选的 JSONL 诊断信息。
