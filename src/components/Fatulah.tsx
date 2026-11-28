import { QRCodeSVG } from "qrcode.react";
import gobLogo from "@/assets/gob-logo.jpg";
import unionLogo from "@/assets/union-logo.jpeg";
import bdNationalEmblem from "@/assets/bd-national-emblem.png";
import type { Tables } from "@/integrations/supabase/types";
import { toBengaliNumber } from "@/lib/utils";

type HoldingCardType = Tables<"holding_cards">;

const BENGALI_FONT_FAMILY = "'SolaimanLipi', sans-serif";
const BENGALI_TEXT_STYLE = {
  fontFamily: BENGALI_FONT_FAMILY,
  lineHeight: 1.6,
} as const;

const LABEL_COLOR = "#058749"; // green for labels
const VALUE_COLOR = "#000000"; // purple/indigo for values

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
        <div className="absolute right-[-6px] top-[2px] w-14 h-14 flex items-center justify-center" style={{ zIndex: 2 }}>
          <img src={gobLogo} alt="সরকার" className="w-14 h-14 object-contain" />
        </div>
        {/* Union Logo Right */}
        <div className="absolute left-[-6px] top-[2px] w-14 h-14 flex items-center justify-center" style={{ zIndex: 2 }}>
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
              letterSpacing: "1.2px",
              marginTop: "-10px",
              ...BENGALI_TEXT_STYLE,
            }}
          >
            ফতুল্লা ইউনিয়ন পরিষদ
          </h1>

          {/* Sub-district & district */}
          <p
            style={{
              margin: 0,
              lineHeight: 1.05,
              fontSize: "9.5px",
              color: "#35307eff",
              fontWeight: "bold",
              marginTop: "-15px",
              ...BENGALI_TEXT_STYLE,
            }}
          >
            ফতুল্লা, নারায়ণগঞ্জ।
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="relative flex-1 px-1" style={{ marginTop: "1px", ...BENGALI_TEXT_STYLE }}>
        {/* Watermark — Bangladesh national emblem */}
        <div
          className="absolute inset-0 pointer-events-none flex items-center justify-center"
          style={{
            zIndex: 0,
            opacity: 0.4,
          }}
        >
          <img src={bdNationalEmblem} alt="" className="w-[95px] h-[95px] object-contain" />
        </div>

        {/* Fields — left side, QR right */}
        <div className="flex" style={{ zIndex: 1, position: "relative" }}>
          {/* Left: info fields */}
          <div className="flex-1 space-y-0">

            {/* নাম */}
            <div className="flex items-center" style={{ ...BENGALI_TEXT_STYLE, marginBottom: "0px", marginTop: "-12px", lineHeight: 1.15 }}>
              <span style={{ display: "inline-flex", fontSize: "13px", fontWeight: 700, color: "#000", whiteSpace: "nowrap", ...BENGALI_TEXT_STYLE }}>
                <span style={{ width: "72px" }}>মালিকের নাম</span>
                <span style={{ marginLeft: "4px", marginRight: "4px" }}>ঃ</span>
              </span>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#000000", flex: 1, whiteSpace: "nowrap", letterSpacing: "-0.3px", ...BENGALI_TEXT_STYLE }}>
                {holding.name}
              </span>
            </div>

            {/* পিতার নাম */}
            <div className="flex items-center" style={{ ...BENGALI_TEXT_STYLE, marginBottom: "0px", marginTop: "-20px", lineHeight: 1.15 }}>
              <span style={{ display: "inline-flex", fontSize: "13px", fontWeight: 700, color: "#038D4B", whiteSpace: "nowrap", ...BENGALI_TEXT_STYLE }}>
                <span style={{ letterSpacing: "-1.5px", width: '72px' }}>পিতা/স্বামীর নাম</span>
                <span style={{ marginLeft: "4px", marginRight: "4px" }}>ঃ</span>
              </span>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#038D4B", flex: 1, whiteSpace: "nowrap", letterSpacing: "-0.3px", ...BENGALI_TEXT_STYLE }}>
                {holding.guardian_name}
              </span>
            </div>

            {/* হোল্ডিং নং */}
            <div className="flex items-center" style={{ ...BENGALI_TEXT_STYLE, marginBottom: "0px", marginTop: "-16px", lineHeight: 1 }}>
              <span style={{ display: "inline-flex", fontSize: "13px", fontWeight: 700, color: "#E52123", whiteSpace: "nowrap", ...BENGALI_TEXT_STYLE }}>
                <span style={{ width: '76px' }}>হোল্ডিং নং</span>
                <span style={{ marginLeft: "auto", marginRight: "4px" }}>ঃ</span>
              </span>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#E52123", flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", letterSpacing: "-0.3px", ...BENGALI_TEXT_STYLE }}>
                {holding.holding_no}
              </span>
            </div>

            {/* ওয়ার্ড নং */}
            <div className="flex items-center justify-between w-[62%]">
              <div className="flex items-center" style={{ flexShrink: 0, ...BENGALI_TEXT_STYLE, marginBottom: "0px", marginTop: "-16px", lineHeight: 1.15 }}>
                <span style={{ display: "inline-flex", fontSize: "13px", fontWeight: 700, color: "#2789A6", whiteSpace: "nowrap", ...BENGALI_TEXT_STYLE }}>
                  <span style={{ width: '76px' }}>ওয়ার্ড নং</span>
                  <span style={{ marginLeft: "auto", marginRight: "4px" }}>ঃ</span>
                </span>
                <span style={{ display: "inline-block", fontSize: "13px", fontWeight: 700, color: "#2789A6", whiteSpace: "nowrap", paddingRight: "6px", ...BENGALI_TEXT_STYLE }}>
                  {holding.ward_no}
                </span>
              </div>
              <div className="flex items-center justify-end" style={{ flexShrink: 0, ...BENGALI_TEXT_STYLE, marginBottom: "0px", marginTop: "-16px", lineHeight: 1.15 }}>
                <span style={{ display: "inline-flex", fontSize: "13px", fontWeight: 700, color: "#BF1E7B", whiteSpace: "nowrap", ...BENGALI_TEXT_STYLE }}>
                  <span>ব্লক</span>
                  <span style={{ marginLeft: "4px", marginRight: "4px" }}>ঃ</span>
                </span>
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#BF1E7B", whiteSpace: "nowrap", paddingRight: "4px", ...BENGALI_TEXT_STYLE }}>
                  {holding.block || "—"}
                </span>
              </div>
            </div>

            {/* গ্রাম/মহল্লা */}
            <div className="flex items-center" style={{ ...BENGALI_TEXT_STYLE, marginBottom: "0px", marginTop: "-16px", lineHeight: 1.15 }}>
              <span style={{ display: "inline-flex", fontSize: "13px", fontWeight: 700, color: "#2F3388", whiteSpace: "nowrap", ...BENGALI_TEXT_STYLE }}>
                <span style={{ width: '76px' }}>গ্রাম/মহল্লা</span>
                <span style={{ marginLeft: "auto", marginRight: "4px" }}>ঃ</span>
              </span>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#2F3388", flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", letterSpacing: "-0.3px", ...BENGALI_TEXT_STYLE }}>
                {holding.village}
              </span>
            </div>

            {/* গ্রাম/মহল্লা */}
            <div className="flex items-center" style={{ ...BENGALI_TEXT_STYLE, marginBottom: "0px", marginTop: "-16px", lineHeight: 1.15 }}>
              <span style={{ display: "inline-flex", fontSize: "13px", fontWeight: 700, color: "#942E5B", whiteSpace: "nowrap", ...BENGALI_TEXT_STYLE }}>
                <span style={{ width: '76px' }}>ধার্য্যকৃত কর</span>
                <span style={{ marginLeft: "auto", marginRight: "4px" }}>ঃ</span>
              </span>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#942E5B", flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", letterSpacing: "-0.3px", paddingRight: "4px", ...BENGALI_TEXT_STYLE }}>
                {toBengaliNumber(holding.tax)}/-
              </span>
            </div>
          </div>

          {/* Right: QR code */}
          <div style={{ zIndex: 2, flexShrink: 0, position: "absolute", bottom: "-10px", right: "-14px" }} className="z-100">
            <QRCodeSVG
              value={[
                `ফতুল্লা ইউনিয়ন পরিষদ`,
                `নাম: ${holding.name}`,
                `পিতা/স্বামী: ${holding.guardian_name}`,
                `হোল্ডিং: ${holding.holding_no} (ওয়ার্ড: ${holding.ward_no}${holding.block ? `, ব্লক: ${holding.block}` : ""})`,
                `গ্রাম: ${holding.village}`,
                `কর: ${toBengaliNumber(holding.tax)}/-`,
              ].join("\n")}
              size={114}
              level="L"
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
