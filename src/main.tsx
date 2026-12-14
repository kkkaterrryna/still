import { lazy, StrictMode, Suspense, useEffect, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Navigate, Outlet, RouterProvider, useLocation, useParams } from "react-router";
import "./index.css";
import { OverlayProvider, ScrollReset, useLayout, type Room } from "./engine";
import { Overlays } from "./components/Overlays";

/* Two layouts, loaded on demand: the 1:1 Figma frames on desktop (≥1024px) and a mobile/tablet layout below. */
const Home = lazy(() => import("./pages/Generated").then((m) => ({ default: m.Home })));
const Rooms = lazy(() => import("./pages/Generated").then((m) => ({ default: m.Rooms })));
const RoomDetails = lazy(() => import("./pages/Generated").then((m) => ({ default: m.RoomDetails })));
const About = lazy(() => import("./pages/About"));
const Booking = lazy(() => import("./pages/Booking"));
const MHome = lazy(() => import("./mobile/MHome"));
const MRooms = lazy(() => import("./mobile/MRooms"));
const MRoom = lazy(() => import("./mobile/MRoom"));
const MAbout = lazy(() => import("./mobile/MAbout"));
const MBooking = lazy(() => import("./mobile/MBooking"));

function Pick({ d: D, m: M }: { d: ComponentType; m: ComponentType }) {
  const { mobile } = useLayout();
  return mobile ? <M /> : <D />;
}
function MRoomRoute() {
  const { room } = useParams();
  const r: Room = room === "panorama" || room === "signature" ? room : "fjord";
  return <MRoom room={r} />;
}

const TITLES: [RegExp, string][] = [
  [/^\/rooms\/panorama/, "Panorama Suite"], [/^\/rooms\/signature/, "Signature Suite"], [/^\/rooms\/fjord/, "Fjord Room"],
  [/^\/rooms/, "Rooms & Suites"], [/^\/about/, "About"], [/^\/booking/, "Book your stay"],
];

function Shell() {
  const { pathname } = useLocation();
  useEffect(() => {
    const t = TITLES.find(([re]) => re.test(pathname))?.[1];
    document.title = t ? `${t} — STILL. Fjord Retreat` : "STILL. — Fjord Retreat, Aurland";
  }, [pathname]);
  return (
    <OverlayProvider>
      <ScrollReset />
      <main><Suspense fallback={<div className="min-h-screen bg-[#f7f7f4]" />}><Outlet /></Suspense></main>
      <Overlays />
    </OverlayProvider>
  );
}

const router = createBrowserRouter(
  [{
    element: <Shell />,
    children: [
      { path: "/", element: <Pick d={Home} m={MHome} /> },
      { path: "/rooms", element: <Pick d={Rooms} m={MRooms} /> },
      { path: "/rooms/:room", element: <Pick d={RoomDetails} m={MRoomRoute} /> },
      { path: "/about", element: <Pick d={About} m={MAbout} /> },
      { path: "/booking", element: <Pick d={Booking} m={MBooking} /> },
      { path: "/booking/:room", element: <Pick d={Booking} m={MBooking} /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  }],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" },
);


/* GitHub Pages lets browsers cache index.html for 10 minutes. After a new deploy, make sure visitors
   get the fresh build: compare the bundle name in the live index.html with the one running now. */
function ensureFreshBuild() {
  try {
    const current = [...document.scripts].map((s) => s.src).find((s) => /\/assets\/index-[^/]+\.js$/.test(s));
    if (!current || sessionStorage.getItem("still:reloaded")) return;
    fetch(`${import.meta.env.BASE_URL}?v=${Date.now()}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.text() : ""))
      .then((html) => {
        const live = html.match(/assets\/index-[^"']+\.js/)?.[0];
        if (live && !current.endsWith(live)) {
          sessionStorage.setItem("still:reloaded", "1");
          location.reload();
        }
      })
      .catch(() => {});
  } catch { /* storage blocked — ignore */ }
}
if (import.meta.env.PROD) window.addEventListener("load", ensureFreshBuild);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
