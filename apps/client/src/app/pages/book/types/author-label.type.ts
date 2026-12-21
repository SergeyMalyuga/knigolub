import { AUTHOR_LABELS } from '../constatnts/const';

export type AuthorLabel = (typeof AUTHOR_LABELS)[keyof typeof AUTHOR_LABELS];
