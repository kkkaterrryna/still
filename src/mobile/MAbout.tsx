import { A } from "../asset";
import { useOverlay } from "../engine";
import { Button, H1, H2, Img, Labels, MPage, P, Rule, Section, TextLink } from "./ui";

const Caption = ({ children, right }: { children: string; right?: boolean }) => (
  <p className={`mt-3 font-dm text-[12px] tracking-[0.04em] uppercase text-[#53615d] ${right ? "text-right" : ""}`}>{children}</p>
);

const ROUTES = [
  { n: "01", title: "By car", sub: "Oslo / Bergen", icon: A("da5f7703fd026a94.svg"), text: "Travel through scenic mountain passes and along the fjord. Complimentary parking is available for hotel guests." },
  { n: "02", title: "By train", sub: "Myrdal / Flåm", icon: A("8d41a4b6ff7f77e0.svg"), text: "Take the Bergen Railway to Myrdal, then continue on the scenic Flåm Railway. Aurland is a short bus or taxi ride away." },
  { n: "03", title: "By bus", sub: "Aurland / Flåm", icon: A("df160cfe97e9c255.svg"), text: "Regional and express bus services connect the area with major destinations across Norway." },
];
const PLACES = [
  { n: "01", title: "Aurlandsvangen", text: "A quiet fjordside village with traditional Norwegian architecture, local culture and a slower way of life." },
  { n: "02", title: "Stegastein", text: "An architectural viewpoint offering a remarkable perspective over Aurlandsfjord and the surrounding mountains." },
  { n: "03", title: "Flåm", text: "A small village at the heart of the fjord landscape, known for its scenic railway and extraordinary natural surroundings." },
];
const LIFE = [
  { n: "01", title: "Warmth & Water", text: "Unwind in our fjordside sauna, where the warmth of natural timber meets the cool stillness of the surrounding waters." },
  { n: "02", title: "A Taste of Place", text: "Discover seasonal ingredients and thoughtfully prepared dishes inspired by the landscape and traditions of western Norway." },
  { n: "03", title: "Beyond the Door", text: "Follow quiet waterfront paths or venture into the mountains. Explore Aurland at your own pace, without a fixed itinerary." },
];

export default function MAbout() {
  const { open } = useOverlay();
  return (
    <MPage>
      <Section className="!pt-10">
        <Labels left="01 / About STILL." right="Aurland — Western Norway" />
        <H1 className="mt-8">Somewhere between nature and architecture.</H1>
        <Rule className="mt-8" />
        <p className="mt-4 font-dm text-[13px] tracking-[0.04em] text-[#53615d]">61° N · 07° E</p>
        <P className="mt-6">Set on the shores of Aurlandsfjord, STILL. is a contemporary retreat shaped by its surroundings. A place where thoughtful architecture, natural materials and the quiet rhythm of the landscape come together.</P>
        <Img src={A("38a3cde452ade0c2.jpg")} alt="STILL. on the shore of Aurlandsfjord" ratio="4 / 3" className="mt-10" eager />
        <Labels className="mt-4" left={<span className="font-normal">STILL. / In harmony with the landscape</span>} right="Est. in Aurland" />
      </Section>

      <Section>
        <Labels left="02 / The architecture" right="Form follows nature" />
        <H2 className="mt-8">Designed to belong.</H2>
        <Rule className="mt-8" />
        <P className="mt-8">Rather than competing with the landscape, STILL. takes its cues from it. Low architectural forms follow the natural terrain, while expansive glazing opens the interiors to the fjord and its changing light.</P>
        <P className="mt-5">Natural oak, dark timber and local stone create a restrained material palette — honest, tactile and quietly enduring.</P>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          <div className="sm:col-span-2"><Img src={A("ed17be0d23e4d1a4.png")} alt="Timber facade and glazing" ratio="634 / 701" /><Caption right>01 / Form & structure</Caption></div>
          <div><Img src={A("71b33f254a1f4580.jpg")} alt="Oak, timber and stone" ratio="595 / 550" /><Caption right>02 / Material & texture</Caption></div>
          <div><Img src={A("0d0bcbe56c5cf17f.png")} alt="Interior opening to the fjord" ratio="571 / 472" /><Caption right>03 / Light & space</Caption></div>
        </div>
        <Rule className="mt-10" />
        <Labels className="mt-4" left={<span className="font-normal">Timber / stone / glass</span>} right="Rooted in the landscape" />
      </Section>

      <Section tone="mist">
        <Labels left="03 / The experience" right="At your own pace" />
        <H2 className="mt-8">The luxury of slowing down.</H2>
        <Rule className="mt-8" />
        <P className="mt-8">There is no prescribed way to spend your time at STILL. From quiet morning rituals to evenings by the fjord, each experience leaves room for your own rhythm.</P>
        <Img src={A("0b43f9ddb3d748fd.jpg")} alt="Terrace above the fjord" ratio="4 / 3" className="mt-10" />
        <Labels className="mt-4" left={<span className="font-normal">STILL. / Life by the fjord</span>} right="Aurland, Norway" />
        <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
          {LIFE.map((x) => (
            <div key={x.n} className="border-t border-[#cbd0cb] pt-5">
              <p className="font-dm text-[16px] text-[#53615d]">{x.n}</p>
              <h3 className="mt-2 font-dm font-medium text-[22px] text-[#1d2524]">{x.title}</h3>
              <P className="mt-2 !text-[16px]">{x.text}</P>
            </div>
          ))}
        </div>
        <Rule className="mt-10" />
        <Labels className="mt-4" left={<span className="font-normal">No fixed itinerary.</span>} right="Just time well spent." />
      </Section>

      <Section>
        <Labels left="04 / The location" right="Rooted in western Norway" />
        <H2 className="mt-8">Far from the everyday.</H2>
        <P className="mt-6">Nestled along the shores of Aurlandsfjord, STILL. is surrounded by some of western Norway's most remarkable landscapes. Here, mountains meet deep waters, quiet villages follow the shoreline, and nature sets its own rhythm.</P>
        <Img src={A("3cddf4f72244393c.png")} alt="Aurlandsfjord and the village" ratio="4 / 5" className="mt-10 sm:!aspect-[16/11]" />
        <p className="mt-10 font-dm text-[13px] tracking-[0.04em] uppercase text-[#53615d]">Places to discover</p>
        <ul className="mt-4 border-t border-[#cbd0cb]">
          {PLACES.map((x) => (
            <li key={x.n} className="flex gap-4 py-5 border-b border-[#cbd0cb]">
              <span className="font-dm text-[16px] text-[#53615d] w-6 pt-1">{x.n}</span>
              <span className="flex-1"><span className="block font-dm font-medium text-[22px] text-[#1d2524]">{x.title}</span><P className="mt-1.5 !text-[16px]">{x.text}</P></span>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist">
        <Labels left="05 / Getting here" right="The journey is part of it" />
        <H2 className="mt-8">Closer than you think.</H2>
        <Rule className="mt-8" />
        <P className="mt-8">Tucked away in the heart of western Norway, STILL. is easily reached by road and public transport. Whichever route you choose, the journey offers a glimpse of the landscape that awaits.</P>
        <ul className="mt-10 border-t border-[#cbd0cb]">
          {ROUTES.map((x) => (
            <li key={x.n} className="py-6 border-b border-[#cbd0cb]">
              <div className="flex items-center gap-4">
                <span className="font-dm text-[16px] text-[#53615d] w-6">{x.n}</span>
                <img src={x.icon} alt="" className="size-[52px]" />
                <span><span className="block font-dm font-medium text-[26px] text-[#1d2524] leading-tight">{x.title}</span>
                  <span className="block mt-1 font-dm text-[13px] tracking-[0.04em] uppercase text-[#53615d]">{x.sub}</span></span>
              </div>
              <P className="mt-4 !text-[16px]">{x.text}</P>
            </li>
          ))}
        </ul>
        <h3 className="mt-10 font-dm font-medium text-[22px] text-[#1d2524]">Need help planning your arrival?</h3>
        <P className="mt-1.5">We're happy to help you find your way.</P>
        <TextLink onClick={() => open("contact")} className="mt-5 !font-semibold">contact us</TextLink>
      </Section>

      <Section>
        <Labels left="06 / Invitation" right="Something to look forward to" />
        <div className="text-center pt-6">
          <p className="mt-8 font-dm text-[13px] tracking-[0.04em] uppercase text-[#53615d]">Your time. Your space.</p>
          <H2 className="mt-5">A little closer<br />to yourself.</H2>
          <P className="mt-6 max-w-[460px] mx-auto">Leave the everyday behind and make room for something quieter. Your time at STILL. begins here.</P>
          <Button to="/booking" className="mt-8 max-w-[340px] mx-auto">Book your stay</Button>
        </div>
        <Rule className="mt-14" />
        <Labels className="mt-4" left={<span className="font-normal">Aurland, Norway</span>} right="A place to simply be." />
      </Section>
    </MPage>
  );
}
