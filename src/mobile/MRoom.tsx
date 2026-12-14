import { useEffect, useRef, useState } from "react";
import { ICON, ROOMS, nok } from "../content";
import { DATA } from "../components/Gallery";
import { FAQ } from "../gen/RoomDetails";
import { ROOMS as ORDER, bookPath, roomPath, useOverlay, type Room } from "../engine";
import { Features } from "./MRooms";
import { Arrow, Button, H1, H2, Labels, MPage, P, Rule, Section, TextLink, Wrap, href, useGo } from "./ui";

/* swipeable gallery with the same four photos and captions as the desktop gallery */
function Gallery({ room }: { room: Room }) {
  const d = DATA[room];
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  useEffect(() => { ref.current?.scrollTo({ left: 0 }); setI(0); }, [room]);
  const onScroll = () => {
    const el = ref.current; if (!el) return;
    setI(Math.round(el.scrollLeft / el.clientWidth));
  };
  const go = (n: number) => {
    const el = ref.current; if (!el) return;
    const t = (n + 4) % 4;
    el.scrollTo({ left: t * el.clientWidth, behavior: "smooth" });
  };
  return (
    <div className="mt-6">
      <div ref={ref} onScroll={onScroll} className="flex overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-5 sm:mx-0" aria-roledescription="carousel">
        {d.imgs.map((im, n) => (
          <div key={n} className="relative shrink-0 w-full snap-center overflow-hidden bg-[#e7e9e5] sm:!aspect-[4/3]" style={{ aspectRatio: "600 / 760" }} aria-label={d.captions[n]}>
            <img src={im.src} alt={d.captions[n].split("— ")[1]?.toLowerCase() ?? ""} loading={n ? "lazy" : "eager"} className="absolute inset-0 size-full object-cover" />
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <p className="font-dm text-[13px] tracking-[0.04em] uppercase text-[#53615d]" aria-live="polite">{d.captions[i]}</p>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous photo" onClick={() => go(i - 1)} className="size-10 grid place-items-center border border-[#53615d] text-[#53615d] active:bg-[#e7e9e5]"><Arrow dir="w" className="size-[13px]" /></button>
          <button type="button" aria-label="Next photo" onClick={() => go(i + 1)} className="size-10 grid place-items-center border border-[#53615d] text-[#53615d] active:bg-[#e7e9e5]"><Arrow dir="e" className="size-[13px]" /></button>
        </div>
      </div>
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-t border-[#cbd0cb]">
      {FAQ.map((f, i) => {
        const on = open === i;
        return (
          <div key={f.title} className="border-b border-[#cbd0cb]">
            <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)} className="w-full flex items-start gap-4 py-5 text-left">
              <span className="font-dm text-[16px] text-[#53615d] pt-1 w-6 shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 font-dm font-medium text-[20px] leading-[1.3] text-[#1d2524]">{f.title}</span>
              <span className={`relative size-5 mt-1.5 shrink-0 text-[#53615d] transition-transform duration-300 ${on ? "rotate-45" : ""}`} aria-hidden>
                <span className="absolute left-0 top-1/2 h-px w-5 bg-current" /><span className="absolute top-0 left-1/2 w-px h-5 bg-current" />
              </span>
            </button>
            {on && <P className="pb-6 pl-10 !text-[16px] fade-in">{f.body}</P>}
          </div>
        );
      })}
    </div>
  );
}

export default function MRoom({ room }: { room: Room }) {
  const r = ROOMS[room];
  const go = useGo();
  const { open } = useOverlay();
  return (
    <MPage>
      <Wrap className="pt-5">
        <div className="flex items-center justify-between gap-4">
          <a href={href("/rooms")} onClick={go("/rooms")} className="inline-flex items-center gap-2 font-dm text-[13px] tracking-[0.04em] uppercase text-[#53615d]">
            <Arrow dir="w" className="size-[12px]" /> Back to rooms
          </a>
        </div>
        <nav aria-label="Rooms" className="mt-5 grid grid-cols-3 border-b border-[#e7e9e5]">
          {ORDER.map((id) => (
            <a key={id} href={href(roomPath(id))} onClick={go(roomPath(id))} aria-current={id === room ? "page" : undefined}
              className={`-mb-px pb-3 pt-1 text-center font-dm text-[14px] min-[400px]:text-[15px] sm:text-[17px] leading-tight border-b-2 ${id === room ? "border-[#1d2524] text-[#1d2524]" : "border-transparent text-[#53615d]"}`}>
              {ROOMS[id].name}
            </a>
          ))}
        </nav>
      </Wrap>

      <Section className="!pt-10">
        <Labels left="01 / Your private retreat" right="Intimate by design" />
        <div className="mt-8 flex items-end justify-between gap-4">
          <H1>{r.name}</H1>
          <span className="font-dm text-[13px] text-[#53615d] pb-2">{r.n} — 03</span>
        </div>
        <Gallery room={room} />
        <H2 className="mt-10 !text-[30px] sm:!text-[40px]">{r.headline}</H2>
        <P className="mt-5">{r.text}</P>
        <Rule className="mt-8" />
        <div className="mt-7"><Features items={r.features} /></div>
        <Rule className="mt-8" />
        <p className="mt-6 font-dm text-[14px] tracking-[0.04em] uppercase text-[#53615d]">From / per night</p>
        <p className="mt-2 font-dm text-[30px] text-[#1d2524]">{nok(r.price)}</p>
        <Button to={bookPath(room)} className="mt-6">Book this room</Button>
        <p className="mt-3 font-dm text-[14px] text-[#53615d]">Final rates depend on your selected dates.</p>
      </Section>

      <Section tone="mist">
        <Labels left="02 / Amenities" right="Comfort in every detail" />
        <H2 className="mt-8">Everything you need.</H2>
        <P className="mt-5">Thoughtfully considered essentials, designed to make every moment of your stay feel effortless.</P>
        <div className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-6">
          {r.amenities.map((a, i) => (
            <div key={a.title} className="border-t border-[#cbd0cb] pt-5">
              <p className="font-dm text-[15px] text-[#53615d]">0{i + 1}</p>
              <h3 className="mt-2 font-dm font-medium text-[22px] text-[#1d2524]">{a.title}</h3>
              <ul className="mt-4 space-y-3">
                {a.items.map((x) => (
                  <li key={x} className="flex items-start gap-3 font-dm text-[16px] leading-[1.4] text-[#53615d]">
                    <img src={ICON.check} alt="" className="size-[20px] shrink-0" />{x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Rule className="mt-10" />
        <Labels className="mt-5" left={<span className="font-normal">{r.name.toUpperCase()} / {r.size.toUpperCase()}</span>} right="Designed for two" />
      </Section>

      <Section>
        <Labels left="03 / Your stay" right="Good to know" />
        <H2 className="mt-8">Before you arrive.</H2>
        <P className="mt-5">Everything worth knowing before you make yourself at home.</P>
        <div className="mt-10"><Faq /></div>
        <p className="mt-10 font-dm text-[15px] text-[#53615d]">Have something else in mind?</p>
        <TextLink onClick={() => open("contact")} className="mt-3">Get in touch</TextLink>
      </Section>

      <section className="bg-[#f7f7f4] pb-10 sm:pb-14">
        <Wrap>
          <div className="bg-[#344d46] px-6 py-10 sm:p-12">
            <Labels light left="04 / Reservation" right="Your retreat awaits" />
            <H2 light className="mt-8">Make it yours.</H2>
            <P light className="mt-5">Your own quiet corner of Aurlandsfjord, waiting to be discovered.</P>
            <div className="mt-10 border-t border-[#e7e9e5]/40 pt-6">
              <p className="font-dm text-[13px] tracking-[0.04em] uppercase text-[#e7e9e5]">Your selected room</p>
              <p className="mt-3 font-dm font-medium text-[28px] text-[#f7f7f4]">{r.name}</p>
              <p className="mt-1 font-dm text-[15px] text-[#e7e9e5]">{r.size} / Up to 2 guests</p>
              <div className="mt-6 flex items-baseline justify-between">
                <span className="font-dm text-[15px] text-[#e7e9e5] uppercase tracking-[0.03em]">From / per night</span>
                <span className="font-dm text-[26px] text-[#f7f7f4]">{nok(r.price)}</span>
              </div>
              <Button to={bookPath(room)} light className="mt-6">Book this room</Button>
            </div>
            <Rule light className="mt-10" />
            <Labels light className="mt-5" left={<span className="font-normal">Aurland, Norway</span>} right="A quieter way to stay." />
          </div>
        </Wrap>
      </section>
    </MPage>
  );
}
