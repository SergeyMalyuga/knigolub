import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';
import { appReducer } from './store/app/app.reducer';
import { BookEffects } from './store/book/effects/book.effects';
import { UserEffects } from './store/user/effects/user.effects';
import { FavoriteBookEffects } from './store/favorite/effects/favorite-book.effects';
import { MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { ClubReviewEffects } from './store/club-review/effects/club-review.effects';
import { MessageEffects } from './store/message/effects/message.effects';
import { MessageSocketEffects } from './store/message-socket/effects/message-socket.effects';
import { OnlineUserSocketEffects } from './store/user-online-socket/online-user-socket.effects';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { BookReviewEffects } from './store/book-review/effects/book-review.effects';
import {BookReviewSocketEffects} from './store/book-review-socket/book-review-socket.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled',
      }),
    ),
    provideStore(appReducer),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideEffects(
      BookEffects,
      UserEffects,
      FavoriteBookEffects,
      ClubReviewEffects,
      MessageEffects,
      MessageSocketEffects,
      OnlineUserSocketEffects,
      BookReviewEffects,
      BookReviewSocketEffects
    ),
    provideNativeDateAdapter(),
    { provide: MAT_DATE_LOCALE, useValue: 'ru-RU' },
  ],
};
