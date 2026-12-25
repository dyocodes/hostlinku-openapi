# Hostlinku OpenAPI 3.1 & Koleksi Postman

[![CI](https://github.com/dyocodes/hostlinku-openapi/actions/workflows/ci.yml/badge.svg)](https://github.com/dyocodes/hostlinku-openapi/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[English](README.md) | **Bahasa Indonesia** | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

Spesifikasi **OpenAPI 3.1.0** dan **Postman Collection v2.1.0** untuk gateway AI [Hostlinku](https://hostlinku.com), mencakup **empat protokol wire** dan **katalog publik 4-lapisan** (total 15 endpoint).

## Isi repositori

- [`openapi.json`](openapi.json) — Spesifikasi OpenAPI 3.1.0 dengan skema keamanan (`bearerAuth`, `anthropicKeyAuth`, `geminiKeyAuth`), 4 format amplop error protokol, serta tier aktif **Dedicated** dan **Performance**.
- [`postman/hostlinku-api.postman_collection.json`](postman/hostlinku-api.postman_collection.json) — Koleksi siap impor dalam 2 folder: **Gateway Wire Protocols** (8 request) dan **Public Catalog (No Auth)** (7 request).
- [`scripts/validate-specs.mjs`](scripts/validate-specs.mjs) — Validator tanpa dependensi untuk path, skema, autentikasi, token lama, dan kesesuaian koleksi Postman.

## Ringkasan endpoint

- **Model gateway:** `GET /v1/models`, `GET /v1/models/{model}` (`?view=compact`)
- **OpenAI Chat Completions:** `POST /v1/chat/completions` (`422` untuk validasi)
- **Anthropic Messages:** `POST /v1/messages`, `POST /v1/messages/count_tokens` (gratis)
- **OpenAI Responses:** `POST /v1/responses` (stateless)
- **Google Gemini Native:** `POST /v1beta/models/{model}:generateContent`, `POST /v1beta/models/{model}:streamGenerateContent?alt=sse`
- **Katalog publik tanpa auth:** `/api/public/models`, `/api/public/models/{slug}`, `/api/public/pricing`, `/api/public/models/{slug}/pricing`, `/api/public/models/health`, `/api/public/models/{slug}/health`, `/api/public/service-modes`

## Validasi lokal

```bash
node scripts/validate-specs.mjs
```

Buat API key di [Hostlinku Console](https://console.hostlinku.cloud/api-keys/). Satu API key mengakses semua model aktif; setiap model otomatis dirutekan ke tier **Dedicated** atau **Performance**.

## Lisensi

[MIT](LICENSE)
