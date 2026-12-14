import { A } from "../asset";
import { ESSENTIALS, ICON, ROOMS, nok, type Feature } from "../content";
import { ROOMS as ORDER, bookPath, roomPath } from "../engine";
import { Arrow, Button, H1, H2, Img, Labels, MPage, P, Rule, Section, href, useGo } from "./ui";

export function Features({ items, cols = 2 }: { items: Feature[]; cols?: 1 | 2 }) {
  return (
    <ul className={`grid gap-x-6 gap-y-4 ${cols === 2 ? "grid-cols-1 min-[420px]:grid-cols-2" : "grid-cols-1"}`}>
      {items.map((f) => (
        <li key={f.text} className="flex items-start gap-3.5 font-dm text-[16px] leading-[1.4] text-[#53615d]">
          <span className="size-[22px] shrink-0 grid place-items-center"><img src={ICON[f.icon]} alt="" className="max-h-[22px] max-w-[22px]" /></span>
          <span className="pt-px">{f.text}</span>
        </li>
      ))}
    </ul>
  );
}

const jump = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function MRooms() {
  const go = useGo();
  return (
    <MPage>
      <Section className="!pt-10">
        <Labels left="01 / Rooms & suites" right="STILL. — Aurland, Norway" />
        <H1 className="mt-8">Space to feel at home.</H1>
        <P className="mt-6">From intimate rooms to expansive suites, every space at STILL. is designed around natural materials, quiet comfort and the changing light of Aurlandsfjord.</P>
        <Img src={A("5c0c603b68e0cfd4.jpg")} alt="A room at STILL." ratio="4 / 5" className="mt-10 sm:!aspect-[16/11]" eager />
        <a href="#find" onClick={jump("find")} className="mt-8 flex items-center justify-between border-t border-[#cbd0cb] pt-5 font-dm text-[15px] tracking-[0.03em] uppercase text-[#53615d]">
          Explore our rooms <Arrow dir="s" className="size-[13px]" />
        </a>
      </Section>

      <Section tone="mist" id="find">
        <Labels left="02 / Find your space" right="Three ways to stay" />
        <ul className="mt-8 border-t border-[#cbd0cb]">
          {ORDER.map((id) => (
            <li key={id}>
              <a href={`#${id}`} onClick={jump(id)} className="flex items-center gap-5 py-6 border-b border-[#cbd0cb] active:opacity-60">
                <span className="font-dm text-[16px] text-[#53615d] w-6">{ROOMS[id].n}</span>
                <span className="flex-1">
                  <span className="block font-dm font-medium text-[22px] text-[#1d2524]">{ROOMS[id].name}</span>
                  <span className="block mt-1 font-dm text-[15px] text-[#53615d]">{ROOMS[id].meta}</span>
                </span>
                <Arrow dir="se" className="size-[15px] text-[#1d2524]" />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {ORDER.map((id, i) => {
        const r = ROOMS[id];
        return (
          <Section key={id} id={id} tone={i === 1 ? "mist" : "chalk"}>
            <Labels left={r.section} right={`0${i + 1} of 03`} />
            <Img src={r.roomsImage} alt={r.name} ratio={id === "signature" ? "5 / 4" : "4 / 5"} className="mt-8" />
            <p className="mt-3 font-dm text-[12px] tracking-[0.04em] uppercase text-[#53615d]">{r.caption}</p>
            <H2 className="mt-8">{r.roomsHeadline}</H2>
            <P className="mt-5">{r.roomsText}</P>
            <Rule className="mt-8" />
            <div className="mt-7"><Features items={r.roomsFeatures} /></div>
            <Rule className="mt-8" />
            <div className="mt-6 flex items-center justify-between">
              <span className="font-dm text-[14px] tracking-[0.04em] uppercase text-[#53615d]">Starting from</span>
              <a href={href(roomPath(id))} onClick={go(roomPath(id))}
                className="font-dm font-semibold text-[14px] tracking-[0.04em] uppercase text-[#53615d] border-b border-current pb-0.5">View details</a>
            </div>
            <p className="mt-2 font-dm text-[30px] text-[#1d2524]">{nok(r.price)} <span className="text-[17px] text-[#53615d]">/ night</span></p>
            <Button to={bookPath(id)} className="mt-6">Book this room</Button>
          </Section>
        );
      })}

      <Section tone="mist">
        <Labels left="06 / The essentials" right="Before you arrive" />
        <div className="mt-8 grid gap-8 sm:grid-cols-3 sm:gap-6">
          {ESSENTIALS.map((e, i) => (
            <div key={e.title} className="border-t border-[#cbd0cb] pt-5">
              <div className="flex items-baseline gap-4">
                <span className="font-dm text-[15px] text-[#53615d]">0{i + 1}</span>
                <h3 className="font-dm font-medium text-[22px] text-[#1d2524]">{e.title}</h3>
              </div>
              <ul className="mt-3 pl-[34px] space-y-1.5">
                {e.items.map((x) => <li key={x} className="font-dm text-[16px] leading-[1.45] text-[#53615d]">{x}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Labels left="07 / Reservations" right="Your stay starts here" />
        <H2 className="mt-8">Find your kind of quiet.</H2>
        <Rule className="mt-8" />
        <P className="mt-8">Three distinct spaces, one extraordinary setting. Choose your dates and make room for a slower pace.</P>
        <Button to="/booking" className="mt-8">Check availability</Button>
      </Section>
    </MPage>
  );
}
