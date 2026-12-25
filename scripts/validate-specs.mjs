#!/usr/bin/env node
// Validates openapi.json and postman/hostlinku-api.postman_collection.json (zero dependencies).
import fs from "node:fs";

const openapiText = fs.readFileSync("openapi.json", "utf8");
const postmanText = fs.readFileSync("postman/hostlinku-api.postman_collection.json", "utf8");
const openapi = JSON.parse(openapiText);
const collection = JSON.parse(postmanText);

if (!String(openapi.openapi || "").startsWith("3.1")) {
  throw new Error(`Expected OpenAPI 3.1.x, got ${openapi.openapi}`);
}

const requiredSchemes = ["bearerAuth", "anthropicKeyAuth", "geminiKeyAuth"];
for (const s of requiredSchemes) {
  if (!openapi.components?.securitySchemes?.[s]) {
    throw new Error(`Missing security scheme: ${s}`);
  }
}

const requiredSchemas = [
  "ServiceMode",
  "HostlinkuErrorEnvelope",
  "AnthropicErrorEnvelope",
  "OpenAIResponsesErrorEnvelope",
  "GeminiErrorEnvelope",
];
for (const s of requiredSchemas) {
  if (!openapi.components?.schemas?.[s]) {
    throw new Error(`Missing schema: ${s}`);
  }
}

const requiredPaths = [
  "/v1/models",
  "/v1/models/{model}",
  "/v1/chat/completions",
  "/v1/messages",
  "/v1/messages/count_tokens",
  "/v1/responses",
  "/v1beta/models/{model}:generateContent",
  "/v1beta/models/{model}:streamGenerateContent",
  "/api/public/models",
  "/api/public/models/{slug}",
  "/api/public/pricing",
  "/api/public/models/{slug}/pricing",
  "/api/public/models/health",
  "/api/public/models/{slug}/health",
  "/api/public/service-modes",
];
for (const p of requiredPaths) {
  if (!openapi.paths?.[p]) {
    throw new Error(`Missing required OpenAPI path: ${p}`);
  }
}

const retiredTokens = ["gpt-5-5", "claude-haiku-4-5", "claude-sonnet-4-6", "claude-opus-4-6", "console.hostlinku.com"];
for (const token of retiredTokens) {
  if (openapiText.includes(token)) throw new Error(`openapi.json still references retired token: ${token}`);
  if (postmanText.includes(token)) throw new Error(`Postman collection still references retired token: ${token}`);
}

const modeEnum = openapi.components.schemas.ServiceMode?.enum ?? [];
if (!modeEnum.includes("performance") || !modeEnum.includes("dedicated") || modeEnum.includes("economy")) {
  throw new Error(`Unexpected ServiceMode enum: ${JSON.stringify(modeEnum)}`);
}

if (!String(collection.info?.schema || "").includes("v2.1.0")) {
  throw new Error(`Expected Postman v2.1.0 schema, got ${collection.info?.schema}`);
}

function countRequests(items) {
  let count = 0;
  for (const item of items ?? []) {
    if (Array.isArray(item.item)) count += countRequests(item.item);
    else if (item.request) count += 1;
  }
  return count;
}

const requestCount = countRequests(collection.item);
if (requestCount !== requiredPaths.length) {
  throw new Error(`Expected ${requiredPaths.length} requests in Postman collection, got ${requestCount}`);
}

console.log(`openapi.json OK (${Object.keys(openapi.paths).length} paths, ${requiredSchemes.length} security schemes, ${requiredSchemas.length} core schemas)`);
console.log(`Postman collection OK (${requestCount} requests)`);
