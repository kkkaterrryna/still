import { useState } from "react";
import { A } from "../asset";
import type { Room } from "../engine";

/* Room Gallery (Figma: Room Gallery Fjord / Panorama / Signature, 4 variants each).
   Main image 600×861 + caption + prev/next + three thumbnails of the other slides. */

type Img = { src: string; inner?: string }; // inner = custom crop from the design (overflow-hidden wrapper)
type RoomData = { imgs: [Img, Img, Img, Img]; captions: string[]; thumbCrop?: Record<number, string>; btn: [string, string][]; main: Record<number, string> };

const MASK = A("f5ca5a02198d2308.svg");
const BOX = {
  wide: "absolute aspect-[768/768] left-[-43.43%] mask-position-[261px_0px] right-[0.17%] top-0",
  wide2: "absolute aspect-[768/768] left-[-3.99%] mask-position-[24px_0px] right-[-39.27%] top-0",
  tall: "absolute aspect-[1049/1499] left-0 mask-position-[0px_16px] right-[-2.16%] top-[-16px]",
  full: "absolute h-[861px] left-[-2px] mask-position-[2px_0px] top-0 w-[602px]",
};

export const DATA: Record<Room, RoomData> = {
  fjord: {
    imgs: [{ src: A("aa13f5c1f84efc54.jpg") }, { src: A("cf2f95433cd15d52.jpg") }, { src: A("cbc7594172a232d5.jpg") }, { src: A("963be1c8e0e19d02.jpg") }],
    captions: ["01 / 04 — THE BEDROOM", "02 / 04 — THE BATHROOM", "03 / 04 — THE DETAILS", "04 / 04 — THE VIEW"],
    main: { 0: BOX.wide, 1: BOX.wide, 2: BOX.tall, 3: BOX.full },
    btn: [["9951745a86f65390.svg", "2780c94c6f79f129.svg"], ["e4c7e8f736f0711d.svg", "b16df6c21c327e33.svg"], ["85411869567a4afc.svg", "9907a3d44b6f0f5d.svg"], ["cbfdabb02089d7cb.svg", "d5fa71b04c1aba8f.svg"]],
  },
  panorama: {
    imgs: [
      { src: A("b3862c5fa3c4bfaa.jpg"), inner: "absolute h-full left-1/4 max-w-none top-0 w-3/4" },
      { src: A("be8cc6d8a479ab30.jpg") }, { src: A("77343e9b7935c387.jpg") }, { src: A("c26090cb7b11d443.jpg") },
    ],
    captions: ["01 / 04 — THE BEDROOM", "02 / 04 — THE BATHROOM", "03 / 04 — THE LOUNGE", "04 / 04 — THE VIEW"],
    main: { 0: BOX.wide, 1: BOX.wide2, 2: BOX.tall, 3: BOX.full },
    thumbCrop: { 2: "absolute h-[226.06%] left-[0.14%] max-w-none top-[-86.56%] w-full" },
    btn: [["4e993c9856e8b213.svg", "e04cfb0b85261587.svg"], ["defae778cc2e696e.svg", "85e2a4d26acec152.svg"], ["fea5973008d66341.svg", "b686ed200dd6b33b.svg"], ["3a7202123c9c02ba.svg", "7f54fde7e1a9b4ce.svg"]],
  },
  signature: {
    imgs: [
      { src: A("3797b13bb172d0e9.jpg"), inner: "absolute h-full left-[15.29%] max-w-none top-[0.03%] w-[200%]" },
      { src: A("522a674c31609974.jpg"), inner: "absolute h-[103.95%] left-0 max-w-none top-0 w-[72.74%]" },
      { src: A("4e79ffab2b8d46ae.jpg") }, { src: A("e5ae630e0b4c0c4a.jpg") },
    ],
    captions: ["01 / 04 — THE BEDROOM", "02 / 04 — THE BATHROOM", "03 / 04 — THE PRIVATE LOUNGE", "04 / 04 — THE PRIVATE TERRACE"],
    main: { 0: BOX.wide, 1: BOX.wide2, 2: BOX.tall, 3: BOX.full },
    btn: [["a4ba648fca94fc89.svg", "092e6707090bc94e.svg"], ["7b70b80d6ad2b698.svg", "ed1d45f14de1f6a3.svg"], ["ee8d2e95419e1620.svg", "ab18ea8ccaae07cd.svg"], ["83ff4f556e0a264e.svg", "54e4f2f04a0b872c.svg"]],
  },
};

const THUMB = ["inset-[88.48%_67.89%_0_0]", "inset-[88.48%_33.94%_0_33.94%]", "inset-[88.48%_0_0_67.89%]"];

export function Gallery({ room, className }: { room: Room; className: string }) {
  const [i, setI] = useState(0);
  const d = DATA[room];
  const go = (n: number) => setI((n + 4) % 4);
  // the main image of slide 1 & 2 of the suites uses a cropped inner image, slides 3–4 are object-cover
  const mainImg = d.imgs[i];
  const mainInner = i < 2 ? mainImg.inner : undefined;
  return (
    <div className={className} data-gallery={room}>
      <p className="absolute font-dm font-normal top-[82.91%] left-0 leading-[normal] text-[#53615d] text-[20px] whitespace-nowrap" aria-live="polite">{d.captions[i]}</p>
      <div className="absolute inset-[0_0.17%_18.7%_0] overflow-hidden">
        <div key={`${room}-${i}`} className={`${d.main[i]} mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[600px_861px] fade-in`} style={{ maskImage: `url("${MASK}")` }}>
          {mainInner ? (
            <div className="absolute inset-0 overflow-hidden pointer-events-none"><img alt="" className={mainInner} src={mainImg.src} /></div>
          ) : (
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={mainImg.src} />
          )}
        </div>
      </div>
      <button type="button" aria-label="Previous photo" onClick={() => go(i - 1)} className="absolute block cursor-pointer inset-[82.06%_8.49%_13.88%_84.36%] hover:opacity-70 transition-opacity">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={A(d.btn[i][0])} />
      </button>
      <button type="button" aria-label="Next photo" onClick={() => go(i + 1)} className="absolute block cursor-pointer inset-[82.06%_0.17%_13.88%_92.68%] hover:opacity-70 transition-opacity">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={A(d.btn[i][1])} />
      </button>
      {[1, 2, 3].map((o, slot) => {
        const n = (i + o) % 4;
        const crop = d.thumbCrop?.[n];
        return (
          <button type="button" key={slot} aria-label={`Show ${d.captions[n].split("— ")[1].toLowerCase()}`} onClick={() => setI(n)}
            className={`absolute ${THUMB[slot]} cursor-pointer overflow-hidden hover:opacity-80 transition-opacity`}>
            {crop ? (
              <div className="absolute inset-0 overflow-hidden pointer-events-none"><img alt="" className={crop} src={d.imgs[n].src} /></div>
            ) : (
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={d.imgs[n].src} />
            )}
          </button>
        );
      })}
    </div>
  );
}
