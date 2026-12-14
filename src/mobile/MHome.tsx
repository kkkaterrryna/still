import { useState } from "react";
import { A } from "../asset";
import { MAPS_URL, ROOMS } from "../content";
import { ROOMS as ORDER, roomPath } from "../engine";
import { Button, H2, Img, Labels, MPage, P, Rule, Section, TextLink, Wrap, Arrow } from "./ui";

const HERO = A("9ded63b3f9ded0ab.png");
const PIN = A("65ff5036dca5ead6.svg");

function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[620px] max-h-[980px] overflow-hidden bg-[#1d2524]">
      <img src={HERO} alt="STILL. on the shore of Aurlandsfjord" className="absolute inset-0 size-full object-cover object-[30%_50%]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/[0.02] to-black/55" />
      <Wrap className="relative h-full flex flex-col pt-[88px] pb-6">
        {/* the "Room for stillness." card */}
        <div className="bg-[#e7e9e5] p-[11px] pt-0 w-[min(64vw,300px,calc((100svh-330px)*0.77))] sm:w-[min(46vw,380px,calc((100svh-330px)*0.77))] min-w-[200px] shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
          <p className="font-manrope text-[24px] sm:text-[28px] leading-none text-black py-[18px] px-[2px]">
            Room for <span className="font-bold">stillness.</span>
          </p>
          <div className="relative w-full overflow-hidden" style={{ aspectRatio: "446 / 456" }}>
            <img src={HERO} alt="" className="absolute max-w-none" style={{ width: "454.5%", height: "250%", left: "-72.7%", top: "-80%" }} />
          </div>
        </div>
        <div className="mt-auto max-w-[420px] ml-auto pl-6 sm:pl-0">
          <p className="flex items-center gap-2 font-dm text-[12px] tracking-[0.06em] uppercase text-white">
            <img src={PIN} alt="" className="size-[16px]" /> Aurland, Norway — 61° N · 07° E
          </p>
          <p className="mt-3 font-dm text-[17px] leading-[1.45] text-white">A contemporary retreat shaped by nature, architecture and quiet moments.</p>
          <TextLink to="/about" light className="mt-5 !text-[18px]">discover still.</TextLink>
        </div>
        <a href="#philosophy" className="mt-8 self-center inline-flex items-center gap-2 font-dm text-[12px] tracking-[0.06em] uppercase text-[#f7f7f4]">
          scroll to explore <Arrow dir="s" className="size-[10px]" />
        </a>
      </Wrap>
    </section>
  );
}

function Accordion() {
  const [open, setOpen] = useState(0);
  return (
    <div className="mt-10 border-t border-[#cbd0cb]">
      {ORDER.map((id, i) => {
        const r = ROOMS[id], on = open === i;
        return (
          <div key={id} className="border-b border-[#cbd0cb]">
            <button type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)} className="w-full flex items-center justify-between gap-4 py-5 text-left">
              <span className="flex items-baseline gap-4">
                <span className="font-dm text-[15px] text-[#53615d]">{r.n}</span>
                <span className={`font-dm text-[22px] ${on ? "font-medium text-[#1d2524]" : "text-[#53615d]"}`}>{r.name}</span>
              </span>
              <span className={`relative size-5 text-[#53615d] transition-transform duration-300 ${on ? "rotate-45" : ""}`} aria-hidden>
                <span className="absolute left-0 top-1/2 h-px w-5 bg-current" /><span className="absolute top-0 left-1/2 w-px h-5 bg-current" />
              </span>
            </button>
            {on && (
              <div className="pb-8 fade-in">
                <Img src={[A("aa13f5c1f84efc54.jpg"), A("b3862c5fa3c4bfaa.jpg"), A("3797b13bb172d0e9.jpg")][i]} alt={r.name} ratio="4 / 5" className="sm:!aspect-[16/10]" pos={i === 2 ? "40% 50%" : undefined} />
                <p className="mt-5 font-dm text-[15px] text-[#53615d]">{r.meta}</p>
                <P className="mt-3">{r.homeText}</P>
                <TextLink to={roomPath(id)} className="mt-5">view room</TextLink>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const EXP = [
  { n: "01", title: "Fjordside Sauna", text: "Warmth, water and uninterrupted views. A quiet ritual inspired by Nordic traditions.", img: A("ab1c2b96c0c8ddc7.jpg"), ratio: "4 / 5" },
  { n: "02", title: "Seasonal Dining", text: "Thoughtfully prepared dishes inspired by local ingredients and the changing seasons.", img: A("216c649f4bc398ed.jpg"), ratio: "4 / 3" },
  { n: "03", title: "Nature & Trails", text: "Discover the beauty of Aurland at your own pace, from peaceful waterfront walks to mountain trails.", img: A("f4bcc43cc40acd01.jpg"), ratio: "4 / 3" },
];

export default function MHome() {
  return (
    <MPage overlayHeader>
      <Hero />

      <Section id="philosophy">
        <Labels left="01 / The philosophy" right="STILL. — Aurland, Norway" />
        <H2 className="mt-8">Let the landscape set the pace.</H2>
        <Rule className="mt-8" />
        <P className="mt-8">At STILL., days unfold at their own rhythm. Framed by the Aurlandsfjord, our retreat brings architecture, nature and quiet comfort together — leaving space for whatever you came here to find.</P>
        <TextLink to="/rooms" className="mt-7">discover our spaces</TextLink>
      </Section>

      <Section tone="mist">
        <Labels left="02 / Accommodation" right="20 rooms & suites" />
        <H2 className="mt-8">Spaces shaped by the view.</H2>
        <Accordion />
      </Section>

      <Section>
        <Labels left="03 / The surroundings" right="Aurland — Western Norway" />
        <div className="relative mt-8 -mx-5 sm:mx-0">
          <Img src={A("9eeb2a5adcb956e3.png")} alt="Aurlandsfjord" ratio="4 / 3" pos="50% 100%" />
          <img src={A("ad4c6ed63912669d.svg")} alt="" className="absolute left-1/2 top-[45%] w-[46%] -translate-x-1/2 -translate-y-1/2" />
        </div>
        <H2 className="mt-10">Beyond the ordinary.</H2>
        <Rule className="mt-8" />
        <P className="mt-8">Surrounded by towering mountains and the still waters of the Aurlandsfjord, STILL. offers a place to reconnect with nature. Here, the landscape is not simply a view — it becomes part of the experience.</P>
        <TextLink to={MAPS_URL} ext className="mt-7">explore the location</TextLink>
      </Section>

      <Section tone="mist">
        <Labels left="04 / Experiences" right="The STILL. experience" />
        <H2 className="mt-8">Nothing to rush.</H2>
        <Rule className="mt-8" />
        <P className="mt-8">From the warmth of a fjordside sauna to seasonal flavours and unhurried walks, every experience invites you to take your time.</P>
        <div className="mt-12 grid gap-12 sm:grid-cols-2 sm:gap-x-8">
          {EXP.map((e, i) => (
            <article key={e.n} className={i === 0 ? "sm:col-span-2" : ""}>
              <Img src={e.img} alt={e.title} ratio={e.ratio} />
              <div className="mt-5 flex items-baseline justify-between">
                <h3 className="font-dm font-medium text-[22px] text-[#1d2524]">{e.title}</h3>
                <span className="font-dm text-[15px] text-[#53615d]">{e.n}</span>
              </div>
              <P className="mt-2">{e.text}</P>
            </article>
          ))}
        </div>
      </Section>

      <section className="bg-[#f7f7f4] py-10 sm:py-14">
        <Wrap>
          <div className="bg-[#344d46] px-6 py-10 sm:p-12 overflow-hidden">
            <Labels light left="05 / Invitation" right="STILL. — Fjord retreat" />
            <H2 light className="mt-8">Nowhere else to be.</H2>
            <Rule light className="mt-8 max-w-[320px]" />
            <P light className="mt-8">Your time at STILL. begins with a room, a view, and the freedom to slow down. Find your place by the fjord.</P>
            <Button to="/booking" light className="mt-8 sm:max-w-[360px]">Book your stay</Button>
            <img src={A("map@2x.jpg")} alt="Map of Aurlandsfjord showing STILL. near Aurlandsvangen" className="mt-8 -mx-6 w-[calc(100%+3rem)] max-w-none sm:mx-auto sm:w-full sm:max-w-[560px]" loading="lazy" />
            <Rule light className="mt-6" />
            <Labels light className="mt-5" left={<span className="font-normal">Aurland · Norway</span>} right="61° N · 07° E" />
          </div>
        </Wrap>
      </section>
    </MPage>
  );
}
