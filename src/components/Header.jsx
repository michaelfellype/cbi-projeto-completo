import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Brand, Button } from "./Shared";
import { navigation } from "../data/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const onOutside = (event) => {
      if (!header.current?.contains(event.target)) setOpen(false);
    };
    const wideScreen = window.matchMedia("(min-width: 1120px)");
    const onResize = () => {
      if (wideScreen.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    wideScreen.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      wideScreen.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="header" ref={header}>
      <div className="container header-inner">
        <Brand />
        <nav aria-label="Navegação principal" className="desktop-nav">
          {navigation.map(([id, title]) => (
            <a key={id} href={`#${id}`}>
              {title}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <Button className="header-cta">Matricule agora</Button>
          <button
            className="menu-toggle"
            ref={toggle}
            aria-controls="mobile-menu"
            aria-expanded={open}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-menu"
        className="mobile-nav"
        aria-label="Navegação móvel"
        hidden={!open}
      >
        <div className="container">
          {navigation.map(([id, title]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {title}
            </a>
          ))}
          <Button onClick={() => setOpen(false)}>Fale com nossa equipe</Button>
        </div>
      </nav>
    </header>
  );
}
