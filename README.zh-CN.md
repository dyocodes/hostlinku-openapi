# Hostlinku OpenAPI 3.1 与 Postman 集合

[![CI](https://github.com/dyocodes/hostlinku-openapi/actions/workflows/ci.yml/badge.svg)](https://github.com/dyocodes/hostlinku-openapi/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[English](README.md) | [Bahasa Indonesia](README.id.md) | [日本語](README.ja.md) | **简体中文**

面向 [Hostlinku](https://hostlinku.com) AI 网关的 **OpenAPI 3.1.0** 规范与 **Postman Collection v2.1.0**，完整覆盖**四种线协议**和**四层公开目录 API**（共 15 个端点）。

## 内容概览

- [`openapi.json`](openapi.json) — 包含 `bearerAuth`、`anthropicKeyAuth`、`geminiKeyAuth` 认证方案、四种协议错误响应结构以及 **Dedicated** / **Performance** 层级定义的 OpenAPI 3.1.0 规范。
- [`postman/hostlinku-api.postman_collection.json`](postman/hostlinku-api.postman_collection.json) — 分为 **Gateway Wire Protocols**（8 个请求）与 **Public Catalog (No Auth)**（7 个请求）两个目录。
- [`scripts/validate-specs.mjs`](scripts/validate-specs.mjs) — 零依赖校验脚本。

## 本地校验

```bash
node scripts/validate-specs.mjs
```

前往 [Hostlinku Console](https://console.hostlinku.cloud/api-keys/) 创建 API Key。单个 API Key 即可访问所有启用的 **Dedicated** 与 **Performance** 模型，系统会按模型自动路由。

## 相关链接

- 文档：<https://docs.hostlinku.com/api-reference>
- API 示例：<https://github.com/dyocodes/hostlinku-api-examples>

## 许可证

[MIT](LICENSE)
