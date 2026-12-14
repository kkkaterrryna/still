import { useState } from "react";
import { useNavigate } from "react-router";
import { A } from "../asset";
import { roomPath, type Room } from "../engine";

/* Accommodation Accordion (Figma 92:900 — variants Fjord / Panorama / Signature) */

const MASK = A("fac31a1fa035c2ed.svg");
const arrowUp = A("a2ec97de8853270c.svg");
const arrowCta = A("345dfb3f48119380.svg");
const ctaLine = A("1c6601be7adc0882.svg");
const divider = A("9dbb74ac20a9d827.svg");
const plus = A("63c9d6e6c42a534d.svg");

const ITEMS: { room: Room; name: string; meta: string; text: string; img: string; box: string }[] = [
  { room: "fjord", name: "Fjord Room", meta: "28 m² · 2 guests", text: "A peaceful retreat with natural materials and uninterrupted views of the fjord.",
    img: A("aa13f5c1f84efc54.jpg"), box: "absolute aspect-[1024/1024] left-[-24.01%] mask-position-[158px_0px] right-0 top-0" },
  { room: "panorama", name: "Panorama Suite", meta: "42 m² · 2 guests", text: "Generous living space with floor-to-ceiling windows that bring the surrounding landscape indoors.",
    img: A("b3862c5fa3c4bfaa.jpg"), box: "absolute left-[-226px] mask-position-[226px_0px] size-[900px] top-0" },
  { room: "signature", name: "Signature Suite", meta: "58 m² · 2 guests", text: "Our most spacious accommodation, thoughtfully designed for privacy, comfort, and complete relaxation.",
    img: A("3797b13bb172d0e9.jpg"), box: "absolute h-[816px] left-[-18px] mask-position-[18px_0px] top-0 w-[1402px]" },
];

// top offset of each item for every open state, straight from the three variants
const TOP: number[][] = [
  [28, 376, 497],
  [28, 149, 528],
  [28, 157, 286],
];

const Line = () => (
  <div className="h-0 relative shrink-0 w-full">
    <div className="absolute inset-[-1px_0_0_0]"><img alt="" className="block max-w-none size-full" src={divider} /></div>
  </div>
);

export function HomeAccordion({ className }: { className: string }) {
  const [open, setOpen] = useState(0);
  const navigate = useNavigate();
  const cur = ITEMS[open];
  return (
    <div className={className} data-node-id="92:863">
      <p className="absolute font-dm font-normal top-[816px] left-0 leading-[normal] text-[#53615d] text-[20px] whitespace-nowrap">SELECTED SPACE / 0{open + 1}</p>
      <div className="absolute h-[791px] left-0 overflow-clip top-0 w-[658px]">
        <div key={cur.room} className={`${cur.box} mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[658px_791px] fade-in`} style={{ maskImage: `url("${MASK}")` }}>
          <img alt={cur.name} className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={cur.img} />
        </div>
      </div>

      {ITEMS.map((it, i) => {
        const top = TOP[open][i];
        const num = `0${i + 1}`;
        const last = i === ITEMS.length - 1;
        if (i === open) {
          return (
            <div key={it.room} className="absolute left-[706px] w-[574px] flex flex-col gap-[42px] items-start transition-[top] duration-300" style={{ top }}>
              <div className="content-stretch flex flex-col gap-[24px] items-end relative shrink-0 w-full">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                  <div className="content-stretch flex gap-[25px] items-center leading-[normal] relative shrink-0 whitespace-nowrap">
                    <p className="font-dm font-normal text-[#53615d] text-[20px]">{num}</p>
                    <p className="font-dm font-medium text-[30px] text-[#1d2524]">{it.name}</p>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0 size-[17px]">
                    <div className="-rotate-45 flex-none"><div className="h-0 relative w-[24.042px]"><div className="absolute inset-[-11.05px_-6.24%]"><img alt="" className="block max-w-none size-full" src={arrowUp} /></div></div></div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-[447px] fade-in">
                  <p className="font-dm font-normal leading-[normal] text-[#53615d] text-[20px]">{it.meta}</p>
                  <p className="font-dm font-normal leading-[normal] text-[#53615d] text-[24px]">{it.text}</p>
                  <a href={`#${roomPath(it.room)}`} onClick={(e) => { e.preventDefault(); navigate(roomPath(it.room)); }}
                    className="cursor-pointer grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 hover:opacity-70 transition-opacity">
                    <p className="col-1 font-dm font-normal leading-[normal] ml-0 mt-0 relative row-1 text-[#344d46] text-[24px] text-center uppercase whitespace-nowrap">view room</p>
                    <div className="col-1 flex h-[16px] items-center justify-center ml-[148px] mt-[7px] relative row-1 w-[12px]">
                      <div className="flex-none rotate-[-53.13deg]"><div className="h-0 relative w-[20px]"><div className="absolute inset-[-5.52px_-3.75%]"><img alt="" className="block max-w-none size-full" src={arrowCta} /></div></div></div>
                    </div>
                    <div className="col-1 h-0 ml-0 mt-[35px] relative row-1 w-[135px]"><div className="absolute inset-[-1.5px_0_0_0]"><img alt="" className="block max-w-none size-full" src={ctaLine} /></div></div>
                  </a>
                </div>
              </div>
              <Line />
            </div>
          );
        }
        return (
          <button type="button" key={it.room} onClick={() => setOpen(i)} aria-expanded={false}
            className={`absolute left-[706px] w-[574px] cursor-pointer flex flex-col gap-[42px] items-start text-left transition-[top] duration-300 group`} style={{ top }}>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full group-hover:opacity-70 transition-opacity">
              <div className={`content-stretch flex font-dm font-normal ${i === 0 ? "gap-[25px]" : i === 1 ? "gap-[20px]" : "gap-[19px]"} items-center leading-[normal] relative shrink-0 text-[#53615d] whitespace-nowrap`}>
                <p className="text-[20px]">{num}</p>
                <p className="text-[30px]">{it.name}</p>
              </div>
              <div className="relative shrink-0 size-[24px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={plus} /></div>
            </div>
            {!last && <Line />}
          </button>
        );
      })}
    </div>
  );
}
