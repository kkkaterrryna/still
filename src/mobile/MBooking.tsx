import { A } from "../asset";
import { ROOMS, nok } from "../content";
import { ROOMS as ORDER, roomPath } from "../engine";
import { Calendar, GUESTS, fmtField, fmtLong, useBooking } from "../pages/Booking";
import { Button, H1, Img, Labels, MPage, P, Rule, Section, TextLink, href, useGo } from "./ui";

const IMG = { fjord: A("aa13f5c1f84efc54.jpg"), panorama: A("b3862c5fa3c4bfaa.jpg"), signature: A("3797b13bb172d0e9.jpg") };
const icCal = A("1368f68fce5b10e5.svg");
const icChev = A("d6fa7f8ca3b3ce9d.svg");
const icSel = A("4c85de679cf8de90.svg");
const icUnsel = A("fabeec2fe39b6564.svg");
const icCheck = A("13bd33baf9579207.svg");

const H = ({ children }: { children: string }) => <h2 className="mt-4 font-manrope text-[28px] sm:text-[34px] leading-tight tracking-[-0.01em] text-[#1d2524]">{children}</h2>;
const Step = ({ children }: { children: string }) => <p className="font-dm text-[13px] tracking-[0.04em] uppercase text-[#53615d]">{children}</p>;

function Input({ label, value, onChange, type = "text", bad, auto, area }: { label: string; value: string; onChange: (v: string) => void; type?: string; bad?: boolean; auto?: string; area?: boolean }) {
  const cls = `field font-dm text-[17px] ${area ? "h-[110px] leading-[1.4]" : ""}`;
  return (
    <label className={`flex bg-[#f7f7f4] border ${bad ? "border-[#1d2524] border-[1.5px]" : "border-[#53615d]"} px-4 ${area ? "py-3.5" : "h-[58px] items-center"} focus-within:border-[#1d2524] transition-colors`}>
      <span className="sr-only">{label}</span>
      {area
        ? <textarea className={cls} placeholder={label} value={value} onChange={(e) => onChange(e.target.value)} />
        : <input className={cls} type={type} placeholder={label} value={value} autoComplete={auto} onChange={(e) => onChange(e.target.value)} />}
    </label>
  );
}

export default function MBooking() {
  const go = useGo();
  const b = useBooking(() => document.getElementById("details")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  const r = ROOMS[b.room];
  const total = r.price * b.nights;

  const dateField = (which: "in" | "out", label: string) => {
    const v = which === "in" ? b.inD : b.outD;
    return (
      <div className="relative">
        <p className="font-dm text-[15px] text-[#53615d] mb-2">{label}</p>
        <button type="button" onClick={() => b.setCal(b.cal === which ? null : which)} aria-haspopup="dialog" aria-expanded={b.cal === which}
          className="w-full h-[58px] border border-[#53615d] px-4 flex items-center justify-between font-dm text-[17px] text-[#53615d] active:bg-[#eeefeb]">
          <span className={v ? "text-[#1d2524]" : ""}>{v ? fmtField(v) : "Date"}</span><img src={icCal} alt="" className="size-[22px]" />
        </button>
      </div>
    );
  };

  return (
    <MPage>
      <Section className="!pt-10 !pb-12">
        <Labels left="Reservations" right="Your time at STILL." />
        <H1 className="mt-8">Your stay begins here.</H1>
        <P className="mt-5">A few simple details, and your retreat is one step closer.</P>
      </Section>

      <section className="bg-[#f7f7f4] pb-16">
        <div className="mx-auto w-full max-w-[760px] px-5 sm:px-10">
          {/* 01 dates */}
          <Step>01 / Your stay</Step>
          <H>Choose your dates.</H>
          <div className="relative mt-6">
            <div className="grid grid-cols-2 gap-3">
              {dateField("in", "Check-in")}
              {dateField("out", "Check-out")}
            </div>
            {b.cal && (
              <Calendar value={b.cal === "in" ? b.inD : b.outD} min={b.minFor(b.cal)} onClose={() => b.setCal(null)} onPick={(d) => b.pickDate(b.cal!, d)}
                className="absolute z-20 top-[92px] left-0 right-0 sm:right-auto sm:w-[360px]" />
            )}
          </div>
          <div className="relative mt-3">
            <button type="button" onClick={() => b.setGOpen(!b.gOpen)} aria-haspopup="listbox" aria-expanded={b.gOpen}
              className="w-full h-[58px] border border-[#53615d] px-4 flex items-center justify-between font-dm text-[17px] text-[#53615d] active:bg-[#eeefeb]">
              <span className={b.guests ? "text-[#1d2524]" : ""}>{b.guests ?? "Guests"}</span>
              <img src={icChev} alt="" className={`size-[22px] transition-transform ${b.gOpen ? "rotate-180" : ""}`} />
            </button>
            {b.gOpen && (
              <ul role="listbox" className="absolute z-20 top-[57px] inset-x-0 bg-[#f7f7f4] border border-[#53615d] shadow-[0_18px_40px_rgba(29,37,36,0.12)] fade-in">
                {GUESTS.map((g) => (
                  <li key={g}><button type="button" role="option" aria-selected={b.guests === g} onClick={() => { b.setGuests(g); b.setGOpen(false); }}
                    className={`w-full text-left font-dm text-[17px] px-4 py-4 ${b.guests === g ? "bg-[#e7e9e5] text-[#1d2524]" : "text-[#53615d] active:bg-[#e7e9e5]"}`}>{g}</button></li>
                ))}
              </ul>
            )}
          </div>

          {/* 02 room */}
          <Rule className="mt-12" />
          <div className="mt-10"><Step>02 / Your room</Step></div>
          <H>Find your space.</H>
          <div className="mt-6 space-y-3" role="radiogroup" aria-label="Choose your room">
            {ORDER.map((id) => {
              const it = ROOMS[id], on = id === b.room;
              return (
                <button type="button" role="radio" aria-checked={on} key={id} onClick={() => b.setRoom(id)}
                  className={`w-full border border-[#53615d] px-4 py-4 flex items-center gap-4 text-left transition-colors ${on ? "bg-[#e7e9e5]" : "bg-[#f7f7f4] active:bg-[#eeefeb]"}`}>
                  <img src={on ? icSel : icUnsel} alt="" className="size-[22px] shrink-0" />
                  <span className="flex-1 min-w-0">
                    <span className="block font-dm font-medium text-[20px] text-[#1d2524]">{it.name}</span>
                    <span className="block font-dm text-[15px] text-[#53615d]">{it.meta}</span>
                  </span>
                  <span className="font-dm text-[17px] text-[#1d2524] whitespace-nowrap">{nok(it.price)}</span>
                </button>
              );
            })}
          </div>

          {/* summary */}
          <div className="mt-10 bg-[#e7e9e5] p-5 sm:p-8">
            <Step>Your reservation</Step>
            <p className="mt-3 font-manrope text-[28px] text-[#1d2524]">Stay summary.</p>
            <Img key={b.room} src={IMG[b.room]} alt={r.name} ratio="4 / 3" className="mt-6 fade-in" pos={b.room === "signature" ? "30% 50%" : undefined} />
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <p className="font-dm font-medium text-[24px] text-[#1d2524]">{r.name}</p>
                <p className="mt-1 font-dm text-[15px] text-[#53615d]">{r.meta}</p>
              </div>
              <a href={href(roomPath(b.room))} onClick={go(roomPath(b.room))} className="mt-1.5 font-dm font-semibold text-[14px] tracking-[0.03em] uppercase text-[#53615d] border-b border-current pb-0.5 whitespace-nowrap">View details</a>
            </div>
            <Rule className="mt-6" />
            <dl className="mt-5 space-y-3 font-dm text-[16px]">
              {[["Check-in", fmtLong(b.shownIn)], ["Check-out", fmtLong(b.shownOut)], ["Duration", `${b.nights} ${b.nights === 1 ? "night" : "nights"}`], ["Guests", b.guests ?? "2 adults"]].map(([k, v]) => (
                <div key={k} className="flex justify-between"><dt className="text-[#53615d]">{k}</dt><dd className="text-[#1d2524]">{v}</dd></div>
              ))}
            </dl>
            <Rule className="mt-5" />
            <div className="mt-5 flex justify-between font-dm text-[16px]"><span className="text-[#53615d]">{nok(r.price)} × {b.nights} {b.nights === 1 ? "night" : "nights"}</span><span className="text-[#1d2524]">{nok(total)}</span></div>
            <Rule className="mt-5" />
            <p className="mt-5 font-dm text-[13px] tracking-[0.04em] uppercase text-[#53615d]">Total for your stay</p>
            <p className="mt-1 font-dm font-medium text-[30px] text-[#1d2524]">{nok(total)}</p>
          </div>

          {/* 03 details */}
          <Rule className="mt-12" />
          <div id="details" className="mt-10 scroll-mt-20"><Step>03 / Your details</Step></div>
          <H>Make yourself known.</H>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Input label="First name *" value={b.f.first} auto="given-name" bad={b.tried && b.missing.first} onChange={(v) => b.setF({ ...b.f, first: v })} />
            <Input label="Last name *" value={b.f.last} auto="family-name" bad={b.tried && b.missing.last} onChange={(v) => b.setF({ ...b.f, last: v })} />
            <Input label="Email address *" type="email" value={b.f.email} auto="email" bad={b.tried && b.missing.email} onChange={(v) => b.setF({ ...b.f, email: v })} />
            <Input label="Phone number *" type="tel" value={b.f.phone} auto="tel" bad={b.tried && b.missing.phone} onChange={(v) => b.setF({ ...b.f, phone: v })} />
            <div className="sm:col-span-2"><Input area label="Special requests (optional)" value={b.f.notes} onChange={(v) => b.setF({ ...b.f, notes: v })} /></div>
          </div>
          {b.tried && !b.ok && b.agree && <p className="mt-3 font-dm text-[15px] text-[#1d2524]">Please fill in the fields marked with *.</p>}

          {/* 04 confirmation */}
          <Rule className="mt-12" />
          <div className="mt-10"><Step>04 / Confirmation</Step></div>
          <button type="button" role="checkbox" aria-checked={b.agree} onClick={() => b.setAgree(!b.agree)} className="mt-6 flex items-start gap-4 text-left">
            <span className={`relative mt-0.5 size-[22px] shrink-0 ${b.agree ? "" : "border-[#53615d] border-[1.5px]"}`}>{b.agree && <img src={icCheck} alt="" className="absolute inset-0 size-full" />}</span>
            <span className="font-dm text-[17px] leading-[1.4] text-[#53615d]">I agree to the booking terms and conditions.</span>
          </button>
          <Button onClick={b.confirm} disabled={!b.agree} className="mt-8">confirm reservation</Button>

          <div className="mt-14 border-t border-[#cbd0cb] pt-8">
            <h3 className="font-dm font-medium text-[22px] text-[#1d2524]">Need a little help?</h3>
            <P className="mt-1.5">We're here to help you plan your stay.</P>
            <TextLink onClick={() => b.open("contact")} className="mt-5">Get in touch</TextLink>
          </div>
        </div>
      </section>
    </MPage>
  );
}
