# 更新日志

本文档记录本项目的所有重要变更。

## [1.0.0] - 2026-12-17

### 新增

- `dsh-plugin-zero-cache` 的首个公开版本，面向 DeepSeek Harness 发布。
- 在每次模型调用时发送全新的请求前缀，使服务提供方的提示词缓存命中数保持为零。
- 支持 DSH `0.3.0-rc.2` 与 `deepseek-flash` 路由。
- 支持通过 `DSH_ZERO_CACHE_TRACE` 输出可选的 JSONL 诊断信息。
