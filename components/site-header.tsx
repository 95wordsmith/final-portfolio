"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/#work", label: "Work", match: "/work" },
  { href: "/notes", label: "Notes", match: "/notes" },
  { href: "/about", label: "About", match: "/about" },
  { href: "/resume", label: "Resume", match: "/resume" },
  { href: "/#contact", label: "Contact", match: null },
];

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="wordmark">
          Anthony Atta-Konadu
        </Link>
        <nav className="site-nav" aria-label="Main">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={l.match && pathname.startsWith(l.match) ? "page" : undefined}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <ThemeToggle />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
