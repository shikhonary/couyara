import { QRCodeSVG } from "qrcode.react";
import gobLogo from "@/assets/gob-logo.jpg";
import unionLogo from "@/assets/union-logo.jpg";
import type { Tables } from "@/integrations/supabase/types";

type HoldingCardType = Tables<"holding_cards">;

const BENGALI_FONT_FAMILY = "'SolaimanLipi', sans-serif";
const BENGALI_TEXT_STYLE = {
  fontFamily: BENGALI_FONT_FAMILY,
  lineHeight: 1.6,
} as const;

const toBengaliNumber = (value: number | string | null | undefined): string => {
  if (value === null || value === undefined || value === "") return "";
  const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(value).replace(/[0-9]/g, (w) => bengaliDigits[Number(w)] || w);
};

export const CardFront = ({ holding, forExport = false }: { holding: HoldingCardType; forExport?: boolean }) => (
  <div
    className={`bengali-text overflow-hidden relative flex flex-col ${forExport ? "" : "rounded-sm"}`}
    style={{
      width: "3.3in",
      height: "2.05in",
      background: "#FFFFFF",
      ...(forExport ? {} : { boxShadow: "0 1px 4px rgba(0,0,0,0.08)", border: "1px solid #000000" }),
      ...BENGALI_TEXT_STYLE,
    }}
  >
    <div className="flex flex-col h-full w-full px-2 relative" style={{ zIndex: 1, ...BENGALI_TEXT_STYLE }}>
      {/* Header Section */}
      <div className="relative">
        {/* GOB Logo Left */}
        <div className="absolute left-[-6px] top-[2px] w-14 h-14 flex items-center justify-center" style={{ zIndex: 2 }}>
          <img src={gobLogo} alt="সরকার" className="w-14 h-14 object-contain" />
        </div>
        {/* Union Logo Right */}
        <div className="absolute right-[-6px] top-[2px] w-14 h-14 flex items-center justify-center" style={{ zIndex: 2 }}>
          <img src={unionLogo} alt="ইউনিয়ন পরিষদ" className="w-14 h-14 object-contain" />
        </div>

        <div className="text-center" style={{ position: "relative", zIndex: 2 }}>
          {/* Top govt text */}
          <p
            style={{
              margin: 0,
              lineHeight: 1.1,
              fontSize: "9.5px",
              color: "black",
              fontWeight: "bold",
              paddingTop: "2px",
              marginTop: "4px",
              ...BENGALI_TEXT_STYLE,
            }}
          >
            গণপ্রজাতন্ত্রী বাংলাদেশ সরকার (স্থানীয় সরকার বিভাগ)
          </p>

          {/* Union name — large red */}
          <h1
            style={{
              margin: "0",
              lineHeight: 1.05,
              fontSize: "19px",
              fontWeight: "bold",
              color: "#e62224",
              letterSpacing: "1.5px",
              marginTop: "-10px",
              ...BENGALI_TEXT_STYLE,
            }}
          >
            বাঘড়া ইউনিয়ন পরিষদ
          </h1>

          {/* Sub-district & district */}
          <p
            style={{
              margin: 0,
              lineHeight: 1.05,
              fontSize: "9.5px",
              color: "#333181ff",
              fontWeight: "bold",
              marginTop: "-13px",
              letterSpacing: "1.2px",
              ...BENGALI_TEXT_STYLE,
            }}
          >
            উপজেলাঃ শ্রীনগর, জেলাঃ মুন্সিগঞ্জ।
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="relative flex-1 px-1" style={{ marginTop: "1px", ...BENGALI_TEXT_STYLE }}>
        {/* Watermark — Union Parishad emblem */}
        <div
          className="absolute inset-0 pointer-events-none flex items-center justify-center"
          style={{
            zIndex: 0,
            opacity: 0.25,
            marginTop: "-10px"
          }}
        >
          <img src={unionLogo} alt="" className="w-[100px] h-[100px] object-contain" />
        </div>

        {/* Fields — left side, QR right */}
        <div className="flex" style={{ zIndex: 1, position: "relative" }}>
          {/* Left: info fields */}
          <div className="flex-1 space-y-1 pr-[82px] pt-1 -ml-1.5">

            {/* মালিকের নাম */}
            <div className="flex items-center" style={{ ...BENGALI_TEXT_STYLE, lineHeight: 1.25, marginTop: "-17px" }}>
              <span style={{ color: "#008449", fontSize: "14px", marginRight: "2px", lineHeight: 1 }}>★</span>
              <span style={{ display: "inline-flex", alignItems: "center", width: "80px", fontSize: "14px", fontWeight: 700, color: "#000000", whiteSpace: "nowrap", ...BENGALI_TEXT_STYLE }}>
                <span>মালিকের নাম</span>
                <span style={{ marginLeft: "auto", marginRight: "6px" }}>ঃ</span>
              </span>
              <span style={{ fontSize: "14px", fontWeight: 700, color: "#000000", flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", ...BENGALI_TEXT_STYLE }}>
                {holding.name}
              </span>
            </div>

            {/* হোল্ডিং নং */}
            <div className="flex items-center" style={{ ...BENGALI_TEXT_STYLE, lineHeight: 1.25, marginTop: "-10px" }}>
              <span style={{ color: "#E52123", fontSize: "14px", marginRight: "2px", lineHeight: 1 }}>★</span>
              <span style={{ display: "inline-flex", alignItems: "center", width: "80px", fontSize: "14px", fontWeight: 700, color: "#E52123", whiteSpace: "nowrap", ...BENGALI_TEXT_STYLE }}>
                <span>হোল্ডিং নং</span>
                <span style={{ marginLeft: "auto", marginRight: "6px" }}>ঃ</span>
              </span>
              <span style={{ fontSize: "14px", fontWeight: 700, color: "#E52123", flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", ...BENGALI_TEXT_STYLE }}>
                {toBengaliNumber(holding.holding_no)}
              </span>
            </div>

            {/* ওয়ার্ড নং */}
            <div className="flex items-center" style={{ ...BENGALI_TEXT_STYLE, lineHeight: 1.25, marginTop: "-10px" }}>
              <span style={{ color: "#008449", fontSize: "14px", marginRight: "2px", lineHeight: 1 }}>★</span>
              <span style={{ display: "inline-flex", alignItems: "center", width: "80px", fontSize: "14px", fontWeight: 700, color: "#E52123", whiteSpace: "nowrap", ...BENGALI_TEXT_STYLE }}>
                <span>ওয়ার্ড নং</span>
                <span style={{ marginLeft: "auto", marginRight: "6px" }}>ঃ</span>
              </span>
              <span style={{ fontSize: "14px", fontWeight: 700, color: "#E52123", flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", ...BENGALI_TEXT_STYLE }}>
                {toBengaliNumber(holding.ward_no)}
              </span>
            </div>

            {/* গ্রাম/মহল্লা */}
            <div className="flex items-center" style={{ ...BENGALI_TEXT_STYLE, lineHeight: 1.25, marginTop: "-10px" }}>
              <span style={{ color: "#E52123", fontSize: "14px", marginRight: "2px", lineHeight: 1 }}>★</span>
              <span style={{ display: "inline-flex", alignItems: "center", width: "80px", fontSize: "14px", fontWeight: 700, color: "#000000", whiteSpace: "nowrap", ...BENGALI_TEXT_STYLE }}>
                <span>গ্রাম/মহল্লা</span>
                <span style={{ marginLeft: "auto", marginRight: "6px" }}>ঃ</span>
              </span>
              <span style={{ fontSize: "14px", fontWeight: 700, color: "#B52372", flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", ...BENGALI_TEXT_STYLE }}>
                {holding.village}
              </span>
            </div>
          </div>


          <div className="absolute bottom-[-22px] text-[12px] text-[#E52123] font-bold w-full tracking-[2.2px] text-center">*নিয়মিত ইউপি কর (ট্যাক্স) পরিশোধ করুন*</div>

          {/* Right: QR code */}
          <div style={{ zIndex: 2, flexShrink: 0, position: "absolute", bottom: "-7px", right: "-12px" }} className="z-100">
            <QRCodeSVG
              value={[
                "বাঘড়া ইউনিয়ন পরিষদ",
                `মালিকের নাম: ${holding.name}`,
                `হোল্ডিং নং: ${toBengaliNumber(holding.holding_no)}`,
                `ওয়ার্ড নং: ${toBengaliNumber(holding.ward_no)}`,
                `গ্রাম/মহল্লা: ${holding.village}`,
              ].join("\n")}
              size={103}
              level="M"
              includeMargin={true}
              fgColor="#000000"
              bgColor="#FFFFFF"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default CardFront;
