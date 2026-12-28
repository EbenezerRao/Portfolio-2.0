import type { NavItem } from "@/types/portfolio";

/**
 * Primary navigation links shared between the desktop header, mobile menu,
 * and footer.
 */
export const primaryNav: readonly NavItem[] = [
  { label: "Work", href: "/#work" },
  { label: "Writing", href: "/#writing" },
  { label: "Lab", href: "/#lab" },
  { label: "Journey", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
  { label: "Arcade", href: "/arcade" },
];
