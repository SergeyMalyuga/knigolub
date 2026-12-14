import {ChatStatus} from "../types/chat-status.type";
import {ReadMessage} from "../types/read-message.type";

export interface User {
    id: string;
    email: string;
    username: string;
    firstName: string | null;
    lastName: string | null;
    bio: string | null;
    birthday: Date | null;
    avatarUrl: string | null;
    registrationAt: Date;
    chatStatus: ChatStatus;
    lastReadMessage: ReadMessage | null;
    reviews?: number; //TODO убрать из модели
}
