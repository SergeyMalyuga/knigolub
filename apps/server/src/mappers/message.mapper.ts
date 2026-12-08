import type {MessageWithUser} from "../types/message.types";
import type {Message} from "@knigolub/shared";
import {getAbsoluteAvatarUrl} from "../utils/url.utils";

export function mapPrismaToMessage(message: MessageWithUser): Message {
    return {
        id: message.id,
        text: message.text,
        createdAt: message.createdAt,
        updatedAt: message.updatedAt,
        deletedAt: message.deletedAt,
        replyTo: message.replyTo
            ? {
                id: message.replyTo.id,
                text: message.replyTo.text,
                author: {
                    id: message.replyTo.user.id,
                    name: message.replyTo.user.username,
                },
            }
            : null,
        author: {
            id: message.user.id,
            name: message.user.username,
            avatarUrl: getAbsoluteAvatarUrl(message.user.avatarUrl),
        },
        mentions: message.mentions,
    };
}
