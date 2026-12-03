/**
 * Проверяет, содержится ли тег в тексте как цельное упоминание.
 * Частичное совпадение не считается: '@Ива' не найдётся в '@Иван'.
 *
 * @param tag - Тег упоминания вида '@username'.
 * @param text - Текст сообщения.
 * @returns true, если тег присутствует в тексте целиком.
 */
export function isTagInText(tag: string, text: string): boolean {
  return new RegExp(`${tag}\\b`, 'iu').test(text);
}
