import {createSelector} from '@ngrx/store';
import {selectMessages} from '../../message/selectors/message.selectors';
import {selectLastReadMessage, selectUserId} from '../../user/selectors/user.selectors';

export const selectUnreadMessages = createSelector(
  selectMessages,
  selectLastReadMessage,
  selectUserId,
  (messages, lastReadMessage, userId) => {
    const index = messages.findIndex((m) => m.id === lastReadMessage?.id);
    if (index > -1) {
      return messages
        .slice(index + 1)
        .filter((m) => m.author.id !== userId);
    }
    return [];
  }
);

export const selectUnreadMessagesTotal = createSelector(
  selectUnreadMessages,
  state => state.length
)
