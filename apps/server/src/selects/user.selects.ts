import type {Prisma} from "../../generated/prisma/client";

export const USER_SELECT = {
    id: true,
    username: true,
    email: true,
    avatarUrl: true,
    createdAt: true,
    firstName: true,
    lastName: true,
    password: true,
    bio: true,
    birthday: true,
    chatStatus: true,
    lastReadMessage: {
        select: {
            id: true,
            createdAt: true,
        }
    },

} satisfies Prisma.UserSelect