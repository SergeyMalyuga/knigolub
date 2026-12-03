import type { MessageWithUser } from "../types/message.types";
import type { Message } from "@knigolub/shared";
import {getAbsoluteAvatarUrl} from "../utils/url.utils";

export function mapPrismaToMessage(message: MessageWithUser): Message {
  return {
    id: message.id,
    text: message.text,
    createdAt: message.createdAt,
    author: {
      id: message.user.id,
      name: message.user.username,
      avatarUrl: getAbsoluteAvatarUrl(message.user.avatarUrl),
    },
    mentions: message.mentions,
  };
}
