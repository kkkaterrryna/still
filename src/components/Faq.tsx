import { useState } from "react";
import { A } from "../asset";

/* "Good to know" accordion (Figma Accordeon 81:251 Open / 81:260 Closed) */
const minus = A("bc640ca2d6131c7e.svg");
const plus = A("8077002d156cfccc.svg");
const rule = A("6aa25ee430a497bb.svg");

export function Faq({ items }: { items: { title: string; body: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="absolute content-stretch flex flex-col gap-[40px] items-start left-[689px] top-[3239px] w-[677px]" data-node-id="82:1301">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <div key={i} className={`content-stretch flex flex-col items-end relative shrink-0 w-full ${on ? "gap-[35px]" : "gap-[20px]"}`}>
            <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)}
              className="cursor-pointer grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 text-left group">
              <p className="col-1 font-dm font-medium leading-[normal] ml-[57px] mt-0 relative row-1 text-[30px] text-[#1d2524] whitespace-nowrap group-hover:opacity-70 transition-opacity">{it.title}</p>
              <p className="col-1 font-dm font-normal leading-[normal] ml-0 mt-[4px] relative row-1 text-[#53615d] text-[24px] whitespace-nowrap">{String(i + 1).padStart(2, "0")}</p>
              {on ? (
                <div className="col-1 flex h-0 items-center justify-center ml-[653px] mt-[19px] relative row-1 w-[24px]">
                  <div className="flex-none rotate-180"><div className="h-0 relative w-[24px]"><div className="absolute inset-[-3px_0_0_0]"><img alt="" className="block max-w-none size-full" src={minus} /></div></div></div>
                </div>
              ) : (
                <div className="col-1 ml-[653px] mt-[8px] relative row-1 size-[24px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={plus} /></div>
              )}
            </button>
            <p className={`font-dm font-normal leading-[normal] relative shrink-0 text-[#53615d] text-[24px] w-[619px] ${on ? "fade-in" : "h-px opacity-0 overflow-hidden"}`} aria-hidden={!on}>{it.body}</p>
            <div className="h-0 relative shrink-0 w-full"><div className="absolute inset-[-2px_0_0_0]"><img alt="" className="block max-w-none size-full" src={rule} /></div></div>
          </div>
        );
      })}
    </div>
  );
}
