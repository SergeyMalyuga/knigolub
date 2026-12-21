import { z } from "zod";

export const getBookByIdParamSchema = z.object({
  id: z.string(),
});
