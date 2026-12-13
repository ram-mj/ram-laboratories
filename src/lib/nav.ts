export type NavName = "home" | "search" | "categories" | "about" | "contact";

export interface NavItem {
  label: string;
  name: NavName;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", name: "home", href: "/" },
  { label: "Categories", name: "categories", href: "/categories" },
  { label: "About", name: "about", href: "/about" },
  { label: "Contact", name: "contact", href: "/contact" },
];
