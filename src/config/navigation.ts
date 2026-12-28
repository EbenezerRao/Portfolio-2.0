import type { NavItem } from "@/types/portfolio";

/**
 * Primary navigation links shared between the desktop header, mobile menu,
 * and footer.
 */
export const primaryNav: readonly NavItem[] = [
  { label: "Work", href: "/#work" },
  { label: "Skills", href: "/#capabilities" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
  { label: "Arcade", href: "/play" },
];
