# Hostlinku OpenAPI 3.1 & Postman コレクション

[![CI](https://github.com/dyocodes/hostlinku-openapi/actions/workflows/ci.yml/badge.svg)](https://github.com/dyocodes/hostlinku-openapi/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[English](README.md) | [Bahasa Indonesia](README.id.md) | **日本語** | [简体中文](README.zh-CN.md)

[Hostlinku](https://hostlinku.com) AI ゲートウェイ向けの **OpenAPI 3.1.0** 仕様と **Postman Collection v2.1.0** です。**4 つのワイヤプロトコル**と**4 層の公開カタログ API**（合計 15 エンドポイント）を網羅しています。

## 収録内容

- [`openapi.json`](openapi.json) — 認証方式（`bearerAuth` / `anthropicKeyAuth` / `geminiKeyAuth`）、4 種類のエラーエンベロープ、**Dedicated** / **Performance** ティア定義を含む OpenAPI 3.1.0 仕様。
- [`postman/hostlinku-api.postman_collection.json`](postman/hostlinku-api.postman_collection.json) — **Gateway Wire Protocols**（8 件）と **Public Catalog (No Auth)**（7 件）に分かれたコレクション。
- [`scripts/validate-specs.mjs`](scripts/validate-specs.mjs) — 依存関係ゼロの検証スクリプト。

## ローカル検証

```bash
node scripts/validate-specs.mjs
```

API キーは [Hostlinku Console](https://console.hostlinku.cloud/api-keys/) で作成できます。1 つのキーですべてのアクティブな **Dedicated** / **Performance** モデルを利用でき、ルーティングはモデルごとに自動選択されます。

## 関連リンク

- ドキュメント: <https://docs.hostlinku.com/api-reference>
- API サンプル: <https://github.com/dyocodes/hostlinku-api-examples>

## ライセンス

[MIT](LICENSE)
