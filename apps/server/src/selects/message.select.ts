import type {Prisma} from '../../generated/prisma/client'

export const MESSAGE_SELECT = {
    id: true,
    text: true,
    createdAt: true,
    replyTo: {
       select: {
           id: true,
           text: true,
           user: {
               select: {
                   id: true,
                   username: true
               }
           }
       }
    },
    user: {
        select: {
            id: true,
            username: true,
            avatarUrl: true,
        },
    },
    mentions: {
        select: {
            id: true,
            userId: true,
            tag: true,
        },
    },
} satisfies Prisma.MessageSelect