import { useNavigate } from "react-router";
import { A } from "../asset";
import { Footer, InnerNav, href } from "../components/Chrome";
import { Arrow45, Body, H1, Label, Photo, Rule, Title } from "../components/prims";
import { Artboard, useOverlay } from "../engine";

/* About — Figma frame 73:2276 (1440 × 9088) */

const line640 = A("4efde234fe6e6801.svg");
const line597 = A("cdb96963e9b87354.svg");
const line1281 = A("f6c1c1bca63bff26.svg");
const line400a = A("611d4de5cd87d8a3.svg");
const line400b = A("b0001a0c232eda20.svg");
const line666 = A("8ff83bdb60c98953.svg");
const line1282 = A("407d066e92d353a1.svg");
const line1282b = A("b1b8af1bcacc3e07.svg");

const Tilt = ({ x, y, src }: { x: number; y: number; src: string }) => (
  <div className="absolute flex h-[0.624px] items-center justify-center w-[400px]" style={{ left: x, top: y }}>
    <div className="flex-none rotate-[-0.09deg]"><div className="h-0 relative w-[400px]"><div className="absolute inset-[-3px_0_0_0]"><img alt="" className="block max-w-none size-full" src={src} /></div></div></div>
  </div>
);

const Route = ({ y, n, title, sub, text, icon, ty }: { y: number; n: string; title: string; sub: string; text: string; icon: string; ty: number }) => (
  <>
    <div className="absolute left-[154px] size-[70px]" style={{ top: y + 8 }}><img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} /></div>
    <Title x={274} y={y} size={38}>{title}</Title>
    <Label x={274} y={y + 60}>{sub}</Label>
    <Body x={800} y={ty} w={562}>{text}</Body>
    <Body x={80} y={y + (n === "01" ? 28 : 27)} nowrap>{n}</Body>
  </>
);

export default function About() {
  const navigate = useNavigate();
  const { open } = useOverlay();
  return (
    <Artboard height={9088}>
      <div className="bg-[#f7f7f4] absolute inset-0" data-name="About">
        <div className="absolute bg-[#e7e9e5] h-[1826px] left-0 top-[3349px] w-[1440px] bleed" />
        <InnerNav active="about" />

        {/* 01 — intro */}
        <Label x={82} y={217} semi>01 / ABOUT STILL.</Label>
        <Label x={1067} y={217}>AURLAND — WESTERN NORWAY</Label>
        <H1 x={82} y={303} w={766}>Somewhere between nature and architecture.</H1>
        <Rule x={80} y={550} w={640} src={line640} />
        <Label x={80} y={579}>61° N · 07° E</Label>
        <Body x={800} y={550} w={562}>Set on the shores of Aurlandsfjord, STILL. is a contemporary retreat shaped by its surroundings. A place where thoughtful architecture, natural materials and the quiet rhythm of the landscape come together.</Body>
        <Photo x={80} y={752} w={1282} h={672} src={A("38a3cde452ade0c2.jpg")} alt="STILL. on the shore of Aurlandsfjord" />
        <Label x={80} y={1453}>STILL. / IN HARMONY WITH THE LANDSCAPE</Label>
        <Label x={1207} y={1453}>EST. IN AURLAND</Label>

        {/* 02 — architecture */}
        <Label x={82} y={1657} semi>02 / THE ARCHITECTURE</Label>
        <Label x={1132} y={1657}>FORM FOLLOWS NATURE</Label>
        <Photo x={82} y={1760} w={634} h={701} src={A("ed17be0d23e4d1a4.png")} />
        <H1 x={761} y={1743}>Designed to belong.</H1>
        <Rule x={766} y={1900} w={597} src={line597} />
        <Body x={766} y={1945} w={595}>Rather than competing with the landscape, STILL. takes its cues from it. Low architectural forms follow the natural terrain, while expansive glazing opens the interiors to the fjord and its changing light.</Body>
        <Body x={766} y={2098} w={595}>Natural oak, dark timber and local stone create a restrained material palette — honest, tactile and quietly enduring.</Body>
        <Photo x={766} y={2259} w={595} h={550} src={A("71b33f254a1f4580.jpg")} />
        <Label x={488} y={2481}>01 / FORM &amp; STRUCTURE</Label>
        <Photo x={145} y={2573} w={571} h={472} src={A("0d0bcbe56c5cf17f.png")} />
        <Label x={1118} y={2829}>02 / MATERIAL &amp; TEXTURE</Label>
        <Label x={531} y={3065}>03 / LIGHT &amp; SPACE</Label>
        <Rule x={80} y={3195} w={1281} src={line1281} />
        <Label x={80} y={3229}>TIMBER / STONE / GLASS</Label>
        <Label x={1100} y={3229}>ROOTED IN THE LANDSCAPE</Label>

        {/* 03 — experience */}
        <Label x={82} y={3447} semi>03 / THE EXPERIENCE</Label>
        <Label x={1175} y={3447}>AT YOUR OWN PACE</Label>
        <H1 x={82} y={3533} w={828}>The luxury of slowing down.</H1>
        <Rule x={80} y={3691} w={640} src={line640} />
        <Body x={800} y={3691} w={562}>There is no prescribed way to spend your time at STILL. From quiet morning rituals to evenings by the fjord, each experience leaves room for your own rhythm.</Body>
        <div className="absolute overflow-hidden left-[80px] top-[3856px] w-[1282px] h-[672px]">
          <div className="absolute h-[778px] left-[-66px] top-[-106px] w-[2022px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[66px_106px] mask-size-[1282px_672px]" style={{ maskImage: `url("${A("b1b786862f6380c5.svg")}")` }}>
            <img alt="" loading="lazy" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={A("0b43f9ddb3d748fd.jpg")} />
          </div>
        </div>
        <Label x={80} y={4557}>STILL. / LIFE BY THE FJORD</Label>
        <Label x={1183} y={4557}>AURLAND, NORWAY</Label>
        <Tilt x={80} y={4650.38} src={line400a} />
        <Tilt x={521} y={4649.38} src={line400b} />
        <Tilt x={962} y={4649.04} src={line400b} />
        <Body x={80} y={4703} nowrap>01</Body>
        <Body x={521} y={4703} nowrap>02</Body>
        <Body x={962} y={4703} nowrap>03</Body>
        <Title x={80} y={4758}>Warmth &amp; Water</Title>
        <Title x={521} y={4758}>A Taste of Place</Title>
        <Title x={962} y={4758}>Beyond the Door</Title>
        <Body x={81} y={4836} w={399}>Unwind in our fjordside sauna, where the warmth of natural timber meets the cool stillness of the surrounding waters.</Body>
        <Body x={521} y={4836} w={400}>Discover seasonal ingredients and thoughtfully prepared dishes inspired by the landscape and traditions of western Norway.</Body>
        <Body x={962} y={4836} w={400}>Follow quiet waterfront paths or venture into the mountains. Explore Aurland at your own pace, without a fixed itinerary.</Body>
        <Rule x={79} y={5039} w={1281} src={line1281} />
        <Label x={81} y={5073}>NO FIXED ITINERARY.</Label>
        <Label x={1140} y={5073}>JUST TIME WELL SPENT.</Label>

        {/* 04 — location */}
        <Label x={82} y={5259} semi>04 / THE LOCATION</Label>
        <Label x={1077} y={5259}>ROOTED IN WESTERN NORWAY</Label>
        <H1 x={82} y={5345}>Far from the everyday.</H1>
        <Body x={79} y={5483} w={667}>Nestled along the shores of Aurlandsfjord, STILL. is surrounded by some of western Norway's most remarkable landscapes. Here, mountains meet deep waters, quiet villages follow the shoreline, and nature sets its own rhythm.</Body>
        <Label x={80} y={5682}>PLACES TO DISCOVER</Label>
        <Rule x={80} y={5743} w={666} src={line666} />
        <Body x={80} y={5781} nowrap>01</Body>
        <Title x={137} y={5777}>Aurlandsvangen</Title>
        <Body x={138} y={5836} w={564}>A quiet fjordside village with traditional Norwegian architecture, local culture and a slower way of life.</Body>
        <Rule x={80} y={5947} w={666} src={line666} />
        <Body x={80} y={5985} nowrap>02</Body>
        <Title x={137} y={5981}>Stegastein</Title>
        <Body x={138} y={6040} w={564}>An architectural viewpoint offering a remarkable perspective over Aurlandsfjord and the surrounding mountains.</Body>
        <Rule x={80} y={6182} w={666} src={line666} />
        <Body x={80} y={6220} nowrap>03</Body>
        <Title x={137} y={6216}>Flåm</Title>
        <Body x={138} y={6275} w={564}>A small village at the heart of the fjord landscape, known for its scenic railway and extraordinary natural surroundings.</Body>
        <Photo x={799} y={5367} w={564} h={1001} src={A("3cddf4f72244393c.png")} />

        {/* 05 — getting here */}
        <div className="absolute bg-[#e7e9e5] h-[1278px] left-0 top-[6482px] w-[1440px] bleed" />
        <Label x={82} y={6580} semi>05 / GETTING HERE</Label>
        <Label x={1107} y={6580}>THE JOURNEY IS PART OF IT</Label>
        <H1 x={82} y={6666} w={828}>Closer than you think.</H1>
        <Rule x={80} y={6824} w={640} src={line640} />
        <Body x={800} y={6824} w={562}>Tucked away in the heart of western Norway, STILL. is easily reached by road and public transport. Whichever route you choose, the journey offers a glimpse of the landscape that awaits.</Body>
        <Rule x={80} y={7037} w={1282} src={line1282} />
        <Route y={7083} ty={7080} n="01" title="By car" sub="OSLO / BERGEN" icon={A("da5f7703fd026a94.svg")}
          text="Travel through scenic mountain passes and along the fjord. Complimentary parking is available for hotel guests." />
        <Rule x={80} y={7216} w={1282} src={line1282} />
        <Route y={7263} ty={7259} n="02" title="By train" sub="MYRDAL / FLÅM" icon={A("8d41a4b6ff7f77e0.svg")}
          text="Take the Bergen Railway to Myrdal, then continue on the scenic Flåm Railway. Aurland is a short bus or taxi ride away." />
        <Rule x={80} y={7395} w={1282} src={line1282} />
        <Route y={7440} ty={7452} n="03" title="By bus" sub="AURLAND / FLÅM" icon={A("df160cfe97e9c255.svg")}
          text="Regional and express bus services connect the area with major destinations across Norway." />
        <Rule x={80} y={7572} w={1282} src={line1282b} inset="inset-[-3px_0_0_0]" />
        <Title x={80} y={7623}>Need help planning your arrival?</Title>
        <Body x={81} y={7672} nowrap>We're happy to help you find your way.</Body>
        <button type="button" onClick={() => open("contact")} className="absolute left-[1158px] top-[7648px] w-[204px] h-[31px] cursor-pointer hover:opacity-70 transition-opacity">
          <p className="-translate-x-1/2 absolute font-dm font-semibold leading-[normal] left-[75px] text-[#344d46] text-[24px] text-center top-0 uppercase whitespace-nowrap">contact us</p>
          <Arrow45 x={190} y={9} size={14} w={19.799} src={A("a396b2badb21cf2c.svg")} inset="inset-[-7.36px_-5.05%]" />
        </button>

        {/* 06 — invitation */}
        <Label x={80} y={7847} semi>06 / INVITATION</Label>
        <Label x={1029} y={7847}>SOMETHING TO LOOK FORWARD TO</Label>
        <Label x={606} y={7960}>YOUR TIME. YOUR SPACE.</Label>
        <p className="-translate-x-1/2 absolute font-manrope font-normal leading-[89px] left-[calc(50%+1.5px)] text-[#1d2524] text-[68px] text-center top-[8022px] tracking-[-1.36px] whitespace-nowrap">
          A little closer<br aria-hidden />to yourself.
        </p>
        <Body x={721} y={8251} w={562} center>Leave the everyday behind and make room for something quieter. Your time at STILL. begins here.</Body>
        <a href={href("/booking")} onClick={(e) => { e.preventDefault(); navigate("/booking"); }} className="absolute left-[557px] top-[8398px] w-[329px] h-[64px] cursor-pointer bg-[#344d46] hover:bg-[#2b403a] transition-colors">
          <p className="-translate-x-1/2 absolute font-dm font-normal leading-[normal] left-[125.5px] text-[#f7f7f4] text-[24px] text-center top-[17px] uppercase whitespace-nowrap">Book your stay</p>
          <Arrow45 x={282} y={25} size={15} w={21.213} src={A("63d2b852bcbd55fb.svg")} inset="inset-[-7.36px_-4.71%]" />
        </a>
        <Rule x={80} y={8561} w={1282} src={line1282} />
        <Label x={80} y={8594}>AURLAND, NORWAY</Label>
        <Label x={1149} y={8594}>A PLACE TO SIMPLY BE.</Label>

        <Footer top={8688} logoTop={58} />
      </div>
    </Artboard>
  );
}
