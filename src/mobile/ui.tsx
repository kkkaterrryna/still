import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router";
import { LOGO_DARK, LOGO_FOOTER, LOGO_LIGHT } from "../content";
import { useOverlay } from "../engine";

/* Mobile / tablet kit (< 1200px). Same palette, fonts and voice as the desktop design:
   Manrope headings, DM Sans text, slate labels, pine CTAs, chalk / mist / pine surfaces. */

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const href = (p: string) => base + p;

export function useGo() {
  const navigate = useNavigate();
  return (to: string) => (e?: React.MouseEvent) => { e?.preventDefault(); navigate(to); };
}

export function Arrow({ dir = "ne", className = "" }: { dir?: "ne" | "se" | "s" | "w" | "e" | "n"; className?: string }) {
  const rot = { ne: 0, se: 90, s: 135, w: 225, e: 45, n: -45 }[dir];
  return (
    <svg viewBox="0 0 16 16" className={`inline-block shrink-0 ${className}`} style={{ transform: `rotate(${rot}deg)` }} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M3 13 13 3M5.5 3H13v7.5" />
    </svg>
  );
}

export function Wrap({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return <div className={`mx-auto w-full max-w-[760px] lg:max-w-[900px] px-5 sm:px-10 ${className}`} style={style}>{children}</div>;
}

export function Section({ children, tone = "chalk", className = "", id }: { children: ReactNode; tone?: "chalk" | "mist" | "pine" | "charcoal"; className?: string; id?: string }) {
  const bg = { chalk: "bg-[#f7f7f4]", mist: "bg-[#e7e9e5]", pine: "bg-[#344d46]", charcoal: "bg-[#1d2524]" }[tone];
  return <section id={id} className={`${bg} py-16 sm:py-20 scroll-mt-16 ${className}`}><Wrap>{children}</Wrap></section>;
}

export function Labels({ left, right, light, className = "" }: { left: ReactNode; right?: ReactNode; light?: boolean; className?: string }) {
  const c = light ? "text-[#e7e9e5]" : "text-[#53615d]";
  return (
    <div className={`flex items-baseline justify-between gap-4 font-dm text-[12px] sm:text-[13px] tracking-[0.04em] uppercase leading-[1.3] ${c} ${className}`}>
      <span className="font-semibold">{left}</span>
      {right && <span className="text-right">{right}</span>}
    </div>
  );
}

export const H1 = ({ children, light, className = "" }: { children: ReactNode; light?: boolean; className?: string }) => (
  <h1 className={`font-manrope font-normal text-[38px] sm:text-[52px] leading-[1.12] tracking-[-0.02em] ${light ? "text-[#f7f7f4]" : "text-[#1d2524]"} ${className}`}>{children}</h1>
);
export const H2 = ({ children, light, className = "" }: { children: ReactNode; light?: boolean; className?: string }) => (
  <h2 className={`font-manrope font-normal text-[34px] sm:text-[46px] leading-[1.14] tracking-[-0.02em] ${light ? "text-[#f7f7f4]" : "text-[#1d2524]"} ${className}`}>{children}</h2>
);
export const H3 = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <h3 className={`font-dm font-medium text-[22px] sm:text-[24px] leading-[1.25] text-[#1d2524] ${className}`}>{children}</h3>
);
export const P = ({ children, light, className = "" }: { children: ReactNode; light?: boolean; className?: string }) => (
  <p className={`font-dm text-[17px] sm:text-[18px] leading-[1.55] ${light ? "text-[#e7e9e5]" : "text-[#53615d]"} ${className}`}>{children}</p>
);
export const Rule = ({ light, className = "" }: { light?: boolean; className?: string }) => (
  <hr className={`border-0 h-px ${light ? "bg-[#e7e9e5]/50" : "bg-[#cbd0cb]"} ${className}`} />
);

/** underlined uppercase text link with an arrow, as in the design */
export function TextLink({ to, onClick, children, ext, light, dir = "ne", className = "" }:
  { to?: string; onClick?: () => void; children: ReactNode; ext?: boolean; light?: boolean; dir?: "ne" | "se" | "s" | "w"; className?: string }) {
  const go = useGo();
  const cls = `inline-flex items-center gap-2.5 font-dm text-[15px] sm:text-[16px] tracking-[0.03em] uppercase ${light ? "text-[#f7f7f4]" : "text-[#344d46]"} active:opacity-60 transition-opacity ${className}`;
  const inner = (<><span className="border-b border-current pb-1">{children}</span><Arrow dir={dir} className="size-[13px] -mt-1" /></>);
  if (ext) return <a className={cls} href={to} target="_blank" rel="noreferrer">{inner}</a>;
  if (onClick) return <button type="button" className={cls} onClick={onClick}>{inner}</button>;
  return <a className={cls} href={href(to!)} onClick={go(to!)}>{inner}</a>;
}

/** full-width button (pine by default, chalk on dark surfaces) */
export function Button({ to, onClick, children, light, disabled, className = "" }:
  { to?: string; onClick?: () => void; children: ReactNode; light?: boolean; disabled?: boolean; className?: string }) {
  const go = useGo();
  const cls = `flex w-full items-center justify-between h-[58px] px-6 font-dm text-[16px] tracking-[0.03em] uppercase transition-colors ${
    disabled ? "bg-[#cbd0cb] text-[#f7f7f4] cursor-not-allowed" : light ? "bg-[#f7f7f4] text-[#344d46] active:bg-[#e7e9e5]" : "bg-[#344d46] text-[#f7f7f4] active:bg-[#2b403a]"} ${className}`;
  const inner = (<><span>{children}</span><Arrow className="size-[14px]" /></>);
  if (onClick || disabled) return <button type="button" className={cls} onClick={onClick} disabled={disabled} aria-disabled={disabled}>{inner}</button>;
  return <a className={cls} href={href(to!)} onClick={go(to!)}>{inner}</a>;
}

export function Img({ src, alt = "", ratio, className = "", pos, eager }: { src: string; alt?: string; ratio: string; className?: string; pos?: string; eager?: boolean }) {
  return (
    <div className={`relative w-full overflow-hidden bg-[#e7e9e5] ${className}`} style={{ aspectRatio: ratio }}>
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className="absolute inset-0 size-full object-cover" style={{ objectPosition: pos }} />
    </div>
  );
}

/* ---------- header + menu ---------- */
export function MHeader({ overlay }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(!overlay);
  const { pathname } = useLocation();
  const go = useGo();
  const { open: openOverlay } = useOverlay();
  useEffect(() => {
    if (!overlay) return;
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.75);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [overlay]);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  const dark = !overlay || solid || open;
  const link = (to: string, label: string, cur: boolean) => (
    <a href={href(to)} onClick={(e) => { setOpen(false); go(to)(e); }} aria-current={cur ? "page" : undefined}
      className="flex items-center justify-between py-4 border-b border-[#cbd0cb] font-manrope text-[34px] tracking-[-0.02em] text-[#1d2524] active:opacity-60">
      <span>{label}</span><Arrow className="size-[18px] text-[#53615d]" />
    </a>
  );
  return (
    <>
      <header className={`${overlay ? "fixed" : "sticky"} top-0 inset-x-0 z-40 transition-colors duration-300 ${dark ? "bg-[#f7f7f4]/95 backdrop-blur border-b border-[#e7e9e5]" : "bg-transparent"}`}>
        <div className="mx-auto max-w-[760px] lg:max-w-[900px] h-16 px-5 sm:px-10 flex items-center justify-between">
          <a href={href("/")} onClick={go("/")} aria-label="STILL. home" className="block h-[38px] w-[72px]">
            <img src={dark ? LOGO_DARK : LOGO_LIGHT} alt="STILL." className="h-full w-full object-contain object-left" />
          </a>
          <div className="flex items-center gap-5">
            <a href={href("/booking")} onClick={go("/booking")} className={`hidden min-[420px]:inline-flex items-center gap-2 font-dm text-[13px] tracking-[0.04em] uppercase ${dark ? "text-[#344d46]" : "text-[#f7f7f4]"}`}>
              <span className="border-b border-current pb-0.5">Book your stay</span>
            </a>
            <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}
              className={`relative size-10 -mr-2 grid place-items-center ${dark ? "text-[#1d2524]" : "text-[#f7f7f4]"}`}>
              <span className={`absolute h-px w-6 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
              <span className={`absolute h-px w-6 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-30 bg-[#f7f7f4] pt-16 overflow-y-auto fade-in" role="dialog" aria-label="Menu">
          <Wrap className="pt-8 pb-10 flex flex-col min-h-full">
            <Labels left="Menu" right="Aurland, Norway" />
            <nav className="mt-6 border-t border-[#cbd0cb]">
              {link("/", "Home", pathname === "/")}
              {link("/rooms", "Rooms", pathname.startsWith("/rooms"))}
              {link("/about", "About", pathname === "/about")}
              {link("/booking", "Book your stay", pathname.startsWith("/booking"))}
            </nav>
            <div className="mt-auto pt-12 space-y-6">
              <button type="button" onClick={() => { setOpen(false); openOverlay("contact"); }} className="inline-flex items-center gap-2.5 font-dm text-[15px] tracking-[0.03em] uppercase text-[#344d46]">
                <span className="border-b border-current pb-1">Get in touch</span><Arrow className="size-[13px] -mt-1" />
              </button>
              <P className="!text-[15px]">STILL. — a contemporary retreat on the shores of Aurlandsfjord, Western Norway.</P>
            </div>
          </Wrap>
        </div>
      )}
    </>
  );
}

/* ---------- footer ---------- */
export function MFooter() {
  const go = useGo();
  const { open } = useOverlay();
  return (
    <footer className="bg-[#1d2524] text-[#e7e9e5]">
      <Wrap className="pt-14 pb-10">
        <a href={href("/")} onClick={go("/")} aria-label="STILL. home" className="block w-[132px]"><img src={LOGO_FOOTER} alt="STILL." className="w-full" /></a>
        <p className="mt-5 font-dm text-[18px]">A quieter way to stay.</p>
        <div className="mt-10 grid grid-cols-2 gap-8">
          <div>
            <p className="font-dm text-[12px] tracking-[0.04em] text-[#53615d] uppercase">Explore</p>
            <a href={href("/rooms")} onClick={go("/rooms")} className="mt-3 block font-dm font-medium text-[18px]">Rooms</a>
            <a href={href("/about")} onClick={go("/about")} className="mt-2 block font-dm font-medium text-[18px]">About</a>
            <a href={href("/booking")} onClick={go("/booking")} className="mt-5 inline-flex items-center gap-2 font-dm font-medium text-[17px]">
              <span className="border-b border-current pb-0.5">Book your stay</span><Arrow className="size-[11px]" />
            </a>
          </div>
          <div>
            <p className="font-dm text-[12px] tracking-[0.04em] text-[#53615d] uppercase">Location</p>
            <p className="mt-3 font-dm font-medium text-[18px]">Aurland, Norway</p>
            <p className="mt-2 font-dm text-[16px]">Aurlandsfjord</p>
            <button type="button" onClick={() => open("contact")} className="mt-5 inline-flex items-center gap-2 font-dm font-medium text-[17px]">
              <span className="border-b border-current pb-0.5">Get in touch</span><Arrow className="size-[11px]" />
            </button>
          </div>
        </div>
        <div className="mt-12 pt-5 border-t border-[#53615d] flex items-center justify-between font-dm text-[12px] tracking-[0.04em] uppercase text-[#53615d]">
          <span>© 2026 STILL. Fjord Retreat</span>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="inline-flex items-center gap-1.5">
            Back to top <Arrow dir="n" className="size-[10px]" />
          </button>
        </div>
      </Wrap>
    </footer>
  );
}

/** wraps every mobile page: header, content, footer */
export function MPage({ children, overlayHeader }: { children: ReactNode; overlayHeader?: boolean }) {
  return (
    <div className="mobile bg-[#f7f7f4] fade-in">
      <MHeader overlay={overlayHeader} />
      {children}
      <MFooter />
    </div>
  );
}
