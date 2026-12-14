import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router";

/* ---------- routes (Figma frame -> URL) ---------- */
export type Room = "fjord" | "panorama" | "signature";
export const ROOMS: Room[] = ["fjord", "panorama", "signature"];
export const roomPath = (r: Room) => `/rooms/${r}`;
export const bookPath = (r: Room) => (r === "fjord" ? "/booking" : `/booking/${r}`);

const FRAME: Record<string, string> = {
  "70:1275": "/",
  "70:1003": "/rooms",
  "73:2276": "/about",
  "82:1126": "/rooms/fjord",
  "162:1874": "/rooms/panorama",
  "162:2166": "/rooms/signature",
  "92:392": "/booking",
  "162:1454": "/booking/panorama",
  "162:1623": "/booking/signature",
};

/* ---------- prototype interactions, from Figma ---------- */
type Act =
  | { t: "nav"; to: string }
  | { t: "top" }
  | { t: "y"; y: number }
  | { t: "overlay"; id: "contact" | "confirm" }
  | { t: "close" }
  | { t: "book" } // booking for the room currently shown
  | { t: "fn"; key: string }; // handled by the page itself

const nav = (frame: string): Act => ({ t: "nav", to: FRAME[frame] });
const contact: Act = { t: "overlay", id: "contact" };
const top: Act = { t: "top" };

export const ACTIONS: Record<string, Act> = {
  // Rooms
  "170:3370": nav("70:1275"), "70:1009": nav("73:2276"), "70:1010": nav("92:392"),
  "70:1021": { t: "y", y: 1322 }, "92:781": { t: "y", y: 2130 }, "92:783": { t: "y", y: 3331 }, "92:785": { t: "y", y: 4548 },
  "70:1057": nav("92:392"), "70:1090": nav("162:1454"), "70:1166": nav("162:1623"), "70:1197": nav("92:392"),
  "170:3128": nav("70:1275"), "70:1207": top, "70:1208": nav("73:2276"), "70:1213": top, "70:1216": nav("92:392"), "70:1220": contact,
  "70:1265": nav("82:1126"), "70:1268": nav("162:1874"), "70:1271": nav("162:2166"),
  // Home
  "70:1282": nav("70:1003"), "70:1283": nav("73:2276"), "70:1284": nav("92:392"), "70:1288": nav("73:2276"),
  "70:1307": nav("70:1003"), "70:1384": nav("92:392"), "170:3102": top, "70:1518": nav("70:1003"), "70:1519": nav("73:2276"),
  "70:1524": top, "70:1527": nav("92:392"), "70:1531": contact,
  // About
  "170:3396": nav("70:1275"), "73:2280": nav("70:1003"), "73:2284": nav("92:392"), "73:2410": contact, "73:2420": nav("92:392"),
  "73:2430": nav("70:1003"), "73:2431": top, "73:2436": top, "73:2439": nav("92:392"), "73:2443": contact, "170:3162": nav("70:1275"),
  // Room details (shared by the three rooms)
  "170:3422": nav("70:1275"), "82:1131": nav("70:1003"), "82:1132": nav("73:2276"), "82:1133": nav("92:392"),
  "82:1141": nav("70:1003"), "82:1149": { t: "book" }, "82:1290": contact, "170:3188": nav("70:1275"), "82:1313": nav("70:1003"),
  "82:1314": nav("73:2276"), "82:1319": top, "82:1322": nav("92:392"), "82:1326": contact, "82:1342": { t: "book" },
  // Component 10 (room switch + reserve) inside room details
  "92:755": { t: "nav", to: roomPath("panorama") }, "92:756": { t: "nav", to: roomPath("signature") },
  "162:1017": { t: "nav", to: roomPath("signature") }, "162:1019": { t: "nav", to: roomPath("fjord") },
  "162:1183": { t: "nav", to: roomPath("panorama") }, "162:1186": { t: "nav", to: roomPath("fjord") },
  "162:1416": { t: "book" }, "162:1426": { t: "book" }, "162:1434": { t: "book" },
  // Booking
  "170:3448": nav("70:1275"), "92:396": nav("70:1003"), "92:397": nav("73:2276"), "92:398": { t: "y", y: 554 },
  "170:3214": nav("70:1275"), "92:492": nav("70:1003"), "92:493": nav("73:2276"), "92:498": top, "92:501": top,
  "92:505": contact, "92:513": contact,
  // Overlays
  "187:1213": nav("70:1275"), "139:816": { t: "close" }, "139:838": nav("70:1275"),
  "187:1187": nav("70:1275"), "147:968": { t: "close" },
};

/* ---------- overlay context ---------- */
type Ctx = { open: (id: "contact" | "confirm") => void; close: () => void; overlay: null | "contact" | "confirm" };
const OverlayCtx = createContext<Ctx>({ open: () => {}, close: () => {}, overlay: null });
export const useOverlay = () => useContext(OverlayCtx);

export function OverlayProvider({ children }: { children: ReactNode }) {
  const [overlay, setOverlay] = useState<Ctx["overlay"]>(null);
  const open = useCallback((id: "contact" | "confirm") => setOverlay(id), []);
  const close = useCallback(() => setOverlay(null), []);
  useEffect(() => {
    if (!overlay) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOverlay(null);
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = prev; };
  }, [overlay]);
  return <OverlayCtx.Provider value={{ open, close, overlay }}>{children}</OverlayCtx.Provider>;
}

/* ---------- scale: the 1440 frame fills the viewport width ---------- */
/* Desktop (≥1024px): the 1440px design scales down below 1440, stays at its designed size up to 2400px
   (centred, full-width bands / hero / footer reach the screen edges) and grows gently on 4K. */
export const MOBILE_MAX = 1199;
const measure = () => {
  const w = typeof window === "undefined" ? 1440 : document.documentElement.clientWidth || window.innerWidth;
  const vh = typeof window === "undefined" ? 900 : window.innerHeight;
  // < 1440: scale down · 1440–2400: design size, centred · > 2400 (4K): grow gently so it doesn't look lost
  const k = w < 1440 ? w / 1440 : w <= 2400 ? 1 : w / 2400;
  return { k, g: Math.max(0, (w / k - 1440) / 2), vh, w, mobile: w <= MOBILE_MAX };
};
export function useLayout() {
  const [s, setS] = useState(measure);
  useEffect(() => {
    const on = () => setS(measure());
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return s;
}
export function useScale() {
  return useLayout().k;
}

export const scrollToDesignY = (y: number, k: number) =>
  window.scrollTo({ top: Math.max(0, y * k - 24), behavior: "smooth" });

const nodeIdOf = (el: Element): string | null => {
  const d = el.getAttribute("data-node-id");
  if (d) return d;
  const id = el.getAttribute("id");
  if (id && id.startsWith("node-")) return id.slice(5).replace(/_/g, ":");
  return null;
};

/* ---------- Artboard: renders a page, wires all prototype clicks ---------- */
export function Artboard({
  height, children, room, onFn, extra,
}: {
  height: number;
  children: ReactNode;
  room?: Room;
  onFn?: (key: string) => void;
  extra?: Record<string, Act>;
}) {
  const { k, g } = useLayout();
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { open, close } = useOverlay();
  const table = extra ? { ...ACTIONS, ...extra } : ACTIONS;

  // mark actionable nodes so they get a pointer + hover + keyboard access
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mark = () => {
      root.querySelectorAll("[data-node-id],[id^='node-']").forEach((el) => {
        const id = nodeIdOf(el);
        if (id && table[id]) {
          el.setAttribute("data-act", "");
          const tag = el.tagName;
          if (tag !== "A" && tag !== "BUTTON" && getComputedStyle(el).display !== "contents") {
            el.setAttribute("role", "button");
            el.setAttribute("tabindex", "0");
          }
          const a = table[id];
          if (tag === "A" && !el.getAttribute("href")) {
            el.setAttribute("href", a.t === "nav" ? (import.meta.env.BASE_URL.replace(/\/$/, "") + a.to) : "#");
          }
        }
      });
    };
    mark();
    const mo = new MutationObserver(mark);
    mo.observe(root, { childList: true, subtree: true });
    return () => mo.disconnect();
  });

  const run = (a: Act) => {
    switch (a.t) {
      case "nav": navigate(a.to); break;
      case "top": window.scrollTo({ top: 0, behavior: "smooth" }); break;
      case "y": scrollToDesignY(a.y, k); break;
      case "overlay": open(a.id); break;
      case "close": close(); break;
      case "book": navigate(bookPath(room ?? "fjord")); break;
      case "fn": onFn?.(a.key); break;
    }
  };

  const onClick = (e: React.MouseEvent) => {
    let el = e.target as Element | null;
    while (el && el !== ref.current) {
      const id = nodeIdOf(el);
      if (id && table[id]) {
        const href = el.getAttribute("href");
        if (el.tagName === "A" && href && href !== "#" && !href.startsWith("/")) return; // real external link
        e.preventDefault();
        run(table[id]);
        return;
      }
      el = el.parentElement;
    }
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const t = e.target as Element;
    if (t.getAttribute("role") === "button") { e.preventDefault(); (t as HTMLElement).click(); }
  };

  return (
    <div className="w-full overflow-hidden">
      <div ref={ref} className="artboard fade-in" style={{ height, ["--k" as string]: k, ["--g" as string]: `${g}px` }} onClick={onClick} onKeyDown={onKey}>
        {children}
      </div>
    </div>
  );
}

/* scroll to top on page change (but not when switching rooms in place) */
export function ScrollReset() {
  const { pathname } = useLocation();
  const prev = useRef(pathname);
  useEffect(() => {
    const a = prev.current, b = pathname;
    prev.current = b;
    const same = (p: string) => p.replace(/\/(fjord|panorama|signature)$/, "");
    if (a !== b && same(a) === same(b) && a !== "/rooms" && b !== "/rooms") return;
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
