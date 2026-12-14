import { useEffect, useRef, useState, type ReactElement } from "react";
import { useNavigate, useParams } from "react-router";
import { A } from "../asset";
import { Footer, InnerNav, href } from "../components/Chrome";
import { Arrow45, Body, H1, H2, Label, Rule, Title } from "../components/prims";
import { Artboard, ROOMS, roomPath, scrollToDesignY, useOverlay, useScale, type Room } from "../engine";

/* Booking — Figma frames 92:392 / 162:1454 / 162:1623 (1440 × 2770).
   The three frames only differ by the selected room (Component 6/7), so one page with state. */

export const ROOM: Record<Room, { name: string; meta: string; price: number; w: number }> = {
  fjord: { name: "Fjord Room", meta: "28 m² · 2 guests", price: 2490, w: 160 },
  panorama: { name: "Panorama Suite", meta: "42 m² · 2 guests", price: 3690, w: 222 },
  signature: { name: "Signature Suite", meta: "58 m² · 2 guests", price: 4990, w: 222 },
};
export const nok = (n: number) => `NOK ${n.toLocaleString("en-US")}`;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const fmtLong = (d: Date) => `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
export const fmtField = (d: Date) => `${String(d.getDate()).padStart(2, "0")}-${String(d.getMonth() + 1).padStart(2, "0")}-${d.getFullYear()}`;
export const nightsBetween = (a: Date, b: Date) => Math.round((day(b).getTime() - day(a).getTime()) / 86400000);
export const GUESTS = ["1 adult", "2 adults", "1 adult, 1 child"];

const icCal = A("1368f68fce5b10e5.svg");
const icChev = A("d6fa7f8ca3b3ce9d.svg");
const icSel = A("4c85de679cf8de90.svg");
const icUnsel = A("fabeec2fe39b6564.svg");
const icCheck = A("13bd33baf9579207.svg");

/* ---------- calendar popover (styled after the Calendar component in the file) ---------- */
export function Calendar({ value, min, onPick, onClose, className = "absolute z-20 top-[66px] left-0 w-[338px]" }: { value: Date | null; min: Date; onPick: (d: Date) => void; onClose: () => void; className?: string }) {
  const start = value ?? min;
  const [ym, setYm] = useState({ y: start.getFullYear(), m: start.getMonth() });
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const out = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) onClose(); };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    setTimeout(() => document.addEventListener("mousedown", out));
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", out); document.removeEventListener("keydown", esc); };
  }, [onClose]);
  const first = new Date(ym.y, ym.m, 1);
  const lead = (first.getDay() + 6) % 7; // weeks start on Monday
  const days = new Date(ym.y, ym.m + 1, 0).getDate();
  const cells = [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => new Date(ym.y, ym.m, i + 1))];
  const shift = (n: number) => setYm(({ y, m }) => { const d = new Date(y, m + n, 1); return { y: d.getFullYear(), m: d.getMonth() }; });
  const canPrev = new Date(ym.y, ym.m, 1) > new Date(min.getFullYear(), min.getMonth(), 1);
  return (
    <div ref={ref} className={`${className} bg-[#f7f7f4] border border-[#53615d] p-[18px] shadow-[0_18px_40px_rgba(29,37,36,0.12)] fade-in`} role="dialog" aria-label="Choose a date">
      <div className="flex items-center justify-between mb-[14px]">
        <button type="button" aria-label="Previous month" disabled={!canPrev} onClick={() => shift(-1)} className="size-[32px] grid place-items-center text-[#53615d] text-[20px] disabled:opacity-30 hover:bg-[#e7e9e5] transition-colors">‹</button>
        <p className="font-dm text-[18px] text-[#1d2524]">{MONTHS_LONG[ym.m]} {ym.y}</p>
        <button type="button" aria-label="Next month" onClick={() => shift(1)} className="size-[32px] grid place-items-center text-[#53615d] text-[20px] hover:bg-[#e7e9e5] transition-colors">›</button>
      </div>
      <div className="grid grid-cols-7 gap-[2px] text-center font-dm">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((w) => <span key={w} className="text-[13px] text-[#53615d] pb-[6px]">{w}</span>)}
        {cells.map((d, i) => {
          if (!d) return <span key={i} />;
          const dis = d < min;
          const sel = value && day(value).getTime() === d.getTime();
          return (
            <button type="button" key={i} disabled={dis} onClick={() => onPick(d)}
              className={`h-[40px] text-[16px] transition-colors ${sel ? "bg-[#344d46] text-[#f7f7f4]" : dis ? "text-[#cbd0cb]" : "text-[#1d2524] hover:bg-[#e7e9e5]"}`}>
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Component 6/7: room choice + price ---------- */
export function RoomSelector({ room, setRoom, nights }: { room: Room; setRoom: (r: Room) => void; nights: number }) {
  const navigate = useNavigate();
  const r = ROOM[room];
  const total = r.price * nights;
  const imgs: Record<Room, ReactElement> = {
    fjord: <img alt="Fjord Room" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={A("aa13f5c1f84efc54.jpg")} />,
    panorama: <img alt="Panorama Suite" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={A("b3862c5fa3c4bfaa.jpg")} />,
    signature: <div className="absolute inset-0 overflow-hidden pointer-events-none"><img alt="Signature Suite" className="absolute h-full left-[-15.75%] max-w-none top-0 w-[187.45%]" src={A("3797b13bb172d0e9.jpg")} /></div>,
  };
  return (
    <div className="absolute h-[1135px] left-[80px] top-[731px] w-[1242px] pointer-events-none" data-node-id="126:531">
      <a href={href(roomPath(room))} onClick={(e) => { e.preventDefault(); navigate(roomPath(room)); }}
        className="absolute inset-[45.73%_0.08%_51.54%_87.04%] cursor-pointer pointer-events-auto hover:opacity-70 transition-opacity">
        <p className="absolute inset-0 font-dm font-semibold leading-[normal] text-[#53615d] text-[24px] whitespace-nowrap">VIEW DETAILS</p>
        <div className="absolute left-[1px] right-[1px] top-[31px] h-0"><div className="absolute inset-[-1.5px_0_0_0]"><img alt="" className="block max-w-none size-full" src={A("f4f901d2daefc3eb.svg")} /></div></div>
      </a>
      <div className="absolute flex font-dm font-normal inset-[84.32%_0_13.39%_60.14%] items-center justify-between leading-[normal] text-[20px] whitespace-nowrap">
        <p className="text-[#53615d]">{nok(r.price)} × {nights} {nights === 1 ? "night" : "nights"}</p>
        <p className="text-[#1d2524]">{nok(total)}</p>
      </div>
      <p className="absolute font-dm font-medium leading-[normal] text-[36px] text-[#1d2524] whitespace-nowrap top-[95.86%] left-[60.14%]">{nok(total)}</p>
      <div className="absolute flex flex-col gap-[20px] inset-[31.98%_47.83%_38.06%_0] items-start pointer-events-auto" role="radiogroup" aria-label="Choose your room">
        {ROOMS.map((k) => {
          const it = ROOM[k], on = k === room;
          return (
            <button type="button" role="radio" aria-checked={on} key={k} onClick={() => setRoom(k)}
              className={`${on ? "bg-[#e7e9e5]" : "bg-[#f7f7f4] hover:bg-[#eeefeb]"} border border-[#53615d] border-solid flex flex-col h-[100px] items-start pb-[15px] pl-[15px] pr-[21px] pt-[16px] relative shrink-0 w-full cursor-pointer transition-colors text-left`}>
              <div className="flex items-center justify-between relative shrink-0 w-[612px]">
                <div className="flex gap-[30px] items-center relative shrink-0">
                  <div className="relative shrink-0 size-[24px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={on ? icSel : icUnsel} /></div>
                  <div className="flex flex-col gap-[4px] items-start leading-[normal] relative shrink-0" style={{ width: it.w }}>
                    <p className="font-dm font-medium text-[30px] text-[#1d2524] w-full whitespace-nowrap">{it.name}</p>
                    <p className="font-dm font-normal text-[#53615d] text-[20px] w-full">{it.meta}</p>
                  </div>
                </div>
                <p className="font-dm font-normal leading-[normal] text-[#1d2524] text-[24px] whitespace-nowrap">{nok(it.price)}</p>
              </div>
            </button>
          );
        })}
      </div>
      <div key={room} className="absolute inset-[0_0.08%_59.21%_60.14%] overflow-hidden fade-in">{imgs[room]}</div>
      <div className="absolute flex flex-col gap-[16px] items-start leading-[normal] left-[747px] top-[507px]">
        <p className="font-dm font-medium text-[36px] text-[#1d2524] whitespace-nowrap">{r.name}</p>
        <p className="font-dm font-normal text-[#53615d] text-[20px]">{r.meta}</p>
      </div>
    </div>
  );
}

/* ---------- inputs drawn exactly like Frame 46–50 ---------- */
function Field({ x, y, label, value, onChange, type = "text", bad, auto }: { x: number; y: number; label: string; value: string; onChange: (v: string) => void; type?: string; bad?: boolean; auto?: string }) {
  return (
    <label className={`absolute bg-[#f7f7f4] border ${bad ? "border-[#1d2524] border-[1.5px]" : "border-[#53615d]"} border-solid flex h-[66px] w-[314px] items-center px-[16px] focus-within:border-[#1d2524] transition-colors`} style={{ left: x, top: y }}>
      <span className="sr-only">{label}</span>
      <input className="field font-dm leading-none text-[20px]" type={type} placeholder={label} value={value} autoComplete={auto} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

/* booking state shared by the desktop frame and the mobile layout */
export function useBooking(onInvalid: () => void) {
  const { room: param } = useParams();
  const initial: Room = param === "panorama" || param === "signature" ? param : "fjord";
  const [room, setRoomState] = useState<Room>(initial);
  const navigate = useNavigate();
  const { open } = useOverlay();
  useEffect(() => setRoomState(initial), [initial]);
  const setRoom = (r: Room) => { setRoomState(r); navigate(r === "fjord" ? "/booking" : `/booking/${r}`, { replace: true }); };

  // dates: the summary starts with the values from the design (12–15 Dec 2026, 2 adults)
  const today = day(new Date());
  const [inD, setIn] = useState<Date | null>(null);
  const [outD, setOut] = useState<Date | null>(null);
  const [guests, setGuests] = useState<string | null>(null);
  const [cal, setCal] = useState<null | "in" | "out">(null);
  const [gOpen, setGOpen] = useState(false);
  const shownIn = inD ?? new Date(2026, 11, 12);
  const shownOut = outD ?? new Date(2026, 11, 15);
  const nights = Math.max(1, nightsBetween(shownIn, shownOut));

  const [f, setF] = useState({ first: "", last: "", email: "", phone: "", notes: "" });
  const [agree, setAgree] = useState(false);
  const [tried, setTried] = useState(false);
  const missing = {
    first: !f.first.trim(), last: !f.last.trim(),
    email: !/^\S+@\S+\.\S+$/.test(f.email), phone: f.phone.replace(/\D/g, "").length < 6,
  };
  const ok = agree && !Object.values(missing).some(Boolean);
  const confirm = () => {
    if (!agree) return;
    if (!ok) { setTried(true); onInvalid(); return; }
    open("confirm");
  };
  const pickDate = (which: "in" | "out", d: Date) => {
    if (which === "in") { setIn(d); if (!outD || nightsBetween(d, outD) < 1) { setOut(null); setCal("out"); return; } }
    else setOut(d);
    setCal(null);
  };
  const minFor = (which: "in" | "out") => (which === "out" ? new Date(day(inD ?? today).getTime() + 86400000) : today);
  return { room, setRoom, today, inD, outD, guests, setGuests, cal, setCal, gOpen, setGOpen, shownIn, shownOut, nights,
    f, setF, agree, setAgree, tried, missing, ok, confirm, pickDate, minFor, open };
}

export default function Booking() {
  const k = useScale();
  const { room, setRoom, inD, outD, guests, setGuests, cal, setCal, gOpen, setGOpen, shownIn, shownOut, nights,
    f, setF, agree, setAgree, tried, missing, ok, confirm, pickDate, minFor, open } = useBooking(() => scrollToDesignY(1534, k));

  const dateBox = (which: "in" | "out", x: number) => {
    const v = which === "in" ? inD : outD;
    return (
      <div className="absolute" style={{ left: x, top: 731 }}>
        <button type="button" onClick={() => setCal(cal === which ? null : which)} aria-haspopup="dialog" aria-expanded={cal === which}
          className="border border-[#53615d] border-solid flex flex-col h-[60px] items-start px-[20px] py-[18px] relative w-[314px] cursor-pointer hover:bg-[#eeefeb] transition-colors">
          <div className="flex items-center justify-between relative shrink-0 w-[274px]">
            <p className={`font-dm font-normal leading-none text-[20px] whitespace-nowrap ${v ? "text-[#53615d]" : "text-[#53615d]"}`}>{v ? fmtField(v) : "Date"}</p>
            <div className="relative shrink-0 size-[24px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={icCal} /></div>
          </div>
        </button>
        {cal === which && (
          <Calendar value={v} min={minFor(which)} onClose={() => setCal(null)} onPick={(d) => pickDate(which, d)} />
        )}
      </div>
    );
  };

  return (
    <Artboard height={2770} room={room}>
      <div className="bg-[#f7f7f4] absolute inset-0" data-name="Booking">
        <InnerNav onBook={() => scrollToDesignY(554, k)} />
        <Label x={82} y={217} semi>RESERVATIONS</Label>
        <Label x={1177} y={217}>YOUR TIME AT STILL.</Label>
        <H1 x={82} y={303}>Your stay begins here.</H1>
        <Body x={80} y={432} nowrap>A few simple details, and your retreat is one step closer.</Body>

        <div className="absolute bg-[#e7e9e5] h-[1341px] left-[788px] top-[554px] w-[575px]" />
        <Label x={827} y={588}>YOUR RESERVATION</Label>
        <H2 x={827} y={644}>Stay summary.</H2>

        {/* 01 dates */}
        <Label x={80} y={554}>01 / YOUR STAY</Label>
        <H2 x={80} y={601}>Choose your dates.</H2>
        <p className="absolute font-dm font-normal leading-none left-[80px] text-[#53615d] text-[20px] top-[699px] whitespace-nowrap">Check-in</p>
        <p className="absolute font-dm font-normal leading-none left-[414px] text-[#53615d] text-[20px] top-[699px] whitespace-nowrap">Check-out</p>
        <Rule x={80} y={918} w={648} src={A("1c3b9ef188f86e6c.svg")} />

        {/* 02 room */}
        <Label x={80} y={965}>02 / YOUR ROOM</Label>
        <H2 x={80} y={1012}>Find your space.</H2>
        <RoomSelector room={room} setRoom={setRoom} nights={nights} />
        <Rule x={80} y={1487} w={648} src={A("1c3b9ef188f86e6c.svg")} />

        {/* summary */}
        <Rule x={827} y={1371} w={494} src={A("93f1b8aee9a79344.svg")} />
        {[["Check-in", fmtLong(shownIn), 1420], ["Check-out", fmtLong(shownOut), 1473], ["Duration", `${nights} ${nights === 1 ? "night" : "nights"}`, 1526], ["Guests", guests ?? "2 adults", 1579]].map(([a, b, y]) => (
          <div key={a as string} className="absolute flex font-dm font-normal items-center justify-between leading-[normal] left-[827px] text-[20px] w-[495px] whitespace-nowrap" style={{ top: y as number }}>
            <p className="text-[#53615d]">{a}</p><p className="text-[#1d2524]">{b}</p>
          </div>
        ))}
        <Rule x={827} y={1660} w={494} src={A("93f1b8aee9a79344.svg")} />
        <Rule x={827} y={1742} w={494} src={A("93f1b8aee9a79344.svg")} />
        <Label x={827} y={1770}>TOTAL FOR YOUR STAY</Label>

        {/* date + guest fields (drawn after the room block so their popovers sit on top) */}
        {dateBox("in", 80)}
        {dateBox("out", 414)}
        <div className="absolute left-[80px] top-[811px] z-10">
          <button type="button" onClick={() => setGOpen(!gOpen)} aria-haspopup="listbox" aria-expanded={gOpen}
            className="border border-[#53615d] border-solid flex flex-col h-[60px] items-start pl-[21px] pr-[19px] py-[18px] relative w-[648px] cursor-pointer bg-[#f7f7f4] hover:bg-[#eeefeb] transition-colors">
            <div className="flex items-center justify-between relative shrink-0 w-[608px]">
              <p className="font-dm font-normal leading-none text-[#53615d] text-[20px] whitespace-nowrap">{guests ?? "Guests"}</p>
              <div className={`relative shrink-0 size-[24px] transition-transform ${gOpen ? "rotate-180" : ""}`}><img alt="" className="absolute block inset-0 max-w-none size-full" src={icChev} /></div>
            </div>
          </button>
          {gOpen && (
            <ul role="listbox" className="absolute top-[59px] left-0 w-[648px] bg-[#f7f7f4] border border-[#53615d] fade-in shadow-[0_18px_40px_rgba(29,37,36,0.12)]">
              {GUESTS.map((g) => (
                <li key={g}>
                  <button type="button" role="option" aria-selected={guests === g} onClick={() => { setGuests(g); setGOpen(false); }}
                    className={`w-full text-left font-dm text-[20px] px-[21px] py-[16px] cursor-pointer transition-colors ${guests === g ? "bg-[#e7e9e5] text-[#1d2524]" : "text-[#53615d] hover:bg-[#e7e9e5]"}`}>{g}</button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* 03 details */}
        <Label x={80} y={1534}>03 / YOUR DETAILS</Label>
        <H2 x={80} y={1581}>Make yourself known.</H2>
        <Field x={80} y={1683} label="First name *" value={f.first} auto="given-name" bad={tried && missing.first} onChange={(v) => setF({ ...f, first: v })} />
        <Field x={414} y={1683} label="Last name *" value={f.last} auto="family-name" bad={tried && missing.last} onChange={(v) => setF({ ...f, last: v })} />
        <Field x={80} y={1769} label="Email address *" type="email" value={f.email} auto="email" bad={tried && missing.email} onChange={(v) => setF({ ...f, email: v })} />
        <Field x={414} y={1769} label="Phone number *" type="tel" value={f.phone} auto="tel" bad={tried && missing.phone} onChange={(v) => setF({ ...f, phone: v })} />
        <label className="absolute bg-[#f7f7f4] border border-[#53615d] border-solid flex h-[118px] left-[80px] pb-[23px] pt-[14px] px-[16px] top-[1855px] w-[648px] focus-within:border-[#1d2524] transition-colors">
          <span className="sr-only">Special requests</span>
          <textarea className="field font-dm leading-[1.25] text-[20px] h-full" placeholder="Special requests (optional)" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} />
          <div className="absolute bottom-[5.02px] right-[4.02px] size-[6.627px] pointer-events-none"><div className="absolute inset-[-5.33%]"><img alt="" className="block max-w-none size-full" src={A("507484056e8641d1.svg")} /></div></div>
        </label>
        {tried && !ok && agree && (
          <p className="absolute font-dm text-[16px] text-[#1d2524] left-[80px] top-[1985px]">Please fill in the fields marked with *.</p>
        )}
        <Rule x={80} y={2026} w={648} src={A("1c3b9ef188f86e6c.svg")} />

        {/* need help */}
        <Title x={788} y={1951}>Need a little help?</Title>
        <Body x={789} y={2000} nowrap>We're here to help you plan your stay.</Body>
        <button type="button" onClick={() => open("contact")} className="absolute left-[788px] top-[2067px] w-[200px] h-[36px] cursor-pointer hover:opacity-70 transition-opacity">
          <p className="absolute font-dm font-medium leading-[normal] left-0 top-0 text-[#344d46] text-[24px] uppercase whitespace-nowrap">Get in touch</p>
          <Arrow45 x={184} y={9} size={13} w={18.385} src={A("877057274fd0a0f8.svg")} inset="inset-[-7.36px_-5.44%]" />
          <div className="absolute h-0 left-[1px] top-[34px] w-[160px]"><div className="absolute inset-[-1.5px_0_0_0]"><img alt="" className="block max-w-none size-full" src={A("c338c6e6af0ce66c.svg")} /></div></div>
        </button>

        {/* 04 confirmation */}
        <Label x={80} y={2073}>04 / CONFIRMATION</Label>
        <div className="absolute h-[156px] left-[80px] top-[2120px] w-[648px]">
          <button type="button" role="checkbox" aria-checked={agree} onClick={() => setAgree(!agree)} className="absolute flex gap-[22px] left-0 top-0 h-[26px] items-center cursor-pointer group">
            <div className={`relative shrink-0 size-[22px] ${agree ? "" : "border-[#53615d] border-[1.5px] border-solid group-hover:bg-[#e7e9e5]"}`}>
              {agree && <img alt="" className="absolute block inset-0 max-w-none size-full" src={icCheck} />}
            </div>
            <p className="font-dm font-normal leading-[normal] text-[#53615d] text-[20px] text-left whitespace-nowrap">I agree to the booking terms and conditions.</p>
          </button>
          <button type="button" onClick={confirm} disabled={!agree} aria-disabled={!agree}
            className={`absolute left-0 top-[79px] h-[77px] w-[648px] ${agree ? "bg-[#344d46] hover:bg-[#2b403a] cursor-pointer" : "bg-[#cbd0cb] cursor-not-allowed"} transition-colors`}>
            <p className="absolute font-dm font-normal leading-[normal] left-[25px] top-[23px] text-[#f7f7f4] text-[24px] uppercase whitespace-nowrap">confirm reservation</p>
            <Arrow45 x={610} y={31} size={14} w={19.8} src={A("7dcd20a5d43afa34.svg")} inset="inset-[-7.36px_-5.02%]" />
          </button>
        </div>

        <Footer top={2370} onBook={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
      </div>
    </Artboard>
  );
}
