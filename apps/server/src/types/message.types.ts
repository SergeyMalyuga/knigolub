import type { Prisma } from "../../generated/prisma/client";
import type { MESSAGE_SELECT } from "../selects/message.select";

export type MessageWithUser = Prisma.MessageGetPayload<{
  select: typeof MESSAGE_SELECT;
}>;
