import { A } from "../asset";
import { Component10 } from "./Comp10";
import { Faq } from "../components/Faq";
const FAQ = [{"title": "Check-in & check out", "body": "Check-in is available from 15:00, and check-out is until 11:00. If you expect to arrive earlier or require a later departure, please contact us in advance. We will do our best to accommodate your request."}, {"title": "Dining & breakfast", "body": "A seasonal breakfast is served each morning in our restaurant. Guests can also enjoy thoughtfully prepared dishes inspired by the ingredients and culinary traditions of western Norway. Please let us know about any dietary requirements in advance."}, {"title": "Wellness & experiences", "body": "Take time to unwind in our fjordside sauna or explore the surrounding landscape. Our team is happy to help you discover local walking trails, viewpoints and experiences suited to your interests."}, {"title": "Cancellation & payment", "body": "Payment and cancellation conditions depend on your selected dates and rate. All applicable terms and the total cost of your stay will be presented before you confirm your reservation."}, {"title": "Accessibility & special requests", "body": "If you have specific accessibility requirements or any special requests, please contact us before booking. We will be happy to discuss your needs and help you plan a comfortable stay."}];
const imgImage8 = A("3797b13bb172d0e9.jpg");
const imgRectangle30 = A("522a674c31609974.jpg");
const imgRectangle31 = A("e5ae630e0b4c0c4a.jpg");
const imgRectangle34 = A("4e79ffab2b8d46ae.jpg");
const imgImage7 = A("f5ca5a02198d2308.svg");
const imgLeftButton = A("a4ba648fca94fc89.svg");
const imgRightButton = A("092e6707090bc94e.svg");
const imgImage9 = A("aa13f5c1f84efc54.jpg");
const imgRectangle32 = A("cf2f95433cd15d52.jpg");
const imgRectangle33 = A("963be1c8e0e19d02.jpg");
const imgRectangle35 = A("cbc7594172a232d5.jpg");
const imgLeftButton1 = A("9951745a86f65390.svg");
const imgRightButton1 = A("2780c94c6f79f129.svg");
const imgLine7 = A("3ef3233fc37a11f5.svg");
const imgFrame = A("8d31804158c3db6f.svg");
const imgFrame1 = A("0bc0d956da692aa7.svg");
const imgLine18 = A("7682cfb6094eb393.svg");
const imgGroup10 = A("fee1c2dec0378e83.svg");
const imgUsers = A("1924cfd430566485.svg");
const imgVector90 = A("8f78548a2e61a6d4.svg");
const imgVector89 = A("83ad7d36f105a8a5.svg");
const imgFrame2 = A("2115146a64e86145.svg");
const imgWifiMedium = A("c5e95c3fb7a5c391.svg");
const imgLine26 = A("551c03cfffee321f.svg");
const imgArrow1 = A("d3d687616ea1b6fd.svg");
const imgLine22 = A("bc640ca2d6131c7e.svg");
const imgLine23 = A("6aa25ee430a497bb.svg");
const imgLogo = A("0fda8dc80a7c7c21.svg");
const imgArrow2 = A("3e6f9c25dcd79d92.svg");
const imgLine2 = A("0f0cfd92e2dfd2fc.svg");
const imgLine3 = A("3bfbd3eb1a1f27d5.svg");
const imgArrow4 = A("52750b75555ca32d.svg");
const imgLine15 = A("4b7a8eae99a4593a.svg");
const imgLine19 = A("1ec10dd183061019.svg");
const imgLine20 = A("89c9c3a551b20621.svg");
const imgArrow3 = A("877057274fd0a0f8.svg");
const imgLine10 = A("c338c6e6af0ce66c.svg");
const imgLine21 = A("920681f1e8adcdea.svg");
const imgUnion = A("8077002d156cfccc.svg");
const imgLogo1 = A("876370c182c139e6.svg");
const imgLine9 = A("0a6aaeb2269ede74.svg");
const imgArrow5 = A("81867579bcc36eff.svg");
const imgArrow6 = A("22596daa5b8679fc.svg");
const imgLine4 = A("7137a233e806472e.svg");
const imgLine11 = A("eb743a97553940d0.svg");
const imgLine8 = A("5cc9c9160e0f0ba7.svg");
const imgLine12 = A("855b47146dd8ad2d.svg");
const imgArrow7 = A("c0af9fef41592ccc.svg");









export function RoomDetailsGen({ variant }: { variant: "Default" | "Variant2" | "Variant3" }) {
  return (
    <div className="bg-[#f7f7f4] relative size-full" data-node-id="82:1126" data-name="Room Details">
      <div className="absolute bg-[#e7e9e5] h-[1247px] left-0 top-[1749px] w-[1440px]" data-node-id="82:1127" />
      <div className="absolute contents left-[80px] top-[41px]" data-node-id="82:1128" data-name="Navbar">
        <a className="absolute block cursor-pointer h-[56px] left-[80px] top-[41px] w-[112.71px]" data-node-id="170:3422" data-name="Logo">
          <div className="absolute inset-[-6.29%_0_0_0]">
            <img alt="" className="block max-w-none size-full" src={imgLogo} />
          </div>
        </a>
        <div className="absolute contents left-[588px] top-[54px]" data-node-id="82:1130" data-name="Rooms">
          <a className="-translate-x-1/2 [word-break:break-word] absolute block cursor-pointer font-dm font-normal leading-[0] left-[631px] text-[#53615d] text-[24px] text-center top-[54px] uppercase whitespace-nowrap" data-node-id="82:1131" style={{ fontVariationSettings: '"opsz" 14' }}>
            <p className="leading-[normal]">Rooms</p>
          </a>
        </div>
        <a className="-translate-x-1/2 [word-break:break-word] absolute block cursor-pointer font-dm font-normal leading-[0] left-[808.5px] text-[#53615d] text-[24px] text-center top-[54px] uppercase whitespace-nowrap" data-node-id="82:1132" style={{ fontVariationSettings: '"opsz" 14' }}>
          <p className="leading-[normal]">About</p>
        </a>
        <a className="absolute contents cursor-pointer left-[1139px] top-[51px]" data-node-id="82:1133" data-name="CTA Menu">
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-dm font-normal leading-[normal] left-[1235.5px] text-[#53615d] text-[24px] text-center top-[51px] uppercase whitespace-nowrap" data-node-id="82:1134" style={{ fontVariationSettings: '"opsz" 14' }}>
            Book your stay
          </p>
          <div className="absolute flex h-[16px] items-center justify-center left-[1346px] top-[58px] w-[12px]" data-node-id="82:1135">
            <div className="flex-none rotate-[-53.13deg]">
              <div className="h-0 relative w-[20px]">
                <div className="absolute inset-[-5.52px_-3.75%]">
                  <img alt="" className="block max-w-none size-full" src={imgArrow2} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute h-0 left-[1140px] top-[86px] w-[191px]" data-node-id="82:1136">
            <div className="absolute inset-[-1.5px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine2} />
            </div>
          </div>
        </a>
      </div>
      <p className="[word-break:break-word] absolute font-dm font-semibold leading-[normal] left-[80px] text-[#53615d] text-[20px] top-[379px] whitespace-nowrap" data-node-id="82:1137" style={{ fontVariationSettings: '"opsz" 14' }}>
        01 / YOUR PRIVATE RETREAT
      </p>
      <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[1176px] text-[#53615d] text-[20px] top-[379px] whitespace-nowrap" data-node-id="82:1138" style={{ fontVariationSettings: '"opsz" 14' }}>
        INTIMATE BY DESIGN
      </p>
      <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[1293px] text-[#53615d] text-[20px] top-[515px] whitespace-nowrap" data-node-id="82:1139" style={{ fontVariationSettings: '"opsz" 14' }}>
        01 — 03
      </p>
      <div className="absolute h-0 left-0 top-[141px] w-[1440px]" data-node-id="82:1140">
        <div className="absolute inset-[-13px_-1.04%_-19px_-1.04%]">
          <img alt="" className="block max-w-none size-full" src={imgLine3} />
        </div>
      </div>
      <a className="absolute contents cursor-pointer left-[80px] top-[252px]" data-node-id="82:1141" data-name="Return Button">
        <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[123px] text-[#53615d] text-[22px] top-[252px] whitespace-nowrap" data-node-id="82:1142" style={{ fontVariationSettings: '"opsz" 14' }}>
          BACK TO ROOMS
        </p>
        <div className="absolute flex h-0 items-center justify-center left-[80px] top-[266px] w-[21px]" data-node-id="82:1143">
          <div className="flex-none rotate-180">
            <div className="h-0 relative w-[21px]">
              <div className="absolute inset-[-7.36px_-4.76%]">
                <img alt="" className="block max-w-none size-full" src={imgArrow4} />
              </div>
            </div>
          </div>
        </div>
      </a>
      <a className="absolute contents cursor-pointer left-[720px] top-[1362px]" data-node-id="82:1149" data-name="CTA">
        <div className="absolute bg-[#344d46] h-[77px] left-[720px] top-[1362px] w-[646px]" data-node-id="82:1150" />
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-dm font-normal leading-[normal] left-[839.93px] text-[#f7f7f4] text-[24px] text-center top-[1385px] uppercase w-[201.56px]" data-node-id="82:1151" style={{ fontVariationSettings: '"opsz" 14' }}>
          Book this room
        </p>
        <div className="absolute flex h-[14px] items-center justify-center left-[1332.74px] top-[1393px] w-[14.109px]" data-node-id="82:1152">
          <div className="flex-none rotate-[-44.78deg] skew-x-[0.45deg]">
            <div className="h-0 relative w-[19.876px]">
              <div className="absolute inset-[-7.36px_-5.03%]">
                <img alt="" className="block max-w-none size-full" src={imgArrow1} />
              </div>
            </div>
          </div>
        </div>
      </a>
      <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[720px] text-[#53615d] text-[24px] top-[1213px] whitespace-nowrap" data-node-id="82:1163" style={{ fontVariationSettings: '"opsz" 14' }}>
        FROM / PER NIGHT
      </p>
      <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[720px] text-[#53615d] text-[20px] top-[1464px] whitespace-nowrap" data-node-id="82:1194" style={{ fontVariationSettings: '"opsz" 14' }}>
        Final rates depend on your selected dates.
      </p>
      <div className="absolute h-0 left-[80px] top-[2281px] w-[384px]" data-node-id="82:1195">
        <div className="absolute inset-[-3px_0_0_0]">
          <img alt="" className="block max-w-none size-full" src={imgLine15} />
        </div>
      </div>
      <div className="absolute h-0 left-[519px] top-[2281px] w-[385px]" data-node-id="82:1196">
        <div className="absolute inset-[-3px_0_0_0]">
          <img alt="" className="block max-w-none size-full" src={imgLine19} />
        </div>
      </div>
      <div className="absolute h-0 left-[954px] top-[2280px] w-[412px]" data-node-id="82:1197">
        <div className="absolute inset-[-3px_0_0_0]">
          <img alt="" className="block max-w-none size-full" src={imgLine20} />
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-dm font-medium leading-[normal] left-[519px] text-[30px] text-[color:var(--charcoal,#1d2524)] top-[2387.62px] whitespace-nowrap" data-node-id="82:1198" style={{ fontVariationSettings: '"opsz" 14' }}>{`Bath & Care`}</p>
      <p className="[word-break:break-word] absolute font-dm font-medium leading-[normal] left-[950px] text-[30px] text-[color:var(--charcoal,#1d2524)] top-[2387.62px] whitespace-nowrap" data-node-id="82:1199" style={{ fontVariationSettings: '"opsz" 14' }}>
        Everyday Essentials
      </p>
      <p className="[word-break:break-word] absolute font-dm font-medium leading-[normal] left-[80px] text-[30px] text-[color:var(--charcoal,#1d2524)] top-[2387.62px] whitespace-nowrap" data-node-id="82:1200" style={{ fontVariationSettings: '"opsz" 14' }}>{`Rest & Comfort`}</p>
      <p className="[word-break:break-word] absolute font-dm font-semibold leading-[normal] left-[82px] text-[#53615d] text-[20px] top-[1850px] whitespace-nowrap" data-node-id="82:1201" style={{ fontVariationSettings: '"opsz" 14' }}>
        02 / AMENITIES
      </p>
      <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[1114px] text-[#53615d] text-[20px] top-[1850px] whitespace-nowrap" data-node-id="82:1202" style={{ fontVariationSettings: '"opsz" 14' }}>
        COMFORT IN EVERY DETAIL
      </p>
      <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[82px] text-[#53615d] text-[24px] top-[2091px] w-[770px]" data-node-id="82:1203" style={{ fontVariationSettings: '"opsz" 14' }}>
        Thoughtfully considered essentials, designed to make every moment of your stay feel effortless.
      </p>
      <p className="[word-break:break-word] absolute font-manrope font-normal leading-[89px] left-[82px] text-[#1d2524] text-[68px] top-[1933px] tracking-[-1.36px] w-[828px]" data-node-id="82:1204">
        Everything you need.
      </p>
      <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[80px] text-[#53615d] text-[24px] top-[2332.62px] whitespace-nowrap" data-node-id="82:1205" style={{ fontVariationSettings: '"opsz" 14' }}>
        01
      </p>
      <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[519px] text-[#53615d] text-[24px] top-[2332.62px] whitespace-nowrap" data-node-id="82:1206" style={{ fontVariationSettings: '"opsz" 14' }}>
        02
      </p>
      <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[950px] text-[#53615d] text-[24px] top-[2332.62px] whitespace-nowrap" data-node-id="82:1207" style={{ fontVariationSettings: '"opsz" 14' }}>
        03
      </p>
      <p className="[word-break:break-word] absolute font-dm font-semibold leading-[normal] left-[81px] text-[#53615d] text-[20px] top-[3045px] whitespace-nowrap" data-node-id="82:1285" style={{ fontVariationSettings: '"opsz" 14' }}>
        03 / YOUR STAY
      </p>
      <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[1209px] text-[#53615d] text-[20px] top-[3045px] whitespace-nowrap" data-node-id="82:1286" style={{ fontVariationSettings: '"opsz" 14' }}>
        GOOD TO KNOW
      </p>
      <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[80px] text-[#53615d] text-[20px] top-[3456px] whitespace-nowrap" data-node-id="82:1287" style={{ fontVariationSettings: '"opsz" 14' }}>
        Have something else in mind?
      </p>
      <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[81px] text-[#53615d] text-[24px] top-[3286px] w-[485px]" data-node-id="82:1288" style={{ fontVariationSettings: '"opsz" 14' }}>
        Everything worth knowing before you make yourself at home.
      </p>
      <p className="[word-break:break-word] absolute font-manrope font-normal leading-[89px] left-[81px] text-[#1d2524] text-[68px] top-[3128px] tracking-[-1.36px] whitespace-nowrap" data-node-id="82:1289">
        Before you arrive.
      </p>
      <button className="absolute contents cursor-pointer left-[81px] top-[3512px]" data-node-id="82:1290" data-name="CTA">
        <p className="[word-break:break-word] absolute font-dm font-medium leading-[normal] left-[81px] text-[#344d46] text-[24px] top-[3512px] uppercase whitespace-nowrap" data-node-id="82:1291" style={{ fontVariationSettings: '"opsz" 14' }}>
          Get in touch
        </p>
        <div className="absolute flex items-center justify-center left-[265px] size-[13px] top-[3521px]" data-node-id="82:1292">
          <div className="-rotate-45 flex-none">
            <div className="h-0 relative w-[18.385px]">
              <div className="absolute inset-[-7.36px_-5.44%]">
                <img alt="" className="block max-w-none size-full" src={imgArrow3} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute h-0 left-[82px] top-[3546px] w-[160px]" data-node-id="82:1293">
          <div className="absolute inset-[-1.5px_0_0_0]">
            <img alt="" className="block max-w-none size-full" src={imgLine10} />
          </div>
        </div>
      </button>
      <div className="absolute h-0 left-[689px] top-[3199px] w-[677px]" data-node-id="82:1294">
        <div className="absolute inset-[-2px_0_0_0]">
          <img alt="" className="block max-w-none size-full" src={imgLine21} />
        </div>
      </div>
      <Faq items={FAQ} />
      <div className="absolute contents left-0 top-[5116px]" data-node-id="82:1307" data-name="Footer">
        <div className="absolute bg-[#1d2524] h-[400px] left-0 top-[5116px] w-[1440px]" data-node-id="82:1308" />
        <a className="absolute block cursor-pointer h-[90.428px] left-[80px] top-[5162px] w-[182.001px]" data-node-id="170:3188" data-name="Logo">
          <div className="absolute inset-[-3.86%_0_0_0]">
            <img alt="" className="block max-w-none size-full" src={imgLogo1} />
          </div>
        </a>
        <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[80px] text-[#e7e9e5] text-[24px] top-[5285px] whitespace-nowrap" data-node-id="82:1310" style={{ fontVariationSettings: '"opsz" 14' }}>
          A quieter way to stay.
        </p>
        <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[921px] text-[#53615d] text-[20px] top-[5174px] whitespace-nowrap" data-node-id="82:1311" style={{ fontVariationSettings: '"opsz" 14' }}>
          EXPLORE
        </p>
        <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[80px] text-[#53615d] text-[20px] top-[5446px] whitespace-nowrap" data-node-id="82:1312" style={{ fontVariationSettings: '"opsz" 14' }}>
          © 2026 STILL. FJORD RETREAT
        </p>
        <a className="[word-break:break-word] absolute block cursor-pointer font-dm font-medium leading-[0] left-[921px] text-[#e7e9e5] text-[24px] top-[5218px] whitespace-nowrap" data-node-id="82:1313" style={{ fontVariationSettings: '"opsz" 14' }}>
          <p className="leading-[normal]">Rooms</p>
        </a>
        <a className="[word-break:break-word] absolute block cursor-pointer font-dm font-medium leading-[0] left-[921px] text-[#e7e9e5] text-[24px] top-[5267px] whitespace-nowrap" data-node-id="82:1314" style={{ fontVariationSettings: '"opsz" 14' }}>
          <p className="leading-[normal]">About</p>
        </a>
        <p className="[word-break:break-word] absolute font-dm font-medium leading-[normal] left-[1171px] text-[#e7e9e5] text-[24px] top-[5218px] whitespace-nowrap" data-node-id="82:1315" style={{ fontVariationSettings: '"opsz" 14' }}>
          Aurland, Norway
        </p>
        <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[1171px] text-[#53615d] text-[20px] top-[5174px] whitespace-nowrap" data-node-id="82:1316" style={{ fontVariationSettings: '"opsz" 14' }}>
          LOCATION
        </p>
        <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[1171px] text-[#e7e9e5] text-[22px] top-[5268px] whitespace-nowrap" data-node-id="82:1317" style={{ fontVariationSettings: '"opsz" 14' }}>
          Aurlandsfjord
        </p>
        <div className="absolute h-0 left-[80px] top-[5430px] w-[1276px]" data-node-id="82:1318">
          <div className="absolute inset-[-1px_0_0_0]">
            <img alt="" className="block max-w-none size-full" src={imgLine9} />
          </div>
        </div>
        <button className="absolute contents cursor-pointer left-[1215px] top-[5446px]" data-node-id="82:1319">
          <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[1215px] text-[#53615d] text-[20px] top-[5446px] whitespace-nowrap" data-node-id="82:1320" style={{ fontVariationSettings: '"opsz" 14' }}>
            BACK TO TOP
          </p>
          <div className="absolute flex h-[13px] items-center justify-center left-[1354px] top-[5453px] w-0" data-node-id="82:1321">
            <div className="-rotate-90 -scale-y-100 flex-none">
              <div className="h-0 relative w-[13px]">
                <div className="absolute inset-[-5.52px_-5.77%]">
                  <img alt="" className="block max-w-none size-full" src={imgArrow5} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <a className="absolute contents cursor-pointer left-[921px] top-[5356px]" data-node-id="82:1322" data-name="CTA">
          <p className="[word-break:break-word] absolute font-dm font-medium leading-[normal] left-[921px] text-[#e7e9e5] text-[24px] top-[5356px] whitespace-nowrap" data-node-id="82:1323" style={{ fontVariationSettings: '"opsz" 14' }}>
            Book your stay
          </p>
          <div className="absolute flex items-center justify-center left-[1099px] size-[11px] top-[5368px]" data-node-id="82:1324">
            <div className="-rotate-45 flex-none">
              <div className="h-0 relative w-[15.556px]">
                <div className="absolute inset-[-5.52px_-4.82%]">
                  <img alt="" className="block max-w-none size-full" src={imgArrow6} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute h-0 left-[922px] top-[5390px] w-[165px]" data-node-id="82:1325">
            <div className="absolute inset-[-1.5px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine4} />
            </div>
          </div>
        </a>
        <button className="absolute contents cursor-pointer left-[1171px] top-[5356px]" data-node-id="82:1326" data-name="CTA">
          <p className="[word-break:break-word] absolute font-dm font-medium leading-[normal] left-[1171px] text-[#e7e9e5] text-[24px] top-[5356px] whitespace-nowrap" data-node-id="82:1327" style={{ fontVariationSettings: '"opsz" 14' }}>
            Get in touch
          </p>
          <div className="absolute flex items-center justify-center left-[1322px] size-[11px] top-[5368px]" data-node-id="82:1328">
            <div className="-rotate-45 flex-none">
              <div className="h-0 relative w-[15.556px]">
                <div className="absolute inset-[-5.52px_-4.82%]">
                  <img alt="" className="block max-w-none size-full" src={imgArrow6} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute h-0 left-[1172px] top-[5390px] w-[138px]" data-node-id="82:1329">
            <div className="absolute inset-[-1.5px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine11} />
            </div>
          </div>
        </button>
      </div>
      <div className="absolute contents left-[80px] top-[4054px]" data-node-id="82:1330" data-name="Invitation">
        <div className="absolute bg-[#344d46] h-[917px] left-[80px] top-[4054px] w-[1286px]" data-node-id="82:1331" />
        <p className="[word-break:break-word] absolute font-dm font-semibold leading-[normal] left-[144.12px] text-[#e7e9e5] text-[20px] top-[4121px] whitespace-nowrap" data-node-id="82:1332" style={{ fontVariationSettings: '"opsz" 14' }}>
          04 / RESERVATION
        </p>
        <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[1080.12px] text-[#e7e9e5] text-[20px] top-[4121px] whitespace-nowrap" data-node-id="82:1333" style={{ fontVariationSettings: '"opsz" 14' }}>
          YOUR RETREAT AWAITS
        </p>
        <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[826px] text-[#e7e9e5] text-[20px] top-[4240px] whitespace-nowrap" data-node-id="82:1334" style={{ fontVariationSettings: '"opsz" 14' }}>
          YOUR SELECTED ROOM
        </p>
        <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[144px] text-[#e7e9e5] text-[20px] top-[4887px] whitespace-nowrap" data-node-id="82:1336" style={{ fontVariationSettings: '"opsz" 14' }}>
          STILL. / AURLAND, NORWAY
        </p>
        <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[1066px] text-[#e7e9e5] text-[20px] top-[4887px] whitespace-nowrap" data-node-id="82:1337" style={{ fontVariationSettings: '"opsz" 14' }}>
          A QUIETER WAY TO STAY.
        </p>
        <div className="absolute h-0 left-[826px] top-[4463px] w-[467px]" data-node-id="82:1338">
          <div className="absolute inset-[-2px_0_0_0]">
            <img alt="" className="block max-w-none size-full" src={imgLine8} />
          </div>
        </div>
        <div className="absolute h-0 left-[144px] top-[4851px] w-[1149px]" data-node-id="82:1339">
          <div className="absolute inset-[-1px_0_0_0]">
            <img alt="" className="block max-w-none size-full" src={imgLine12} />
          </div>
        </div>
        <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[144px] text-[#e7e9e5] text-[24px] top-[4398px] w-[598px]" data-node-id="82:1340" style={{ fontVariationSettings: '"opsz" 14' }}>
          Your own quiet corner of Aurlandsfjord, waiting to be discovered.
        </p>
        <p className="[word-break:break-word] absolute font-manrope font-normal leading-[89px] left-[144px] text-[#f7f7f4] text-[68px] top-[4228px] whitespace-nowrap" data-node-id="82:1341">
          Make it yours.
        </p>
        <a className="absolute contents cursor-pointer left-[826px] top-[4578px]" data-node-id="82:1342" data-name="CTA">
          <div className="absolute bg-[#f7f7f4] h-[64px] left-[826px] top-[4578px] w-[467px]" data-node-id="82:1343" />
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-dm font-normal leading-[normal] left-[957.99px] text-[#344d46] text-[24px] text-center top-[4595px] uppercase w-[203.984px]" data-node-id="82:1344" style={{ fontVariationSettings: '"opsz" 14' }}>
            book this room
          </p>
          <div className="absolute flex items-center justify-center left-[1245.29px] size-[16px] top-[4603px]" data-node-id="82:1345">
            <div className="-rotate-45 flex-none">
              <div className="h-0 relative w-[22.627px]">
                <div className="absolute inset-[-7.36px_-4.42%]">
                  <img alt="" className="block max-w-none size-full" src={imgArrow7} />
                </div>
              </div>
            </div>
          </div>
        </a>
        <p className="[word-break:break-word] absolute font-dm font-normal leading-[normal] left-[826px] text-[#e7e9e5] text-[24px] top-[4501px] whitespace-nowrap" data-node-id="82:1347" style={{ fontVariationSettings: '"opsz" 14' }}>
          FROM / PER NIGHT
        </p>
      </div>
      <Component10 className="c10 absolute h-[4288px] left-[79px] top-[252px] w-[1288px]" property1={variant} />
    </div>
  );
}