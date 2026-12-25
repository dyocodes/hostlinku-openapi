# Hostlinku OpenAPI 3.1 & Postman Collection

[![CI](https://github.com/dyocodes/hostlinku-openapi/actions/workflows/ci.yml/badge.svg)](https://github.com/dyocodes/hostlinku-openapi/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**English** | [Bahasa Indonesia](README.id.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

Machine-readable **OpenAPI 3.1.0** specification and **Postman Collection v2.1.0** for the [Hostlinku](https://hostlinku.com) AI Gateway across all **four wire protocols** and the **four-layer public catalog API** (15 endpoints total).

## What is included

- [`openapi.json`](openapi.json) — OpenAPI 3.1.0 spec with security schemes (`bearerAuth`, `anthropicKeyAuth`, `geminiKeyAuth`), four protocol error envelopes, and active **Dedicated** / **Performance** tier schemas.
- [`postman/hostlinku-api.postman_collection.json`](postman/hostlinku-api.postman_collection.json) — Import-ready collection split into **Gateway Wire Protocols** (8 requests) and **Public Catalog (No Auth)** (7 requests).
- [`scripts/validate-specs.mjs`](scripts/validate-specs.mjs) — Zero-dependency validator checking paths, schemas, security schemes, retired tokens, and Postman parity.

## Endpoint summary

| Area | Endpoint | Auth | Notes |
|---|---|---|---|
| Models | `GET /v1/models` | Bearer / `x-api-key` | All active Dedicated & Performance models (`?view=compact`) |
| Models | `GET /v1/models/{model}` | Bearer / `x-api-key` | Single callable model metadata and USD pricing |
| OpenAI Chat | `POST /v1/chat/completions` | Bearer | SSE streaming, `hostlinku` cost block, `422` validation |
| Anthropic | `POST /v1/messages` | `x-api-key` / Bearer | Claude Code, prompt caching, `400` validation |
| Anthropic | `POST /v1/messages/count_tokens` | `x-api-key` / Bearer | Free token estimation (no balance deduction) |
| Responses | `POST /v1/responses` | Bearer | Stateless; send full context in `input` |
| Gemini Native | `POST /v1beta/models/{model}:generateContent` | `x-goog-api-key` / `x-api-key` / Bearer | Google Gemini JSON envelope |
| Gemini Native | `POST /v1beta/models/{model}:streamGenerateContent?alt=sse` | `x-goog-api-key` / `x-api-key` / Bearer | SSE JSON chunks (no `[DONE]` marker) |
| Public Catalog | `GET /api/public/models` & `/{slug}` | None | Technical identity, limits, protocols |
| Public Pricing | `GET /api/public/pricing` & `/models/{slug}/pricing` | None | Live USD pricing per 1M tokens & tiers |
| Public Health | `GET /api/public/models/health` & `/{slug}/health` | None | 30-day observed uptime and output TPS |
| Public Tiers | `GET /api/public/service-modes` | None | Active `performance` & `dedicated` summaries |

## Validate locally

```bash
node scripts/validate-specs.mjs
```

Create an API key in the [Hostlinku Console](https://console.hostlinku.cloud/api-keys/). One key accesses all active models; each model routes automatically to its **Dedicated** or **Performance** tier.

## Related repos

- API examples (4 protocols): <https://github.com/dyocodes/hostlinku-api-examples>
- Budget & cost simulator: <https://github.com/dyocodes/hostlinku-cost-calculator>
- Latency & TPS benchmark: <https://github.com/dyocodes/hostlinku-gateway-benchmark>
- Docs: <https://docs.hostlinku.com/api-reference>

## License

[MIT](LICENSE)
