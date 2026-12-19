import fs from "fs";
import path from "path";

const OUT_DIR = path.join(process.cwd(), "public", "images", "covers");
fs.mkdirSync(OUT_DIR, { recursive: true });

// Shared museum-grade editorial frame, gradients, grain filter, and delicate corner marks
function wrapSvg({ id, accent, accentSoft, bgA, bgB, plateLabel, body, extraDefs = "" }) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675" role="img" aria-label="${plateLabel}">
  <defs>
    <linearGradient id="bg_${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bgA}"/>
      <stop offset="55%" stop-color="${bgB}"/>
      <stop offset="100%" stop-color="#000b1d"/>
    </linearGradient>
    <radialGradient id="glow_${id}" cx="50%" cy="46%" r="48%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.24"/>
      <stop offset="52%" stop-color="${accentSoft}" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="${bgB}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="gold_${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f7e29a"/>
      <stop offset="48%" stop-color="#d4af37"/>
      <stop offset="100%" stop-color="#9a7720"/>
    </linearGradient>
    <linearGradient id="ivory_${id}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f8f2e2"/>
      <stop offset="100%" stop-color="#cfc1a1"/>
    </linearGradient>
    <linearGradient id="card_${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#112b54"/>
      <stop offset="100%" stop-color="#06142b"/>
    </linearGradient>
    <pattern id="dots_${id}" width="32" height="32" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="#d4af37" fill-opacity="0.12"/>
    </pattern>
    <pattern id="grid_${id}" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#d4af37" stroke-opacity="0.065" stroke-width="1"/>
    </pattern>
    <filter id="grain_${id}" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" stitchTiles="stitch" result="noise"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.95  0 0 0 0 0.92  0 0 0 0 0.84  0 0 0 0.035 0"/>
    </filter>
    ${extraDefs}
  </defs>

  <!-- Canvas & Atmospheric Glow -->
  <rect width="1200" height="675" fill="url(#bg_${id})"/>
  <rect width="1200" height="675" fill="url(#grid_${id})"/>
  <rect width="1200" height="675" fill="url(#dots_${id})" opacity="0.55"/>
  <rect width="1200" height="675" fill="url(#glow_${id})"/>

  <!-- Subtle Fine-Line Horizon & Orbital Backdrop -->
  <g opacity="0.22" stroke="#d4af37" fill="none">
    <circle cx="600" cy="330" r="245" stroke-width="1" stroke-dasharray="3 9"/>
    <circle cx="600" cy="330" r="320" stroke-width="0.75"/>
    <line x1="120" y1="538" x2="1080" y2="538" stroke-width="0.8" stroke-opacity="0.55"/>
  </g>

  <!-- Bespoke Editorial Plate Illustration -->
  ${body}

  <!-- Tactile Archival Silkscreen Grain -->
  <rect width="1200" height="675" filter="url(#grain_${id})" pointer-events="none"/>

  <!-- Double-Hairline Monograph Frame -->
  <rect x="24" y="24" width="1152" height="627" fill="none" stroke="#d4af37" stroke-opacity="0.34" stroke-width="1.2"/>
  <rect x="34" y="34" width="1132" height="607" fill="none" stroke="#f3e6be" stroke-opacity="0.12" stroke-width="0.8"/>

  <!-- Precision Corner Registration Ticks -->
  <g stroke="#f0d379" stroke-width="1.8" stroke-linecap="square" opacity="0.85">
    <path d="M24 44 V24 H44"/>
    <path d="M1156 24 H1176 V44"/>
    <path d="M24 631 V651 H44"/>
    <path d="M1156 651 H1176 V631"/>
  </g>

  <!-- Subtle Bottom Monograph Plate Index (positioned clear of card UI overlays) -->
  <g font-family="Georgia, 'Times New Roman', serif" font-size="13" letter-spacing="4" fill="#d4af37" opacity="0.62">
    <text x="58" y="616">${plateLabel}</text>
  </g>
</svg>
`;
}

// Helper: concentric QR matrix blocks (clean vector look)
function qrGrid(x, y, size, color) {
  const cell = size / 7;
  const map = [
    [1,1,1,0,1,1,1],
    [1,0,1,0,1,0,1],
    [1,1,1,0,1,1,1],
    [0,0,0,1,0,1,0],
    [1,1,1,0,1,0,1],
    [1,0,1,1,0,1,0],
    [1,1,1,0,1,1,1]
  ];
  let out = "";
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      if (map[r][c]) {
        out += `<rect x="${(x + c * cell).toFixed(1)}" y="${(y + r * cell).toFixed(1)}" width="${(cell - 1.5).toFixed(1)}" height="${(cell - 1.5).toFixed(1)}" rx="1.5" fill="${color}"/>`;
      }
    }
  }
  return out;
}

const covers = [
  // POST 12: DigiLocker vs. Physical Documents
  {
    file: "cover_post_12.svg",
    svg: wrapSvg({
      id: "p12",
      bgA: "#041a38",
      bgB: "#021024",
      accent: "#e8c458",
      accentSoft: "#2b6ca8",
      plateLabel: "PLATE XII",
      body: `
        <!-- Left Tilted Physical Card Outline -->
        <g transform="translate(335, 225) rotate(-11)">
          <rect x="0" y="0" width="275" height="175" rx="14" fill="#0d2342" stroke="#9ab4d4" stroke-opacity="0.45" stroke-width="2"/>
          <rect x="20" y="24" width="68" height="84" rx="8" fill="#18365e" stroke="#9ab4d4" stroke-opacity="0.35" stroke-width="1.2"/>
          <circle cx="54" cy="54" r="14" fill="#6b89b0" fill-opacity="0.5"/>
          <path d="M32 96 C32 79, 76 79, 76 96" fill="#6b89b0" fill-opacity="0.45"/>
          <rect x="108" y="34" width="132" height="10" rx="5" fill="#d4e0ee" fill-opacity="0.45"/>
          <rect x="108" y="56" width="96" height="8" rx="4" fill="#8ca6c7" fill-opacity="0.38"/>
          <rect x="108" y="76" width="114" height="8" rx="4" fill="#8ca6c7" fill-opacity="0.32"/>
          <rect x="20" y="132" width="180" height="7" rx="3.5" fill="#8ca6c7" fill-opacity="0.25"/>
          <line x1="210" y1="126" x2="250" y2="126" stroke="#d4af37" stroke-opacity="0.45" stroke-width="2"/>
          <line x1="210" y1="138" x2="242" y2="138" stroke="#d4af37" stroke-opacity="0.3" stroke-width="2"/>
        </g>

        <!-- Right Verified Arc Waves -->
        <g fill="none" stroke="url(#gold_p12)" stroke-linecap="round">
          <path d="M740 245 A145 145 0 0 1 780 435" stroke-width="2" stroke-opacity="0.45"/>
          <path d="M775 215 A190 190 0 0 1 825 460" stroke-width="1.4" stroke-opacity="0.28" stroke-dasharray="6 8"/>
          <path d="M815 190 A235 235 0 0 1 868 482" stroke-width="1" stroke-opacity="0.18"/>
        </g>

        <!-- Floating Comparison Vector Connector -->
        <g stroke="#d4af37" stroke-opacity="0.55" stroke-width="1.5" fill="none">
          <path d="M465 340 L520 340" stroke-dasharray="4 5"/>
          <circle cx="465" cy="340" r="4" fill="#d4af37"/>
        </g>

        <!-- Centerpiece Sleek Smartphone with Live QR Verification -->
        <g transform="translate(530, 122)">
          <rect x="14" y="18" width="222" height="432" rx="34" fill="#000612" fill-opacity="0.55"/>
          <rect x="0" y="0" width="222" height="432" rx="32" fill="url(#card_p12)" stroke="url(#gold_p12)" stroke-width="2.6"/>
          <rect x="12" y="12" width="198" height="408" rx="22" fill="#061833" stroke="#3c6294" stroke-opacity="0.45" stroke-width="1"/>
          <!-- Speaker Notch -->
          <rect x="78" y="24" width="66" height="7" rx="3.5" fill="#18365e"/>
          <!-- Top Shield Header -->
          <path d="M111 58 L142 70 V102 C142 124 127 139 111 146 C95 139 80 124 80 102 V70 Z" fill="none" stroke="url(#gold_p12)" stroke-width="2.2"/>
          <path d="M98 102 L108 112 L126 91" fill="none" stroke="#f7e29a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Verified Card Inside Phone -->
          <rect x="30" y="168" width="162" height="178" rx="14" fill="#0d264a" stroke="#d4af37" stroke-opacity="0.45" stroke-width="1.2"/>
          ${qrGrid(61, 188, 100, "#f3e6be")}
          <rect x="52" y="306" width="118" height="8" rx="4" fill="#d4af37" fill-opacity="0.72"/>
          <rect x="68" y="322" width="86" height="6" rx="3" fill="#89a8cf" fill-opacity="0.45"/>
          <!-- Bottom Validity Bars -->
          <rect x="44" y="368" width="134" height="24" rx="12" fill="#164a46" stroke="#45b59c" stroke-opacity="0.7" stroke-width="1.2"/>
          <circle cx="62" cy="380" r="5" fill="#5fd6ba"/>
          <rect x="76" y="376" width="82" height="7" rx="3.5" fill="#d9f4ec" fill-opacity="0.8"/>
        </g>

        <!-- Minimal Compass Ticks Right -->
        <g transform="translate(888, 250)">
          <rect x="0" y="0" width="108" height="142" rx="10" fill="#091f3d" stroke="#d4af37" stroke-opacity="0.45" stroke-width="1.4"/>
          <circle cx="54" cy="48" r="22" fill="none" stroke="#d4af37" stroke-width="1.6"/>
          <path d="M44 48 L51 55 L65 41" fill="none" stroke="#f7e29a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="20" y="88" width="68" height="6" rx="3" fill="#f3e6be" fill-opacity="0.5"/>
          <rect x="28" y="104" width="52" height="5" rx="2.5" fill="#90aecf" fill-opacity="0.4"/>
          <rect x="22" y="118" width="64" height="5" rx="2.5" fill="#90aecf" fill-opacity="0.28"/>
        </g>
      `
    })
  },

  // POST 11: Zero FIR & e-FIR Under BNSS
  {
    file: "cover_post_11.svg",
    svg: wrapSvg({
      id: "p11",
      bgA: "#081c38",
      bgB: "#041022",
      accent: "#d4af37",
      accentSoft: "#8f6b32",
      plateLabel: "PLATE XI",
      body: `
        <!-- Neoclassical Courthouse Pediment & Columns -->
        <g transform="translate(260, 118)">
          <!-- Triangle Pediment -->
          <polygon points="340,0 50,115 630,115" fill="#0e2647" stroke="url(#gold_p11)" stroke-width="2.2"/>
          <polygon points="340,22 108,103 572,103" fill="none" stroke="#d4af37" stroke-opacity="0.35" stroke-width="1.1"/>
          <circle cx="340" cy="68" r="18" fill="none" stroke="url(#gold_p11)" stroke-width="1.8"/>
          <circle cx="340" cy="68" r="6" fill="#d4af37"/>
          <!-- Architrave -->
          <rect x="44" y="115" width="592" height="22" rx="2" fill="#133159" stroke="url(#gold_p11)" stroke-width="1.5"/>
          <!-- Inner Archway -->
          <path d="M196 420 V260 C196 175 484 175 484 260 V420 Z" fill="#041022" stroke="#d4af37" stroke-opacity="0.4" stroke-width="1.6"/>
          <!-- Six Symmetric Columns -->
          ${[76, 134, 514, 572].map(x => `
            <rect x="${x}" y="137" width="32" height="268" fill="#0f294d" stroke="#d4af37" stroke-opacity="0.45" stroke-width="1.2"/>
            <line x1="${x+9}" y1="145" x2="${x+9}" y2="397" stroke="#f0d998" stroke-opacity="0.18" stroke-width="1"/>
            <line x1="${x+23}" y1="145" x2="${x+23}" y2="397" stroke="#f0d998" stroke-opacity="0.18" stroke-width="1"/>
            <rect x="${x-6}" y="137" width="44" height="12" rx="2" fill="#1a3e6e" stroke="#d4af37" stroke-opacity="0.55" stroke-width="1"/>
            <rect x="${x-6}" y="396" width="44" height="12" rx="2" fill="#1a3e6e" stroke="#d4af37" stroke-opacity="0.55" stroke-width="1"/>
          `).join("")}
          <!-- Stepped Plinth -->
          <rect x="28" y="408" width="624" height="18" fill="#122e55" stroke="#d4af37" stroke-opacity="0.45" stroke-width="1.2"/>
          <rect x="4" y="426" width="672" height="18" fill="#0d2240" stroke="#d4af37" stroke-opacity="0.3" stroke-width="1"/>

          <!-- Floating Signed Dossier Document Centered in Archway -->
          <g transform="translate(248, 178)">
            <rect x="10" y="12" width="184" height="236" rx="6" fill="#000814" fill-opacity="0.6"/>
            <rect x="0" y="0" width="184" height="236" rx="6" fill="url(#ivory_p11)" stroke="url(#gold_p11)" stroke-width="2"/>
            <rect x="18" y="20" width="148" height="196" fill="none" stroke="#9e8241" stroke-opacity="0.38" stroke-width="1"/>
            <!-- Emblem Line -->
            <rect x="46" y="38" width="92" height="10" rx="5" fill="#142d52" fill-opacity="0.85"/>
            <line x1="34" y1="62" x2="150" y2="62" stroke="#b58d35" stroke-width="1.4"/>
            <!-- Document Lines -->
            ${[82, 100, 118, 136, 154].map((y, idx) => `
              <rect x="34" y="${y}" width="${idx === 4 ? 78 : 116}" height="6" rx="3" fill="#2c4366" fill-opacity="${0.48 - idx * 0.04}"/>
            `).join("")}
            <!-- Gold Wax Seal Stamp -->
            <circle cx="132" cy="184" r="24" fill="url(#gold_p11)" stroke="#6d5014" stroke-width="1.5"/>
            <circle cx="132" cy="184" r="17" fill="none" stroke="#f9ebc0" stroke-width="1" stroke-dasharray="3 3"/>
            <path d="M124 184 L130 190 L141 178" fill="none" stroke="#182b47" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
            <!-- Handwritten Signature Arc -->
            <path d="M36 196 C48 180, 62 204, 74 188 C82 178, 88 198, 98 191" fill="none" stroke="#142d52" stroke-width="2" stroke-linecap="round"/>
          </g>
        </g>

        <!-- Side Brass Scales Silhouette Accents -->
        <g stroke="#d4af37" stroke-opacity="0.45" fill="none" stroke-width="1.6">
          <circle cx="185" cy="335" r="56" stroke-dasharray="4 6"/>
          <line x1="185" y1="265" x2="185" y2="405"/>
          <circle cx="1015" cy="335" r="56" stroke-dasharray="4 6"/>
          <line x1="1015" y1="265" x2="1015" y2="405"/>
        </g>
      `
    })
  },

  // POST 10: ₹10 RTI Road Repair Tender Walkthrough
  {
    file: "cover_post_10.svg",
    svg: wrapSvg({
      id: "p10",
      bgA: "#04212e",
      bgB: "#021220",
      accent: "#3ca19c",
      accentSoft: "#d4af37",
      plateLabel: "PLATE X",
      body: `
        <!-- Isometric Road Cross-Section Slab -->
        <g transform="translate(215, 290)">
          <!-- Bottom Earth Layer -->
          <polygon points="0,120 340,245 680,120 680,165 340,290 0,165" fill="#172c3c" stroke="#538fa1" stroke-opacity="0.45" stroke-width="1.2"/>
          <!-- Middle Gravel Layer -->
          <polygon points="0,85 340,210 680,85 680,120 340,245 0,120" fill="#1e3f52" stroke="#62b3b0" stroke-opacity="0.4" stroke-width="1.2"/>
          <!-- Top Asphalt Layer -->
          <polygon points="0,45 340,-80 680,45 340,170" fill="#0d2236" stroke="url(#gold_p10)" stroke-width="2"/>
          <polygon points="0,45 340,170 340,210 0,85" fill="#123047" stroke="#d4af37" stroke-opacity="0.45" stroke-width="1"/>
          <polygon points="340,170 680,45 680,85 340,210" fill="#0a1f33" stroke="#d4af37" stroke-opacity="0.35" stroke-width="1"/>
          <!-- Perspective Center Lane Dashes -->
          <path d="M170,-18 L510,107" stroke="#f0d379" stroke-width="4" stroke-dasharray="22 18" stroke-opacity="0.72"/>
          <!-- Dimension Callout Lines -->
          <g stroke="#5cd1c6" stroke-opacity="0.65" stroke-width="1.2">
            <line x1="-28" y1="45" x2="-28" y2="165"/>
            <line x1="-38" y1="45" x2="-18" y2="45"/>
            <line x1="-38" y1="165" x2="-18" y2="165"/>
            <line x1="708" y1="45" x2="708" y2="165"/>
            <line x1="698" y1="45" x2="718" y2="45"/>
            <line x1="698" y1="165" x2="718" y2="165"/>
          </g>
        </g>

        <!-- Stacked RTI Form A Sheets Floating Upper Left -->
        <g transform="translate(245, 118)">
          <rect x="-18" y="16" width="215" height="252" rx="6" fill="#0c263b" stroke="#4aa5a1" stroke-opacity="0.45" stroke-width="1.4" transform="rotate(-6 90 120)"/>
          <rect x="0" y="0" width="215" height="252" rx="6" fill="url(#ivory_p10)" stroke="url(#gold_p10)" stroke-width="2"/>
          <rect x="20" y="20" width="175" height="212" fill="none" stroke="#8a743a" stroke-opacity="0.35" stroke-width="1"/>
          <rect x="36" y="38" width="90" height="10" rx="5" fill="#0c3442"/>
          <rect x="36" y="60" width="142" height="5" rx="2.5" fill="#2c5364" fill-opacity="0.48"/>
          ${[86, 106, 126, 146, 166, 186].map((y, i) => `
            <rect x="36" y="${y}" width="${i % 2 === 0 ? 142 : 108}" height="6" rx="3" fill="#1d3c4d" fill-opacity="0.4"/>
          `).join("")}
          <!-- Circular ₹10 Stamp Seal -->
          <circle cx="152" cy="202" r="24" fill="none" stroke="#b88d2c" stroke-width="2"/>
          <text x="152" y="208" text-anchor="middle" font-family="Georgia, serif" font-size="16" font-weight="bold" fill="#143a47">₹10</text>
        </g>

        <!-- Precision Magnifying Loupe Right -->
        <g transform="translate(748, 126)">
          <line x1="158" y1="158" x2="235" y2="235" stroke="url(#gold_p10)" stroke-width="14" stroke-linecap="round"/>
          <circle cx="96" cy="96" r="88" fill="#072c3a" fill-opacity="0.7" stroke="url(#gold_p10)" stroke-width="4.5"/>
          <circle cx="96" cy="96" r="74" fill="none" stroke="#62d2c7" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="4 6"/>
          <!-- Mini Audit Bar Chart inside Loupe -->
          <g fill="url(#gold_p10)" opacity="0.9">
            <rect x="52" y="102" width="18" height="36" rx="2"/>
            <rect x="78" y="76" width="18" height="62" rx="2"/>
            <rect x="104" y="60" width="18" height="78" rx="2"/>
            <rect x="130" y="90" width="18" height="48" rx="2"/>
          </g>
          <path d="M48 92 L87 64 L113 52 L144 78" fill="none" stroke="#7ef0e4" stroke-width="2.2" stroke-linecap="round"/>
        </g>
      `
    })
  },

  // POST 9: Phone Unlocking & Article 20(3)
  {
    file: "cover_post_9.svg",
    svg: wrapSvg({
      id: "p9",
      bgA: "#041633",
      bgB: "#020c1f",
      accent: "#4e8ed4",
      accentSoft: "#d4af37",
      plateLabel: "PLATE IX",
      body: `
        <!-- Concentric Privacy Shield Rings -->
        <g transform="translate(600, 332)" fill="none">
          <circle r="215" stroke="#4e8ed4" stroke-opacity="0.32" stroke-width="1.5"/>
          <circle r="178" stroke="url(#gold_p9)" stroke-opacity="0.4" stroke-width="1.4" stroke-dasharray="10 8"/>
          <circle r="142" stroke="#69a5e6" stroke-opacity="0.28" stroke-width="1.2"/>
          <!-- Circuit Traces Left & Right -->
          <g stroke="#d4af37" stroke-opacity="0.4" stroke-width="1.5">
            <path d="M-215 -40 H-320 L-360 -80 H-430"/>
            <circle cx="-434" cy="-80" r="5" fill="#d4af37"/>
            <path d="M-215 45 H-345 L-385 85 H-455"/>
            <circle cx="-459" cy="85" r="5" fill="#4e8ed4"/>
            <path d="M215 -40 H320 L360 -80 H430"/>
            <circle cx="434" cy="-80" r="5" fill="#d4af37"/>
            <path d="M215 45 H345 L385 85 H455"/>
            <circle cx="459" cy="85" r="5" fill="#4e8ed4"/>
          </g>
        </g>

        <!-- Minimal Smartphone Silhouette -->
        <g transform="translate(490, 118)">
          <rect x="0" y="0" width="220" height="432" rx="34" fill="url(#card_p9)" stroke="url(#gold_p9)" stroke-width="2.6"/>
          <rect x="14" y="14" width="192" height="404" rx="22" fill="#05162f" stroke="#4e8ed4" stroke-opacity="0.4" stroke-width="1"/>
          <rect x="78" y="26" width="64" height="6" rx="3" fill="#1e3c66"/>

          <!-- Architectural Padlock Centerpiece -->
          <g transform="translate(46, 128)">
            <!-- Shackle -->
            <path d="M32 68 V42 C32 10 96 10 96 42 V68" fill="none" stroke="url(#gold_p9)" stroke-width="11" stroke-linecap="round"/>
            <!-- Lock Body -->
            <rect x="0" y="64" width="128" height="106" rx="18" fill="#102b52" stroke="url(#gold_p9)" stroke-width="2.6"/>
            <rect x="12" y="76" width="104" height="82" rx="12" fill="none" stroke="#6aa5e8" stroke-opacity="0.3" stroke-width="1"/>
            <!-- Keyhole Light -->
            <circle cx="64" cy="108" r="14" fill="url(#gold_p9)"/>
            <polygon points="56,116 72,116 76,144 52,144" fill="url(#gold_p9)"/>
          </g>

          <!-- Subtle Encrypted Signal Dots -->
          <g fill="#d4af37" opacity="0.72">
            <circle cx="68" cy="340" r="6"/>
            <circle cx="96" cy="340" r="6"/>
            <circle cx="124" cy="340" r="6"/>
            <circle cx="152" cy="340" r="6"/>
          </g>
          <rect x="64" y="366" width="92" height="6" rx="3" fill="#69a5e6" fill-opacity="0.42"/>
        </g>

        <!-- Ornamental Shield Crest Top Corner Nodes -->
        <g stroke="#d4af37" stroke-opacity="0.45" fill="none" stroke-width="1.4">
          <path d="M220 180 L255 194 V224 C255 244 239 258 220 266 C201 258 185 244 185 224 V194 Z"/>
          <path d="M980 410 L1015 424 V454 C1015 474 999 488 980 496 C961 488 945 474 945 454 V424 Z"/>
        </g>
      `
    })
  },

  // POST 8: Security Deposit Withheld by Landlord
  {
    file: "cover_post_8.svg",
    svg: wrapSvg({
      id: "p8",
      bgA: "#161d34",
      bgB: "#0a1021",
      accent: "#cf7d59",
      accentSoft: "#d4af37",
      plateLabel: "PLATE VIII",
      body: `
        <!-- Apartment Architectural Blueprint Elevation Left -->
        <g transform="translate(185, 130)">
          <rect x="0" y="30" width="290" height="360" fill="#10203a" stroke="url(#gold_p8)" stroke-width="1.8"/>
          <rect x="-12" y="16" width="314" height="16" fill="#192d4d" stroke="#d4af37" stroke-opacity="0.55" stroke-width="1.2"/>
          <!-- Window Grid -->
          ${[0,1,2,3].map(r => [0,1,2].map(c => `
            <rect x="${30 + c * 84}" y="${62 + r * 68}" width="56" height="44" rx="2" fill="${(r+c)%3===0 ? '#d4af37' : '#1b3a63'}" fill-opacity="${(r+c)%3===0 ? '0.28' : '0.65'}" stroke="#e4c986" stroke-opacity="0.35" stroke-width="1"/>
          `).join("")).join("")}
          <!-- Entrance Door Arch -->
          <path d="M118 390 V338 C118 320 172 320 172 338 V390 Z" fill="#091629" stroke="#cf7d59" stroke-width="1.8"/>
        </g>

        <!-- Overlapping Formal Notice Envelope Center-Right -->
        <g transform="translate(520, 225)">
          <rect x="12" y="14" width="365" height="238" rx="8" fill="#00060f" fill-opacity="0.55"/>
          <rect x="0" y="0" width="365" height="238" rx="8" fill="url(#ivory_p8)" stroke="url(#gold_p8)" stroke-width="2.2"/>
          <!-- Envelope Fold Lines -->
          <path d="M0 0 L182 126 L365 0" fill="none" stroke="#a68a4d" stroke-opacity="0.55" stroke-width="1.6"/>
          <path d="M0 238 L128 112" fill="none" stroke="#a68a4d" stroke-opacity="0.28" stroke-width="1.2"/>
          <path d="M365 238 L237 112" fill="none" stroke="#a68a4d" stroke-opacity="0.28" stroke-width="1.2"/>
          <!-- Wax Seal Terracotta + Gold -->
          <circle cx="182" cy="126" r="28" fill="#b86042" stroke="#f0d379" stroke-width="2.2"/>
          <circle cx="182" cy="126" r="20" fill="none" stroke="#f8e3b0" stroke-width="1" stroke-dasharray="3 3"/>
          <path d="M172 126 H192 M182 116 V136" stroke="#f9efd7" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Subtle Stamp Top Right -->
          <rect x="292" y="22" width="50" height="60" rx="2" fill="none" stroke="#b86042" stroke-opacity="0.55" stroke-width="1.4" stroke-dasharray="3 2"/>
        </g>

        <!-- Large Elegant Brass House Key Upper Right -->
        <g transform="translate(755, 118) rotate(32)">
          <circle cx="48" cy="48" r="40" fill="none" stroke="url(#gold_p8)" stroke-width="10"/>
          <circle cx="48" cy="48" r="18" fill="none" stroke="#f7e29a" stroke-opacity="0.55" stroke-width="2"/>
          <rect x="86" y="42" width="165" height="12" rx="4" fill="url(#gold_p8)"/>
          <rect x="206" y="54" width="14" height="28" rx="2" fill="url(#gold_p8)"/>
          <rect x="230" y="54" width="14" height="20" rx="2" fill="url(#gold_p8)"/>
        </g>
      `
    })
  },

  // POST 7: Consumer Rights & e-Daakhil
  {
    file: "cover_post_7.svg",
    svg: wrapSvg({
      id: "p7",
      bgA: "#062129",
      bgB: "#03121b",
      accent: "#4aa68f",
      accentSoft: "#d4af37",
      plateLabel: "PLATE VII",
      body: `
        <!-- Elegant Stepped Arch Frame Backdrop -->
        <path d="M310 510 V270 C310 120 890 120 890 270 V510" fill="none" stroke="url(#gold_p7)" stroke-opacity="0.3" stroke-width="1.6"/>
        <path d="M350 510 V285 C350 165 850 165 850 285 V510" fill="#082732" fill-opacity="0.45" stroke="#4aa68f" stroke-opacity="0.28" stroke-width="1.2"/>

        <!-- Center Balance Pillar -->
        <g transform="translate(600, 145)">
          <rect x="-6" y="18" width="12" height="335" fill="url(#gold_p7)"/>
          <polygon points="-80,355 80,355 96,382 -96,382" fill="#103442" stroke="url(#gold_p7)" stroke-width="1.8"/>
          <circle cx="0" cy="14" r="14" fill="url(#gold_p7)"/>
          <!-- Balance Beam -->
          <rect x="-245" y="42" width="490" height="8" rx="4" fill="url(#gold_p7)"/>

          <!-- Left Hanging Chains & E-Commerce Parcel Box -->
          <g transform="translate(-225, 50)">
            <line x1="0" y1="0" x2="-58" y2="128" stroke="#d4af37" stroke-width="1.8"/>
            <line x1="0" y1="0" x2="58" y2="128" stroke="#d4af37" stroke-width="1.8"/>
            <path d="M-76 128 H76 C70 152 -70 152 -76 128 Z" fill="url(#gold_p7)"/>
            <!-- Geometric Isometric Box on Pan -->
            <g transform="translate(-44, 58)">
              <polygon points="44,0 88,22 44,44 0,22" fill="#77cbb7" stroke="#0b313a" stroke-width="1.2"/>
              <polygon points="0,22 44,44 44,82 0,60" fill="#3a8a78" stroke="#0b313a" stroke-width="1.2"/>
              <polygon points="44,44 88,22 88,60 44,82" fill="#2a6b5d" stroke="#0b313a" stroke-width="1.2"/>
              <line x1="22" y1="11" x2="66" y2="33" stroke="#f7e29a" stroke-width="4" stroke-opacity="0.75"/>
            </g>
          </g>

          <!-- Right Hanging Chains & Indexed Claim Dossier -->
          <g transform="translate(225, 50)">
            <line x1="0" y1="0" x2="-58" y2="128" stroke="#d4af37" stroke-width="1.8"/>
            <line x1="0" y1="0" x2="58" y2="128" stroke="#d4af37" stroke-width="1.8"/>
            <path d="M-76 128 H76 C70 152 -70 152 -76 128 Z" fill="url(#gold_p7)"/>
            <!-- Indexed Document Sheet -->
            <g transform="translate(-46, 36)">
              <rect x="0" y="0" width="92" height="92" rx="4" fill="url(#ivory_p7)" stroke="url(#gold_p7)" stroke-width="1.6"/>
              <rect x="14" y="16" width="64" height="7" rx="3.5" fill="#184a54"/>
              <rect x="14" y="32" width="52" height="5" rx="2.5" fill="#3f6c75" fill-opacity="0.5"/>
              <rect x="14" y="46" width="64" height="5" rx="2.5" fill="#3f6c75" fill-opacity="0.4"/>
              <circle cx="46" cy="70" r="13" fill="#4aa68f"/>
              <path d="M40 70 L44 74 L52 65" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
          </g>
        </g>

        <!-- Clean ₹0 Filing Token Badge Bottom Accent -->
        <g transform="translate(550, 440)">
          <rect x="0" y="0" width="100" height="44" rx="22" fill="#0d3540" stroke="url(#gold_p7)" stroke-width="1.8"/>
          <text x="50" y="28" text-anchor="middle" font-family="Georgia, serif" font-size="18" font-weight="bold" fill="#f7e29a">₹0 FEE</text>
        </g>
      `
    })
  },

  // POST 6: Nighttime Checks & Women's Safety
  {
    file: "cover_post_6.svg",
    svg: wrapSvg({
      id: "p6",
      bgA: "#1c1830",
      bgB: "#0b0e20",
      accent: "#d48d7a",
      accentSoft: "#d4af37",
      plateLabel: "PLATE VI",
      body: `
        <!-- Protective Luminous Dome Arc -->
        <g transform="translate(600, 495)">
          <path d="M-310 0 A310 310 0 0 1 310 0" fill="#d48d7a" fill-opacity="0.06" stroke="url(#gold_p6)" stroke-width="2"/>
          <path d="M-255 0 A255 255 0 0 1 255 0" fill="none" stroke="#d48d7a" stroke-opacity="0.42" stroke-width="1.4" stroke-dasharray="6 9"/>
          <path d="M-195 0 A195 195 0 0 1 195 0" fill="#f7d59c" fill-opacity="0.04" stroke="#f3e6be" stroke-opacity="0.22" stroke-width="1"/>
        </g>

        <!-- Graceful Crescent Moon Upper Right -->
        <g transform="translate(765, 165)">
          <path d="M55 0 A62 62 0 1 0 105 94 A50 50 0 1 1 55 0 Z" fill="url(#gold_p6)" opacity="0.92"/>
        </g>

        <!-- Subtle Starlight Constellation -->
        <g fill="#f7e29a" opacity="0.7">
          <circle cx="330" cy="185" r="2.8"/>
          <circle cx="405" cy="142" r="2"/>
          <circle cx="470" cy="175" r="3.2"/>
          <circle cx="710" cy="138" r="2.2"/>
          <circle cx="885" cy="240" r="2.6"/>
          <circle cx="285" cy="295" r="2"/>
          <path d="M330 185 L405 142 L470 175" stroke="#f7e29a" stroke-opacity="0.22" stroke-width="1" fill="none"/>
        </g>

        <!-- Minimalist Street Lamp Silhouette & Warm Halo -->
        <g transform="translate(565, 185)">
          <circle cx="35" cy="48" r="88" fill="#f7d59c" fill-opacity="0.1"/>
          <circle cx="35" cy="48" r="46" fill="#f7d59c" fill-opacity="0.18"/>
          <!-- Lamp Post -->
          <rect x="31" y="76" width="8" height="236" fill="url(#gold_p6)"/>
          <path d="M12 312 H58 L64 328 H6 Z" fill="#2b2740" stroke="url(#gold_p6)" stroke-width="1.5"/>
          <!-- Lantern Head -->
          <polygon points="15,62 55,62 46,24 24,24" fill="#fbe8ba" stroke="url(#gold_p6)" stroke-width="2"/>
          <path d="M10 62 H60" stroke="url(#gold_p6)" stroke-width="3" stroke-linecap="round"/>
          <path d="M35 12 L22 24 H48 Z" fill="url(#gold_p6)"/>
        </g>

        <!-- Elegant City Archways Horizon -->
        <g fill="#16142a" stroke="#d48d7a" stroke-opacity="0.32" stroke-width="1.2">
          <rect x="260" y="385" width="90" height="128" rx="4"/>
          <rect x="358" y="352" width="110" height="161" rx="4"/>
          <rect x="732" y="362" width="112" height="151" rx="4"/>
          <rect x="852" y="395" width="90" height="118" rx="4"/>
          <!-- Arched Windows -->
          <path d="M398 440 V410 A15 15 0 0 1 428 410 V440 Z" fill="#d48d7a" fill-opacity="0.3"/>
          <path d="M773 445 V415 A15 15 0 0 1 803 415 V445 Z" fill="#f7e29a" fill-opacity="0.28"/>
        </g>
        <line x1="210" y1="513" x2="990" y2="513" stroke="url(#gold_p6)" stroke-opacity="0.65" stroke-width="2"/>

        <!-- Minimal Emergency Ring Icons Flanking Lamp -->
        <g transform="translate(260, 232)">
          <circle cx="0" cy="0" r="30" fill="#231c36" stroke="#d48d7a" stroke-width="1.5"/>
          <text x="0" y="6" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="#f7e29a">112</text>
        </g>
        <g transform="translate(940, 232)">
          <circle cx="0" cy="0" r="30" fill="#231c36" stroke="#d48d7a" stroke-width="1.5"/>
          <text x="0" y="6" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="#f7e29a">181</text>
        </g>
      `
    })
  },

  // POST 5: Wrongful CCTV e-Challan & Lok Adalat
  {
    file: "cover_post_5.svg",
    svg: wrapSvg({
      id: "p5",
      bgA: "#061b36",
      bgB: "#020e20",
      accent: "#e5bc4f",
      accentSoft: "#4e7fb8",
      plateLabel: "PLATE V",
      body: `
        <!-- Perspective Road Lines Lower Half -->
        <g stroke="#4e7fb8" stroke-opacity="0.35" stroke-width="1.4">
          <line x1="600" y1="260" x2="180" y2="538"/>
          <line x1="600" y1="260" x2="1020" y2="538"/>
          <line x1="600" y1="260" x2="600" y2="538" stroke="#d4af37" stroke-opacity="0.45" stroke-dasharray="16 14" stroke-width="3"/>
        </g>

        <!-- Camera Gantry & Optical Scan Cone Left -->
        <g transform="translate(215, 130)">
          <path d="M0 40 H280" stroke="url(#gold_p5)" stroke-width="5"/>
          <line x1="30" y1="40" x2="30" y2="390" stroke="#7d9fc7" stroke-opacity="0.45" stroke-width="4"/>
          <!-- Camera Housing -->
          <rect x="200" y="54" width="66" height="34" rx="5" fill="#133159" stroke="url(#gold_p5)" stroke-width="2" transform="rotate(24 233 71)"/>
          <circle cx="256" cy="82" r="9" fill="#5da7e6" stroke="#f7e29a" stroke-width="1.6"/>
          <!-- Translucent Scan Cone -->
          <polygon points="258,86 150,335 450,335" fill="#5da7e6" fill-opacity="0.1" stroke="#5da7e6" stroke-opacity="0.3" stroke-dasharray="5 7"/>
          <!-- Number Plate Viewfinder Frame -->
          <g transform="translate(185, 250)">
            <rect x="0" y="0" width="215" height="68" rx="6" fill="url(#ivory_p5)" stroke="url(#gold_p5)" stroke-width="2.2"/>
            <rect x="12" y="12" width="191" height="44" rx="3" fill="none" stroke="#183254" stroke-opacity="0.4" stroke-width="1.2"/>
            <rect x="28" y="26" width="38" height="16" rx="2" fill="#163a66"/>
            <rect x="78" y="26" width="28" height="16" rx="2" fill="#163a66" fill-opacity="0.72"/>
            <rect x="116" y="26" width="68" height="16" rx="2" fill="#163a66"/>
            <!-- Reticle Brackets -->
            <g stroke="#f7e29a" stroke-width="2.5" fill="none">
              <path d="M-12 18 V-12 H18"/>
              <path d="M197 -12 H227 V18"/>
              <path d="M-12 50 V80 H18"/>
              <path d="M197 80 H227 V50"/>
            </g>
          </g>
        </g>

        <!-- Lok Adalat Medallion & Gavel Right -->
        <g transform="translate(835, 315)">
          <circle cx="0" cy="0" r="118" fill="#0d2547" stroke="url(#gold_p5)" stroke-width="2.5"/>
          <circle cx="0" cy="0" r="102" fill="none" stroke="#d4af37" stroke-opacity="0.38" stroke-width="1.2" stroke-dasharray="4 6"/>
          <!-- Stylized Gavel -->
          <g transform="rotate(-32)">
            <rect x="-46" y="-22" width="92" height="30" rx="6" fill="url(#gold_p5)"/>
            <rect x="-54" y="-26" width="14" height="38" rx="4" fill="#9a7720"/>
            <rect x="40" y="-26" width="14" height="38" rx="4" fill="#9a7720"/>
            <rect x="-7" y="8" width="14" height="78" rx="5" fill="#d9b752"/>
          </g>
          <!-- Sound Block -->
          <rect x="-48" y="64" width="96" height="14" rx="4" fill="#1f4478" stroke="url(#gold_p5)" stroke-width="1.4"/>
        </g>
      `
    })
  },

  // POST 4: UPI Scam & Helpline 1930
  {
    file: "cover_post_4.svg",
    svg: wrapSvg({
      id: "p4",
      bgA: "#04182e",
      bgB: "#020b1b",
      accent: "#3f96d6",
      accentSoft: "#e0b84b",
      plateLabel: "PLATE IV",
      body: `
        <!-- Concentric Radar Sweep Rings -->
        <g transform="translate(600, 328)" fill="none">
          <circle r="228" stroke="#3f96d6" stroke-opacity="0.22" stroke-width="1.4"/>
          <circle r="176" stroke="#3f96d6" stroke-opacity="0.32" stroke-width="1.4" stroke-dasharray="6 8"/>
          <circle r="126" stroke="#d4af37" stroke-opacity="0.4" stroke-width="1.2"/>
          <!-- Sweeping Arc -->
          <path d="M0 0 L165 -140 A216 216 0 0 1 220 -25 Z" fill="#3f96d6" fill-opacity="0.14"/>
        </g>

        <!-- QR Matrix Card Left -->
        <g transform="translate(270, 200)">
          <rect x="0" y="0" width="182" height="230" rx="14" fill="#0d2647" stroke="#5aa8e3" stroke-opacity="0.55" stroke-width="1.8"/>
          ${qrGrid(31, 30, 120, "#d7e9f8")}
          <line x1="16" y1="184" x2="166" y2="184" stroke="#e0b84b" stroke-width="2.5" stroke-opacity="0.7"/>
          <rect x="46" y="198" width="90" height="7" rx="3.5" fill="#7bb7e8" fill-opacity="0.5"/>
        </g>

        <!-- Interrupted Flow Line -->
        <g stroke="#e0b84b" stroke-width="2.4" fill="none">
          <line x1="452" y1="315" x2="545" y2="315" stroke-dasharray="7 6"/>
          <line x1="655" y1="315" x2="748" y2="315" stroke-dasharray="7 6"/>
        </g>

        <!-- Central Protective Brass Shield -->
        <g transform="translate(520, 198)">
          <path d="M80 0 L160 32 V116 C160 176 122 218 80 242 C38 218 0 176 0 116 V32 Z" fill="url(#card_p4)" stroke="url(#gold_p4)" stroke-width="3.4"/>
          <path d="M80 20 L140 44 V112 C140 160 110 194 80 214 C50 194 20 160 20 112 V44 Z" fill="none" stroke="#5aa8e3" stroke-opacity="0.4" stroke-width="1.2"/>
          <text x="80" y="128" text-anchor="middle" font-family="Georgia, serif" font-size="38" font-weight="bold" fill="#f7e29a" letter-spacing="2">1930</text>
          <line x1="48" y1="146" x2="112" y2="146" stroke="#d4af37" stroke-opacity="0.7" stroke-width="1.6"/>
        </g>

        <!-- Bank / Vault Card Right -->
        <g transform="translate(748, 200)">
          <rect x="0" y="0" width="182" height="230" rx="14" fill="#0d2647" stroke="url(#gold_p4)" stroke-width="1.8"/>
          <polygon points="91,34 32,74 150,74" fill="none" stroke="url(#gold_p4)" stroke-width="2.2"/>
          ${[48, 84, 120].map(x => `<rect x="${x}" y="82" width="14" height="62" rx="2" fill="#d4af37" fill-opacity="0.68"/>`).join("")}
          <rect x="30" y="148" width="122" height="10" rx="2" fill="url(#gold_p4)"/>
          <rect x="46" y="180" width="90" height="22" rx="11" fill="#164a46" stroke="#57cca8" stroke-width="1.2"/>
          <path d="M78 191 L87 199 L104 184" fill="none" stroke="#a6f2db" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      `
    })
  },

  // POST 3: Two Years Talking With 80+ Students & Neighbours
  {
    file: "cover_post_3.svg",
    svg: wrapSvg({
      id: "p3",
      bgA: "#0a203e",
      bgB: "#051226",
      accent: "#e2b24e",
      accentSoft: "#4e8bc2",
      plateLabel: "PLATE III",
      body: `
        <!-- Interconnected Community Constellation Network -->
        <g stroke="#d4af37" stroke-opacity="0.32" stroke-width="1.3">
          <line x1="600" y1="335" x2="310" y2="210"/>
          <line x1="600" y1="335" x2="430" y2="155"/>
          <line x1="600" y1="335" x2="770" y2="155"/>
          <line x1="600" y1="335" x2="890" y2="210"/>
          <line x1="600" y1="335" x2="280" y2="395"/>
          <line x1="600" y1="335" x2="920" y2="395"/>
          <line x1="310" y1="210" x2="430" y2="155"/>
          <line x1="770" y1="155" x2="890" y2="210"/>
          <line x1="310" y1="210" x2="280" y2="395"/>
          <line x1="890" y1="210" x2="920" y2="395"/>
        </g>

        <!-- Perimeter Reader Nodes -->
        ${[
          [310, 210, 22, "#5998cf"],
          [430, 155, 16, "#e8c458"],
          [770, 155, 16, "#e8c458"],
          [890, 210, 22, "#5998cf"],
          [280, 395, 18, "#4aa68f"],
          [920, 395, 18, "#4aa68f"],
          [415, 455, 12, "#d4af37"],
          [785, 455, 12, "#d4af37"]
        ].map(([cx, cy, r, col]) => `
          <circle cx="${cx}" cy="${cy}" r="${r + 8}" fill="${col}" fill-opacity="0.12" stroke="${col}" stroke-opacity="0.45" stroke-width="1"/>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#0d2547" stroke="${col}" stroke-width="2"/>
          <circle cx="${cx}" cy="${cy}" r="${Math.max(4, r/3.2)}" fill="${col}"/>
        `).join("")}

        <!-- Centerpiece Open Civic Notebook / Book Spread -->
        <g transform="translate(390, 232)">
          <!-- Book Cover Backing -->
          <rect x="0" y="18" width="420" height="232" rx="10" fill="#133159" stroke="url(#gold_p3)" stroke-width="2.4"/>
          <!-- Left Page -->
          <path d="M18 14 C105 -12 195 0 210 22 V232 C180 214 96 210 18 228 Z" fill="url(#ivory_p3)" stroke="#b39246" stroke-width="1.2"/>
          <!-- Right Page -->
          <path d="M402 14 C315 -12 225 0 210 22 V232 C240 214 324 210 402 228 Z" fill="url(#ivory_p3)" stroke="#b39246" stroke-width="1.2"/>
          <!-- Center Spine Shadow -->
          <line x1="210" y1="22" x2="210" y2="232" stroke="#85692c" stroke-width="2"/>
          <!-- Clean Lines on Pages -->
          ${[56, 78, 100, 122, 144, 166].map((y, i) => `
            <rect x="44" y="${y}" width="${i===5?92:136}" height="6" rx="3" fill="#233f66" fill-opacity="0.38"/>
            <rect x="240" y="${y}" width="${i===5?84:136}" height="6" rx="3" fill="#233f66" fill-opacity="0.38"/>
          `).join("")}
          <!-- Speech Arc Waves Rising Above Book -->
          <g fill="none" stroke="url(#gold_p3)" stroke-width="1.8" stroke-linecap="round">
            <path d="M170 -20 A60 60 0 0 1 250 -20" stroke-opacity="0.8"/>
            <path d="M140 -48 A100 100 0 0 1 280 -48" stroke-opacity="0.5"/>
            <path d="M110 -76 A140 140 0 0 1 310 -76" stroke-opacity="0.28" stroke-dasharray="4 7"/>
          </g>
        </g>
      `
    })
  },

  // POST 2: Party-in-Person / Pro-Se Basics
  {
    file: "cover_post_2.svg",
    svg: wrapSvg({
      id: "p2",
      bgA: "#0b1a33",
      bgB: "#050d1e",
      accent: "#d4af37",
      accentSoft: "#718bb5",
      plateLabel: "PLATE II",
      body: `
        <!-- Stacked Indexed Filing Dossiers -->
        <g transform="translate(365, 118)">
          <!-- Back Folder -->
          <rect x="-42" y="28" width="380" height="410" rx="8" fill="#132a4f" stroke="#7c97c2" stroke-opacity="0.45" stroke-width="1.6"/>
          <path d="M24 28 V6 C24 0 32 0 40 0 H128 L144 28 Z" fill="#1e3c6b" stroke="#7c97c2" stroke-opacity="0.45" stroke-width="1.2"/>
          <!-- Mid Folder -->
          <rect x="-18" y="42" width="380" height="400" rx="8" fill="#17335c" stroke="#d4af37" stroke-opacity="0.4" stroke-width="1.6"/>
          <path d="M140 42 V20 C140 14 148 14 156 14 H244 L260 42 Z" fill="#23487d" stroke="#d4af37" stroke-opacity="0.4" stroke-width="1.2"/>
          <!-- Front Archival Ivory Page -->
          <rect x="8" y="56" width="380" height="392" rx="6" fill="url(#ivory_p2)" stroke="url(#gold_p2)" stroke-width="2.2"/>
          <rect x="30" y="78" width="336" height="348" fill="none" stroke="#9e8241" stroke-opacity="0.32" stroke-width="1"/>
          <!-- Top Title Block -->
          <rect x="112" y="102" width="172" height="12" rx="6" fill="#142d52" fill-opacity="0.82"/>
          <line x1="66" y1="132" x2="330" y2="132" stroke="#b58d35" stroke-width="1.6"/>
          <!-- Indexed Exhibit Rows -->
          ${[160, 194, 228, 262, 296].map((y, idx) => `
            <rect x="66" y="${y}" width="18" height="12" rx="2" fill="#d4af37" fill-opacity="0.85"/>
            <rect x="96" y="${y+2}" width="${idx===4 ? 148 : 230}" height="8" rx="4" fill="#1b355c" fill-opacity="0.42"/>
          `).join("")}
          <!-- Verification Seal Bottom Left -->
          <circle cx="96" cy="376" r="24" fill="none" stroke="#a68129" stroke-width="2"/>
          <circle cx="96" cy="376" r="17" fill="none" stroke="#a68129" stroke-width="1" stroke-dasharray="3 3"/>
          <path d="M88 376 L94 382 L105 370" fill="none" stroke="#183254" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        </g>

        <!-- Diagonal Brass Nib Fountain Pen Foreground -->
        <g transform="translate(760, 165) rotate(36)">
          <rect x="-12" y="0" width="24" height="230" rx="10" fill="url(#card_p2)" stroke="url(#gold_p2)" stroke-width="2"/>
          <rect x="-12" y="176" width="24" height="16" fill="url(#gold_p2)"/>
          <!-- Pen Nib -->
          <polygon points="-11,230 11,230 0,278" fill="url(#gold_p2)"/>
          <line x1="0" y1="230" x2="0" y2="262" stroke="#142d52" stroke-width="1.6"/>
          <circle cx="0" cy="248" r="2.8" fill="#142d52"/>
          <!-- Clip -->
          <rect x="12" y="24" width="5" height="84" rx="2" fill="url(#gold_p2)"/>
        </g>

        <!-- Precision Drafting Divider Arc Left -->
        <g transform="translate(225, 360)" stroke="url(#gold_p2)" fill="none" stroke-opacity="0.55" stroke-width="2">
          <circle cx="0" cy="-70" r="12"/>
          <line x1="-6" y1="-58" x2="-46" y2="74"/>
          <line x1="6" y1="-58" x2="46" y2="74"/>
          <path d="M-32 10 A55 55 0 0 0 32 10" stroke-width="1.4"/>
        </g>
      `
    })
  },

  // POST 1: Roadside Traffic Inspections & Ignition Keys
  {
    file: "cover_post_1.svg",
    svg: wrapSvg({
      id: "p1",
      bgA: "#041936",
      bgB: "#020e21",
      accent: "#e8c458",
      accentSoft: "#4e80ba",
      plateLabel: "PLATE I",
      body: `
        <!-- Minimalist Boulevard Horizon & Streetlamps -->
        <g stroke="#507fb5" stroke-opacity="0.28" stroke-width="1.4">
          <line x1="120" y1="455" x2="1080" y2="455"/>
          <line x1="120" y1="490" x2="1080" y2="490" stroke="#d4af37" stroke-opacity="0.35" stroke-dasharray="28 22" stroke-width="2.5"/>
          <line x1="120" y1="525" x2="1080" y2="525"/>
        </g>

        <!-- Stylized Octagonal Protective Shield Backdrop -->
        <g transform="translate(600, 305)">
          <polygon points="-108,-185 108,-185 205,-88 205,88 108,185 -108,185 -205,88 -205,-88" fill="#0d2647" fill-opacity="0.82" stroke="url(#gold_p1)" stroke-width="2.8"/>
          <polygon points="-96,-168 96,-168 185,-78 185,78 96,168 -96,168 -185,78 -185,-78" fill="none" stroke="#6aa0db" stroke-opacity="0.32" stroke-width="1.2" stroke-dasharray="5 7"/>
        </g>

        <!-- Minimalist Brass Ignition Key Centerpiece -->
        <g transform="translate(470, 222) rotate(-18 130 85)">
          <!-- Key Bow -->
          <circle cx="72" cy="85" r="58" fill="#102b52" stroke="url(#gold_p1)" stroke-width="8"/>
          <circle cx="72" cy="85" r="28" fill="none" stroke="#f7e29a" stroke-opacity="0.55" stroke-width="2"/>
          <circle cx="48" cy="85" r="8" fill="url(#gold_p1)"/>
          <!-- Key Blade -->
          <rect x="128" y="72" width="196" height="26" rx="5" fill="url(#gold_p1)"/>
          <rect x="136" y="81" width="176" height="6" rx="3" fill="#8f6c18" fill-opacity="0.48"/>
          <rect x="248" y="98" width="18" height="28" rx="2" fill="url(#gold_p1)"/>
          <rect x="278" y="98" width="18" height="20" rx="2" fill="url(#gold_p1)"/>
          <rect x="306" y="98" width="14" height="30" rx="2" fill="url(#gold_p1)"/>
        </g>

        <!-- Minimal Traffic Signal Icon Right -->
        <g transform="translate(918, 200)">
          <rect x="0" y="0" width="66" height="172" rx="33" fill="#0d2547" stroke="url(#gold_p1)" stroke-width="2"/>
          <circle cx="33" cy="40" r="16" fill="#bf5e52" fill-opacity="0.85"/>
          <circle cx="33" cy="86" r="16" fill="#e8c458" fill-opacity="0.9"/>
          <circle cx="33" cy="132" r="16" fill="#4aa68f" fill-opacity="0.9"/>
          <line x1="33" y1="172" x2="33" y2="255" stroke="#d4af37" stroke-opacity="0.5" stroke-width="3"/>
        </g>

        <!-- Clean Speedometer / Compass Arc Left -->
        <g transform="translate(260, 315)" fill="none">
          <path d="M-78 48 A88 88 0 1 1 78 48" stroke="url(#gold_p1)" stroke-width="2.2"/>
          <path d="M-62 36 A70 70 0 1 1 62 36" stroke="#6aa0db" stroke-opacity="0.4" stroke-width="1.2" stroke-dasharray="3 6"/>
          <line x1="0" y1="0" x2="40" y2="-38" stroke="#f7e29a" stroke-width="3" stroke-linecap="round"/>
          <circle cx="0" cy="0" r="8" fill="url(#gold_p1)"/>
        </g>
      `
    })
  }
];

for (const item of covers) {
  fs.writeFileSync(path.join(OUT_DIR, item.file), item.svg, "utf-8");
}

console.log(`Generated ${covers.length} sophisticated vector SVG covers in ${OUT_DIR}`);
