import type { CSSProperties, ReactNode } from "react";

/* Small absolute-positioned primitives that reproduce the Figma text & line styles 1:1.
   Coordinates are design pixels inside the 1440px frame. */

const pos = (x: number, y: number, w?: number): CSSProperties => ({ left: x, top: y, ...(w ? { width: w } : {}) });

/** 20px DM Sans label (section labels are SemiBold) */
export const Label = ({ x, y, children, semi, color = "#53615d" }: { x: number; y: number; children: ReactNode; semi?: boolean; color?: string }) => (
  <p className={`absolute font-dm ${semi ? "font-semibold" : "font-normal"} leading-[normal] text-[20px] whitespace-nowrap`} style={{ ...pos(x, y), color }}>{children}</p>
);
/** 24px DM Sans body */
export const Body = ({ x, y, w, children, center, color = "#53615d", nowrap }: { x: number; y: number; w?: number; children: ReactNode; center?: boolean; color?: string; nowrap?: boolean }) => (
  <p className={`absolute font-dm font-normal leading-[normal] text-[24px] ${center ? "-translate-x-1/2 text-center" : ""} ${nowrap ? "whitespace-nowrap" : ""}`} style={{ ...pos(x, y, w), color }}>{children}</p>
);
/** 68px Manrope heading */
export const H1 = ({ x, y, w, children, center, tight = true }: { x: number; y: number; w?: number; children: ReactNode; center?: boolean; tight?: boolean }) => (
  <p className={`absolute font-manrope font-normal leading-[89px] text-[#1d2524] text-[68px] ${tight ? "tracking-[-1.36px]" : ""} ${w ? "" : "whitespace-nowrap"} ${center ? "-translate-x-1/2 text-center" : ""}`} style={pos(x, y, w)}>{children}</p>
);
/** 40px Manrope sub-heading */
export const H2 = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => (
  <p className="absolute font-manrope font-normal leading-[normal] text-[#1d2524] text-[40px] whitespace-nowrap" style={pos(x, y)}>{children}</p>
);
/** DM Sans Medium title (30px default) */
export const Title = ({ x, y, children, size = 30, color = "#1d2524" }: { x: number; y: number; children: ReactNode; size?: number; color?: string }) => (
  <p className="absolute font-dm font-medium leading-[normal] whitespace-nowrap" style={{ ...pos(x, y), fontSize: size, color }}>{children}</p>
);
/** horizontal rule drawn with the exported Figma line asset */
export const Rule = ({ x, y, w, src, inset = "inset-[-2px_0_0_0]" }: { x: number; y: number; w: number; src: string; inset?: string }) => (
  <div className="absolute h-0" style={pos(x, y, w)}>
    <div className={`absolute ${inset}`}><img alt="" className="block max-w-none size-full" src={src} /></div>
  </div>
);
/** cover image */
export const Photo = ({ x, y, w, h, src, alt = "" }: { x: number; y: number; w: number; h: number; src: string; alt?: string }) => (
  <div className="absolute overflow-hidden" style={{ ...pos(x, y, w), height: h }}>
    <img alt={alt} loading="lazy" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={src} />
  </div>
);
/** 45°-rotated arrow line, as drawn in the design */
export const Arrow45 = ({ x, y, size, w, src, inset }: { x: number; y: number; size: number; w: number; src: string; inset: string }) => (
  <div className="absolute flex items-center justify-center" style={{ left: x, top: y, width: size, height: size }}>
    <div className="-rotate-45 flex-none"><div className="h-0 relative" style={{ width: w }}><div className={`absolute ${inset}`}><img alt="" className="block max-w-none size-full" src={src} /></div></div></div>
  </div>
);
