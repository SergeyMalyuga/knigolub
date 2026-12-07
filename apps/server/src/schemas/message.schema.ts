import {z} from "zod";

export const createMessageSchema = z.object({
    text: z.string(),
    mentions: z.array(
        z.object({userId: z.string(), tag: z.string().startsWith("@")}),
    ),
    replyToId: z.string().optional(),
});

const messageIdRule = z.string().min(1);

export const updateMessageSchema = z.object({id: messageIdRule});
export const deleteMessageSchema = z.object({id: messageIdRule});
