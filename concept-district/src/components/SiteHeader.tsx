"use client";

import { useState } from "react";
import { DistrictMark, Wordmark } from "./DistrictMark";
import { XLink } from "./XLink";

const links = [
  { href: "#districts", label: "Districts" },
  { href: "#about", label: "About" },
  { href: "#join", label: "Join" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="header-inner">
        <a className="brand-lockup" href="#top" onClick={() => setOpen(false)}>
          <DistrictMark className="brand-mark" />
          <Wordmark />
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"} aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="nav-cta" href="#join" onClick={() => setOpen(false)}>
            Suggest a topic
          </a>
          <XLink className="nav-social" showHandle onClick={() => setOpen(false)} />
        </nav>
      </div>
    </header>
  );
}
