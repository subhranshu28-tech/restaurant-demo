"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/lib/site";

function isActive(pathname: string, href: string) {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return clean === href || clean.startsWith(`${href}/`);
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="site-header" data-scrolled={scrolled}>
        <div className="wrap header-inner">
          <Link href="/" className="brand" aria-label={`${site.name} — home`}>
            {site.wordmark} <span>{site.wordmarkAccent}</span>
          </Link>

          <nav className="nav" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-cta">
            <a className="header-phone" href={site.phoneHref}>
              {site.phone}
            </a>
            <Link href="/reserve" className="btn btn--solid">
              Book a table
            </Link>
            <button
              className="burger"
              aria-expanded={open}
              aria-controls="mobile-drawer"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        className="drawer"
        id="mobile-drawer"
        data-open={open}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} tabIndex={open ? 0 : -1}>
              {item.label}
            </Link>
          ))}
          <Link href="/reserve" tabIndex={open ? 0 : -1}>
            Reserve
          </Link>
        </nav>
        <div className="drawer-meta">
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>
            {site.address.line1}, {site.address.line2}
          </span>
        </div>
      </div>
    </>
  );
}
