import type { User } from "@knigolub/shared/src/models/user.model";
import { CHAT_STATUS_CONFIG, isChatStatus } from "@knigolub/shared";
import type { PrismaUser } from "../types/user.types";

export function mapPrismaUserToUser(user: PrismaUser): User {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    avatarUrl: user?.avatarUrl || null,
    registrationAt: user.createdAt,
    firstName: user.firstName,
    lastName: user.lastName,
    bio: user.bio,
    birthday: user.birthday,
    lastReadMessage: user.lastReadMessage
      ? {
          id: user.lastReadMessage.id,
          createdAt: user.lastReadMessage.createdAt,
        }
      : null,
    chatStatus: isChatStatus(user.chatStatus)
      ? user.chatStatus
      : CHAT_STATUS_CONFIG.OFFLINE.value,
  };
}
