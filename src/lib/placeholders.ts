/**
 * Placeholders (unconfirmed profile data) are visible while developing, so they get
 * replaced, and never shipped: production builds drop them.
 */
export const SHOW_PLACEHOLDERS = process.env.NODE_ENV !== "production";

export function visible<T extends { placeholder?: boolean }>(items: readonly T[]): T[] {
  return items.filter((item) => SHOW_PLACEHOLDERS || !item.placeholder);
}

export function isShown(item: { placeholder?: boolean }): boolean {
  return SHOW_PLACEHOLDERS || !item.placeholder;
}
