import { createAction, props } from '@ngrx/store';
import { DeleteMessageResponse, ErrorResponse, Message, NewMention } from '@knigolub/shared';
import { UpdateMessageInput } from '../../../core/types/update-message-input.type';

export const createMessage = createAction(
  '[Chat Component] Create Message',
  props<{ text: string; mentions: NewMention[]; replyToId: string | undefined }>(),
);
export const createMessageSuccess = createAction(
  '[Message Effects] Create Message Success',
  props<{ message: Message }>(),
);
export const createMessageFailure = createAction(
  '[Message Effects] Create Message Failure',
  props<{ error: ErrorResponse }>(),
);

export const loadMessages = createAction('[Chat Component] Load Messages');
export const loadMessagesSuccess = createAction(
  '[Message Effects] Load Messages Success',
  props<{ messages: Message[] }>(),
);
export const loadMessagesFailure = createAction(
  '[Message Effects] Load Messages Failure',
  props<{ error: ErrorResponse }>(),
);

export const updateMessage = createAction(
  '[Chat Component] Update Message',
  props<{ messageId: string; input: UpdateMessageInput }>(),
);
export const updateMessageSuccess = createAction(
  '[Chat Component] Update Message Success',
  props<{ message: Message }>(),
);
export const updateMessageFailure = createAction(
  '[Chat Component] Update Message Failure',
  props<{ error: ErrorResponse }>(),
);

export const deleteMessage = createAction(
  '[Chat Component] Delete Message',
  props<{ messageId: string }>(),
);
export const deleteMessageSuccess = createAction(
  '[Chat Component] Delete Message Success',
  props<{ response: DeleteMessageResponse }>(),
);
export const deleteMessageFailure = createAction(
  '[Chat Component] Delete Message Failure',
  props<{ error: ErrorResponse }>(),
);

export const resetMessageStatus = createAction('[Message] Reset Message Status');
