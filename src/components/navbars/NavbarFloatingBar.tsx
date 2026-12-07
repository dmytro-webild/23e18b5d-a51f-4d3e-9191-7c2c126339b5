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
      <div className="relative flex h-[4.75rem] sm:h-[5.25rem] lg:h-[5.75rem] items-center justify-between bg-transparent px-2 sm:px-4 lg:px-6">
        {/* 3D Transparent Logo */}
        <a href="#" className="relative flex items-center justify-center h-full px-1 sm:px-2 group shrink-0" aria-label={brand}>
          {logoSrc ? (
            <Logo3D logoSrc={logoSrc} alt={brand} className="h-full py-1 max-h-16" />
          ) : (
            <p className="truncate text-[length:var(--text-body)] uppercase leading-none [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">{brand}</p>
          )}
        </a>

        {/* Right Actions: Cart & 3-Bar Menu Toggle */}
        <div className="flex items-center justify-end gap-2 sm:gap-3 shrink-0">
          {onOpenCart && (
            <button
              type="button"
              onClick={onOpenCart}
              className="relative flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-[var(--radius-button)] bg-accent text-accent-foreground font-mono text-xs uppercase font-semibold hover:opacity-90 transition-all hover:scale-105 h-[2.5rem] sm:h-[2.75rem] lg:h-[3rem] shadow-lg"
              aria-label="Open Cart"
            >
              <span>Cart</span>
              <span className="flex items-center justify-center size-5 rounded-full bg-foreground text-background text-[11px] font-bold">
                {cartCount}
              </span>
            </button>
          )}

          {navItems.length > 0 && (
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              onClick={() => setOpen((value) => !value)}
              className="relative flex aspect-square h-[2.5rem] sm:h-[2.75rem] lg:h-[3rem] items-center justify-center rounded-[var(--radius-button)] bg-foreground text-background transition-all hover:scale-105 shadow-lg"
            >
              <div aria-hidden="true" className={`absolute h-[2px] w-[1.1rem] rounded-full bg-current transition-all duration-[var(--dur-fast)] ${open ? "rotate-45 translate-y-0" : "-translate-y-[0.35rem]"}`} />
              <div aria-hidden="true" className={`absolute h-[2px] w-[1.1rem] rounded-full bg-current transition-opacity duration-[var(--dur-fast)] ${open ? "opacity-0" : "opacity-100"}`} />
              <div aria-hidden="true" className={`absolute h-[2px] w-[1.1rem] rounded-full bg-current transition-all duration-[var(--dur-fast)] ${open ? "-rotate-45 translate-y-0" : "translate-y-[0.35rem]"}`} />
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
            className="fixed inset-0 -z-10"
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
            className="kit-card absolute inset-x-0 top-full mt-[0.5rem] flex max-h-[calc(100svh-6rem)] flex-col gap-[1.5rem] overflow-y-auto p-[clamp(1.25rem,2.5vw,2.25rem)] backdrop-blur-md"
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
              <a href={button.href} onClick={() => setOpen(false)} className="btn-primary w-full">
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
