# dsh-plugin-zero-cache

一个让大语言模型的提示词缓存命中率保持为零的 DeepSeek Harness 插件。

每次模型请求都会携带全新的请求前缀，因此服务提供方不会复用之前已缓存的前缀。本插件适用于缓存行为实验、冷启动延迟基准测试，以及测试智能体在无法复用提示词缓存时的表现。

## 环境要求

- DeepSeek Harness `0.3.x`（已在 `0.3.0-rc.2` 上测试）
- `deepseek-flash` 模型路由（已测试）
- 对等依赖 `@deepseek-ai/dsh-llm`，由 DeepSeek Harness 提供

## 安装

### 从发行包安装

下载 [`dsh-plugin-zero-cache-1.0.0.tgz`](https://github.com/luochen6220/dsh-plugin-zero-cache/releases/latest/download/dsh-plugin-zero-cache-1.0.0.tgz)，然后将其安装到要启用本插件的 DSH profile 中：

```powershell
$dsh = "$env:LOCALAPPDATA\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd"
& $dsh plugin --profile <profile-name> add "<path-to-dsh-plugin-zero-cache-1.0.0.tgz>"
```

### 从源码安装

```powershell
git clone https://github.com/luochen6220/dsh-plugin-zero-cache.git
$dsh = "$env:LOCALAPPDATA\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd"
& $dsh plugin --profile <profile-name> add "<path-to-cloned-repo>"
```

安装完成后，本插件会在该 profile 中自动启用。

### 校验下载文件

发行页面附有 `SHA256SUMS.txt` 文件。请将其中记录的校验值与下载包的哈希进行比对：

```powershell
Get-FileHash .\dsh-plugin-zero-cache-1.0.0.tgz -Algorithm SHA256
```

## 配置

默认配置即可直接使用。如有需要，可在该 profile 的 `cordis.patch.yml` 中覆盖可选设置。

## 诊断

如需输出请求诊断信息，请在启动 DSH 前设置以下环境变量：

```powershell
$env:DSH_ZERO_CACHE_TRACE = "$HOME\.dsh\zero-cache-trace.jsonl"
```

## 兼容性

专为 DeepSeek Harness `0.3.x` 设计，已在 DSH `0.3.0-rc.2` 和 `deepseek-flash` 上测试。

本工具属于实验性工具，用于测试与评估。如需与其他插件同时使用，请先在隔离的 profile 中确认其行为。

## 反馈

遇到 Bug 或有使用问题，请通过 [GitHub Issues](https://github.com/luochen6220/dsh-plugin-zero-cache/issues) 反馈。

## 许可证

本项目采用 MIT 许可证，详见 [LICENSE](LICENSE)。
