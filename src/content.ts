import { A } from "./asset";
import type { Room } from "./engine";

/* All copy and imagery of the STILL. design in one place — used by the mobile/tablet layout.
   (Desktop renders the Figma frames 1:1.) Text is taken verbatim from the Figma file. */

export const ICON = {
  area: A("58b5600838ca1a20.svg"),
  guests: A("1d89483015d0816a.svg"),
  bed: A("22e555af284da2e5.svg"),
  view: A("39c2efef2527d923.svg"),
  bath: A("9cbfdcb61cdf7088.svg"),
  wifi: A("99bc8f62141448e7.svg"),
  lounge: A("9edaf7546fad82f4.svg"),
  terrace: A("cef54cf5654cea7a.svg"),
  check: A("8d31804158c3db6f.svg"),
};
export type Feature = { icon: keyof typeof ICON; text: string };

export const LOGO_DARK = A("0fda8dc80a7c7c21.svg");
export const LOGO_LIGHT = A("8b773023687eb7b3.svg");
export const LOGO_FOOTER = A("5b29d7e588b85de3.svg");
export const MAPS_URL = "https://www.google.com/maps?q=60.90576,7.18698";

export type RoomInfo = {
  id: Room;
  n: string;
  name: string;
  size: string;
  meta: string;
  price: number;
  homeText: string;
  // Rooms page
  section: string;
  roomsHeadline: string;
  roomsText: string;
  roomsFeatures: Feature[];
  roomsImage: string;
  caption: string;
  // Room details page
  headline: string;
  text: string;
  features: Feature[];
  amenities: { title: string; items: string[] }[];
};

const everyday = ["Complimentary high-speed Wi-Fi", "Coffee & tea facilities", "Complimentary drinking water", "In-room safe", "Daily housekeeping"];

export const ROOMS: Record<Room, RoomInfo> = {
  fjord: {
    id: "fjord", n: "01", name: "Fjord Room", size: "28 m²", meta: "28 m² · 2 guests", price: 2490,
    homeText: "A peaceful retreat with natural materials and uninterrupted views of the fjord.",
    section: "03 / FJORD ROOM",
    roomsHeadline: "The fjord, at your doorstep.",
    roomsText: "A quiet space designed for two. Natural materials, soft textures and floor-to-ceiling windows bring the beauty of Aurlandsfjord into every moment.",
    roomsFeatures: [
      { icon: "area", text: "28 m²" }, { icon: "guests", text: "Up to 2 guests" }, { icon: "bed", text: "King-size bed" },
      { icon: "view", text: "Fjord view" }, { icon: "bath", text: "Private bathroom with walk-in shower" }, { icon: "wifi", text: "Complimentary Wi-Fi" },
    ],
    roomsImage: A("eb6ac4ce2e5cdf00.jpg"),
    caption: "FJORD ROOM / INTERIOR",
    headline: "A quieter kind of comfort.",
    text: "An intimate retreat designed for two, where thoughtful simplicity meets uninterrupted views of Aurlandsfjord.",
    features: [
      { icon: "area", text: "28 m²" }, { icon: "guests", text: "Up to 2 guests" }, { icon: "bed", text: "King-size bed" },
      { icon: "view", text: "Fjord view" }, { icon: "bath", text: "Private bathroom with walk-in shower" }, { icon: "wifi", text: "Complimentary Wi-Fi" },
    ],
    amenities: [
      { title: "Rest & Comfort", items: ["Premium cotton bed linen", "Blackout curtains", "Individual temperature control", "Lounge chair & side table", "Wardrobe & luggage space"] },
      { title: "Bath & Care", items: ["Walk-in rainfall shower", "Heated bathroom floor", "Premium bath amenities", "Soft towels & bathrobes", "Hairdryer"] },
      { title: "Everyday Essentials", items: everyday },
    ],
  },
  panorama: {
    id: "panorama", n: "02", name: "Panorama Suite", size: "42 m²", meta: "42 m² · 2 guests", price: 3690,
    homeText: "Generous living space with floor-to-ceiling windows that bring the surrounding landscape indoors.",
    section: "04 / PANORAMA SUITE",
    roomsHeadline: "A wider perspective.",
    roomsText: "Designed to make the most of the landscape, the Panorama Suite pairs expansive glazing with a dedicated lounge area and understated Scandinavian comfort.",
    roomsFeatures: [
      { icon: "area", text: "42 m²" }, { icon: "guests", text: "Up to 2 guests" }, { icon: "bed", text: "King-size bed" },
      { icon: "view", text: "Panoramic fjord view" }, { icon: "bath", text: "Bathroom with bathtub and walk-in shower" },
      { icon: "wifi", text: "Complimentary Wi-Fi" }, { icon: "lounge", text: "Private lounge area" },
    ],
    roomsImage: A("b3862c5fa3c4bfaa.jpg"),
    caption: "PANORAMA SUITE / INTERIOR",
    headline: "A wider perspective.",
    text: "A spacious retreat where expansive corner windows bring the landscape closer. Separate sleeping and lounge areas offer more room to unwind, reconnect and enjoy the changing light of the fjord.",
    features: [
      { icon: "area", text: "42 m²" }, { icon: "guests", text: "Up to 2 guests" }, { icon: "bed", text: "King-size bed" },
      { icon: "view", text: "Fjord view" }, { icon: "bath", text: "Private bathroom with bathtub & shower" }, { icon: "wifi", text: "Complimentary Wi-Fi" },
    ],
    amenities: [
      { title: "Rest & Comfort", items: ["Premium cotton bed linen", "Blackout curtains", "Individual temperature control", "Dedicated lounge area", "Wardrobe & luggage space"] },
      { title: "Bath & Care", items: ["Private bathtub", "Walk-in rainfall shower", "Heated bathroom floor", "Premium bath amenities", "Soft towels & bathrobes", "Hairdryer"] },
      { title: "Everyday Essentials", items: everyday },
    ],
  },
  signature: {
    id: "signature", n: "03", name: "Signature Suite", size: "58 m²", meta: "58 m² · 2 guests", price: 4990,
    homeText: "Our most spacious accommodation, thoughtfully designed for privacy, comfort, and complete relaxation.",
    section: "05 / SIGNATURE SUITE",
    roomsHeadline: "A place entirely your own.",
    roomsText: "The most exclusive stay at STILL. A spacious private retreat where considered design, natural materials and uninterrupted fjord views create a world of quiet comfort.",
    roomsFeatures: [
      { icon: "area", text: "58 m²" }, { icon: "guests", text: "Up to 2 guests" }, { icon: "bed", text: "King-size bed" },
      { icon: "bath", text: "Freestanding bathtub" }, { icon: "terrace", text: "Private terrace" }, { icon: "lounge", text: "Private lounge area" },
      { icon: "view", text: "Panoramic fjord view" }, { icon: "wifi", text: "Complimentary Wi-Fi" },
    ],
    roomsImage: A("3797b13bb172d0e9.jpg"),
    caption: "SIGNATURE SUITE / INTERIOR",
    headline: "Stillness, entirely your own.",
    text: "Our most exclusive retreat, designed for unhurried moments and exceptional privacy. Generous interiors, a private lounge and a secluded fjord-facing terrace create a space that feels entirely your own.",
    features: [
      { icon: "area", text: "58 m²" }, { icon: "guests", text: "Up to 2 guests" }, { icon: "bed", text: "King-size bed" },
      { icon: "view", text: "Fjord view" }, { icon: "bath", text: "Freestanding bathtub & walk-in shower" },
      { icon: "wifi", text: "Complimentary Wi-Fi" }, { icon: "terrace", text: "Private fjord-facing terrace" },
    ],
    amenities: [
      { title: "Rest & Comfort", items: ["Premium cotton bed linen", "Blackout curtains", "Individual temperature control", "Private lounge area", "Private furnished terrace", "Wardrobe & luggage space"] },
      { title: "Bath & Care", items: ["Freestanding bathtub", "Walk-in rainfall shower", "Heated bathroom floor", "Premium bath amenities", "Soft towels & bathrobes", "Hairdryer"] },
      { title: "Everyday Essentials", items: everyday },
    ],
  },
};

export const ESSENTIALS = [
  { title: "Your Stay", items: ["Check-in from 15:00", "Check-out by 11:00", "Complimentary Wi-Fi"] },
  { title: "Dining & Wellness", items: ["Seasonal breakfast", "Fjordside sauna", "On-site restaurant"] },
  { title: "Good To Know", items: ["On-site parking available", "Cancellation details available at booking", "Contact us for accessibility information"] },
];

export const nok = (n: number) => `NOK ${n.toLocaleString("en-US")}`;
