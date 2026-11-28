import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'fs';
import path from 'path';

const fontBase64 = readFileSync('src/assets/fonts/solaimanlipi-bold.woff2').toString('base64');
const fontNormalBase64 = readFileSync('src/assets/fonts/solaimanlipi-normal.woff2').toString('base64');
const gobLogoBase64 = readFileSync('src/assets/gob-logo.jpg').toString('base64');
const unionLogoBase64 = readFileSync('src/assets/union-logo.jpg').toString('base64');

const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
@font-face {
  font-family: 'SolaimanLipi';
  src: url('data:font/woff2;base64,${fontNormalBase64}') format('woff2');
  font-weight: 400;
}
@font-face {
  font-family: 'SolaimanLipi';
  src: url('data:font/woff2;base64,${fontBase64}') format('woff2');
  font-weight: 700;
}
* { box-sizing: border-box; }
body {
  margin: 20px;
  background: #f0f0f0;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'SolaimanLipi', sans-serif;
}
.card {
  width: 3.3in;
  height: 2.05in;
  background: #FFFFFF;
  box-shadow: 0 1px 4px rgba(0,0,0,0.08);
  border: 1px solid #000000;
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
}
</style>
</head>
<body>
  <div class="card" id="card">
    <div style="display:flex; flex-direction:column; height:100%; width:100%; padding: 0 6px; position:relative; z-index:1; font-family:'SolaimanLipi', sans-serif;">
      <!-- Header Section -->
      <div style="position:relative; padding-top:2px;">
        <!-- GOB Logo Left -->
        <div style="position:absolute; left:-4px; top:2px; width:52px; height:52px; display:flex; align-items:center; justify-content:center; z-index:2;">
          <img src="data:image/jpeg;base64,${gobLogoBase64}" style="width:52px; height:52px; object-fit:contain;" />
        </div>
        <!-- Union Logo Right -->
        <div style="position:absolute; right:-4px; top:2px; width:52px; height:52px; display:flex; align-items:center; justify-content:center; z-index:2;">
          <img src="data:image/jpeg;base64,${unionLogoBase64}" style="width:52px; height:52px; object-fit:contain;" />
        </div>

        <div style="text-align:center; position:relative; z-index:2;">
          <p style="margin:0; line-height:1.15; font-size:9.5px; color:black; font-weight:bold; padding-top:2px; margin-top:2px;">
            গণপ্রজাতন্ত্রী বাংলাদেশ সরকার (স্থানীয় সরকার বিভাগ)
          </p>

          <h1 style="margin:0; line-height:1.1; font-size:18.5px; font-weight:bold; color:#e62224; letter-spacing:0.8px; margin-top:0px;">
            বাঘড়া ইউনিয়ন পরিষদ
          </h1>

          <p style="margin:0; line-height:1.1; font-size:9.5px; color:#35307eff; font-weight:bold; margin-top:0px;">
            শ্রীনগর, মুন্সিগঞ্জ।
          </p>
        </div>
      </div>

      <!-- Content Section -->
      <div style="position:relative; flex:1; padding: 0 4px; margin-top:4px;">
        <!-- Watermark — Union Parishad emblem -->
        <div style="position:absolute; inset:0; pointer-events:none; display:flex; align-items:center; justify-content:center; z-index:0; opacity:0.25;">
          <img src="data:image/jpeg;base64,${unionLogoBase64}" style="width:105px; height:105px; object-fit:contain;" />
        </div>

        <!-- Fields — left side, QR right -->
        <div style="display:flex; align-items:center; z-index:1; position:relative;">
          <!-- Left: info fields -->
          <div style="flex:1; padding-right:72px; padding-top:4px; display:flex; flex-direction:column; gap:6px;">

            <!-- মালিকের নাম -->
            <div style="display:flex; align-items:center; line-height:1.25;">
              <span style="color:#008449; font-size:14px; margin-right:4px; line-height:1; flex-shrink:0;">★</span>
              <span style="display:inline-flex; align-items:center; width:78px; font-size:13.5px; font-weight:700; color:#000000; white-space:nowrap; flex-shrink:0;">
                <span>মালিকের নাম</span>
                <span style="margin-left:auto; margin-right:4px;">ঃ</span>
              </span>
              <span style="font-size:13.5px; font-weight:700; color:#000000; flex:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                মোঃ হারুন অর রশিদ
              </span>
            </div>

            <!-- হোল্ডিং নং -->
            <div style="display:flex; align-items:center; line-height:1.25;">
              <span style="color:#E52123; font-size:14px; margin-right:4px; line-height:1; flex-shrink:0;">★</span>
              <span style="display:inline-flex; align-items:center; width:78px; font-size:13.5px; font-weight:700; color:#E52123; white-space:nowrap; flex-shrink:0;">
                <span>হোল্ডিং নং</span>
                <span style="margin-left:auto; margin-right:4px;">ঃ</span>
              </span>
              <span style="font-size:13.5px; font-weight:700; color:#E52123; flex:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                ০৫
              </span>
            </div>

            <!-- ওয়ার্ড নং -->
            <div style="display:flex; align-items:center; line-height:1.25;">
              <span style="color:#008449; font-size:14px; margin-right:4px; line-height:1; flex-shrink:0;">★</span>
              <span style="display:inline-flex; align-items:center; width:78px; font-size:13.5px; font-weight:700; color:#E52123; white-space:nowrap; flex-shrink:0;">
                <span>ওয়ার্ড নং</span>
                <span style="margin-left:auto; margin-right:4px;">ঃ</span>
              </span>
              <span style="font-size:13.5px; font-weight:700; color:#E52123; flex:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                ০১
              </span>
            </div>

            <!-- গ্রাম/মহল্লা -->
            <div style="display:flex; align-items:center; line-height:1.25;">
              <span style="color:#E52123; font-size:14px; margin-right:4px; line-height:1; flex-shrink:0;">★</span>
              <span style="display:inline-flex; align-items:center; width:78px; font-size:13.5px; font-weight:700; color:#000000; white-space:nowrap; flex-shrink:0;">
                <span>গ্রাম/মহল্লা</span>
                <span style="margin-left:auto; margin-right:4px;">ঃ</span>
              </span>
              <span style="font-size:13.5px; font-weight:700; color:#942E5B; flex:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                বাঘড়া
              </span>
            </div>
          </div>

          <!-- Right: QR placeholder -->
          <div style="z-index:2; flex-shrink:0; position:absolute; bottom:2px; right:-6px; width:92px; height:92px; background:#fff; border:1px solid #ccc; display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:bold;">
            QR Code
          </div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
`;

writeFileSync('scratch/preview.html', html);

(async () => {
  const browser = await chromium.launch({ channel: 'msedge' });
  const page = await browser.newPage({ viewport: { width: 600, height: 400 }, deviceScaleFactor: 2 });
  await page.goto('file:///' + path.resolve('scratch/preview.html').replace(/\\\\/g, '/'));
  await page.waitForTimeout(500);
  const card = await page.$('#card');
  await card.screenshot({ path: 'scratch/card_preview.png' });
  await browser.close();
  console.log('Saved scratch/card_preview.png');
})();
