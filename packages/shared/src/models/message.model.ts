import type { Author } from "./author.model.js";
import type { Mention } from "./mention.model";
import type { ReplyPreview } from "./reply-preview.model";

export interface Message {
  id: string;
  text: string;
  createdAt: Date;
  updatedAt: Date;
  author: Author;
  mentions: Mention[];
  replyTo: ReplyPreview | null;
}
