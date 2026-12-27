export type ClassValue = string | false | null | undefined;

/**
 * Joins truthy class names.
 *
 * Deliberately NOT tailwind-merge: our custom tokens (`text-display-xl`,
 * `text-label`, `text-muted`) share prefixes that tailwind-merge would treat
 * as conflicts without extra config. Components are designed so that a
 * consumer's `className` only *adds* classes; to change a variant, use the
 * component's props instead of overriding classes.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
