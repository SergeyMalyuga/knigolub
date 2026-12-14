import type { Prisma } from "../../generated/prisma/client";
import type { USER_SELECT } from "../selects/user.selects";

export type PrismaOnlineUser = Prisma.UserGetPayload<{
  select: {
    id: true;
    username: true;
    avatarUrl: true;
    chatStatus: true;
  };
}>;

export type PrismaUser = Prisma.UserGetPayload<{
  select: typeof USER_SELECT;
}>;
