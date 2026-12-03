import type {NewMention} from "@knigolub/shared";

export interface UpdateMessageInput {
    userId: string;
    messageId: string;
    text: string;
    mentions: NewMention[];
}