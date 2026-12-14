import { useParams } from "react-router";
import { Artboard, type Room } from "../engine";
import { HomeGen } from "../gen/Home";
import { RoomsGen } from "../gen/Rooms";
import { RoomDetailsGen } from "../gen/RoomDetails";

export function Home() {
  return <Artboard height={8102}><HomeGen /></Artboard>;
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
