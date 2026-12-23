import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import { navLinks } from "../data/site";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white pt-[env(safe-area-inset-top,0px)]">
      <nav className="wrap flex h-16 items-center justify-between gap-6" aria-label="Navigasi utama">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <img src="/rinikkai-logo.svg" alt="" width="36" height="36" className="size-9" />
          <span className="font-serif text-2xl font-semibold leading-none">rinikkai</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `border-b-2 py-1 transition-colors ${
                  isActive ? "border-red font-medium text-ink" : "border-transparent text-muted hover:text-ink"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link to="/join" className="btn btn-primary min-h-10 px-5">Gabung</Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-3 grid size-12 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="menu-hp"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </nav>

      <div
        id="menu-hp"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-line bg-white shadow-lg md:hidden"
      >
        <div className="wrap flex flex-col pb-5 pt-2">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `border-b border-line py-3.5 text-lg active:bg-wash ${isActive ? "font-bold text-blue-deep" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link to="/join" className="btn btn-primary mt-5" onClick={() => setOpen(false)}>Gabung</Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
