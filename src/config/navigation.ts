import type { NavItem } from "@/types/portfolio";

/**
 * Primary navigation links shared between the desktop header, mobile menu,
 * and footer. Anchor routes target sections that will be built in Milestone 4.
 */
export const primaryNav: readonly NavItem[] = [
  { label: "Work", href: "/#work" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];
