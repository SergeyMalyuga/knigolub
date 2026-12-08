import type { DeleteResponse } from "./delete-response.type";

export interface DeleteMessageResponse extends DeleteResponse {
  authorId: string;
}
