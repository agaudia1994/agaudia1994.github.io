"use client";
import { useState } from "react";

export function Navigation() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="shell nav-inner">
    <a className="brand" href="#home" aria-label="Arvin Gaudia home">ag<span>.</span></a>
    <button className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? "Close menu" : "Menu"}</button>
    <nav id="main-nav" className={open ? "nav-links is-open" : "nav-links"} aria-label="Main navigation" onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
      {[ ["Work", "work"], ["Skills", "skills"], ["Experience", "experience"] ].map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let’s connect <span aria-hidden="true">+</span></a>
    </nav>
  </div></header>;
}
