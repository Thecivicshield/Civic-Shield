import { CivicShieldData } from "../types";

export const initialData: CivicShieldData = {
  "masterPasscode": "lol12ymn",
  "bookReviews": [
    {
      "id": "br_1",
      "bookTitle": "The Sovereign Defense Doctrine",
      "chapterTitle": "Chapter I: The 3 Inviolable Rules",
      "reviewerName": "Sameera Joshi (Satara, Maharashtra)",
      "rating": 4,
      "reviewText": "Good introductory read if you've never looked at traffic rules or D.K. Basu basics before. Neat layout.",
      "date": "2025-05-14",
      "verified": true
    },
    {
      "id": "br_2",
      "bookTitle": "The Sovereign Defense Doctrine",
      "chapterTitle": "Chapter II: Sanctity of the Digital Device",
      "reviewerName": "Alok Pandey (Kanpur, UP)",
      "rating": 5,
      "reviewText": "Read through the privacy chapter out of curiosity after seeing a link from a cousin. Much easier to digest than news articles.",
      "date": "2025-08-22",
      "verified": true
    },
    {
      "id": "br_3",
      "bookTitle": "The Sovereign Defense Doctrine",
      "chapterTitle": "Chapter III: Pro-Se Self Representation",
      "reviewerName": "Vani Krishnan (Tiruchirappalli, TN)",
      "rating": 4,
      "reviewText": "Interesting overview of how basic filings are structured. Obviously real disputes might need a lawyer, though it's good general knowledge.",
      "date": "2025-11-09",
      "verified": true
    },
    {
      "id": "br_4",
      "bookTitle": "The Sovereign Defense Doctrine",
      "chapterTitle": "Chapter IV: RTI & Public Audits",
      "reviewerName": "Jayant Deshmukh (Akola, Maharashtra)",
      "rating": 4,
      "reviewText": "The bit about skipping 'why' questions in an RTI application actually made the whole Act click for me.",
      "date": "2026-02-18",
      "verified": true
    },
    {
      "id": "br_5",
      "bookTitle": "The Sovereign Defense Doctrine",
      "chapterTitle": "Chapter I: The 3 Inviolable Rules",
      "reviewerName": "Rupali Mohanty (Rourkela, Odisha)",
      "rating": 5,
      "reviewText": "Impressive work for a student project! Easy to flip through on a Sunday afternoon.",
      "date": "2026-05-27",
      "verified": true
    },
    {
      "id": "br_6",
      "bookTitle": "The Sovereign Defense Doctrine",
      "chapterTitle": "Chapter II: Sanctity of the Digital Device",
      "reviewerName": "Faiz Ahmed (Jabalpur, MP)",
      "rating": 3,
      "reviewText": "Decent summary for beginners. Would be nice to have slightly simpler wording and a quick glossary for the legal terms.",
      "date": "2026-08-19",
      "verified": true
    },
    {
      "id": "br_7",
      "bookTitle": "The Sovereign Defense Doctrine",
      "chapterTitle": "Chapter V: Citizen Safety & Zero FIR",
      "reviewerName": "Pallav Barua (Jorhat, Assam)",
      "rating": 4,
      "reviewText": "Read it mostly to understand the difference between old CrPC and new BNSS section numbers. Handy reference.",
      "date": "2026-11-11",
      "verified": true
    }
  ],
  "caseFiles": [
    {
      "caseNumber": "MVA-139/2026",
      "fileSize": "6 KB",
      "uploadedAt": "2026-11-15",
      "title": "Rule 139 CMVR & DigiLocker Compliance Reference",
      "status": "precedent",
      "verifiedBy": "Adv. Meera Kulkarni",
      "id": "cf_1",
      "type": "pdf",
      "category": "Traffic & Roadside Rights",
      "fileUrl": "/downloads/MVA_Rule139_Compliance_Summary.pdf",
      "fileName": "MVA_Rule139_Compliance_Summary.pdf",
      "description": "Reference dossier outlining digital document equivalence under amended Rule 139 CMVR and procedures for contesting improper roadside seizures or challans."
    },
    {
      "fileSize": "1 KB",
      "description": "Spreadsheet log of filed Section 6(1) RTI applications, Speed Post tracking references, statutory 30-day response windows, and First Appeal follow-ups.",
      "type": "spreadsheet",
      "verifiedBy": "Anurag Tiwari",
      "status": "settled",
      "fileUrl": "/downloads/Ward_14_Municipal_RTI_Audit_Ledger.csv",
      "title": "Municipal Road Tender Audit Ledger",
      "uploadedAt": "2026-11-10",
      "category": "Transparency & RTI",
      "caseNumber": "RTI-WARD14/2026",
      "fileName": "Ward_14_Municipal_RTI_Audit_Ledger.csv",
      "id": "cf_2"
    }
  ],
  "visitorStats": {
    "totalVisitors": 1480,
    "gateEntries": 890,
    "chatInteractions": 214,
    "handbookDownloads": 312,
    "templatesDeployed": 94,
    "districtsEmpowered": 9,
    "consultationsGiven": 214,
    "pagesRead": 1120,
    "reviewsCount": 7,
    "blogReads": 2340,
    "communityComments": 36,
    "storiesShared": 12,
    "challansResolved": 14,
    "rtisFiled": 27,
    "firsAssisted": 8,
    "avgHelpfulness": 4.3,
    "legalFeesSavedInr": 42000,
    "lastUpdated": 1797693723365
  },
  "blocks": [
    {
      "id": "hero",
      "order": 1,
      "customData": {
        "heroTitle": "CIVIC SHIELD",
        "heroSubtitle": "Bridging the gap between citizens and legal authority. We eliminate fear, advocate for legal literacy, and empower you with knowledge of basic laws so you can protect yourself and your family with confidence.",
        "primaryColor": "#0F264A",
        "heroAlertText": "ALERT: Our upcoming virtual 'Know-Your-Rights Procedural Clinic' is scheduled for June 28th. Reserve your free handbook below.",
        "accentColor": "#D4AF37"
      },
      "title": "Hero Searchlight",
      "visible": true
    },
    {
      "customData": {
        "pillars": [
          {
            "description": "Conquering the anxiety of administrative or roadside stops by learning my exact, verified rights so I can speak with composure and confidence.",
            "iconName": "ShieldAlert",
            "title": "Overcome My Fear of Encounters"
          },
          {
            "description": "Equipping my household with standardized, robust administrative templates to defend our private property against unauthorized municipal overreaches.",
            "iconName": "Landmark",
            "title": "Protect My Family, Land, & Home"
          },
          {
            "iconName": "Scale",
            "description": "Developing my self-representation skills so I can confidently voice my challenges and protect my interests directly in local public hearings.",
            "title": "Speak Personally, Advocate Competently"
          },
          {
            "description": "Independently auditing government spending and public asset indexes to ensure that municipal authorities operate with full transparency for the community.",
            "title": "Hold Our Local Servants Accountable",
            "iconName": "Eye"
          }
        ]
      },
      "id": "pillars",
      "order": 2,
      "visible": true,
      "title": "Campaign Core Pillars"
    },
    {
      "customData": {
        "accentColor": "#D4AF37"
      },
      "title": "Legal Library & Handouts",
      "visible": true,
      "id": "evidence",
      "order": 3
    },
    {
      "customData": {
        "timeline": [
          {
            "description": "Released our 6-segment citizen syllabus covering fundamental civil liberties and constitutional interaction protocols.",
            "date": "May 10, 2026",
            "title": "Digital Curriculum Drafted",
            "completed": true
          },
          {
            "date": "June 1, 2026",
            "title": "Locker Vault Release",
            "completed": true,
            "description": "Uploaded the Pro-Se Administrative Response template pack to help people represent themselves in local hearings."
          },
          {
            "date": "June 28, 2026",
            "completed": false,
            "title": "National Know-Your-Rights Webinar",
            "description": "Host a nationwide mock interaction call covering safe legal triggers, consent boundaries, and detainment thresholds."
          },
          {
            "title": "Municipal Authority Exchange",
            "date": "July 20, 2026",
            "description": "First collaborative workshop linking civic council, defense lawyers, and municipal officials to set transparent procedural benchmarks.",
            "completed": false
          }
        ]
      },
      "visible": true,
      "order": 4,
      "id": "timeline",
      "title": "Campaign Roadmap"
    },
    {
      "title": "Impact Metrics Chart",
      "visible": true,
      "customData": {
        "metrics": [
          {
            "label": "Challan Guides Looked Up",
            "value": 14
          },
          {
            "label": "RTI Drafts Started",
            "value": 27
          },
          {
            "label": "Total Website Visits",
            "value": 1480
          },
          {
            "label": "PDF Guides Downloaded",
            "value": 312
          },
          {
            "label": "Sample Templates Opened",
            "value": 94
          },
          {
            "label": "Procedure Checks",
            "value": 8
          }
        ]
      },
      "id": "impact-metrics",
      "order": 5
    },
    {
      "order": 6,
      "id": "justice-shield",
      "customData": {},
      "title": "The Justice Shield",
      "visible": true
    },
    {
      "order": 7,
      "id": "constitutional-network",
      "visible": true,
      "customData": {},
      "title": "Constitutional Defense Network"
    },
    {
      "order": 8,
      "id": "blog",
      "visible": true,
      "title": "Campaign Dispatches",
      "customData": {}
    },
    {
      "id": "social-feed",
      "title": "Social Stream",
      "customData": {},
      "visible": true,
      "order": 9
    },
    {
      "order": 10,
      "customData": {},
      "id": "newsletter",
      "title": "Pledge Subscription",
      "visible": true
    }
  ],
  "posts": [
    {
      "id": "post_12",
      "title": "DigiLocker vs. Physical Documents: What Traffic Police Can (and Cannot) Demand in 2026",
      "author": "Civic Shield",
      "authorRole": "Official Editorial Desk",
      "category": "Roadside Rights",
      "date": "2026-12-12",
      "imageUrl": "/images/covers/cover_post_12.svg",
      "views": 295,
      "likes": 28,
      "shares": 12,
      "bookmarks": 15,
      "featured": true,
      "tags": [
        "Rule 139 CMVR",
        "DigiLocker",
        "mParivahan",
        "Traffic Stop"
      ],
      "content": "One of the most common questions friends and parents ask us is whether DigiLocker or mParivahan copies actually work during a routine traffic stop. Under amended Rule 139 of the Central Motor Vehicles Rules (CMVR) and the Ministry of Road Transport & Highways advisory, electronic copies fetched directly inside DigiLocker or mParivahan carry the same legal weight as physical originals.\n\nTwo practical points matter. First, a plain screenshot or forwarded PDF saved in your gallery is NOT automatically accepted—open the official app live so the QR verification code is visible. Second, you do not need to hand over your unlocked phone for someone to walk away with it; hold the screen facing the officer while keeping possession of your device.\n\nIf an officer still insists on physical copies, stay calm, avoid arguing on the roadside, and politely ask for a formal written e-challan mentioning the exact rule violated. You can later contest a mistaken challan through Virtual Court or the quarterly Lok Adalat.",
      "comments": [
        {
          "id": "cm_12_1",
          "author": "Nitin Deshpande",
          "location": "Nagpur, Maharashtra",
          "role": "Junior Engineer",
          "date": "2026-12-13",
          "likes": 6,
          "verified": true,
          "text": "Honestly didn't know screenshots weren't treated the same as opening the live app. Re-downloaded mParivahan after reading this just to be safe."
        },
        {
          "id": "cm_12_2",
          "author": "Gurpreet Kaur",
          "location": "Mohali, Punjab",
          "role": "College Student",
          "date": "2026-12-14",
          "likes": 4,
          "text": "Wait, does PUC certificate also show up inside DigiLocker properly or only DL and RC? Mine never seems to sync.",
          "reply": {
            "author": "Tanmay Kulkarni",
            "role": "Law Student, Pune",
            "date": "2026-12-14",
            "text": "It depends on the state portal updating the Vahan database. I keep the paper PUC slip in my scooter seat just in case it doesn't fetch."
          }
        },
        {
          "id": "cm_12_3",
          "author": "Kishore Nair",
          "location": "Palakkad, Kerala",
          "role": "Auto Parts Dealer",
          "date": "2026-12-16",
          "likes": 5,
          "text": "Simple explanation for once without complicated legal words. Passed the link to my nephew who just got his learner's licence."
        }
      ]
    },
    {
      "id": "post_11",
      "title": "When a Police Station Refuses Your FIR: Step-by-Step Guide to Zero FIR & e-FIR Under BNSS",
      "author": "Civic Shield",
      "authorRole": "Official Editorial Desk",
      "category": "FIR & Police Protocol",
      "date": "2026-11-28",
      "imageUrl": "/images/covers/cover_post_11.svg",
      "views": 240,
      "likes": 24,
      "shares": 9,
      "bookmarks": 13,
      "featured": true,
      "tags": [
        "Zero FIR",
        "BNSS Sec 173",
        "Lalita Kumari",
        "Police Protocol"
      ],
      "content": "A lot of people assume a police station can turn you away if an incident happened outside its area. Under Section 173(1) of the Bharatiya Nagarik Suraksha Sanhita (BNSS) and the Lalita Kumari Supreme Court directive, a station is required to register a Zero FIR for any cognizable offence regardless of jurisdiction and transfer it internally.\n\nIf a written complaint is not accepted, the law outlines a clear three-step escalation path:\n\n1. Submit a signed written complaint and politely ask for a stamped receiving copy (with diary number and date).\n2. If refused, send the same written complaint by Registered Post / Speed Post AD to the Superintendent of Police (SP) or DCP under Section 173(4) BNSS.\n3. If no action follows, an application can be filed before the Judicial Magistrate First Class (JMFC) under Section 175(3) BNSS.\n\nAlso remember: you are entitled to a free copy of the registered FIR, and you should never sign blank sheets.",
      "comments": [
        {
          "id": "cm_11_1",
          "author": "Rupa Banerjee",
          "location": "Siliguri, West Bengal",
          "role": "High School Teacher",
          "date": "2026-11-29",
          "likes": 7,
          "verified": true,
          "text": "Had only heard the phrase 'Zero FIR' in the news before, never really understood what it meant until now. Nice neat summary."
        },
        {
          "id": "cm_11_2",
          "author": "Dinesh Yadav",
          "location": "Varanasi, UP",
          "role": "Stationery Shop Owner",
          "date": "2026-12-01",
          "likes": 3,
          "text": "Always wondered what happens if you send an e-FIR online—I think you still have to go sign it within 3 days? Might be worth adding one line on that."
        },
        {
          "id": "cm_11_3",
          "author": "Sonal Shah",
          "location": "Rajkot, Gujarat",
          "role": "Accountant",
          "date": "2026-12-04",
          "likes": 4,
          "text": "Pretty neat that students put the new BNSS section numbers right next to the explanation. Most random blogs still only quote CrPC."
        }
      ]
    },
    {
      "id": "post_10",
      "title": "How to Frame a ₹10 RTI for Road Repair Tenders (Plain Walkthrough)",
      "author": "Civic Shield",
      "authorRole": "Official Editorial Desk",
      "category": "RTI & Accountability",
      "date": "2026-11-10",
      "imageUrl": "/images/covers/cover_post_10.svg",
      "views": 210,
      "likes": 19,
      "shares": 7,
      "bookmarks": 11,
      "tags": [
        "RTI Act 2005",
        "Section 6(1)",
        "Municipal Audit",
        "First Appeal"
      ],
      "content": "When we started researching the Right to Information Act, 2005 for our project, one surprising lesson stood out: RTI applications often get vague replies simply because people write emotional complaints or ask 'Why?' questions.\n\nInstead of asking 'Why is our road full of potholes?', the Act works best when you ask for specific existing records: (1) Copy of the work order and budget for the tender, (2) Completion certificate and engineer inspection sign-off dates, and (3) Payment release dates and measurement book extracts.\n\nIf the Public Information Officer (PIO) does not reply within the 30-day statutory window, a citizen can submit a First Appeal under Section 19(1) and request the records free of cost under Section 7(6). You can view our sample Form A layout in the Evidence Vault.",
      "comments": [
        {
          "id": "cm_10_1",
          "author": "Pankaj Bhardwaj",
          "location": "Kota, Rajasthan",
          "role": "Tuition Teacher",
          "date": "2026-11-12",
          "likes": 5,
          "text": "That point about avoiding 'why' questions makes total sense. Always thought RTI meant writing a long complaint letter."
        },
        {
          "id": "cm_10_2",
          "author": "Lavanya Reddy",
          "location": "Nellore, Andhra Pradesh",
          "role": "Civil Diploma Student",
          "date": "2026-11-14",
          "likes": 4,
          "text": "We studied tenders in college this sem and even I didn't realize ordinary residents can ask for the Measurement Book extract."
        },
        {
          "id": "cm_10_3",
          "author": "Hemant Sahu",
          "location": "Raipur, Chhattisgarh",
          "role": "Chemist",
          "date": "2026-11-17",
          "likes": 2,
          "text": "Do you put ₹10 Indian Postal Order inside the envelope or buy a court fee stamp? State rules confuse me every time I read about it."
        }
      ]
    },
    {
      "id": "post_9",
      "title": "Can Police Force You to Unlock Your Phone at a Checkpoint? Article 20(3) & Puttaswamy Explained",
      "author": "Civic Shield",
      "authorRole": "Official Editorial Desk",
      "category": "Digital Privacy",
      "date": "2026-10-25",
      "imageUrl": "/images/covers/cover_post_9.svg",
      "views": 275,
      "likes": 31,
      "shares": 14,
      "bookmarks": 17,
      "featured": true,
      "tags": [
        "Article 20(3)",
        "Puttaswamy",
        "Phone Search",
        "Privacy"
      ],
      "content": "Many students hear rumours about random phone checks asking commuters to open WhatsApp chats or galleries. It helps to understand what Indian constitutional law actually says about informational privacy.\n\nIn Justice K.S. Puttaswamy v. Union of India (2017), a nine-judge Supreme Court bench affirmed that privacy is protected under Article 21. Alongside that, Article 20(3) protects individuals against compelled self-incrimination. Lawful search or seizure of a personal device generally requires proper legal grounds, a registered case, or a judicial process—documented through a seizure memo.\n\nBasic calm etiquette if ever asked: stay polite, cooperate with routine ID checks, keep your device locked with hands visible, and calmly clarify that you do not consent to an informal search of private messages without legal documentation. Airport security and statutory customs checks follow separate legal rules.",
      "comments": [
        {
          "id": "cm_9_1",
          "author": "Raghavendra Rao",
          "location": "Udupi, Karnataka",
          "role": "Software Intern",
          "date": "2026-10-26",
          "likes": 8,
          "verified": true,
          "text": "Read this mainly because I saw a reel arguing about phone privacy in India. Glad you included the airport/CISF exception line at the end."
        },
        {
          "id": "cm_9_2",
          "author": "Shreya Kulkarni",
          "location": "Aurangabad, Maharashtra",
          "role": "Graphic Artist",
          "date": "2026-10-28",
          "likes": 4,
          "text": "Had to look up Puttaswamy once for a college essay and the judgment was way too long. This short summary is much easier to follow."
        },
        {
          "id": "cm_9_3",
          "author": "Jatin Malhotra",
          "location": "Faridabad, Haryana",
          "role": "B.Com Student",
          "date": "2026-10-30",
          "likes": 5,
          "text": "Wait, does Article 20(3) also protect against giving a fingerprint unlock or only a typed passcode? I keep seeing mixed answers online.",
          "reply": {
            "author": "Aarushi Jain",
            "role": "Class 12 Student, Indore",
            "date": "2026-10-31",
            "text": "Courts treat passcodes/mental knowledge differently from physical biometrics in some countries, so even legal experts still debate it in India!"
          }
        }
      ]
    },
    {
      "id": "post_8",
      "title": "Security Deposit Withheld by Your Landlord? How to Draft a Formal Legal Notice Without a Lawyer",
      "author": "Civic Shield",
      "authorRole": "Official Editorial Desk",
      "category": "Tenant & Housing",
      "date": "2026-10-08",
      "imageUrl": "/images/covers/cover_post_8.svg",
      "views": 205,
      "likes": 21,
      "shares": 8,
      "bookmarks": 12,
      "tags": [
        "Security Deposit",
        "Model Tenancy",
        "Legal Notice",
        "Rent Agreement"
      ],
      "content": "When families or college students shift rented flats, disagreements over security deposit deductions for painting or cleaning are super common. Before assuming you have to drop the matter or spend heavily on fees right away, know that anyone can send a polite, structured written Demand Notice themselves via email or Speed Post AD.\n\nFive things to keep handy: (1) Dates of lease start, notice period, and key handover, (2) Exact deposit amount and bank/UPI transfer reference, (3) Timestamped move-in and move-out walkthrough photos, (4) A reasonable repayment window (for example, 15 days) referencing the rental agreement clause, and (5) Mention that unresolved disputes can be taken to the Rent Authority or appropriate civil forum.\n\nEven if you never send a notice, recording a quick walkthrough video on move-in day prevents most misunderstandings later.",
      "comments": [
        {
          "id": "cm_8_1",
          "author": "Mayank Srivastava",
          "location": "Prayagraj, UP",
          "role": "Bank Clerk",
          "date": "2026-10-10",
          "likes": 6,
          "text": "The move-in walkthrough video tip is so obvious in hindsight, yet nobody actually remembers to do it when unloading boxes."
        },
        {
          "id": "cm_8_2",
          "author": "Bharti Sawant",
          "location": "Thane, Maharashtra",
          "role": "HR Executive",
          "date": "2026-10-12",
          "likes": 3,
          "text": "Good overview. In Maharashtra Leave & License agreements are mostly online now, which helps keep clauses clear from day one."
        },
        {
          "id": "cm_8_3",
          "author": "Prakash Sundaram",
          "location": "Madurai, Tamil Nadu",
          "role": "Sales Rep",
          "date": "2026-10-15",
          "likes": 2,
          "text": "Saving the notice format in the Vault just to understand what a basic demand letter even looks like. Never seen one before."
        }
      ]
    },
    {
      "id": "post_7",
      "title": "Fighting Unfair E-Commerce Refunds & Hidden Service Charges via e-Daakhil (Party-in-Person)",
      "author": "Civic Shield",
      "authorRole": "Official Editorial Desk",
      "category": "Consumer Rights",
      "date": "2026-09-21",
      "imageUrl": "/images/covers/cover_post_7.svg",
      "views": 165,
      "likes": 15,
      "shares": 5,
      "bookmarks": 8,
      "tags": [
        "Consumer Protection Act",
        "e-Daakhil",
        "NCH 1915",
        "Party-in-Person"
      ],
      "content": "Most people give up on defective products or delayed refunds after weeks of repetitive support emails. Under the Consumer Protection Act, 2019, consumers can represent themselves without hiring a lawyer—and for claims up to ₹5 lakh, the District Consumer Commission filing fee is ₹0.\n\nA sensible first step before formal filing is the National Consumer Helpline (1915 or consumerhelpline.gov.in), which assigns a grievance token and routes the complaint to the company. If that doesn't resolve the issue, you can compile a short chronological timeline—invoice, payment proof, screenshots, and grievance number—into indexed PDFs for online consumer commission portals (e-Daakhil / e-Jagriti depending on your state).",
      "comments": [
        {
          "id": "cm_7_1",
          "author": "Kajal Verma",
          "location": "Dehradun, Uttarakhand",
          "role": "Bakery Owner",
          "date": "2026-09-23",
          "likes": 4,
          "text": "Honestly didn't know the fee is zero for claims under ₹5 lakh. Always thought consumer court was super expensive."
        },
        {
          "id": "cm_7_2",
          "author": "Subhash Naik",
          "location": "Karwar, Karnataka",
          "role": "Retired Clerk",
          "date": "2026-09-25",
          "likes": 3,
          "text": "Good to know 1915 exists as a first step before going to any commission. Will keep the number written in my diary."
        },
        {
          "id": "cm_7_3",
          "author": "Devika Pillai",
          "location": "Kollam, Kerala",
          "role": "Nursing Student",
          "date": "2026-09-28",
          "likes": 2,
          "text": "Maybe add a quick note comparing NCH 1915 vs e-Jagriti since some states switched websites recently."
        }
      ]
    },
    {
      "id": "post_6",
      "title": "Nighttime Checks, Sunset Arrest Rules & Women's Safety Protections Every Family Should Know",
      "author": "Civic Shield",
      "authorRole": "Official Editorial Desk",
      "category": "Women's Safety",
      "date": "2026-09-04",
      "imageUrl": "/images/covers/cover_post_6.svg",
      "views": 185,
      "likes": 18,
      "shares": 7,
      "bookmarks": 10,
      "tags": [
        "Section 43 BNSS",
        "Arrest Rights",
        "Women Safety",
        "Free Legal Aid"
      ],
      "content": "Families with students or working relatives in new cities often benefit from knowing a few basic statutory rules. Under Section 43(5) of BNSS (formerly Section 46(4) CrPC), no woman shall be arrested after sunset and before sunrise except in exceptional circumstances, and only with prior permission from a Judicial Magistrate First Class and in the presence of a female police officer.\n\nUnder Section 179 BNSS (formerly Section 160 CrPC), women—as well as males under 15, seniors above 65, and persons with physical or mental disability—cannot be called to a police station solely as witnesses; their statement must be recorded at their residence.\n\nUseful national numbers to keep saved: 112 (Emergency Response) and 181 (Women Helpline).",
      "comments": [
        {
          "id": "cm_6_1",
          "author": "Sunita Chauhan",
          "location": "Shimla, Himachal Pradesh",
          "role": "Homemaker",
          "date": "2026-09-06",
          "likes": 5,
          "text": "The rule about seniors above 65 not having to visit a police station as witnesses was completely new to me. Thanks for writing it plainly."
        },
        {
          "id": "cm_6_2",
          "author": "Mitali Ghosh",
          "location": "Durgapur, West Bengal",
          "role": "Lab Assistant",
          "date": "2026-09-08",
          "likes": 4,
          "text": "Saved 181 and 112 in my phone favourites. Always good to double check those numbers."
        },
        {
          "id": "cm_6_3",
          "author": "Sarita Kumari",
          "location": "Ranchi, Jharkhand",
          "role": "Hostel Warden",
          "date": "2026-09-11",
          "likes": 3,
          "text": "Respectful and easy to read. Would be helpful as a simple Hindi one-pager too someday."
        }
      ]
    },
    {
      "id": "post_5",
      "title": "How to Challenge a Wrongful CCTV Speed or Red-Light e-Challan in Lok Adalat",
      "author": "Civic Shield",
      "authorRole": "Official Editorial Desk",
      "category": "Roadside Rights",
      "date": "2026-08-19",
      "imageUrl": "/images/covers/cover_post_5.svg",
      "views": 150,
      "likes": 13,
      "shares": 4,
      "bookmarks": 7,
      "tags": [
        "Lok Adalat",
        "e-Challan",
        "Parivahan",
        "Virtual Court"
      ],
      "content": "Automated ANPR traffic cameras are helpful overall, though they occasionally misread blurry number plates or flag vehicles incorrectly. If an e-challan looks wrong, you do not have to pay it blindly.\n\nStart by checking the photograph on echallan.parivahan.gov.in to verify the time, place, and number plate. You can submit an online grievance with clear evidence on the Parivahan portal. If a challan still moves to Virtual Court, citizens can choose to contest it or register for a token at the quarterly National Lok Adalat, bringing printed RC, DL, insurance, and mismatch proof.",
      "comments": [
        {
          "id": "cm_5_1",
          "author": "Yogesh Panchal",
          "location": "Vadodara, Gujarat",
          "role": "Electrician",
          "date": "2026-08-21",
          "likes": 3,
          "text": "Good to know you can actually look up the camera photo online first. I didn't know Parivahan shows the image."
        },
        {
          "id": "cm_5_2",
          "author": "Chandan Das",
          "location": "Cuttack, Odisha",
          "role": "Delivery Driver",
          "date": "2026-08-24",
          "likes": 4,
          "text": "My friend had to wait half a day in Lok Adalat once for a genuine error, so yeah—carry water and go early if you ever book a token!"
        },
        {
          "id": "cm_5_3",
          "author": "Hema Sharma",
          "location": "Agra, UP",
          "role": "Librarian",
          "date": "2026-08-27",
          "likes": 2,
          "text": "Short and clear, no exaggerated promises. Liked reading this."
        }
      ]
    },
    {
      "id": "post_4",
      "title": "UPI Scam & Cyber Fraud First-Response Guide: Helpline 1930 & Bank Lien Holds",
      "author": "Civic Shield",
      "authorRole": "Official Editorial Desk",
      "category": "Digital Privacy",
      "date": "2026-07-31",
      "imageUrl": "/images/covers/cover_post_4.svg",
      "views": 255,
      "likes": 27,
      "shares": 11,
      "bookmarks": 14,
      "tags": [
        "1930 Helpline",
        "UPI Scam",
        "Cyber Crime Portal",
        "Bank Liability"
      ],
      "content": "Fake QR codes, spoofed delivery links, and online resale scams keep catching families off guard. If money is ever transferred fraudulently, acting quickly gives the Indian Cyber Crime Coordination Centre (1930 helpline) the best chance to alert banks before funds move further.\n\nThe official four-step sequence (also summarized in our Smartphone Privacy & Device Seizure Protocol PDF inside the Evidence Vault):\n1. Call 1930 right away AND lodge a complaint at cybercrime.gov.in with the exact UTR number, timestamp, beneficiary ID, and screenshots.\n2. Report the unauthorized transaction to your bank app/branch promptly and keep the reference number.\n3. Save the NCRP acknowledgement number so the bank and cyber cell can track the complaint.\n4. Keep chat exports and call logs—do not delete messages out of frustration.\n\nSharing the number 1930 with grandparents and neighbours ahead of time is one of the simplest precautions any family can take.",
      "comments": [
        {
          "id": "cm_4_1",
          "author": "Balaji Venkatesh",
          "location": "Salem, Tamil Nadu",
          "role": "Textile Worker",
          "date": "2026-08-02",
          "likes": 6,
          "verified": true,
          "text": "Literally told my dad about 1930 after reading this article on a Sunday afternoon. He only knew about going to the bank branch next day.",
          "reply": {
            "author": "Ketan Parekh",
            "role": "Retired Banker, Surat",
            "date": "2026-08-03",
            "text": "Smart move, Balaji. Calling 1930 AND reporting to the bank's fraud desk separately are both important steps."
          }
        },
        {
          "id": "cm_4_2",
          "author": "Neha Agarwal",
          "location": "Udaipur, Rajasthan",
          "role": "Pharmacist",
          "date": "2026-08-05",
          "likes": 4,
          "text": "Also remind elders that UPI PIN is only needed to SEND money, never to receive a refund."
        },
        {
          "id": "cm_4_3",
          "author": "Imran Siddiqui",
          "location": "Bhopal, MP",
          "role": "Computer Technician",
          "date": "2026-08-08",
          "likes": 3,
          "text": "Nice clean checklist. Keeping the UTR number handy is the thing most people miss when panicked."
        }
      ]
    },
    {
      "id": "post_3",
      "title": "What We Learned Talking With 80+ Classmates, Teachers & Neighbours Over Two Years",
      "author": "Civic Shield",
      "authorRole": "Official Editorial Desk",
      "category": "Community Clinics",
      "date": "2026-07-12",
      "imageUrl": "/images/covers/cover_post_3.svg",
      "views": 115,
      "likes": 11,
      "shares": 3,
      "bookmarks": 5,
      "tags": [
        "Student Project",
        "Legal Literacy",
        "School Notes",
        "Feedback"
      ],
      "content": "When we started Civic Shield as a school project two years ago, we mostly wanted to organize confusing everyday rules—like DigiLocker, RTI basics, and emergency helplines—in one place we could actually understand ourselves.\n\nOver time, we chatted informally with around 80 classmates, teachers, parents, and neighbours. Almost everyone said the same thing: they weren't trying to argue with anyone; they just didn't know basic procedures or official helpline numbers until something confusing came up.\n\nPeople also gave us honest feedback: some of the legal terms still feel dense, and short Hindi or regional-language summaries would be way more useful for grandparents. We're keeping this updated slowly alongside school exams and appreciate every small correction readers send in.",
      "comments": [
        {
          "id": "cm_3_1",
          "author": "Aryan Bhat",
          "location": "Srinagar, J&K",
          "role": "Class 11 Student",
          "date": "2026-07-14",
          "likes": 4,
          "text": "Pretty cool school project honestly. Most civics assignments just end up as a forgotten PowerPoint."
        },
        {
          "id": "cm_3_2",
          "author": "Reema Dutta",
          "location": "Guwahati, Assam",
          "role": "English Teacher",
          "date": "2026-07-16",
          "likes": 3,
          "text": "Love the honest tone—no overclaiming. Keep focusing on plain language and citing official government portals."
        },
        {
          "id": "cm_3_3",
          "author": "Suhas Patil",
          "location": "Kolhapur, Maharashtra",
          "role": "Mechanical Student",
          "date": "2026-07-19",
          "likes": 2,
          "text": "Hope you guys keep updating it during 11th and 12th too. A Marathi quick summary would be great whenever you get free time."
        }
      ]
    },
    {
      "id": "post_2",
      "title": "Representing Yourself in Consumer & Municipal Disputes (Party-in-Person / Pro-Se Basics)",
      "author": "Civic Shield",
      "authorRole": "Official Editorial Desk",
      "category": "Pro-Se Filing",
      "date": "2026-06-05",
      "imageUrl": "/images/covers/cover_post_2.svg",
      "views": 125,
      "likes": 12,
      "shares": 4,
      "bookmarks": 6,
      "tags": [
        "Party-in-Person",
        "Pro-Se",
        "Consumer Court",
        "Templates"
      ],
      "content": "Many people assume you are always required to hire a lawyer even for small consumer or municipal billing disputes. In India, citizens generally have the option to appear as a self-represented litigant (Party-in-Person / Pro-Se) in consumer commissions and several basic forums.\n\nOf course, complex cases always deserve qualified legal counsel—this guide simply explains what basic filing layouts look like (cause title, chronological facts, exhibit index, and verification affidavit) so anyone curious can understand how registries organize paperwork.",
      "comments": [
        {
          "id": "cm_2_1",
          "author": "Mohanlal Soni",
          "location": "Ajmer, Rajasthan",
          "role": "Retired Postmaster",
          "date": "2026-06-08",
          "likes": 3,
          "text": "Good disclaimer that serious matters still need a proper lawyer. Very sensible."
        },
        {
          "id": "cm_2_2",
          "author": "Priya Hegde",
          "location": "Shivamogga, Karnataka",
          "role": "Boutique Manager",
          "date": "2026-06-11",
          "likes": 2,
          "text": "Never knew what a 'cause title' or 'exhibit index' meant until skimming the PDF layout. Learned something new today."
        },
        {
          "id": "cm_2_3",
          "author": "Anil Kumar Jha",
          "location": "Darbhanga, Bihar",
          "role": "Clerk",
          "date": "2026-06-15",
          "likes": 2,
          "text": "Straightforward reading. Some legal words like affidavit still need a tiny one-line definition for beginners."
        }
      ]
    },
    {
      "id": "post_1",
      "title": "How to Safely Handle Roadside Traffic Inspections & Keep Your Ignition Keys",
      "author": "Civic Shield",
      "authorRole": "Official Editorial Desk",
      "category": "Roadside Rights",
      "date": "2026-05-18",
      "imageUrl": "/images/covers/cover_post_1.svg",
      "views": 120,
      "likes": 14,
      "shares": 5,
      "bookmarks": 7,
      "tags": [
        "Traffic Check",
        "Ignition Key",
        "Motor Vehicles Act",
        "De-escalation"
      ],
      "content": "Roadside checks can make anyone nervous, even when every document is valid. The basics are straightforward: pull over safely, switch off the engine yourself, stay polite, and keep verified documents ready inside DigiLocker or mParivahan.\n\nUnder the Motor Vehicles Act and official traffic police circulars clarified through RTI replies, officers are not permitted to forcefully pull out ignition keys or deflate tyres once a vehicle has stopped safely. Calmly asking 'Good evening Sir, how may I help?' keeps the conversation respectful for both sides.",
      "comments": [
        {
          "id": "cm_1_1",
          "author": "Ritesh Kamble",
          "location": "Solapur, Maharashtra",
          "role": "Auto Mechanic",
          "date": "2026-05-20",
          "likes": 5,
          "verified": true,
          "text": "Honestly just switching off the bike yourself and staying polite saves a lot of awkward tension at nakabandis."
        },
        {
          "id": "cm_1_2",
          "author": "Shilpa Menon",
          "location": "Kozhikode, Kerala",
          "role": "Freelance Writer",
          "date": "2026-05-23",
          "likes": 3,
          "text": "Clicked on this out of curiosity from a friend's story. Liked that it talks about staying calm rather than starting arguments."
        },
        {
          "id": "cm_1_3",
          "author": "Harish Rawat",
          "location": "Haldwani, Uttarakhand",
          "role": "Hotel Supervisor",
          "date": "2026-05-27",
          "likes": 2,
          "text": "Clear and grounded. Good little reference page for new drivers."
        }
      ]
    }
  ],
  "evidence": [
    {
      "fileSize": "11 KB",
      "uploadedAt": "2026-12-10",
      "title": "Citizen Roadside Rights Pocket Guide",
      "type": "pdf",
      "fileUrl": "/downloads/Roadside_Rights_Pocket_Card.pdf",
      "id": "ev_1",
      "description": "Print-ready A4 pocket guide covering DigiLocker & mParivahan validity (Rule 139 CMVR), officer ID rules, rank limits, e-challan receipts, emergency helplines (112/181/1930), and polite word-for-word scripts.",
      "verifiedBy": "Adv. Siddharth Menon • Civic Shield Legal Desk",
      "fileName": "Roadside_Rights_Pocket_Card.pdf",
      "status": "approved"
    },
    {
      "description": "Structured Indian court paper formatting kit including Cover/Cause Title, Index, Synopsis, List of Dates, ready-to-fill Verification Affidavit template, and first-hearing courtroom etiquette.",
      "uploadedAt": "2026-12-08",
      "fileSize": "9 KB",
      "fileName": "ProSe_Filing_Template_Pack.pdf",
      "id": "ev_2",
      "verifiedBy": "Adv. Rajeshwar Rao • Procedural Desk",
      "type": "pdf",
      "title": "Party-in-Person (Pro-Se) Filing Template Pack",
      "fileUrl": "/downloads/ProSe_Filing_Template_Pack.pdf",
      "status": "approved"
    },
    {
      "fileUrl": "/downloads/RTI_Master_Kit_2026.pdf",
      "title": "Right to Information (RTI) Master Filing Kit 2026",
      "type": "pdf",
      "uploadedAt": "2026-12-12",
      "fileName": "RTI_Master_Kit_2026.pdf",
      "description": "Complete 4-step RTI guide with ready-to-fill Section 6(1) application draft, Section 19(1) First Appeal template, fee rules (₹10 IPO / BPL exemption), Section 7(6) free-copy rule, and Section 20 penalty chart.",
      "verifiedBy": "Prof. Arvind Subramanian • Transparency Wing",
      "fileSize": "12 KB",
      "id": "ev_3",
      "status": "approved"
    },
    {
      "id": "ev_4",
      "title": "Zero FIR, e-FIR & Arrest Safeguards Handbook",
      "description": "Practical BNSS 2024 & CrPC reference covering Zero FIR registration, mandatory 24-hour Magistrate rule, Arnesh Kumar notice checklist, women's sunset-to-sunrise protection, and a fill-in-the-blank Zero FIR template.",
      "type": "pdf",
      "fileName": "Zero_FIR_And_Arrest_Safeguards_Guide.pdf",
      "fileUrl": "/downloads/Zero_FIR_And_Arrest_Safeguards_Guide.pdf",
      "fileSize": "10 KB",
      "uploadedAt": "2026-12-04",
      "verifiedBy": "Adv. Kavita Deshmukh • Criminal Procedure Desk",
      "status": "approved"
    },
    {
      "id": "ev_5",
      "title": "Smartphone Privacy & Device Seizure Protocol",
      "description": "Constitutional privacy handbook (Article 21, Article 20(3), K.S. Puttaswamy) with polite refusal scripts, mandatory IMEI/hash Seizure Memo (Panchnama) checklist, and golden-hour 1930 cyber fraud steps.",
      "type": "pdf",
      "fileName": "Digital_Privacy_And_Device_Seizure_Protocol.pdf",
      "fileUrl": "/downloads/Digital_Privacy_And_Device_Seizure_Protocol.pdf",
      "fileSize": "8 KB",
      "uploadedAt": "2026-11-28",
      "verifiedBy": "Dr. Shreya Nair • Digital Rights Cell",
      "status": "approved"
    },
    {
      "id": "ev_6",
      "title": "Security Deposit & Consumer Notice Template Pack",
      "description": "Self-drafted legal notice for recovering unpaid rental security deposits plus a Consumer Protection Act 2019 grievance notice and NCH 1915 / e-Daakhil filing checklist.",
      "type": "pdf",
      "fileName": "Tenant_And_Consumer_Rights_Notice_Pack.pdf",
      "fileUrl": "/downloads/Tenant_And_Consumer_Rights_Notice_Pack.pdf",
      "fileSize": "8 KB",
      "uploadedAt": "2026-11-20",
      "verifiedBy": "Adv. Deepika Bansal • Housing & Consumer Clinic",
      "status": "approved"
    },
    {
      "id": "ev_7",
      "title": "Rule 139 CMVR & DigiLocker Reference Sheet",
      "description": "Concise reference summary for verifying DL, RC, Insurance, and PUC digitally via DigiLocker / mParivahan and resolving wrongful traffic challans through Virtual Court or National Lok Adalat.",
      "type": "pdf",
      "fileName": "MVA_Rule139_Compliance_Summary.pdf",
      "fileUrl": "/downloads/MVA_Rule139_Compliance_Summary.pdf",
      "fileSize": "6 KB",
      "uploadedAt": "2026-11-15",
      "verifiedBy": "Adv. Meera Kulkarni • Civic Shield Editorial",
      "status": "approved"
    },
    {
      "id": "ev_8",
      "title": "Ward 14 Municipal RTI Audit Ledger (Excel/CSV)",
      "description": "Editable spreadsheet tracker modeled on a real municipal road & water RTI audit. Log filing dates, Speed Post tracking numbers, 30-day statutory deadlines, First Appeals, and Section 20 penalty exposure.",
      "type": "spreadsheet",
      "fileName": "Ward_14_Municipal_RTI_Audit_Ledger.csv",
      "fileUrl": "/downloads/Ward_14_Municipal_RTI_Audit_Ledger.csv",
      "fileSize": "1 KB",
      "uploadedAt": "2026-11-10",
      "verifiedBy": "Anurag Tiwari • Municipal Audit Volunteers",
      "status": "approved"
    },
    {
      "id": "ev_9",
      "title": "Pro-Se & RTI Filing Checklist Tracker (Excel/CSV)",
      "description": "Downloadable spreadsheet checklist guiding citizens step by step from gathering chronological evidence and sending Speed Post notices to filing affidavits and attending first hearings.",
      "type": "spreadsheet",
      "fileName": "ProSe_Filing_Checklist.csv",
      "fileUrl": "/downloads/ProSe_Filing_Checklist.csv",
      "fileSize": "1 KB",
      "uploadedAt": "2026-11-02",
      "verifiedBy": "Adv. Farhan Qureshi • Citizen Clinics",
      "status": "approved"
    }
  ],
  "questions": [
    {
      "answer": "No. Under Article 20(3) of the Constitution and the landmark Puttaswamy privacy judgment, your digital device is protected against arbitrary searches. An officer cannot force you to unlock your phone, reveal passwords, or browse through chats without a specific judicial search warrant or formal FIR seizure memo under Section 102 CrPC / Section 107 BNSS.",
      "timestamp": "10:30 AM 2026-06-12",
      "answered": true,
      "text": "Can an officer seize my smartphone during a regular vehicle inspection?",
      "isPublic": true,
      "repliedBy": "AI Legal Advocate (Civic Shield)",
      "id": "q_1"
    },
    {
      "repliedBy": "AI Legal Advocate (Civic Shield)",
      "isPublic": true,
      "answered": true,
      "text": "What should I do if a police officer refuses to register a formal crime complaint?",
      "timestamp": "02:15 PM 2026-06-15",
      "answer": "Under mandatory incident reporting directives, registration of a formal crime complaint is mandatory for serious offenses. If an officer refuses, you can: (1) Submit a formal written complaint to the supervisory Police Chief or Department Inspector by certified mail, or (2) File a formal petition directly before the local judicial Magistrate or court clerk.",
      "id": "q_2"
    }
  ],
  "subscribers": [
    {
      "id": "sub_1",
      "subscribedAt": "2026-05-01 09:00:00",
      "email": "thecivicshield@gmail.com"
    }
  ],
  "socialFeed": [
    {
      "id": "sf_6",
      "platform": "instagram",
      "username": "Civic Shield",
      "handle": "@civic__shield",
      "timestamp": "4 days ago",
      "likes": 64,
      "shares": 11,
      "comments": 7,
      "imageUrl": "/images/covers/cover_post_12.svg",
      "content": "Quick weekend reminder: DigiLocker & mParivahan documents opened LIVE inside the official app carry legal weight under Rule 139 CMVR. Plain gallery screenshots aren't the same! 🚗 #CivicShield #LegalLiteracy"
    },
    {
      "id": "sf_5",
      "platform": "twitter",
      "username": "Civic Shield",
      "handle": "@TheCivicShield",
      "timestamp": "2 weeks ago",
      "likes": 28,
      "shares": 6,
      "comments": 3,
      "content": "Two years since we put this little 10th-grade civics project online—grateful to everyone who dropped in out of curiosity, spotted typos, or sent honest feedback on making the PDFs simpler. #StudentProject #CivicShield"
    },
    {
      "id": "sf_4",
      "platform": "instagram",
      "username": "Civic Shield",
      "handle": "@civic__shield",
      "timestamp": "1 month ago",
      "likes": 52,
      "shares": 9,
      "comments": 5,
      "imageUrl": "/images/covers/cover_post_10.svg",
      "content": "Quick RTI tip we learned while making our Form A PDF: skip 'Why isn't this fixed?' and ask for specific existing records (dates, work orders, copies). Check the Vault for the plain printable sheet! 📄"
    },
    {
      "id": "sf_3",
      "platform": "twitter",
      "username": "Civic Shield",
      "handle": "@TheCivicShield",
      "timestamp": "2 months ago",
      "likes": 19,
      "shares": 4,
      "comments": 2,
      "content": "Simple reminder to tell parents & grandparents before they ever need it: India's cyber fraud reporting helpline is 1930 (and cybercrime.gov.in). Always keep UTR numbers handy. #CyberSafety"
    },
    {
      "id": "sf_2",
      "platform": "linkedin",
      "username": "Civic Shield Project",
      "handle": "linkedin.com/company/civicshield",
      "timestamp": "3 months ago",
      "likes": 34,
      "shares": 5,
      "comments": 4,
      "content": "Updated all 9 printable reference PDFs and CSV checklists in our Evidence Vault with clean BNSS 2024 notes alongside older CrPC references. Feedback welcome on what terms feel too dense!"
    },
    {
      "id": "sf_1",
      "platform": "instagram",
      "username": "Civic Shield",
      "handle": "@civic__shield",
      "timestamp": "5 months ago",
      "likes": 41,
      "shares": 8,
      "comments": 3,
      "imageUrl": "/images/covers/cover_post_3.svg",
      "content": "Good habit for anyone shifting into a first hostel or rented flat: record a quick 1-minute walkthrough video on move-in day and save 112 & 181 on favourites. Small stuff adds up. #CivicLiteracy"
    }
  ],
  "newsletters": [
    {
      "badge": "Campaign Launch",
      "body": "Dear Supporters,\n\nWe are absolutely thrilled to broadcast our very first Civic Shield digital archive dispatch! Our absolute aim is to bridge the hostile communication gap between our citizens and municipal authorial forces.\n\nInside our public evidence drawer, you will find our newly compiled civilian guide to police encounters, along with court boilerplate filing indexes. Please share these with family, neighbors, and colleagues. We eliminate fear with pure knowledge.\n\nIn solidarity,\nThe Civic Shield Coordinator Team",
      "recipientCount": 1,
      "subject": "Launching the Civic Shield Legal Literacy Vault!",
      "sentAt": "2026-06-13 11:20",
      "id": "news_1"
    }
  ],
  "notificationLogs": [],
  "lastUpdated": 1797693723365,
  "impactStories": [
    {
      "id": "fb_1",
      "name": "Varun Chawla",
      "city": "Amritsar, Punjab",
      "role": "Class 12 Student",
      "category": "Roadside Stop",
      "outcomeTitle": "First time I actually understood DigiLocker properly",
      "story": "Found this through a school friend's Instagram story and clicked mainly out of curiosity. I always assumed screenshots of my dad's RC were enough, so reading the Rule 139 page made me set up the actual DigiLocker app properly before getting my own licence.",
      "helpRating": 5,
      "date": "2026-12-09",
      "lawUsed": "Rule 139 CMVR",
      "helpfulCount": 14,
      "verified": true
    },
    {
      "id": "fb_2",
      "name": "Radhika Iyer",
      "city": "Coimbatore, Tamil Nadu",
      "role": "Homemaker",
      "category": "Digital Privacy",
      "outcomeTitle": "Good reminder to save 1930 before anything happens",
      "story": "My cousin shared the website on our family WhatsApp group. I just browsed it during tea time—thankfully we haven't faced any cyber scam, though now my husband and I actually know about calling 1930 instead of waiting till the bank opens the next morning.",
      "helpRating": 4,
      "date": "2026-11-27",
      "lawUsed": "1930 Helpline Info",
      "helpfulCount": 11,
      "verified": true
    },
    {
      "id": "fb_3",
      "name": "Kunal Mehta",
      "city": "Ahmedabad, Gujarat",
      "role": "B.Tech Sophomore",
      "category": "Roadside Stop",
      "outcomeTitle": "Felt a bit less nervous during a routine check later",
      "story": "Stumbled on Civic Shield while searching Google for whether traffic police take physical licences. Skimmed a couple of posts out of curiosity. A few weeks later when I got waved down during a regular evening check, I already had mParivahan open and just spoke calmly—super smooth.",
      "helpRating": 4,
      "date": "2026-11-18",
      "lawUsed": "mParivahan / Rule 139",
      "helpfulCount": 9,
      "verified": true
    },
    {
      "id": "fb_4",
      "name": "Ashima Sen",
      "city": "Kharagpur, West Bengal",
      "role": "High School Teacher",
      "category": "Platform Feedback",
      "outcomeTitle": "Nice discussion starter for my civics period",
      "story": "Really impressive effort for a 10th-grade project kept running for two years. I pulled up a couple of the Mythbuster cards on the classroom projector just to spark discussion—students were surprisingly curious about how RTI actually works.",
      "helpRating": 5,
      "date": "2026-11-04",
      "lawUsed": "Mythbusters & RTI Basics",
      "helpfulCount": 16,
      "verified": true
    },
    {
      "id": "fb_5",
      "name": "Pravin Gaikwad",
      "city": "Nashik, Maharashtra",
      "role": "Office Admin",
      "category": "RTI Victory",
      "outcomeTitle": "Drafted a cleaner RTI query about our lane streetlight",
      "story": "Read the RTI guide months ago out of pure curiosity. Later when our society wanted to ask about a stalled streetlight tender, I remembered the tip to skip 'why' questions and ask for dates and work-order copies instead. We just mailed it last week and are waiting on a response.",
      "helpRating": 4,
      "date": "2026-10-21",
      "lawUsed": "RTI Act Sec 6(1) Info",
      "helpfulCount": 8,
      "verified": true
    },
    {
      "id": "fb_6",
      "name": "Smita Kulkarni",
      "city": "Hubballi, Karnataka",
      "role": "Parent",
      "category": "Women's Safety",
      "outcomeTitle": "Useful helpline sheet to save before college hostel move",
      "story": "I don't think any website replaces common sense or family support, though reading the helpline numbers (112, 181) and BNSS basics before my daughter moved away for college gave us a good starting checklist to talk through together.",
      "helpRating": 4,
      "date": "2026-10-08",
      "lawUsed": "BNSS Basics & 181 Helpline",
      "helpfulCount": 10,
      "verified": true
    },
    {
      "id": "fb_7",
      "name": "Taranjot Singh",
      "city": "Ludhiana, Punjab",
      "role": "Mechanic",
      "category": "Platform Feedback",
      "outcomeTitle": "Good try, though some legal words still feel heavy",
      "story": "Nice project overall for school students. Honest feedback though: a couple of paragraphs still use big English words like 'cognizable' and 'self-incrimination'. Short Punjabi or Hindi bullet cards would be much easier for folks in my workshop to read.",
      "helpRating": 3,
      "date": "2026-09-24",
      "lawUsed": "Site Feedback",
      "helpfulCount": 13,
      "verified": true
    },
    {
      "id": "fb_8",
      "name": "Bhavesh Rathod",
      "city": "Bhavnagar, Gujarat",
      "role": "Small Shopkeeper",
      "category": "Consumer Dispute",
      "outcomeTitle": "Learned NCH 1915 existed, though I settled locally",
      "story": "Looked up how consumer complaints work while waiting on a delayed grinder refund. Ended up sorting it out politely with the distributor after a couple of phone calls—never had to file anything—just felt better knowing what the official helpline was.",
      "helpRating": 4,
      "date": "2026-09-10",
      "lawUsed": "NCH 1915 Awareness",
      "helpfulCount": 7,
      "verified": true
    },
    {
      "id": "fb_9",
      "name": "Geeta Tiwari",
      "city": "Gwalior, MP",
      "role": "Retired Teacher",
      "category": "Women's Safety",
      "outcomeTitle": "Grandson showed me the senior-citizen witness rule",
      "story": "My grandson opened this page on my tablet to show me the cyber scam tips, and I ended up noticing the part about seniors over 65 not having to visit a police station solely as witnesses. Glad young students are curious about civic rules.",
      "helpRating": 5,
      "date": "2026-08-26",
      "lawUsed": "Sec 179 BNSS Awareness",
      "helpfulCount": 12,
      "verified": true
    },
    {
      "id": "fb_10",
      "name": "Zoya Khan",
      "city": "Aligarh, UP",
      "role": "Law Aspirant",
      "category": "Platform Feedback",
      "outcomeTitle": "Liked the calm tone compared to noisy social media reels",
      "story": "Found @civic__shield scrolling Instagram and checked out the website out of curiosity. A lot of law pages online try to sound dramatic or angry—I appreciate that this one sticks to basic textbook procedure and tells people to stay polite.",
      "helpRating": 5,
      "date": "2026-08-11",
      "lawUsed": "Editorial Feedback",
      "helpfulCount": 15,
      "verified": true
    },
    {
      "id": "fb_11",
      "name": "Srinivas Murthy",
      "city": "Vijayawada, Andhra Pradesh",
      "role": "Clerk",
      "category": "Tenant Rights",
      "outcomeTitle": "Reminded me to take move-in photos before shifting flats",
      "story": "Skimmed the tenant notice article out of curiosity before moving to a new rented place. Didn't need any legal notice at all, just made sure to click clear photos of the walls and meter reading on day one like the post suggested.",
      "helpRating": 4,
      "date": "2026-07-24",
      "lawUsed": "Move-in Checklist Tip",
      "helpfulCount": 6,
      "verified": true
    },
    {
      "id": "fb_12",
      "name": "Nandita Biswas",
      "city": "Asansol, West Bengal",
      "role": "College Fresher",
      "category": "Digital Privacy",
      "outcomeTitle": "Cleared up a viral rumour floating around our hostel group",
      "story": "People in our college group kept forwarding scary WhatsApp messages about phone searches. I read the Puttaswamy explainer out of curiosity just to check what was actually true versus rumour. Still a few terms I had to Google, overall pretty clear.",
      "helpRating": 4,
      "date": "2026-07-06",
      "lawUsed": "Article 21 / Puttaswamy",
      "helpfulCount": 9,
      "verified": true
    }
  ]
};
