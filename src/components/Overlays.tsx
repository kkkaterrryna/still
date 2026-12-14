import { useNavigate } from "react-router";
import { A } from "../asset";
import { useOverlay, useScale } from "../engine";

const logo = A("c4153a873e9529e5.svg");
const close = A("8caa17e35b8d120a.svg");
const line = A("c9ea53ab01a8f7d1.svg");
const lineTop = A("f33bd7fb38d6ca67.svg");
const check = A("2d599f6438c84387.svg");
const back = A("5e4cf1eebf2f7535.svg");
const mail = A("453f7ea1cf382a83.svg");
const pin = A("950c748aa3fef720.svg");
const out = A("8c631e8405d18108.svg");

const HLine = ({ src = line }: { src?: string }) => (
  <div className="h-0 relative shrink-0 w-full">
    <div className="absolute inset-[-1px_0_0_0]"><img alt="" className="block max-w-none size-full" src={src} /></div>
  </div>
);

function Head({ onHome, onClose }: { onHome: () => void; onClose: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <a href="#" aria-label="STILL. home" onClick={(e) => { e.preventDefault(); onHome(); }} className="block h-[42.376px] relative shrink-0 w-[85.29px] cursor-pointer">
        <div className="absolute inset-[-8.32%_0_0_0]"><img alt="STILL." className="block max-w-none size-full" src={logo} /></div>
      </a>
      <button type="button" aria-label="Close" onClick={onClose} className="block relative shrink-0 size-[24px] cursor-pointer hover:opacity-70 transition-opacity">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={close} />
      </button>
    </div>
  );
}

function Confirmation({ onHome, onClose }: { onHome: () => void; onClose: () => void }) {
  return (
    <div className="bg-[#f7f7f4] content-stretch flex flex-col items-start pb-[33px] pl-[41px] pr-[30px] pt-[27px] relative size-full">
      <div className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0 w-[569px]">
        <Head onHome={onHome} onClose={onClose} />
        <HLine />
        <div className="content-stretch flex flex-col gap-[22px] items-center relative shrink-0 w-[358px]">
          <div className="relative shrink-0 size-[62px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={check} /></div>
          <p className="font-dm font-normal leading-[normal] min-w-full relative shrink-0 text-[#53615d] text-[12px] text-center w-[min-content]">RESERVATION CONFIRMED</p>
          <p className="font-manrope font-normal leading-[normal] min-w-full relative shrink-0 text-[#1d2524] text-[40px] tracking-[-0.8px] w-[min-content] whitespace-nowrap">See you by the fjord.</p>
          <p className="font-dm font-normal h-[47px] leading-[normal] relative shrink-0 text-[#53615d] text-[12px] text-center w-[283px]">
            Your reservation is confirmed. A little time away from the everyday is now yours. We look forward to welcoming you to STILL.
          </p>
          <a href="#" onClick={(e) => { e.preventDefault(); onHome(); }} className="cursor-pointer grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 hover:opacity-70 transition-opacity">
            <p className="col-1 font-dm font-normal leading-[normal] ml-[38px] mt-0 relative row-1 text-[#53615d] text-[16px] whitespace-nowrap">BACK TO HOME</p>
            <div className="col-1 flex h-0 items-center justify-center ml-0 mt-[10px] relative row-1 w-[21px]">
              <div className="flex-none rotate-180"><div className="h-0 relative w-[21px]"><div className="absolute inset-[-3.68px_-2.38%]"><img alt="" className="block max-w-none size-full" src={back} /></div></div></div>
            </div>
          </a>
        </div>
        <HLine />
        <div className="content-stretch flex font-dm font-normal items-center justify-between leading-[normal] relative shrink-0 text-[#53615d] text-[12px] w-full whitespace-nowrap">
          <p>AURLAND, NORWAY</p><p>A QUIETER WAY TO STAY.</p>
        </div>
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex items-center justify-center relative shrink-0 size-[12px]">
      <div className="-rotate-45 -scale-y-100 flex-none"><div className="h-0 relative w-[16.971px]"><div className="absolute inset-[-7.36px_-5.89%]"><img alt="" className="block max-w-none size-full" src={out} /></div></div></div>
    </div>
  );
}

function GetInTouch({ onHome, onClose }: { onHome: () => void; onClose: () => void }) {
  return (
    <div className="bg-[#f7f7f4] content-stretch flex flex-col items-start justify-between pb-[32px] pl-[35px] pr-[36px] pt-[26px] relative size-full">
      <div className="content-stretch flex flex-col h-[71px] items-start relative shrink-0 w-full">
        <div className="flex flex-[1_0_0] items-center min-h-px w-full"><Head onHome={onHome} onClose={onClose} /></div>
        <div className="flex-[1_0_0] min-h-px relative w-full">
          <div className="absolute inset-[-1px_0_0_0]"><img alt="" className="block max-w-none size-full" src={lineTop} /></div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[36px] items-start min-h-px relative w-full">
        <div className="content-stretch flex flex-col gap-[39px] items-start relative shrink-0 w-full">
          <div className="content-stretch flex flex-col font-normal gap-[14px] items-start leading-[normal] relative shrink-0 w-full">
            <div className="content-stretch flex font-dm items-center justify-between relative shrink-0 text-[#53615d] text-[12px] w-full whitespace-nowrap">
              <p>GET IN TOUCH</p><p>HERE TO HELP</p>
            </div>
            <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
              <p className="font-manrope relative shrink-0 text-[#1d2524] text-[40px] tracking-[-0.8px] w-full">Let’s talk about your stay.</p>
              <p className="font-dm relative shrink-0 text-[#53615d] text-[12px] w-full">Whether you're planning your visit, have a special request or simply want to know a little more about STILL., we'd love to hear from you.</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
            <a className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full cursor-pointer group" href="mailto:hello@still.example?subject=Reservation%20enquiry">
              <HLine />
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-full group-hover:opacity-70 transition-opacity">
                <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
                  <div className="relative shrink-0 size-[20px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={mail} /></div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start leading-[normal] relative shrink-0 text-left w-[177px]">
                    <p className="font-dm font-normal text-[#53615d] text-[10px] w-full">GENERAL ENQUIRIES &amp; RESERVATIONS</p>
                    <p className="font-dm font-medium text-[#1d2524] text-[14px] w-full">hello@still.example</p>
                  </div>
                </div>
                <Arrow />
              </div>
              <HLine />
            </a>
            <a className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full cursor-pointer group" href="https://www.google.com/maps?q=60.90576,7.18698" target="_blank" rel="noreferrer">
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-full group-hover:opacity-70 transition-opacity">
                <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
                  <div className="relative shrink-0 size-[20px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={pin} /></div>
                  <div className="content-stretch flex flex-col font-dm font-normal gap-[6px] items-start leading-[normal] relative shrink-0 text-left w-[105px]">
                    <p className="text-[#53615d] text-[10px] w-full">FIND US</p>
                    <p className="text-[#1d2524] text-[14px] w-full">Aurland, Norway</p>
                    <p className="text-[#53615d] text-[12px] w-full">Western Norway</p>
                  </div>
                </div>
                <Arrow />
              </div>
              <HLine />
            </a>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] font-dm font-normal items-center justify-between leading-[normal] min-h-px relative text-[#53615d] text-[12px] w-full whitespace-nowrap">
          <p>AURLAND, NORWAY</p><p>A QUIETER WAY TO STAY.</p>
        </div>
      </div>
    </div>
  );
}

export function Overlays() {
  const { overlay, close } = useOverlay();
  const navigate = useNavigate();
  const k = useScale();
  if (!overlay) return null;
  // overlay is drawn at the same scale as the page, but never larger than ~92% of the viewport
  const ko = Math.min(k, (window.innerHeight * 0.92) / 520, (window.innerWidth * 0.94) / 640);
  const home = () => { close(); navigate("/"); };
  return (
    <div className="overlay-backdrop" onMouseDown={(e) => e.target === e.currentTarget && close()} role="dialog" aria-modal="true"
      aria-label={overlay === "contact" ? "Get in touch" : "Reservation confirmed"}>
      <div className="overlay-card" style={{ ["--ko" as string]: ko }}>
        {overlay === "contact" ? <GetInTouch onHome={home} onClose={close} /> : <Confirmation onHome={home} onClose={close} />}
      </div>
    </div>
  );
}
