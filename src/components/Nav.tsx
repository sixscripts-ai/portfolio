import { NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { to: "/", label: "00 / Home" },
  { to: "/about", label: "01 / About" },
  { to: "/experience", label: "02 / Experience" },
  { to: "/projects", label: "03 / Projects" },
  { to: "/skills", label: "04 / Skills" },
  { to: "/resume", label: "05 / Resume" },
  { to: "/contact", label: "06 / Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-ink/80 backdrop-blur border-b border-hairline no-print">
      <div className="container flex items-center justify-between h-16">
        <NavLink to="/" className="font-mono text-xs label label-accent">
          $ ashton@aschenbrener:~
          <span className="ml-1 inline-block w-2 h-3 bg-phosphor align-middle animate-caret" />
        </NavLink>
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `font-mono text-[11px] tracking-widest uppercase transition-colors ${
                  isActive ? "text-phosphor" : "text-muted hover:text-body"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden text-body"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-hairline">
          <nav className="container flex flex-col py-4 gap-3" aria-label="Mobile">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `font-mono text-xs tracking-widest uppercase ${
                    isActive ? "text-phosphor" : "text-muted"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
