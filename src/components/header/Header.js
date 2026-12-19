import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { greeting } from "../../portfolio";
import "./Header.scss";

const links = [
  ["home", "Home", "/"],
  ["about", "About", "/#about"],
  ["experience", "Experience", "/#experience"],
  ["projects", "Projects", "/#projects"],
  ["portfolio", "Portfolio", "/#portfolio"],
  ["resume", "Resume", "/resume"],
  ["contact", "Contact", "/#contact"],
];

// `overlay`: the homepage header floats over the hero and turns solid on scroll.
export default function Header({ overlay }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(!overlay);
  const [active, setActive] = useState(pathname.startsWith("/projects") ? "projects" : pathname.slice(1));

  useEffect(() => {
    if (!overlay) return undefined;
    const update = () => {
      setSolid(window.scrollY >= 60);
      // Current section = the last one whose top has passed a third of the way down the screen.
      const line = window.innerHeight / 3;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = links.filter(([id]) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top <= line;
      });
      setActive(atEnd ? "contact" : (passed[passed.length - 1] || links[0])[0]);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [overlay]);

  return (
    <header className={`site-header${overlay ? " site-header--overlay" : ""}${solid || open ? " is-solid" : ""}`}>
      <div className="container site-header__inner">
        <Link to="/" className="site-header__name" onClick={() => setOpen(false)}>
          {greeting.username}<span aria-hidden="true" />
        </Link>
        <button
          type="button"
          className="site-header__toggle"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(!open)}
        >
          <span />
        </button>
        <nav id="site-menu" className={open ? "is-open" : undefined} aria-label="Main">
          <ul>
            {links.map(([id, label, to]) => (
              <li key={id}>
                <Link
                  to={to}
                  className={active === id ? "is-active" : undefined}
                  aria-current={active === id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
