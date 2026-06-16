import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { validateWebhook } from "../src/validate.js";

const validPayload = JSON.parse(
  readFileSync(
    fileURLToPath(new URL("./fixtures/valid-webhook.json", import.meta.url)),
    "utf8",
  ),
);

test("payload valido de webhook do WhatsApp passa na validacao", () => {
  const result = validateWebhook(validPayload);

  assert.equal(result.ok, true);
  assert.deepEqual(result.errors, []);
});

test("payload sem o campo object falha na validacao", () => {
  const invalidPayload = {
    entry: [
      {
        id: "102290129340398",
        changes: [
          {
            value: {
              messaging_product: "whatsapp",
              metadata: {
                display_phone_number: "15550551234",
                phone_number_id: "106540352242922",
              },
            },
          },
        ],
      },
    ],
  };

  const result = validateWebhook(invalidPayload);

  assert.equal(result.ok, false);
  assert.ok(result.errors.length > 0);
});

test("payload com messaging_product errado falha na validacao", () => {
  const invalidPayload = {
    object: "whatsapp_business_account",
    entry: [
      {
        id: "102290129340398",
        changes: [
          {
            value: {
              messaging_product: "instagram",
              metadata: {
                display_phone_number: "15550551234",
                phone_number_id: "106540352242922",
              },
            },
          },
        ],
      },
    ],
  };

  const result = validateWebhook(invalidPayload);

  assert.equal(result.ok, false);
  assert.ok(result.errors.length > 0);
});
