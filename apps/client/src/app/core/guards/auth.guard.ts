import { CanActivateFn, GuardResult, MaybeAsync, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '../models/app.state';

import { catchError, first, map, of, timeout } from 'rxjs';
import { selectAuthStatus } from '../../store/user/selectors/user.selectors';
import { AppRoute, AUTH_GUARD_TIMEOUT, AuthStatus } from '../constants/const';

export const authGuard: CanActivateFn = (_route, state): MaybeAsync<GuardResult> => {
  const router = inject(Router);
  const store = inject(Store<AppState>);
  const toLogin = router.createUrlTree([AppRoute.LOGIN], { queryParams: { returnUrl: state.url } });

  return store.select(selectAuthStatus).pipe(
    first((authStatus) => authStatus !== AuthStatus.UNKNOWN),
    map((authStatus) => (authStatus === AuthStatus.AUTH ? true : toLogin)),
    timeout(AUTH_GUARD_TIMEOUT),
    catchError((error) => {
      console.error('authGuard: статус авторизации не разрешился за таймаут', error);
      return of(toLogin);
    }),
  );
};
