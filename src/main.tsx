import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Navigate, Outlet, RouterProvider, useLocation } from "react-router";
import "./index.css";
import { OverlayProvider, ScrollReset } from "./engine";
import { Overlays } from "./components/Overlays";
import { Home, Rooms, RoomDetails } from "./pages/Generated";
import About from "./pages/About";
import Booking from "./pages/Booking";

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
      <main><Outlet /></main>
      <Overlays />
    </OverlayProvider>
  );
}

const router = createBrowserRouter(
  [{
    element: <Shell />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/rooms", element: <Rooms /> },
      { path: "/rooms/:room", element: <RoomDetails /> },
      { path: "/about", element: <About /> },
      { path: "/booking", element: <Booking /> },
      { path: "/booking/:room", element: <Booking /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  }],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" },
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
