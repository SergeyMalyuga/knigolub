import { GENRE_LABELS } from '../constatnts/const';

export type GenreLabel = (typeof GENRE_LABELS)[keyof typeof GENRE_LABELS];
