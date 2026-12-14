import type { ReactNode } from "react";
import { useNavigate } from "react-router";
import { A } from "../asset";
import { useOverlay } from "../engine";

/* Shared navbar + footer for the pages built by hand (About, Booking).
   Geometry copied 1:1 from the Figma frames (About 73:2278 / 73:2424, Booking 92:393 / 92:486). */

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const href = (p: string) => base + p;

function Link({ to, onGo, className, children, label }: { to?: string; onGo?: () => void; className: string; children: ReactNode; label?: string }) {
  const navigate = useNavigate();
  return (
    <a href={to ? href(to) : "#"} aria-label={label} className={`${className} cursor-pointer hover:opacity-70 transition-opacity`}
      onClick={(e) => { e.preventDefault(); if (onGo) onGo(); else if (to) navigate(to); }}>
      {children}
    </a>
  );
}

const Arrow = ({ src, box, rot, w, inset }: { src: string; box: string; rot: string; w: string; inset: string }) => (
  <div className={`absolute flex items-center justify-center ${box}`}>
    <div className={`flex-none ${rot}`}><div className={`h-0 relative ${w}`}><div className={`absolute ${inset}`}><img alt="" className="block max-w-none size-full" src={src} /></div></div></div>
  </div>
);
const HLine = ({ src, cls, inset = "inset-[-1.5px_0_0_0]" }: { src: string; cls: string; inset?: string }) => (
  <div className={`absolute h-0 ${cls}`}><div className={`absolute ${inset}`}><img alt="" className="block max-w-none size-full" src={src} /></div></div>
);

export function InnerNav({ active, onBook }: { active?: "about"; onBook?: () => void }) {
  return (
    <>
      <Link to="/" label="STILL. home" className="absolute block h-[56px] left-[80px] top-[41px] w-[112.71px]">
        <div className="absolute inset-[-6.29%_0_0_0]"><img alt="STILL." className="block max-w-none size-full" src={A("0fda8dc80a7c7c21.svg")} /></div>
      </Link>
      <Link to="/rooms" className="-translate-x-1/2 absolute block font-dm font-normal left-[631px] text-[#53615d] text-[24px] text-center top-[54px] uppercase whitespace-nowrap leading-[normal]">Rooms</Link>
      {active === "about" ? (
        <>
          <HLine src={A("f6f52289a650946e.svg")} cls="left-[770px] top-[85px] w-[77px]" />
          <p className="-translate-x-1/2 absolute font-dm font-normal leading-[normal] left-[808.5px] text-[#53615d] text-[24px] text-center top-[52px] uppercase whitespace-nowrap" aria-current="page">About</p>
        </>
      ) : (
        <Link to="/about" className="-translate-x-1/2 absolute block font-dm font-normal left-[808.5px] text-[#53615d] text-[24px] text-center top-[54px] uppercase whitespace-nowrap leading-[normal]">About</Link>
      )}
      <Link to="/booking" onGo={onBook} className="absolute block left-[1139px] top-[51px] w-[220px] h-[36px]">
        <p className="-translate-x-1/2 absolute font-dm font-normal leading-[normal] left-[96.5px] text-[#53615d] text-[24px] text-center top-0 uppercase whitespace-nowrap">Book your stay</p>
        <Arrow src={A("3e6f9c25dcd79d92.svg")} box="h-[16px] left-[207px] top-[7px] w-[12px]" rot="rotate-[-53.13deg]" w="w-[20px]" inset="inset-[-5.52px_-3.75%]" />
        <HLine src={A("0f0cfd92e2dfd2fc.svg")} cls="left-[1px] top-[35px] w-[191px]" />
      </Link>
      <div className="absolute h-0 left-0 top-[141px] w-[1440px] bleed">
        <div className="absolute inset-[-13px_-1.04%_-19px_-1.04%]"><img alt="" className="block max-w-none size-full" src={A("3bfbd3eb1a1f27d5.svg")} /></div>
      </div>
    </>
  );
}

export function Footer({ top, onBook, logoTop = 46 }: { top: number; onBook?: () => void; logoTop?: number }) {
  const { open } = useOverlay();
  const navigate = useNavigate();
  const y = (n: number) => ({ top: top + n });
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const go = (p: string) => (e: React.MouseEvent) => { e.preventDefault(); navigate(p); };
  const hov = "cursor-pointer hover:opacity-70 transition-opacity";
  return (
    <footer>
      <div className="absolute bg-[#1d2524] h-[400px] left-0 w-[1440px] bleed" style={y(0)} />
      <a href={href("/")} onClick={go("/")} aria-label="STILL. home" className={`absolute block h-[90.428px] left-[80px] w-[182.001px] ${hov}`} style={y(logoTop)}>
        <div className="absolute inset-[-3.86%_0_0_0]"><img alt="STILL." className="block max-w-none size-full" src={A("5b29d7e588b85de3.svg")} /></div>
      </a>
      <p className="absolute font-dm font-normal leading-[normal] left-[80px] text-[#e7e9e5] text-[24px] whitespace-nowrap" style={y(169)}>A quieter way to stay.</p>
      <p className="absolute font-dm font-normal leading-[normal] left-[921px] text-[#53615d] text-[20px] whitespace-nowrap" style={y(58)}>EXPLORE</p>
      <p className="absolute font-dm font-normal leading-[normal] left-[80px] text-[#53615d] text-[20px] whitespace-nowrap" style={y(330)}>© 2026 STILL. FJORD RETREAT</p>
      <a href={href("/rooms")} onClick={go("/rooms")} className={`absolute block font-dm font-medium leading-[normal] left-[921px] text-[#e7e9e5] text-[24px] whitespace-nowrap ${hov}`} style={y(102)}>Rooms</a>
      <a href={href("/about")} onClick={go("/about")} className={`absolute block font-dm font-medium leading-[normal] left-[921px] text-[#e7e9e5] text-[24px] whitespace-nowrap ${hov}`} style={y(151)}>About</a>
      <p className="absolute font-dm font-medium leading-[normal] left-[1171px] text-[#e7e9e5] text-[24px] whitespace-nowrap" style={y(102)}>Aurland, Norway</p>
      <p className="absolute font-dm font-normal leading-[normal] left-[1171px] text-[#53615d] text-[20px] whitespace-nowrap" style={y(58)}>LOCATION</p>
      <p className="absolute font-dm font-normal leading-[normal] left-[1171px] text-[#e7e9e5] text-[22px] whitespace-nowrap" style={y(152)}>Aurlandsfjord</p>
      <div className="absolute h-0 left-[80px] w-[1276px]" style={y(314)}><div className="absolute inset-[-1px_0_0_0]"><img alt="" className="block max-w-none size-full" src={A("0a6aaeb2269ede74.svg")} /></div></div>
      <button type="button" onClick={toTop} className={`absolute left-[1215px] w-[150px] h-[26px] ${hov}`} style={y(330)}>
        <p className="absolute font-dm font-normal leading-[normal] left-0 top-0 text-[#53615d] text-[20px] whitespace-nowrap">BACK TO TOP</p>
        <div className="absolute flex h-[13px] items-center justify-center left-[139px] top-[7px] w-0">
          <div className="-rotate-90 -scale-y-100 flex-none"><div className="h-0 relative w-[13px]"><div className="absolute inset-[-5.52px_-5.77%]"><img alt="" className="block max-w-none size-full" src={A("81867579bcc36eff.svg")} /></div></div></div>
        </div>
      </button>
      <a href={href("/booking")} onClick={(e) => { e.preventDefault(); if (onBook) onBook(); else navigate("/booking"); }}
        className={`absolute left-[921px] w-[190px] h-[36px] ${hov}`} style={y(240)}>
        <p className="absolute font-dm font-medium leading-[normal] left-0 top-0 text-[#e7e9e5] text-[24px] whitespace-nowrap">Book your stay</p>
        <Arrow src={A("f1fcf9f61641e5a7.svg")} box="left-[177px] size-[12px] top-[12px]" rot="-rotate-45" w="w-[16.971px]" inset="inset-[-5.52px_-4.42%]" />
        <HLine src={A("7137a233e806472e.svg")} cls="left-[1px] top-[34px] w-[165px]" />
      </a>
      <button type="button" onClick={() => open("contact")} className={`absolute left-[1171px] w-[165px] h-[36px] ${hov}`} style={y(240)}>
        <p className="absolute font-dm font-medium leading-[normal] left-0 top-0 text-[#e7e9e5] text-[24px] whitespace-nowrap">Get in touch</p>
        <Arrow src={A("f1fcf9f61641e5a7.svg")} box="left-[150px] size-[12px] top-[12px]" rot="-rotate-45" w="w-[16.971px]" inset="inset-[-5.52px_-4.42%]" />
        <HLine src={A("eb743a97553940d0.svg")} cls="left-[1px] top-[34px] w-[138px]" />
      </button>
    </footer>
  );
}
