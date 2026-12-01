import type {ChatStatus} from "../types/chat-status.type.js";

export interface OnlineUser {
    id: string;
    name: string;
    avatarUrl: string;
    onlineSince: string;
    awaySince: null | string;
    chatStatus: ChatStatus
}
