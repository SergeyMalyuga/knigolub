import { BookState } from './book.state';
import { UserState } from './user.state';
import { FavoriteBookState } from './favorite-book.state';
import { ClubReviewState } from './club-review.state';
import { MessageState } from './message.state';
import { OnlineUserState } from './online-user.state';
import { BookReviewState } from './book-review.state';

export interface AppState {
  book: BookState;
  user: UserState;
  favoriteBook: FavoriteBookState;
  clubReview: ClubReviewState;
  message: MessageState;
  onlineUsers: OnlineUserState;
  bookReview: BookReviewState;
}
