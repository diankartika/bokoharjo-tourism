import type { MultiLangText, LangCode } from '../types';

/** Resolves a MultiLangText (or plain string) field to the current language, falling back to id/en/ja in that order. */
export function getLocalizedText(field: MultiLangText | string | undefined, lang: LangCode): string {
  if (!field) return '';
  if (typeof field === 'string') return field;
  return field[lang] || field.id || field.en || field.ja || '';
}