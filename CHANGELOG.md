# Changelog

## 0.2.0 - 2026-12-25

- Added Google Gemini Native surface (`POST /v1beta/models/{model}:generateContent` and `POST /v1beta/models/{model}:streamGenerateContent?alt=sse`) plus `geminiKeyAuth` (`x-goog-api-key`) security scheme.
- Added `GET /v1/models/{model}` (`?view=compact`) and expanded the four-layer public catalog API: `/api/public/models/{slug}`, `/api/public/pricing`, `/api/public/models/{slug}/pricing`, `/api/public/models/health`, `/api/public/models/{slug}/health`, and `/api/public/service-modes`.
- Added all four protocol error envelopes (`HostlinkuErrorEnvelope`, `AnthropicErrorEnvelope`, `OpenAIResponsesErrorEnvelope`, `GeminiErrorEnvelope`).
- Removed retired Economy mode references and updated active model examples (`gpt-6-3-astra`, `claude-haiku-5-5`, `gemini-4-hydrogen`, `deepseek-v4-1-flash`) and Console URL (`console.hostlinku.cloud`).
- Reorganized Postman collection v2.1.0 into two folders (`Gateway Wire Protocols` and `Public Catalog (No Auth)`) with 15 requests and strengthened `scripts/validate-specs.mjs`.

## 0.1.0 - 2026-11-18

- Initial release.
- OpenAPI 3.1.0 specification (`openapi.json`) covering `GET /v1/models`, `POST /v1/chat/completions`, `POST /v1/messages`, `POST /v1/messages/count_tokens`, `POST /v1/responses`, and `GET /api/public/models`.
- Postman Collection v2.1.0 (`postman/hostlinku-api.postman_collection.json`) pre-configured with `baseUrl` and `apiKey` variables across all 6 endpoints.
- Zero-dependency validator script (`scripts/validate-specs.mjs`) and CI workflow.
- Multilingual README (`en`, `id`, `ja`, `zh-CN`).
