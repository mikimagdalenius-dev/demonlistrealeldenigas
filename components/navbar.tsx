"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";

const tabs = [
  { href: "/", label: "Main List" },
  { href: "/players", label: "Players" },
  { href: "/submit", label: "Submit" }
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
    <header className="pc-topbar only-cat">
      <div className="pc-nav-wrap">
        <Link href="/" className="pc-logo" aria-label="Demonlist Eldenigas, home">
          <span className="pc-logo-text">Demonlist Eldenigas</span>
          <span className="pc-code" aria-hidden="true">
            <i /><i /><i /><i /><i />
          </span>
        </Link>

        <nav className="pc-tabs" aria-label="main navigation">
          {tabs.map((tab) => {
            const active = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`pc-tab ${active ? "is-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {tab.label}
              </Link>
            );
          })}
          <ThemeToggle className="pc-tab pc-theme-btn" />
        </nav>
      </div>
    </header>

    {/* Diseño clásico: barra blanca fija como la de Pointercrate */}
    <header className="pcr-header only-pc">
      <nav className="pcr-nav">
        <Link href="/" className="pcr-logo" aria-label="Demonlist Eldenigas, home">
          ELDENIGAS<small>DEMONLIST</small>
        </Link>
        <button type="button" className="pcr-burger" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
        <div className={`pcr-nav-items ${menuOpen ? "is-open" : ""}`}>
          {tabs.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              onClick={() => setMenuOpen(false)}
              className={`pcr-nav-item ${pathname === tab.href ? "is-active" : ""}`}
              aria-current={pathname === tab.href ? "page" : undefined}
            >
              <small>Eldenigas</small>
              {tab.label}
            </Link>
          ))}
          <ThemeToggle className="pcr-nav-item pcr-theme-btn" />
        </div>
      </nav>
    </header>
    <div className="pcr-bg only-pc" aria-hidden="true" />
    </>
  );
}
