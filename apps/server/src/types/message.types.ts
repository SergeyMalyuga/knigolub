import type { Prisma } from "../../generated/prisma/client";

export type MessageWithUser = Prisma.MessageGetPayload<{
  select: {
    id: true;
    text: true;
    createdAt: true;
    user: {
      select: {
        id: true;
        username: true;
        avatarUrl: true;
      };
    };
    mentions: {
      select: {
        id: true;
        userId: true;
        tag: true;
      };
    };
  };
}>;
