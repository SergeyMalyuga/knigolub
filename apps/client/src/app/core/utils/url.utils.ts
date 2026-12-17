import { BASE_URL } from '../constants/const';

export function isInternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url, BASE_URL);
    return parsed.origin === BASE_URL;
  } catch {
    return false;
  }
}
