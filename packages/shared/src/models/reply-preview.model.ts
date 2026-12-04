import type {Author} from "./author.model";

export interface ReplyPreview {
    id: string;
    text: string;
    author: Pick<Author, 'id' | 'name'>
}