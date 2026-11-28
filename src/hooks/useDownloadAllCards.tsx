import { useState, useCallback } from "react";
import { createRoot } from "react-dom/client";
import { toPng } from "html-to-image";
import JSZip from "jszip";
import jsPDF from "jspdf";
import { CardFront } from "@/components/HoldingCardFront";
import type { Tables } from "@/integrations/supabase/types";
import { useToast } from "@/hooks/use-toast";
import gobLogo from "@/assets/gob-logo.jpg";
import unionLogo from "@/assets/union-logo.jpeg";
import bdMap from "@/assets/bd-map-watermark.png";

type HoldingCard = Tables<"holding_cards">;

const BENGALI_FONT_FAMILY = "'SolaimanLipi', sans-serif";

const preloadImages = async () => {
  const srcs = [gobLogo, unionLogo, bdMap];
  await Promise.all(
    srcs.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = () => resolve();
          img.src = src;
        })
    )
  );
};

let solaimanCssPromise: Promise<string> | null = null;
const getSolaimanCss = () => {
  if (!solaimanCssPromise) {
    solaimanCssPromise = import("@/styles/solaimanLipiEmbedded.css?raw").then((m) => m.default);
  }
  return solaimanCssPromise;
};

const ensureFont = async () => {
  const css = await getSolaimanCss();
  const styleId = "solaiman-lipi-embedded-font";
  if (!document.getElementById(styleId)) {
    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = css;
    document.head.appendChild(style);
  }
  await document.fonts.load("400 1em SolaimanLipi");
  await document.fonts.load("700 1em SolaimanLipi");
  await document.fonts.ready;
};

const sanitizeFilenamePart = (str: string | null | undefined): string => {
  if (!str) return "";
  return String(str)
    // Replace slashes with hyphens so JSZip NEVER creates subfolders/directories
    .replace(/[\\/]/g, "-")
    // Remove characters that are illegal in Windows/macOS/Linux filenames
    .replace(/[:*?"<>|]/g, "")
    // Normalize whitespace
    .replace(/\s+/g, " ")
    .trim();
};

const getSafeBaseName = (holding: HoldingCard, index: number): string => {
  const cleanHolding = sanitizeFilenamePart(holding.holding_no);
  const cleanName = sanitizeFilenamePart(holding.name);

  let base = [cleanHolding, cleanName].filter(Boolean).join("-");
  base = base.replace(/-+/g, "-").replace(/^[-.]+/, "").replace(/[-.]+$/, "").trim();

  if (!base) {
    base = `card-${index + 1}`;
  }
  return base;
};

const renderCardToDataUrl = async (holding: HoldingCard): Promise<string> => {
  const container = document.createElement("div");
  container.style.position = "fixed";
  container.style.left = "-9999px";
  container.style.top = "0";
  container.style.zIndex = "-1";
  document.body.appendChild(container);

  const root = createRoot(container);
  root.render(<CardFront holding={holding} forExport />);

  try {
    await new Promise((r) => setTimeout(r, 350));

    const cardEl = container.firstElementChild as HTMLElement;
    if (!cardEl) {
      throw new Error("Card element not found");
    }

    const css = await getSolaimanCss();
    const dataUrl = await toPng(cardEl, {
      pixelRatio: 3,
      cacheBust: true,
      fontEmbedCSS: css,
      style: { fontFamily: BENGALI_FONT_FAMILY, lineHeight: "1.6" },
    });
    return dataUrl;
  } finally {
    root.unmount();
    container.remove();
  }
};

export const useDownloadAllCards = () => {
  const { toast } = useToast();
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });

  const downloadAll = useCallback(async (holdings: HoldingCard[]) => {
    if (!holdings.length) return;
    setDownloading(true);
    setProgress({ current: 0, total: holdings.length });

    try {
      await ensureFont();
      await preloadImages();

      const zip = new JSZip();
      const cardW = 3.3 * 25.4; // mm
      const cardH = 2.05 * 25.4; // mm
      const usedNames = new Map<string, number>();

      for (let i = 0; i < holdings.length; i++) {
        setProgress({ current: i + 1, total: holdings.length });
        let dataUrl: string;
        try {
          dataUrl = await renderCardToDataUrl(holdings[i]);
        } catch (renderErr) {
          console.warn(`Retry render for holding index ${i}:`, renderErr);
          await new Promise((r) => setTimeout(r, 400));
          dataUrl = await renderCardToDataUrl(holdings[i]);
        }

        const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: [cardW, cardH] });
        pdf.addImage(dataUrl, "PNG", 0, 0, cardW, cardH);

        const pdfBlob = pdf.output("arraybuffer");

        const baseName = getSafeBaseName(holdings[i], i);
        const lookupKey = baseName.toLowerCase();

        let fileName: string;
        if (usedNames.has(lookupKey)) {
          const count = usedNames.get(lookupKey)! + 1;
          usedNames.set(lookupKey, count);
          fileName = `${baseName} (${count}).pdf`;
        } else {
          usedNames.set(lookupKey, 1);
          fileName = `${baseName}.pdf`;
        }

        zip.file(fileName, pdfBlob);
      }

      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "holding-cards.zip";
      a.click();
      URL.revokeObjectURL(url);

      toast({
        title: "সফল!",
        description: `${holdings.length}টি হোল্ডিং কার্ড সফলভাবে ডাউনলোড হয়েছে।`,
      });
    } catch (err) {
      console.error("Download all failed:", err);
      toast({
        title: "ত্রুটি",
        description: "কার্ড ডাউনলোড করতে সমস্যা হয়েছে।",
        variant: "destructive",
      });
      throw err;
    } finally {
      setDownloading(false);
      setProgress({ current: 0, total: 0 });
    }
  }, [toast]);

  return { downloadAll, downloading, progress };
};
