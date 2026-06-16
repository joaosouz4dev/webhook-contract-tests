import { z } from "zod";

const metadataSchema = z.object({
  display_phone_number: z.string(),
  phone_number_id: z.string(),
});

const messageSchema = z.object({
  from: z.string(),
  id: z.string(),
  timestamp: z.string(),
  type: z.string(),
});

const valueSchema = z.object({
  messaging_product: z.literal("whatsapp"),
  metadata: metadataSchema,
  messages: z.array(messageSchema).optional(),
});

const changeSchema = z.object({
  value: valueSchema,
});

const entrySchema = z.object({
  id: z.string(),
  changes: z.array(changeSchema),
});

export const whatsappWebhookSchema = z.object({
  object: z.literal("whatsapp_business_account"),
  entry: z.array(entrySchema),
});
