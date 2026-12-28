import { CategoryKey } from '../types/category-key';
import { ViewKey } from '../types/view-key';
import { PaginationMeta } from '@knigolub/shared';

export enum AppRoute {
  MAIN = '',
  LOGIN = 'login',
  PROFILE = 'profile',
  FAVORITES = 'favorites',
  BOOK = 'books',
}

export enum APIRoute {
  USER_REGISTER = 'users/register',
  USER_LOGIN = 'users/login',
  USER_AVATAR = 'users/avatar',
  USER_LAST_READ_MESSAGE = 'users/me/last-read-message',
  USER_CHAT_STATUS = 'users/me/chat-status',
  PROFILE = 'users/profile',
  FAVORITES_TOGGLE = 'favorites/toggle',
  FAVORITES = 'favorites',
  CLUB_REVIEWS = 'club-reviews',
  CLUB_REVIEWS_USER = 'club-reviews/user',
  MESSAGES = 'messages',
  BOOK_REVIEWS = 'book-reviews',
}

export const BASE_URL = 'http://localhost:3000';

export enum Section {
  MAIN = 'main',
  CATALOG = 'catalog',
  COLLECTION = 'collection',
  COMMUNITY = 'community',
  REVIEWS = 'reviews',
  SUBSCRIBE = 'subscribe',
}

export const BREAKPOINTS = {
  TABLET: '(max-width: 980px)',
  MOBILE: '(max-width: 855px)',
  UPDATE_ACCORDION: '(max-width: 767px)',
  MINI_MOBILE: '(max-width: 680px)',
} as const;

export enum CategoryType {
  ALL = 'all',
  PROSE = 'prose',
  NON_FICTION = 'non‑fiction',
  FANTASTIC = 'fantastic',
  DETECTIVES = 'detectives',
  CLASSIC = 'classic',
  POETRY = 'poetry',
  CHILDREN = 'children',
}

export const CATEGORY_LABELS: Record<CategoryKey, string> = {
  [CategoryType.ALL]: 'Все книги',
  [CategoryType.PROSE]: 'Современная проза',
  [CategoryType.NON_FICTION]: 'Нон-фикшн',
  [CategoryType.FANTASTIC]: 'Фантастика',
  [CategoryType.DETECTIVES]: 'Детективы',
  [CategoryType.CLASSIC]: 'Классика',
  [CategoryType.POETRY]: 'Поэзия',
  [CategoryType.CHILDREN]: 'Детям',
};

export enum View {
  GRID = 'grid',
  LIST = 'list',
  SLIDER = 'slider',
}

export const VIEW_LABELS: Record<ViewKey, string> = {
  [View.GRID]: 'Сетка',
  [View.LIST]: 'Список',
  [View.SLIDER]: 'Слайдер',
};

export const DEFAULT_PAGE = 1;

export const DEFAULT_PAGINATION: PaginationMeta = {
  currentPage: 1,
  totalPages: 0,
  totalCount: 0,
  hasNextPage: false,
  hasPrevPage: false,
  shown: 0,
};

export enum PaginationType {
  PAGE = 'page',
  ELLIPSIS = 'ellipsis',
}

export enum AuthFormType {
  Login = 'login',
  Register = 'register',
}

export enum AuthStatus {
  AUTH = 'authenticated',
  UN_AUTH = 'unauthorized',
  UNKNOWN = 'unknown',
}

export const AVATAR_ERROR = {
  SIZE: 'Файл большой (максимум 5 МБ)',
  FORMAT: 'Только изображения',
} as const;

export enum FileType {
  IMAGE = 'image',
}

export const UpdateUserStatus = {
  IDLE: 'idle',
  LOADING: 'loading',
  UPDATING: 'updating',
  SUCCESS: 'success',
  ERROR: 'error',
} as const;

export const OPERATION_STATUS = {
  IDLE: 'idle',
  LOADING: 'loading',
  DELETING: 'deleting',
  UPDATING: 'updating',
  CREATING: 'creating',
  SUCCESS: 'success',
  ERROR: 'error',
} as const;

export const ACTIVE_OPERATION = {
  IDLE: 'idle',
  LOAD: 'load',
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
} as const;

export const AVATAR_MAX_SIZE = 5 * 1024 * 1024;

export const DEFAULT_USER = null;

export const AUTH_TOKEN_KEY_NAME = 'auth-token';

export const DEFAULT_AVATAR_URL = '/assets/images/vector/avatar.svg';

export const MAX_BIO_LENGTH = 450;

export const STAR_RATING = [
  { label: 'Разочарование', aria: 'Разочарование, 1 из 5' },
  { label: 'Так себе', aria: 'Так себе, 2 из 5' },
  { label: 'Нормально', aria: 'Нормально, 3 из 5' },
  { label: 'Хорошо', aria: 'Хорошо, 4 из 5' },
  { label: 'Восторг', aria: 'Восторг, 5 из 5' },
] as const;

export const RATING_STARS_AMOUNT = [1, 2, 3, 4, 5];

export const REVIEW_TYPES = {
  CLUB: 'club',
  BOOK: 'book',
} as const;

export const REVIEW_ERRORS_MESSAGES = {
  rating: {
    required: 'Заполните это поле',
  },
  text: {
    required: 'Заполните это поле',
    minLength: 'Мин. 50 символов',
  },
};

export const MESSAGE_ERRORS_MESSAGES = {
  message: {
    required: 'Заполните это поле',
    minLength: 'Мин. 1 символ',
  },
} as const;

export const REVIEW_ERRORS_TYPES = {
  REQUIRED: 'required',
} as const;

export const MIN_REVIEW_LENGTH = 50;

export const QUERY_PARAMS_KEYS = {
  PAGE: 'page',
  LIMIT: 'limit',
} as const;

export const NOTIFICATION_MESSAGE = {
  review: {
    create: {
      SUCCESS: 'Отзыв успешно создан',
      ERROR: 'Ошибка создания отзыва',
    },
    update: {
      SUCCESS: 'Отзыв успешно обновлён',
      ERROR: 'Ошибка обновления отзыва',
    },
  },
  mention: {
    SUCCESS: 'Вас упомянули',
  },
} as const;

export const DIALOG_RESULT = {
  SUCCESS: 'success',
} as const;

export const SCROLL_DEBOUNCE_MS = 100;
export const NEAR_BOTTOM_THRESHOLD = 100;

export const ICONS = {
  DOWN: {
    name: 'down-arrow',
    url: 'assets/images/vector/down-arrow.svg',
  },
} as const;

export const MESSAGE_PANEL_MODE = {
  EDIT: 'edit',
  REPLY: 'reply',
} as const;

export const RELATIVE_DAY_LABELS = {
  TODAY: 'Сегодня',
  YESTERDAY: 'Вчера',
} as const;

export const SCROLL_BEHAVIORS = {
  SMOOTH: 'smooth',
  AUTO: 'auto',
} as const satisfies Record<string, ScrollBehavior>;

export const SEPARATOR_HIDE_GRACE_MS = 5000;

export const AUTH_GUARD_TIMEOUT = 5000;

export const BOOK_LOAD_TIMEOUT_MS = 5000;
