import { whatsappWebhookSchema } from "./schemas.js";

/**
 * Valida um payload de webhook do WhatsApp Cloud API contra o schema.
 *
 * @param {unknown} payload - O corpo recebido do webhook.
 * @returns {{ ok: boolean, errors: import("zod").ZodIssue[] }}
 */
export function validateWebhook(payload) {
  const result = whatsappWebhookSchema.safeParse(payload);

  if (result.success) {
    return { ok: true, errors: [] };
  }

  return { ok: false, errors: result.error.issues };
}
