import type { NewMention } from "@knigolub/shared";

export interface CreateMessageInput {
  userId: string;
  text: string;
  mentions: NewMention[];
  replyToId?: string;
}
