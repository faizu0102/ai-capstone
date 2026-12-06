export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "Home",     href: "/"        },
  { label: "Settings", href: "/settings" },
  { label: "Health",   href: "/health"   },
];
