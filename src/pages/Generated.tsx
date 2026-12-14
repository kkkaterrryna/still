import { useParams } from "react-router";
import { Artboard, useLayout, type Room } from "../engine";
import { HomeGen } from "../gen/Home";
import { RoomsGen } from "../gen/Rooms";
import { RoomDetailsGen } from "../gen/RoomDetails";

/* The hero is 1024px tall in the mockup; on laptops it is shortened to the window height so the whole
   first screen (navigation, card, call to action, "scroll to explore") is visible without scrolling. */
export function Home() {
  const { k, vh } = useLayout();
  const heroH = Math.round(Math.min(1024, Math.max(640, vh / k)));
  return <Artboard height={8102 - (1024 - heroH)}><HomeGen heroH={heroH} /></Artboard>;
}
export function Rooms() {
  return <Artboard height={8102}><RoomsGen /></Artboard>;
}
const VARIANT = { fjord: "Default", panorama: "Variant2", signature: "Variant3" } as const;
export function RoomDetails() {
  const { room } = useParams();
  const r: Room = room === "panorama" || room === "signature" ? room : "fjord";
  return <Artboard height={5516} room={r}><RoomDetailsGen variant={VARIANT[r]} /></Artboard>;
}
