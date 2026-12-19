import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve(process.cwd(), "public", "downloads");
fs.mkdirSync(OUT_DIR, { recursive: true });

// PDF string escaper (ASCII / WinAnsi safe)
function sanitizeText(str) {
  return String(str)
    .replace(/\u2014|\u2013/g, "-")
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201C|\u201D/g, '"')
    .replace(/\u2026/g, "...")
    .replace(/\u2022/g, "-")
    .replace(/\u20B9/g, "Rs. ")
    .replace(/[^\x20-\x7E]/g, "");
}

function pdfEscape(str) {
  return sanitizeText(str)
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text, maxChars) {
  const clean = sanitizeText(text);
  const paragraphs = clean.split("\n");
  const lines = [];
  for (const para of paragraphs) {
    if (!para.trim()) {
      lines.push("");
      continue;
    }
    const words = para.split(/\s+/);
    let current = "";
    for (const word of words) {
      if (!current) {
        current = word;
      } else if ((current + " " + word).length <= maxChars) {
        current += " " + word;
      } else {
        lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

/**
 * Generates a crisp, valid, multi-page A4 vector PDF (595.28 x 841.89 pt)
 * using built-in standard PDF Type1 fonts (Helvetica, Helvetica-Bold, Times-Bold, Courier).
 */
function buildPdf({ title, subtitle, docCode, category, sections, footerNote }) {
  const PAGE_W = 595.28;
  const PAGE_H = 841.89;
  const MARGIN_X = 48;
  const CONTENT_W = PAGE_W - MARGIN_X * 2;
  const BOTTOM_LIMIT = 68;

  const pages = [];
  let cmds = [];
  let y = PAGE_H;

  function drawPageHeader(isFirst) {
    if (isFirst) {
      // Royal Blue Banner
      cmds.push("0.000 0.071 0.200 rg");
      cmds.push(`0 ${PAGE_H - 138} ${PAGE_W} 138 re f`);
      // Gold bottom stripe
      cmds.push("0.831 0.686 0.216 rg");
      cmds.push(`0 ${PAGE_H - 142} ${PAGE_W} 4 re f`);
      // Top gold badge line
      cmds.push(`BT /F2 8 Tf 0.831 0.686 0.216 rg ${MARGIN_X} ${PAGE_H - 34} Td (${pdfEscape(`CIVIC SHIELD  |  ${docCode}  |  ${category.toUpperCase()}`)}) Tj ET`);
      // Title (wrapped)
      const titleLines = wrapText(title, 44).slice(0, 2);
      let ty = PAGE_H - 64;
      for (const tl of titleLines) {
        cmds.push(`BT /F3 20 Tf 1 1 1 rg ${MARGIN_X} ${ty} Td (${pdfEscape(tl)}) Tj ET`);
        ty -= 24;
      }
      // Subtitle
      const subLines = wrapText(subtitle, 82).slice(0, 2);
      let sy = ty - 2;
      for (const sl of subLines) {
        cmds.push(`BT /F1 9.5 Tf 0.82 0.86 0.92 rg ${MARGIN_X} ${sy} Td (${pdfEscape(sl)}) Tj ET`);
        sy -= 13;
      }
      y = PAGE_H - 168;
    } else {
      // Running header
      cmds.push("0.000 0.071 0.200 rg");
      cmds.push(`0 ${PAGE_H - 42} ${PAGE_W} 42 re f`);
      cmds.push("0.831 0.686 0.216 rg");
      cmds.push(`0 ${PAGE_H - 44} ${PAGE_W} 2 re f`);
      cmds.push(`BT /F2 8 Tf 0.831 0.686 0.216 rg ${MARGIN_X} ${PAGE_H - 25} Td (${pdfEscape(`CIVIC SHIELD  |  ${docCode}`)}) Tj ET`);
      cmds.push(`BT /F1 8 Tf 0.9 0.9 0.9 rg ${PAGE_W - MARGIN_X - 180} ${PAGE_H - 25} Td (${pdfEscape(title.slice(0, 38))}) Tj ET`);
      y = PAGE_H - 72;
    }
  }

  function newPage() {
    if (cmds.length > 0) pages.push(cmds);
    cmds = [];
    drawPageHeader(pages.length === 0);
  }

  function ensureSpace(needed) {
    if (y - needed < BOTTOM_LIMIT) {
      newPage();
    }
  }

  // Start page 1
  newPage();

  // Meta bar on page 1
  cmds.push("0.96 0.95 0.91 rg");
  cmds.push(`${MARGIN_X} ${y - 26} ${CONTENT_W} 26 re f`);
  cmds.push("0.831 0.686 0.216 RG 0.7 w");
  cmds.push(`${MARGIN_X} ${y - 26} ${CONTENT_W} 26 re S`);
  cmds.push(`BT /F4 7.5 Tf 0.15 0.18 0.25 rg ${MARGIN_X + 10} ${y - 16} Td (${pdfEscape(`ISSUED: 2026 EDITION   |   JURISDICTION: INDIA   |   INSTA: @civic__shield   |   FREE PUBLIC RESOURCE`)}) Tj ET`);
  y -= 44;

  for (const section of sections) {
    // Section header
    ensureSpace(46);
    cmds.push("0.000 0.071 0.200 rg");
    cmds.push(`${MARGIN_X} ${y - 18} 4 16 re f`);
    cmds.push(`BT /F2 11.5 Tf 0.000 0.071 0.200 rg ${MARGIN_X + 12} ${y - 14} Td (${pdfEscape(section.heading.toUpperCase())}) Tj ET`);
    cmds.push("0.831 0.686 0.216 RG 0.6 w");
    cmds.push(`${MARGIN_X} ${y - 22} m ${PAGE_W - MARGIN_X} ${y - 22} l S`);
    y -= 34;

    if (section.statute) {
      ensureSpace(22);
      cmds.push(`BT /F4 8 Tf 0.45 0.34 0.05 rg ${MARGIN_X} ${y} Td (${pdfEscape(`STATUTORY ANCHOR: ${section.statute}`)}) Tj ET`);
      y -= 16;
    }

    if (section.body) {
      const lines = wrapText(section.body, 92);
      for (const line of lines) {
        if (!line) {
          y -= 7;
          continue;
        }
        ensureSpace(14);
        cmds.push(`BT /F1 9.5 Tf 0.15 0.18 0.24 rg ${MARGIN_X} ${y} Td (${pdfEscape(line)}) Tj ET`);
        y -= 13.5;
      }
      y -= 6;
    }

    if (section.callout) {
      const cLines = wrapText(section.callout, 84);
      const boxH = cLines.length * 13 + 18;
      ensureSpace(boxH + 8);
      cmds.push("0.97 0.96 0.91 rg");
      cmds.push(`${MARGIN_X} ${y - boxH + 6} ${CONTENT_W} ${boxH} re f`);
      cmds.push("0.831 0.686 0.216 rg");
      cmds.push(`${MARGIN_X} ${y - boxH + 6} 3.5 ${boxH} re f`);
      let cy = y - 10;
      for (const cl of cLines) {
        cmds.push(`BT /F2 9 Tf 0.18 0.14 0.05 rg ${MARGIN_X + 12} ${cy} Td (${pdfEscape(cl)}) Tj ET`);
        cy -= 13;
      }
      y -= boxH + 10;
    }

    if (section.bullets && section.bullets.length) {
      for (const bullet of section.bullets) {
        const bLines = wrapText(bullet, 87);
        ensureSpace(bLines.length * 13 + 4);
        cmds.push("0.831 0.686 0.216 rg");
        cmds.push(`${MARGIN_X + 4} ${y + 2} 3.5 3.5 re f`);
        for (const bl of bLines) {
          cmds.push(`BT /F1 9.2 Tf 0.15 0.18 0.24 rg ${MARGIN_X + 15} ${y} Td (${pdfEscape(bl)}) Tj ET`);
          y -= 13;
        }
        y -= 3;
      }
      y -= 5;
    }

    if (section.template) {
      const tLines = wrapText(section.template, 80);
      const boxH = tLines.length * 12 + 20;
      // Split template if taller than remaining page
      if (boxH > PAGE_H - 180) {
        for (const tl of tLines) {
          ensureSpace(13);
          cmds.push("0.96 0.97 0.99 rg");
          cmds.push(`${MARGIN_X} ${y - 4} ${CONTENT_W} 13 re f`);
          cmds.push(`BT /F4 8.2 Tf 0.08 0.12 0.20 rg ${MARGIN_X + 10} ${y} Td (${pdfEscape(tl)}) Tj ET`);
          y -= 12;
        }
        y -= 10;
      } else {
        ensureSpace(boxH + 8);
        cmds.push("0.96 0.97 0.99 rg");
        cmds.push(`${MARGIN_X} ${y - boxH + 6} ${CONTENT_W} ${boxH} re f`);
        cmds.push("0.75 0.80 0.88 RG 0.6 w");
        cmds.push(`${MARGIN_X} ${y - boxH + 6} ${CONTENT_W} ${boxH} re S`);
        let ty = y - 10;
        for (const tl of tLines) {
          cmds.push(`BT /F4 8.2 Tf 0.08 0.12 0.20 rg ${MARGIN_X + 10} ${ty} Td (${pdfEscape(tl)}) Tj ET`);
          ty -= 12;
        }
        y -= boxH + 12;
      }
    }

    if (section.table && section.table.length) {
      const colWidths = section.tableCols || [155, CONTENT_W - 155];
      for (let rIdx = 0; rIdx < section.table.length; rIdx++) {
        const row = section.table[rIdx];
        const isHeader = rIdx === 0;
        const c0Lines = wrapText(row[0], Math.max(16, Math.floor(colWidths[0] / 5.2)));
        const c1Lines = wrapText(row[1], Math.max(24, Math.floor(colWidths[1] / 4.9)));
        const maxLines = Math.max(c0Lines.length, c1Lines.length);
        const rowH = maxLines * 12 + 10;
        ensureSpace(rowH + 4);
        if (isHeader) {
          cmds.push("0.000 0.071 0.200 rg");
        } else if (rIdx % 2 === 1) {
          cmds.push("0.96 0.97 0.99 rg");
        } else {
          cmds.push("1 1 1 rg");
        }
        cmds.push(`${MARGIN_X} ${y - rowH + 6} ${CONTENT_W} ${rowH} re f`);
        cmds.push("0.82 0.85 0.90 RG 0.4 w");
        cmds.push(`${MARGIN_X} ${y - rowH + 6} ${CONTENT_W} ${rowH} re S`);
        let r0y = y - 8;
        for (const l of c0Lines) {
          cmds.push(`BT ${isHeader ? "/F2" : "/F2"} 8.5 Tf ${isHeader ? "1 1 1" : "0.05 0.12 0.26"} rg ${MARGIN_X + 7} ${r0y} Td (${pdfEscape(l)}) Tj ET`);
          r0y -= 12;
        }
        let r1y = y - 8;
        for (const l of c1Lines) {
          cmds.push(`BT ${isHeader ? "/F2" : "/F1"} 8.5 Tf ${isHeader ? "0.95 0.84 0.42" : "0.18 0.22 0.28"} rg ${MARGIN_X + colWidths[0] + 7} ${r1y} Td (${pdfEscape(l)}) Tj ET`);
          r1y -= 12;
        }
        y -= rowH;
      }
      y -= 12;
    }

    y -= 8;
  }

  if (cmds.length > 0) pages.push(cmds);

  // Add footers with page numbers to every page
  const totalPages = pages.length;
  for (let i = 0; i < totalPages; i++) {
    const p = pages[i];
    p.push("0.831 0.686 0.216 RG 0.5 w");
    p.push(`${MARGIN_X} 48 m ${PAGE_W - MARGIN_X} 48 l S`);
    const leftText = footerNote || "Civic Shield - Free Citizen Legal Literacy Resource | Instagram: @civic__shield | Not a substitute for advocate advice.";
    p.push(`BT /F1 7.2 Tf 0.42 0.45 0.52 rg ${MARGIN_X} 34 Td (${pdfEscape(leftText.slice(0, 96))}) Tj ET`);
    p.push(`BT /F2 7.5 Tf 0.000 0.071 0.200 rg ${PAGE_W - MARGIN_X - 54} 34 Td (${pdfEscape(`Page ${i + 1} of ${totalPages}`)}) Tj ET`);
  }

  // Assemble PDF objects
  const objects = [];
  const addObj = (body) => {
    objects.push(body);
    return objects.length;
  };

  // Reserve 1: Catalog, 2: Pages
  addObj(""); // placeholder 1
  addObj(""); // placeholder 2

  const f1 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const f2 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");
  const f3 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold >>");
  const f4 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>");

  const pageRefs = [];
  for (const pageCmds of pages) {
    const stream = pageCmds.join("\n");
    const contentId = addObj(`<< /Length ${Buffer.byteLength(stream, "utf8")} >>\nstream\n${stream}\nendstream`);
    const pageId = addObj(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] ` +
      `/Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R /F3 ${f3} 0 R /F4 ${f4} 0 R >> >> ` +
      `/Contents ${contentId} 0 R >>`
    );
    pageRefs.push(`${pageId} 0 R`);
  }

  objects[0] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[1] = `<< /Type /Pages /Kids [${pageRefs.join(" ")}] /Count ${pageRefs.length} >>`;

  let pdf = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
  const offsets = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(Buffer.byteLength(pdf, "latin1"));
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }

  const xrefStart = Buffer.byteLength(pdf, "latin1");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

  return Buffer.from(pdf, "latin1");
}

function writePdf(fileName, spec) {
  const buf = buildPdf(spec);
  const fullPath = path.join(OUT_DIR, fileName);
  fs.writeFileSync(fullPath, buf);
  const kb = Math.max(1, Math.round(buf.length / 1024));
  console.log(`Generated ${fileName} (${kb} KB)`);
  return { fileName, sizeLabel: `${kb} KB`, bytes: buf.length };
}

function writeCsv(fileName, content) {
  const fullPath = path.join(OUT_DIR, fileName);
  fs.writeFileSync(fullPath, content, "utf8");
  const kb = Math.max(1, Math.round(Buffer.byteLength(content, "utf8") / 1024));
  console.log(`Generated ${fileName} (${kb} KB)`);
  return { fileName, sizeLabel: `${kb} KB` };
}

// =========================================================================
// 1. ROADSIDE RIGHTS POCKET GUIDE (PDF)
// =========================================================================
writePdf("Roadside_Rights_Pocket_Card.pdf", {
  docCode: "CS-DOC-001",
  category: "Roadside & Traffic Rights",
  title: "Citizen Roadside Rights Pocket Guide",
  subtitle: "DigiLocker/mParivahan validity, officer ID rules, e-challan receipts, and polite de-escalation scripts for Indian roads.",
  sections: [
    {
      heading: "1. Your Immediate Rights During a Traffic Stop",
      statute: "Sec 130 Motor Vehicles Act, 1988  |  Rule 139 Central Motor Vehicles Rules",
      bullets: [
        "Right to Identification: An officer stopping you must wear a visible name tag with rank and police station. You may politely note their name and badge number.",
        "Digital Documents Are Valid: Driving Licence (DL), RC, Insurance, and PUC stored in DigiLocker or mParivahan are legally equivalent to physical originals under Rule 139 CMVR.",
        "No Arbitrary Key Snatching: Traffic constables cannot snatch your ignition keys or tow your vehicle while you are sitting inside complying with instructions.",
        "Always Demand an Official Receipt: Never pay cash without an official printed e-challan or numbered compounding receipt. You can contest unfair challans at Virtual Court / Lok Adalat."
      ]
    },
    {
      heading: "2. Polite Word-for-Word Script",
      callout: '"Officer, I respect your duty and will cooperate fully. May I kindly note your name and station? Here are my valid documents in DigiLocker / mParivahan under Rule 139 CMVR. If there is a violation, please issue an official e-challan so I can resolve it on record."'
    },
    {
      heading: "3. Rank & Seizure Rules At a Glance",
      table: [
        ["Situation / Action", "Statutory Rule & Citizen Safeguard"],
        ["Fine / Challan Issuance", "Only an officer of Sub-Inspector (SI) rank or above (or specifically notified traffic rank in your state) may compound major offences and issue challans."],
        ["Original Licence Impoundment", "Officers must issue a written acknowledgement/receipt under Section 206 MVA if retaining a physical licence. Digital records in DigiLocker cannot be 'confiscated'."],
        ["Vehicle Search", "Routine traffic stops do not authorise arbitrary luggage or glove-box searches without reasonable suspicion and documented witness presence."],
        ["Recording the Stop", "Peacefully recording your own public interaction without obstructing official duties is protected; do not shove the camera near the officer's face."],
        ["Breathalyzer Test", "Check that a fresh disposable sealed mouthpiece is used. Under Sec 185 MVA, BAC above 30 mg per 100 ml blood is the statutory threshold."]
      ]
    },
    {
      heading: "4. Emergency Escalation & Official Numbers",
      table: [
        ["Helpline / Portal", "Use Case"],
        ["112 (ERSS)", "National Emergency Response (Police, Ambulance, Distress)"],
        ["181", "Women Helpline (24x7 safety & legal support)"],
        ["1930", "National Cyber Crime Helpline (online fraud / harassment)"],
        ["echallan.parivahan.gov.in", "Verify pending e-challans, photo proof & online payment"],
        ["vcourts.gov.in", "Contest wrongful traffic challans online before Virtual Court"]
      ]
    },
    {
      heading: "5. Post-Stop Contest Checklist (Wrongful E-Challan)",
      bullets: [
        "Save dashcam/phone video, GPS location, timestamp, and a clear photo of the challan notice.",
        "Check if the challan photo actually shows your registration plate, helmet/seatbelt status, and correct date/location.",
        "If disputed, file an online grievance on your state Traffic Police portal and opt to contest before the Magistrate / next National Lok Adalat.",
        "Never ignore a legitimate challan past the summons deadline; unpaid undisputed challans can block RC/insurance renewals."
      ]
    }
  ]
});

// =========================================================================
// 2. RTI MASTER FILING KIT 2026 (PDF)
// =========================================================================
writePdf("RTI_Master_Kit_2026.pdf", {
  docCode: "CS-DOC-002",
  category: "Transparency & Public Audit",
  title: "Right to Information (RTI) Master Filing Kit 2026",
  subtitle: "Ready-to-fill Section 6(1) application, Section 19(1) First Appeal draft, fee rules, and 30-day statutory enforcement guide.",
  sections: [
    {
      heading: "1. How to File an RTI in 4 Simple Steps",
      statute: "Right to Information Act, 2005 (Sections 6, 7, 19 & 20)",
      bullets: [
        "Identify the correct Public Information Officer (PIO) of the Central/State department, municipal ward, or public authority.",
        "Draft short, specific, numbered questions asking for certified copies of existing records (avoid 'why' or legal opinion questions).",
        "Pay the statutory fee of Rs. 10 (via Indian Postal Order, Court Fee Stamp, DD, or online at rtionline.gov.in). BPL cardholders are exempt upon attaching proof.",
        "Send via Registered Post A.D. / Speed Post and preserve the postal receipt + tracking page. Your 30-day clock begins upon delivery (48 hours for life/liberty matters)."
      ]
    },
    {
      heading: "2. Fill-in-the-Blank Section 6(1) RTI Application",
      template: `To,
The Public Information Officer (PIO),
[Name of Department / Municipal Office / Public Authority]
[Full Office Address & PIN Code]

Subject: Application under Section 6(1) of the Right to Information Act, 2005.

Sir / Madam,

I, [Your Full Name], a citizen of India residing at [Your Address], request certified copies of the following information / records under the Right to Information Act, 2005:

1. Certified copy of the work order, sanction estimate, and tender notice for [describe work / record / file] for the period [Month Year to Month Year].
2. Name and designation of the official responsible for supervising / approving the said work or file, along with inspection reports on record.
3. Date-wise movement / action-taken report on my earlier grievance dated [DD/MM/YYYY], diary no. [Diary No.].
4. Dates and times convenient for me to inspect the concerned original files under Section 2(j)(i) of the RTI Act.

Fee Details: Enclosed Indian Postal Order / DD No. [Number] dated [DD/MM/YYYY] for Rs. 10 (drawn in favour of Accounts Officer / designated payee). [OR: BPL Card copy attached for fee exemption.]

Please provide the information within the statutory 30-day period under Section 7(1). If any item pertains to another authority, kindly transfer it within 5 days under Section 6(3) with written intimation to me.

Yours faithfully,
Signature: _______________________
Name: [Full Name]   |   Mobile: [Number]   |   Email: [Email]
Date: [DD/MM/YYYY]   |   Place: [City]`
    },
    {
      heading: "3. Ready-to-File Section 19(1) First Appeal Draft",
      statute: "Sec 19(1) & Sec 20(1) Penalty Provision (Rs. 250/day, max Rs. 25,000)",
      template: `To,
The First Appellate Authority (FAA),
[Name & Address of Department]

Subject: First Appeal under Section 19(1) of the RTI Act, 2005.

1. Name & Address of Appellant: [Full Name, Address, Phone, Email]
2. Name & Address of PIO: [PIO Designation & Office]
3. Date of Original RTI Application: [DD/MM/YYYY] (Postal Tracking No.: [No.])
4. Date of Delivery to PIO: [DD/MM/YYYY]   |   30-Day Deadline Expired On: [DD/MM/YYYY]
5. Grounds of Appeal:
   [ ] No reply received within 30 days (Deemed Refusal under Sec 7(2)).
   [ ] Incomplete / evasive / incorrect information supplied on [Date].
   [ ] Wrongful exemption claimed without quoting valid clause under Sec 8(1).
6. Prayer:
   Direct the PIO to supply complete, certified information free of cost under Section 7(6) within 15 days and record reasons for the delay.

Enclosures: (a) Copy of RTI application (b) Postal receipt & tracking (c) PIO reply, if any.

Signature: _______________________   Date: [DD/MM/YYYY]   Place: [City]`
    },
    {
      heading: "4. Key Statutory Remedies & Timelines",
      table: [
        ["Stage", "Statutory Deadline & Rule"],
        ["PIO Initial Reply", "30 days from receipt (48 hours if concerning life or personal liberty)."],
        ["Transfer to Correct PIO", "Within 5 days of receipt under Section 6(3) with notice to applicant."],
        ["First Appeal (Sec 19(1))", "File within 30 days after expiry of the 30-day period or receipt of unsatisfactory reply. No extra fee in Central govt."],
        ["Second Appeal (Sec 19(3))", "File before CIC / State Information Commission within 90 days of FAA order (or if FAA fails to respond within 45 days)."],
        ["Free Copies on Delay", "Under Section 7(6), if PIO misses 30 days, ALL requested copies must be provided completely free of charge."],
        ["Personal Penalty (Sec 20)", "Rs. 250 per day of unreasonable delay (up to Rs. 25,000) deductible from the PIO's personal salary."]
      ]
    }
  ]
});

// =========================================================================
// 3. ZERO FIR, E-FIR & ARREST SAFEGUARDS HANDBOOK (PDF)
// =========================================================================
writePdf("Zero_FIR_And_Arrest_Safeguards_Guide.pdf", {
  docCode: "CS-DOC-003",
  category: "Arrest, FIR & Custodial Safeguards",
  title: "Zero FIR, e-FIR & Arrest Safeguards Handbook",
  subtitle: "Know your BNSS 2024 / CrPC protections: Zero FIR filing, Arnesh Kumar notice rules, D.K. Basu rights, and women's arrest safeguards.",
  sections: [
    {
      heading: "1. Zero FIR & Right to Register a Cognizable Complaint",
      statute: "Sec 173 BNSS, 2024 (Sec 154 CrPC)  |  Lalita Kumari v. Govt. of UP",
      bullets: [
        "No Police Station Can Refuse Due to 'Jurisdiction': A Zero FIR can be registered at ANY police station regardless of where the incident occurred, and then transferred to the concerned station.",
        "Mandatory Free Copy: After an FIR is registered, the informant is legally entitled to a free copy immediately.",
        "e-FIR Option: Under BNSS 2024, citizens may submit electronic information (e-FIR) for cognizable offences and sign it within 3 days for formal conversion.",
        "If Police Refuse: Keep a stamped receiving copy of your written complaint, send it by Registered Post to the Superintendent of Police (SP / DCP) under Sec 173(4) BNSS (Sec 154(3) CrPC), or approach the Magistrate."
      ]
    },
    {
      heading: "2. Core Arrest Safeguards (D.K. Basu & Arnesh Kumar)",
      table: [
        ["Safeguard", "Law & Landmark Precedent"],
        ["Notice Before Arrest (Up to 7 Yrs)", "Under Sec 35(3) BNSS (Sec 41A CrPC) & Arnesh Kumar v. State of Bihar (2014), arrest is NOT automatic for offences punishable up to 7 years. Police must issue a written Notice of Appearance."],
        ["24-Hour Magistrate Rule", "Article 22(2) & Sec 58 BNSS (Sec 57 CrPC): Every arrested person MUST be produced before the nearest Judicial Magistrate within 24 hours (excluding travel time)."],
        ["Family Intimation & Arrest Memo", "Police must prepare an Arrest Memo signed by a witness and immediately inform a named family member or friend (D.K. Basu Guidelines)."],
        ["Right to Lawyer & Medical Exam", "Right to consult an advocate of your choice (Article 22(1)) and right to a government medical examination recording any pre-existing injuries."],
        ["Women's Protection (Sunset Rule)", "Sec 43(5) BNSS (Sec 46(4) CrPC): No woman may be arrested after sunset and before sunrise except in exceptional cases with prior written Magistrate order, and only by a female officer."],
        ["No Coerced Confessions", "Sec 23 BSA, 2024 (Sec 25 Evidence Act): Any confession made to a police officer is inadmissible in court. Never sign blank papers."]
      ]
    },
    {
      heading: "3. Ready-to-Fill Written Complaint / Zero FIR Template",
      template: `To,
The Station House Officer (SHO),
[Name of Police Station], [City / District]

Subject: Request for registration of Zero FIR / FIR under Section 173 BNSS, 2024.

Sir / Madam,

I, [Full Name], aged [Age], S/o or D/o [Parent's Name], residing at [Full Address], Mobile: [Phone], hereby report the following cognizable incident:

1. Date & Approximate Time of Incident: [DD/MM/YYYY, HH:MM AM/PM]
2. Exact Place of Incident: [Landmark, Road, City, District]
3. Persons Involved (if known): [Name(s) / Physical Description / Vehicle No.]
4. Brief Chronological Facts:
   [Write clear, factual sentences stating exactly what happened without exaggeration.]
5. Witnesses / Evidence Available: [Names, CCTV location, screenshots, medical report, call logs]

I request you to kindly register a Zero FIR / regular FIR under the applicable provisions of law and furnish a free signed copy of the FIR. Please also provide a stamped acknowledgement receipt of this written complaint.

Signature: _______________________   Name: [Full Name]
Date: [DD/MM/YYYY]   Time: [HH:MM]   Receiving Stamp / DD No.: _______________`
    }
  ]
});

// =========================================================================
// 4. DIGITAL PRIVACY & DEVICE SEIZURE PROTOCOL (PDF)
// =========================================================================
writePdf("Digital_Privacy_And_Device_Seizure_Protocol.pdf", {
  docCode: "CS-DOC-004",
  category: "Digital Privacy & Cyber Rights",
  title: "Smartphone Privacy & Device Seizure Protocol",
  subtitle: "Constitutional privacy safeguards against forced phone unlocking, seizure panchnama checklist, and cyber-fraud 1930 response.",
  sections: [
    {
      heading: "1. Constitutional Shield for Personal Devices",
      statute: "Article 21 (Privacy)  |  Article 20(3) (Self-Incrimination)  |  K.S. Puttaswamy (2017)",
      body: "In Justice K.S. Puttaswamy (Retd.) v. Union of India (2017), a 9-judge Constitution Bench affirmed that the Right to Privacy is an intrinsic part of Article 21. Routine beat patrols and traffic stops carry zero authority to inspect your personal gallery, WhatsApp chats, emails, or banking apps without lawful procedure."
    },
    {
      heading: "2. Polite Script If Asked to Unlock Your Phone",
      callout: '"Officer, my phone holds private personal, financial, and family records protected under Article 21 and Article 20(3). I am happy to show my DigiLocker documents on screen, but I do not consent to an informal search of my chats or gallery without a specific legal order or formal written seizure memo."'
    },
    {
      heading: "3. Mandatory Seizure Memo (Panchnama) Checklist",
      bullets: [
        "If an investigating officer lawfully seizes a device under Sec 106 BNSS / Sec 102 CrPC (or court order), DO NOT physically resist — record your objection calmly.",
        "Insist on a written Seizure Memo signed by the officer and two independent witnesses, and take your copy immediately.",
        "Verify the memo lists: Brand & Model, Serial No., BOTH IMEI numbers, SIM card details, physical condition, and whether the device was sealed in a tamper-evident bag.",
        "Request that the device be switched off or placed in Airplane Mode / Faraday pouch to prevent accidental or remote alteration.",
        "Note the exact date, time, police station name, and Diary Entry / FIR number."
      ]
    },
    {
      heading: "4. First-60-Minutes Protocol for Online Fraud / Scams",
      table: [
        ["Step", "Immediate Action"],
        ["Call 1930 Immediately", "Report UPI/card/cyber fraud within the 'golden hour' on 1930 to freeze outgoing funds across nodal bank accounts."],
        ["File at cybercrime.gov.in", "Lodge a formal complaint on the National Cyber Crime Reporting Portal and preserve the Acknowledgement Number."],
        ["Preserve Raw Evidence", "Save full chat exports, transaction UTR numbers, SMS headers, URLs, and caller numbers — never delete the thread."],
        ["Alert Your Bank in Writing", "Send an email to your bank's fraud desk requesting card/UPI block and citing the RBI limited-liability circular timelines."]
      ]
    }
  ]
});

// =========================================================================
// 5. TENANT DEPOSIT & CONSUMER RIGHTS NOTICE PACK (PDF)
// =========================================================================
writePdf("Tenant_And_Consumer_Rights_Notice_Pack.pdf", {
  docCode: "CS-DOC-005",
  category: "Housing & Consumer Protection",
  title: "Security Deposit & Consumer Notice Template Pack",
  subtitle: "Self-drafted legal notice for unpaid rental security deposits plus Consumer Protection Act 2019 e-Daakhil filing guide.",
  sections: [
    {
      heading: "1. Template: Notice for Refund of Rental Security Deposit",
      statute: "Transfer of Property Act, 1882  |  Indian Contract Act, 1872",
      template: `BY REGISTERED POST A.D. / SPEED POST & EMAIL

Date: [DD/MM/YYYY]

To,
[Landlord's Full Name]
[Landlord's Postal Address]

Subject: Formal Notice for Refund of Security Deposit of Rs. [Amount]/- for [Premises Address].

Sir / Madam,

1. Pursuant to the Rental / Leave & Licence Agreement dated [DD/MM/YYYY], I occupied the premises at [Full Address] and paid a refundable security deposit of Rs. [Amount]/- via [Bank Transfer / UPI / Cheque, Ref No.].
2. In accordance with the notice period clause, I vacated and handed over peaceful possession and keys on [DD/MM/YYYY], with all agreed rent and utility bills settled up to date.
3. Despite repeated reminders dated [Dates], the refundable security deposit of Rs. [Amount]/- (less any documented, itemized actual dues supported by original bills) remains unpaid.
4. You are hereby requested to remit the balance refundable deposit to my bank account ([Bank, A/C No., IFSC]) within 15 days of receipt of this notice, along with original invoices for any claimed deduction.
5. Failing repayment within 15 days, I reserve my right to pursue appropriate civil / rent-authority remedies including interest and costs.

Yours sincerely,
Signature: _______________________   Name: [Your Full Name]
Address: [Current Address]   |   Phone: [Number]   |   Email: [Email]`
    },
    {
      heading: "2. Consumer Protection Act, 2019 Quick Filing Guide",
      statute: "Consumer Protection Act, 2019  |  e-Daakhil / e-Jagriti Portal",
      bullets: [
        "Start Free on NCH (1915): Call 1915 or register at consumerhelpline.gov.in — most e-commerce, airline, telecom, and warranty disputes settle here within 15-30 days.",
        "Send a Written 15-Day Grievance Email: Attach invoice, order ID, screenshots, and clearly state the exact refund/replacement sought.",
        "File Online as Party-in-Person: Claims up to Rs. 50 Lakh go to the District Consumer Disputes Redressal Commission (zero court fee up to Rs. 5 Lakh!).",
        "Keep Your Evidence Chronological: Invoice -> Chat/Email screenshots -> Defect photos/video -> Written notice -> Delivery proof."
      ]
    },
    {
      heading: "3. Template: Consumer Grievance Notice",
      template: `To, The Grievance Officer / Manager, [Company Name], [Address / Email]

Subject: Consumer Notice for [Defective Product / Deficiency in Service] - Order/Policy No. [ID].

On [Date], I purchased [Product/Service] for Rs. [Amount] (Invoice No. [No.]). On [Date], the following defect / deficiency occurred: [Describe concisely]. My prior complaint Ticket No. [No.] dated [Date] has not resolved the issue.

Please issue a [full refund / replacement / rectification] of Rs. [Amount] within 15 days of this notice, failing which I shall file a formal complaint before the District Consumer Disputes Redressal Commission under the Consumer Protection Act, 2019.

Name: [Full Name]   |   Phone: [Number]   |   Email: [Email]   |   Date: [DD/MM/YYYY]`
    }
  ]
});

// =========================================================================
// 6. PRO-SE COURTROOM FILING TEMPLATE PACK (PDF)
// =========================================================================
writePdf("ProSe_Filing_Template_Pack.pdf", {
  docCode: "CS-DOC-006",
  category: "Self-Representation & Court Filing",
  title: "Party-in-Person (Pro-Se) Filing Template Pack",
  subtitle: "Standard Indian court paper formatting, Index, Synopsis, Verification Affidavit template, and respectful courtroom etiquette.",
  sections: [
    {
      heading: "1. Right to Represent Yourself (Party-in-Person)",
      statute: "Advocates Act, 1961 (Sec 32)  |  CPC Order III",
      body: "Any citizen may file and argue their own case as a Party-in-Person (self-represented litigant) before District Courts, Consumer Commissions, Tribunals, and High Courts (subject to each High Court's Party-in-Person screening rules). Clean chronology, verified documents, and polite courtroom conduct carry far more weight than ornate legal jargon."
    },
    {
      heading: "2. Standard Court Bundle Order",
      table: [
        ["Order", "Document Section & Formatting Tip"],
        ["1. Cover / Cause Title", "Court name, case type, Party-in-Person vs. Opposite Party, with full addresses."],
        ["2. Index", "Serial No. | Particulars | Date | Page Nos. — number EVERY page consecutively."],
        ["3. Synopsis & List of Dates", "1-2 page summary of the grievance followed by chronological dates & key events."],
        ["4. Main Petition / Plaint", "Numbered paragraphs: Jurisdiction, Facts, Legal Grounds, Limitation, and Prayer (Relief sought)."],
        ["5. Verification Affidavit", "Sworn declaration signed before an Oath Commissioner / Notary affirming contents are true."],
        ["6. Annexures (A-1, A-2...)", "Clear photocopies of notices, receipts, orders, photos, and ID proof marked sequentially."]
      ]
    },
    {
      heading: "3. Sample Verification Affidavit Format",
      template: `BEFORE THE [NAME OF COURT / COMMISSION] AT [CITY]
Case / Complaint No.: ________ of 2026

[Your Full Name]                                      ... Petitioner / Complainant
Versus
[Opposite Party Name]                                 ... Respondent / Opposite Party

AFFIDAVIT

I, [Full Name], aged about [Age] years, S/o or D/o [Parent's Name], residing at [Full Address], do hereby solemnly affirm and state on oath as under:

1. That I am the Petitioner / Complainant in the above matter and am fully conversant with the facts and circumstances of the case.
2. That the accompanying petition / complaint has been drafted under my instruction and the contents of paragraphs 1 to [N] are true and correct to my personal knowledge.
3. That the annexures marked A-1 to A-[N] are true copies of their respective originals.

VERIFICATION
Verified at [City] on this [Day] day of [Month], 2026, that the contents of this affidavit are true and correct and nothing material has been concealed therefrom.

Deponent: _______________________   (Identified before Oath Commissioner / Notary)`
    },
    {
      heading: "4. First-Hearing Courtroom Etiquette",
      bullets: [
        "Dress neatly and formally (plain light shirt/trousers or simple traditional attire); keep your phone switched off or silent.",
        "Address the bench respectfully as 'My Lord', 'Your Lordship', 'Your Honour', or 'Sir/Madam' per local court practice.",
        "Bring 2 extra spiral/tagged copies: one for the bench, one for yourself, and one to hand over to the opposite side if required.",
        "Open with 3 clear sentences: (1) Who you are, (2) What specific order/inaction harmed you, and (3) Exactly what relief you seek today."
      ]
    }
  ]
});

// =========================================================================
// 7. MVA RULE 139 COMPLIANCE SUMMARY (PDF)
// =========================================================================
writePdf("MVA_Rule139_Compliance_Summary.pdf", {
  docCode: "CS-DOC-007",
  category: "Statutory Case Summary",
  title: "Rule 139 CMVR & DigiLocker Compliance Reference",
  subtitle: "Quick-reference sheet for motor vehicle digital document verification, MoRTH advisory context, and Lok Adalat challan resolution.",
  sections: [
    {
      heading: "1. What Rule 139 CMVR Mandates",
      statute: "Central Motor Vehicles Rules, 1989 (Amended Rule 139)  |  IT Act Sec 4 & 5",
      body: "Following the 2018 amendment to Rule 139 of the Central Motor Vehicles Rules, a driver/owner may produce Driving Licence, Certificate of Registration (RC), Insurance, and PUC Certificate in electronic form through DigiLocker or mParivahan. Physical production of originals cannot be insisted upon where the record is legally validated in these official government platforms."
    },
    {
      heading: "2. Practical Roadside Compliance Matrix",
      table: [
        ["Document", "Accepted Digital Form & Officer Verification"],
        ["Driving Licence (DL)", "DigiLocker / mParivahan verified digital card (synced with Vahan/Sarathi database)."],
        ["Registration Certificate (RC)", "DigiLocker / mParivahan RC entry showing chassis/engine & fitness validity."],
        ["Motor Insurance", "Active policy displayed in mParivahan/DigiLocker or verifiable PDF issued by IRDAI-licensed insurer."],
        ["PUC Certificate", "Updated emission record in mParivahan / state transport portal; retain latest receipt slip if newly tested."]
      ]
    },
    {
      heading: "3. Filing Notes for Lok Adalat / Wrongful Seizure Claims",
      bullets: [
        "Download the official MoRTH advisory PDF from morth.nic.in if submitting supporting material to a transport officer or Lok Adalat bench.",
        "Never delete SMS alerts from Vahan/e-Challan; cross-verify vehicle number and offence section code before contesting.",
        "If an officer demands cash or refuses digital verification, calmly record the exact time, location, badge name, and send a written grievance to the District Traffic SP / DCP."
      ]
    }
  ]
});

// =========================================================================
// 8. WARD 14 MUNICIPAL RTI AUDIT LEDGER (CSV - Excel/Sheets Ready)
// =========================================================================
writeCsv(
  "Ward_14_Municipal_RTI_Audit_Ledger.csv",
  [
    "Entry_ID,RTI_Filing_Date,Department,Subject_Matter,Postal_Tracking_No,Fee_Paid_INR,Delivery_Date,Statutory_30_Day_Due_Date,PIO_Reply_Date,Status,First_Appeal_Date,Penalty_Exposure_INR,Key_Outcome_Notes",
    "RTI-001,2026-06-02,Municipal Corp - Engineering,Ward 14 resurfacing tender & bill of quantities,EM492810234IN,10,2026-06-04,2026-07-04,2026-06-29,Completed,,0,Received certified work order & contractor name; patching completed in 18 days",
    "RTI-002,2026-06-15,Municipal Corp - Water Works,Quarterly chlorine & potability test logs (Sector 3),EM492810519IN,10,2026-06-17,2026-07-17,2026-07-24,First Appeal Filed,2026-07-20,1750,Copies obtained free of cost u/s 7(6) after 7-day delay; filter tank cleaned",
    "RTI-003,2026-07-10,Public Works Dept (PWD),LED streetlight AMC contract & fault log,EM492811044IN,10,2026-07-13,2026-08-12,2026-08-08,Completed,,0,22 dark poles identified and repaired before monsoon peak",
    "RTI-004,2026-08-03,Traffic Police HQ,Signal camera calibration & e-challan signage audit,EM492811772IN,10,2026-08-05,2026-09-04,,In Review,2026-09-06,0,First appeal submitted for missing annexure calibration sheets",
    "RTI-005,YYYY-MM-DD,[Enter Department],[Describe specific certified record requested],[Tracking No.],10,YYYY-MM-DD,YYYY-MM-DD,,Template Draft,,,Duplicate this row to track your own neighborhood RTI audit"
  ].join("\n") + "\n"
);

// =========================================================================
// 9. PRO-SE & RTI FILING CHECKLIST TRACKER (CSV - Excel/Sheets Ready)
// =========================================================================
writeCsv(
  "ProSe_Filing_Checklist.csv",
  [
    "Step_No,Stage,Document_Or_Action,Statutory_Reference,Target_Timeline,Completed_Yes_No,Notes_And_Receipt_Ref",
    "1,Pre-Filing,Gather chronological evidence (receipts / notices / photos / chats),Self-Authentication,Day 1,No,Label files A-1 A-2 A-3 in date order",
    "2,Notice,Send written 15-day notice via Speed Post A.D. & Email,Natural Justice / CPA 2019,Day 2,No,Save postal receipt and tracking screenshot",
    "3,RTI (if Govt),File Sec 6(1) RTI with Rs. 10 IPO / online portal,RTI Act 2005 Sec 6(1),Day 2,No,Start 30-day statutory calendar on delivery date",
    "4,Index,Prepare Cover Page + Index + Synopsis + List of Dates,Court Registry Rules,Day 16,No,Number every single page consecutively",
    "5,Affidavit,Draft Verification Affidavit and attest before Notary / Oath Commissioner,CPC / Court Rules,Day 17,No,Carry original govt photo ID",
    "6,Filing,Submit 2-3 tagged sets at Filing Counter / e-Daakhil / Virtual Court,e-Filing Guidelines,Day 18,No,Collect diary number / acknowledgement slip",
    "7,Appeal Check,If RTI unanswered past 30 days file First Appeal u/s 19(1),RTI Act 2005 Sec 19(1) & 7(6),Day 31,No,Claim free certified copies due to delay",
    "8,Hearing,Carry neatly ordered hard copy folder + 3-sentence opening note,Sec 32 Advocates Act (PIP),Hearing Date,No,Arrive 30 min early and check cause list"
  ].join("\n") + "\n"
);
