import { SCROLL_BEHAVIORS } from '../constants/const';

export type AppScrollBehavior = (typeof SCROLL_BEHAVIORS)[keyof typeof SCROLL_BEHAVIORS];
