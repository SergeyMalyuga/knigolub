export enum UserErrorField {
  USERNAME = "username",
  EMAIL = "email",
  PASSWORD = "password",
}

export const CHAT_STATUS_CONFIG = {
  OFFLINE: { value: "offline", label: "Оффлайн" },
  ONLINE: { value: "online", label: "Онлайн" },
  AWAY: { value: "away", label: "Отошёл" },
} as const;

export const SOCKET_CLIENT_EVENTS = {
  JOIN_CHAT: "client:join_chat",
  LEAVE_CHAT: "client:leave_chat",
  JOIN_BOOK: "client:join_book",
  LEAVE_BOOK: "client:leave_book",
  SEND_MESSAGE: "client:send_message",
} as const;

export const SOCKET_SERVER_EVENTS = {
  NEW_MESSAGE: "server:new_message",
  UPDATE_MESSAGE: "server:update_message",
  DELETE_MESSAGE: "server:delete_message",
  ERROR: "server:error",
  PRESENCE_SNAPSHOT: "server:presence_snapshot",
  PRESENCE_ONLINE: "server:presence_online",
  PRESENCE_OFFLINE: "server:presence_offline",
  NEW_BOOK_REVIEW: "server:new_book_review",
  UPDATE_BOOK_REVIEW: "server:update_book_review",
} as const;
