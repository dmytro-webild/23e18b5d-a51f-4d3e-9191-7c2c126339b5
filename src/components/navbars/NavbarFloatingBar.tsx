"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import Logo3D from "@/components/ui/Logo3D";

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };

type NavbarFloatingBarProps = {
  brand?: string;
  logoSrc?: string;
  navItems?: NavItem[];
  button?: Button;
  menuText?: string;
  closeText?: string;
  cartCount?: number;
  onOpenCart?: () => void;
};

const SINE_OUT = [0.39, 0.575, 0.565, 1] as const;

const NavbarFloatingBar = ({
  brand = "H-Town Rugs",
  logoSrc = "https://storage.googleapis.com/webild/users/user_3MyvQ6R5MY5S5yvBkwlx4FtEwEp/uploaded-1796534807345-bqjx910n.jpg",
  navItems = [
    { name: "Products", href: "#products" },
    { name: "Customizer", href: "#customizer" },
    { name: "About", href: "#about" },
    { name: "Shipping", href: "#shipping" },
    { name: "Contact", href: "#contact" },
  ],
  button = { text: "Upload Design", href: "#customizer" },
  menuText = "Menu",
  closeText = "Close",
  cartCount = 0,
  onOpenCart,
}: NavbarFloatingBarProps) => {
  const reduce = useReducedMotion();
  const [intro, setIntro] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(navItems[0]?.href);
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDialog(open, panelRef, () => setOpen(false));

  useEffect(() => {
    const onIntro = () => setIntro(true);
    window.addEventListener("kit:intro", onIntro);
    const fallback = window.setTimeout(onIntro, 4500);
    return () => {
      window.removeEventListener("kit:intro", onIntro);
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <motion.nav
      aria-label="Main"
      initial={reduce ? false : { opacity: 0, y: "-100%" }}
      animate={intro || reduce ? { opacity: 1, y: "0%" } : undefined}
      transition={{ duration: 0.75, ease: SINE_OUT, delay: 0.5 }}
      className="fixed inset-x-0 top-[0.75rem] z-50 mx-auto w-[var(--container)] lg:top-[1.25rem]"
    >
      <div className="relative flex h-[4.75rem] sm:h-[5.25rem] lg:h-[5.75rem] items-center justify-between overflow-hidden rounded-[var(--radius-card)] border border-line/80 bg-card/90 text-card-foreground shadow-2xl backdrop-blur-xl px-3.5 sm:px-5 lg:px-6">
        {/* 3D Transparent Logo */}
        <a href="#" className="relative flex items-center justify-center h-full px-3 sm:px-4 lg:px-5 group shrink-0" aria-label={brand}>
          <div aria-hidden="true" className="absolute left-1 top-2.5 size-2.5 border-l border-t border-accent/60 transition-colors group-hover:border-accent" />
          <div aria-hidden="true" className="absolute bottom-2.5 left-1 size-2.5 border-b border-l border-accent/60 transition-colors group-hover:border-accent" />
          <div aria-hidden="true" className="absolute right-1 top-2.5 size-2.5 border-r border-t border-accent/60 transition-colors group-hover:border-accent" />
          <div aria-hidden="true" className="absolute bottom-2.5 right-1 size-2.5 border-b border-r border-accent/60 transition-colors group-hover:border-accent" />
          {logoSrc ? (
            <Logo3D logoSrc={logoSrc} alt={brand} className="h-full py-1" />
          ) : (
            <p className="truncate text-[length:var(--text-body)] uppercase leading-none [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">{brand}</p>
          )}
        </a>

        {/* Centered Desktop Nav Links */}
        {navItems.length > 0 && (
          <ul className="hidden lg:flex items-center justify-center gap-1.5 xl:gap-3 px-3 h-full">
            {navItems.map((item, i) => (
              <li key={`${i}-${item.href}`}>
                <a
                  href={item.href}
                  aria-current={current === item.href ? "location" : undefined}
                  onClick={() => setCurrent(item.href)}
                  className="group relative flex h-[2.75rem] lg:h-[3rem] items-center whitespace-nowrap px-3.5 xl:px-4 font-mono text-xs xl:text-[length:var(--text-small)] uppercase leading-none transition-colors hover:text-accent font-semibold tracking-wider"
                >
                  <div aria-hidden="true" className={`absolute left-0 top-0 size-2 border-l border-t border-accent transition-opacity duration-[var(--dur-fast)] ${current === item.href ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} />
                  <div aria-hidden="true" className={`absolute bottom-0 right-0 size-2 border-b border-r border-accent transition-opacity duration-[var(--dur-fast)] ${current === item.href ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} />
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        )}

        {/* Right Actions: Cart, CTA & Mobile Menu Toggle */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-3 shrink-0">
          {onOpenCart && (
            <button
              type="button"
              onClick={onOpenCart}
              className="relative flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-[var(--radius-button)] bg-accent text-accent-foreground font-mono text-xs uppercase font-semibold hover:opacity-90 transition-all hover:scale-105 h-[2.5rem] sm:h-[2.75rem] lg:h-[3rem]"
              aria-label="Open Cart"
            >
              <span>Cart</span>
              <span className="flex items-center justify-center size-5 rounded-full bg-foreground text-background text-[11px] font-bold">
                {cartCount}
              </span>
            </button>
          )}

          {button && (
            <a href={button.href} className="btn-primary hidden sm:inline-flex h-[2.5rem] sm:h-[2.75rem] lg:h-[3rem] min-h-0 items-center justify-center px-3 sm:px-5 lg:px-6 py-0 text-xs sm:text-sm">
              <p className="btn-label">{button.text}</p>
            </a>
          )}
          {navItems.length > 0 && (
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              onClick={() => setOpen((value) => !value)}
              className="relative flex aspect-square h-[2.5rem] sm:h-[2.75rem] lg:h-[3rem] items-center justify-center rounded-[var(--radius-button)] bg-foreground text-background lg:hidden"
            >
              <div aria-hidden="true" className={`absolute h-px w-[1rem] bg-current transition-transform duration-[var(--dur-fast)] ${open ? "rotate-45" : "-translate-y-[0.2rem]"}`} />
              <div aria-hidden="true" className={`absolute h-px w-[1rem] bg-current transition-transform duration-[var(--dur-fast)] ${open ? "-rotate-45" : "translate-y-[0.2rem]"}`} />
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 -z-10 lg:hidden"
          />
        )}
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: "-1rem" }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: "-1rem" }}
            transition={{ duration: 0.4, ease: SINE_OUT }}
            className="kit-card absolute inset-x-0 top-full mt-[0.5rem] flex max-h-[calc(100svh-6rem)] flex-col gap-[1.5rem] overflow-y-auto p-[clamp(1.25rem,2.5vw,2.25rem)] backdrop-blur-md lg:hidden"
          >
            <ul className="flex flex-col">
              {navItems.map((item, i) => (
                <motion.li
                  key={`${i}-${item.href}`}
                  initial={reduce ? false : { opacity: 0, y: "2.5vh" }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, ease: SINE_OUT, delay: 0.05 + i * 0.05 }}
                  className="border-b border-line first:border-t"
                >
                  <a
                    href={item.href}
                    onClick={() => {
                      setCurrent(item.href);
                      setOpen(false);
                    }}
                    className="flex items-baseline justify-between gap-[1rem] py-[0.625rem]"
                  >
                    <p className="min-w-0 text-[length:var(--text-h2)] uppercase leading-[1] lg:text-[length:var(--text-h3)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">{item.name}</p>
                    <p className="shrink-0 font-mono text-[length:var(--text-small)] leading-none text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
                  </a>
                </motion.li>
              ))}
            </ul>
            {button && (
              <a href={button.href} onClick={() => setOpen(false)} className="btn-primary w-full lg:hidden">
                <p className="btn-label">{button.text}</p>
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default NavbarFloatingBar;
