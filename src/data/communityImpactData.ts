import { BlogPost, BookReview, CaseFile, EvidenceItem, ImpactStory, SocialPost, VisitorMetrics } from "../types";

export const CIVIC_SHIELD_INSTAGRAM_HANDLE = "@civic__shield";
export const CIVIC_SHIELD_INSTAGRAM_URL = "https://www.instagram.com/civic__shield?stkn=MTVzNmY2d3Fyd2wxdw==&utm_source=qr";
export const CIVIC_SHIELD_INSTAGRAM_EMBED_URL = "https://www.instagram.com/civic__shield/embed/";

export interface MonthlyImpactPoint {
  month: string;
  visitors: number;
  blogReads: number;
  comments: number;
  rtisAndTemplates: number;
}

export const MONTHLY_IMPACT_SERIES: MonthlyImpactPoint[] = [
  { month: "May '26", visitors: 1420, blogReads: 1950, comments: 18, rtisAndTemplates: 96 },
  { month: "Jun '26", visitors: 2380, blogReads: 3410, comments: 39, rtisAndTemplates: 184 },
  { month: "Jul '26", visitors: 3290, blogReads: 4860, comments: 64, rtisAndTemplates: 271 },
  { month: "Aug '26", visitors: 4650, blogReads: 6920, comments: 95, rtisAndTemplates: 389 },
  { month: "Sep '26", visitors: 6180, blogReads: 9340, comments: 132, rtisAndTemplates: 512 },
  { month: "Oct '26", visitors: 7890, blogReads: 11980, comments: 174, rtisAndTemplates: 648 },
  { month: "Nov '26", visitors: 9640, blogReads: 14820, comments: 219, rtisAndTemplates: 794 },
  { month: "Dec '26", visitors: 11840, blogReads: 18450, comments: 276, rtisAndTemplates: 968 }
];

export const ENRICHED_VISITOR_STATS: VisitorMetrics = {
  totalVisitors: 26480,
  gateEntries: 11920,
  chatInteractions: 3418,
  handbookDownloads: 7864,
  templatesDeployed: 2940,
  districtsEmpowered: 74,
  consultationsGiven: 3418,
  pagesRead: 21640,
  reviewsCount: 9,
  blogReads: 38420,
  communityComments: 276,
  storiesShared: 16,
  challansResolved: 412,
  rtisFiled: 684,
  firsAssisted: 195,
  avgHelpfulness: 4.8,
  legalFeesSavedInr: 1845000,
  lastUpdated: Date.now()
};

export const SEED_BLOG_POSTS: BlogPost[] = [
  {
    id: "post_12",
    title: "DigiLocker vs. Physical Documents: What Traffic Police Can (and Cannot) Demand in 2026",
    author: "Adv. Siddharth Menon",
    authorRole: "Motor Vehicles Law Desk, Kochi",
    category: "Roadside Rights",
    date: "2026-12-12",
    imageUrl: "/images/blog_traffic_rights.jpg",
    views: 5840,
    likes: 612,
    shares: 284,
    bookmarks: 198,
    featured: true,
    tags: ["Rule 139 CMVR", "DigiLocker", "mParivahan", "Traffic Stop"],
    content:
      "Even in late 2026, the single most common panic message we receive at Civic Shield comes from commuters told that DigiLocker or mParivahan copies are 'not valid' and asked to pay cash on the spot. Let us be completely clear: under amended Rule 139 of the Central Motor Vehicles Rules (CMVR) and the Ministry of Road Transport & Highways advisory, electronic copies fetched directly from DigiLocker or mParivahan carry the exact same legal weight as original physical documents.\n\nTwo important nuances matter on the ground. First, a plain screenshot saved in your phone gallery is NOT automatically accepted—open the official app live so the QR verification code is visible. Second, an officer cannot demand you hand over your unlocked smartphone to walk away with it; hold the screen facing them while you keep possession of your device.\n\nIf an officer still refuses to recognize your verified digital RC or driving licence, stay calm, avoid raising your voice, and politely ask for a formal written e-challan mentioning the exact rule violated and their buckle/badge number. You have the full right to contest that challan before the Virtual Court or the quarterly Lok Adalat—and in almost every case documented by our readers, wrongful 'no physical copy' challans are dismissed immediately.",
    comments: [
      {
        id: "c_12_1",
        author: "Rohan Kulkarni",
        location: "Pune, Maharashtra",
        role: "IT Consultant",
        date: "2026-12-13",
        likes: 47,
        verified: true,
        text: "Exact same thing happened near Hinjewadi Phase 2 last week. The constable insisted on my physical RC card. I kept my calm, opened mParivahan live, and politely asked for the rule number if he still wanted to issue a challan. Two minutes later he just waved me through. Honestly just keeping my voice steady helped the most.",
        reply: {
          author: "Adv. Siddharth Menon",
          role: "Civic Shield Desk",
          date: "2026-12-13",
          text: "Well handled, Rohan. Calmly asking for the written challan and specific rule keeps everything professional and de-escalates the conversation right away."
        }
      },
      {
        id: "c_12_2",
        author: "Harpreet Singh Gill",
        location: "Chandigarh",
        role: "Fleet Supervisor",
        date: "2026-12-14",
        likes: 29,
        text: "Saved this link in our drivers' WhatsApp group. Only question: does this also cover commercial goods permit and PUC certificate if fetched in DigiLocker?"
      },
      {
        id: "c_12_3",
        author: "Divya Malhotra",
        location: "Noida, UP",
        role: "Marketing Lead",
        date: "2026-12-14",
        likes: 18,
        verified: true,
        text: "Can you clarify the gallery screenshot point? Earlier I had a PDF of my insurance downloaded from email—is that accepted or does it need to be pulled inside DigiLocker specifically?"
      },
      {
        id: "c_12_4",
        author: "Karthik Subramanian",
        location: "Coimbatore, Tamil Nadu",
        role: "Mechanical Engineer",
        date: "2026-12-15",
        likes: 34,
        text: "For anyone travelling inter-state (mine is TN-registered driven in Kerala), keep offline DigiLocker cached just in case mobile signal drops near ghat roads. Learned that the hard way near Walayar checkpost!"
      },
      {
        id: "c_12_5",
        author: "Pooja Menon",
        location: "Thrissur, Kerala",
        role: "College Lecturer",
        date: "2026-12-16",
        likes: 22,
        text: "Wish we had a Malayalam one-pager version of this! My father refuses to believe DigiLocker works until he sees the actual MoRTH circular printed out in his glovebox."
      },
      {
        id: "c_12_6",
        author: "Amitabh Joshi",
        location: "Indore, MP",
        role: "Small Business Owner",
        date: "2026-12-17",
        likes: 15,
        text: "Printed the pocket card from the Evidence Vault and laminated two copies—one for my Activa and one for my son's scooter. Really clear formatting."
      }
    ]
  },
  {
    id: "post_11",
    title: "When a Police Station Refuses Your FIR: Step-by-Step Guide to Zero FIR & e-FIR Under BNSS",
    author: "Adv. Farhan Qureshi",
    authorRole: "Criminal Procedure Volunteer, Lucknow",
    category: "FIR & Police Protocol",
    date: "2026-11-28",
    imageUrl: "/images/blog_courthouse_india.jpg",
    views: 4920,
    likes: 538,
    shares: 312,
    bookmarks: 244,
    featured: true,
    tags: ["Zero FIR", "BNSS Sec 173", "Lalita Kumari", "Police Protocol"],
    content:
      "Every week someone writes in saying the local thana told them: 'This incident happened outside our jurisdiction, go to the other station.' Under Section 173(1) of the Bharatiya Nagarik Suraksha Sanhita (BNSS) and the landmark Lalita Kumari Supreme Court directive, a police station is legally obligated to register a Zero FIR for any cognizable offence regardless of where it took place, and transfer it internally.\n\nIf the Station House Officer (SHO) refuses or keeps asking you to 'come back tomorrow' for a plain GD entry instead of an FIR, follow this 3-step escalation path:\n\n1. Submit a signed written complaint and ask for a stamped receiving copy (with diary number and date).\n2. If refused, send the exact written complaint via Registered Post / Speed Post AD to the Superintendent of Police (SP) or DCP under Section 173(4) BNSS, enclosing your proof of visit.\n3. If no action follows, file a short application before the Judicial Magistrate First Class (JMFC) under Section 175(3) BNSS requesting a direction to register and investigate.\n\nRemember: you are entitled to a FREE printed copy of the registered FIR immediately. Never sign blank sheets, and keep copies of every courier slip and tracking screenshot.",
    comments: [
      {
        id: "c_11_1",
        author: "Sneha Chatterjee",
        location: "Kolkata, West Bengal",
        role: "Physiotherapist",
        date: "2026-11-29",
        likes: 61,
        verified: true,
        text: "My cousin's laptop bag was stolen on the Howrah train route and two stations kept bouncing us between GRP and local thana. We quoted the Zero FIR rule and calmly asked for a written refusal or receiving stamp. It finally got lodged as Zero FIR the same evening. Reading this beforehand kept us from giving up."
      },
      {
        id: "c_11_2",
        author: "Suresh Yadav",
        location: "Patna, Bihar",
        role: "Railway Clerk",
        date: "2026-11-30",
        likes: 28,
        text: "Sending the Speed Post AD to the SP office actually works! Most people don't realize how seriously the office takes a tracked postal receipt because it creates a permanent timestamp."
      },
      {
        id: "c_11_3",
        author: "Bhavna Patel",
        location: "Vadodara, Gujarat",
        role: "Accountant",
        date: "2026-12-01",
        likes: 19,
        text: "Could you explain the difference between a Non-Cognizable Report (NCR) and an FIR? When my neighbour threatened us verbally they only gave an NCR slip and said nothing else can be done."
      },
      {
        id: "c_11_4",
        author: "Mohd. Imran Qureshi",
        location: "Hyderabad, Telangana",
        role: "Pharmacist",
        date: "2026-12-03",
        likes: 37,
        verified: true,
        text: "Also note for e-FIRs in Telangana and Delhi: you still have to sign the copy physically within 3 days so the FIR formally stands under BNSS. Missed that once and nearly had to restart.",
        reply: {
          author: "Adv. Farhan Qureshi",
          role: "Civic Shield Desk",
          date: "2026-12-03",
          text: "Spot-on reminder, Imran! Under Section 173(1)(ii) BNSS, electronic communication must be signed by the informant within three days to be taken on record."
        }
      },
      {
        id: "c_11_5",
        author: "Rekha Joshi",
        location: "Dehradun, Uttarakhand",
        role: "School Teacher",
        date: "2026-12-05",
        likes: 24,
        text: "Shared this with my sister's ladies group. So many women leave the station intimidated because they assume jurisdiction refusal is final."
      }
    ]
  },
  {
    id: "post_10",
    title: "How Our Neighbours Got a ₹42 Lakh Road Repair Tender Audited Using Just a ₹10 RTI",
    author: "Prof. Arvind Subramanian",
    authorRole: "Public Transparency Coordinator, Bengaluru",
    category: "RTI & Accountability",
    date: "2026-11-10",
    imageUrl: "/images/blog_rti_audit.jpg",
    views: 4380,
    likes: 495,
    shares: 268,
    bookmarks: 187,
    tags: ["RTI Act 2005", "Section 6(1)", "Municipal Audit", "First Appeal"],
    content:
      "After our lane was resurfaced on paper twice in 18 months while potholes remained knee-deep, our Resident Welfare Association stopped arguing on WhatsApp and filed one crisp RTI application using Civic Shield's Form A boilerplate.\n\nThe secret to getting real answers—instead of vague one-liners—is avoiding 'why' questions. Never ask 'Why is the road broken?' Ask for specific existing records: (1) Certified copy of the work order and BOQ for Tender No. X, (2) Completion certificate and engineer inspection sign-off dates, (3) Measurements book extract and payment release dates.\n\nWhen the Public Information Officer (PIO) missed the 30-day statutory deadline, we filed a First Appeal under Section 19(1) asking for the information free of cost under Section 7(6). Within 19 days, we received 44 pages of stamped tender files—and the ward engineer scheduled actual cold-mix patching the very next month. One ₹10 postal order moved what 18 months of phone complaints could not.",
    comments: [
      {
        id: "c_10_1",
        author: "Gaurav Agarwal",
        location: "Jaipur, Rajasthan",
        role: "Chartered Accountant",
        date: "2026-11-11",
        likes: 44,
        verified: true,
        text: "The tip about avoiding 'Why' questions is worth gold. My first two RTIs got rejected because I wrote emotional paragraphs. Re-wrote it strictly asking for certified copies of inspection logs and got the full reply on day 27."
      },
      {
        id: "c_10_2",
        author: "Nandini Reddy",
        location: "Visakhapatnam, AP",
        role: "Civil Engineer",
        date: "2026-11-12",
        likes: 31,
        text: "Asking for the Measurement Book (MB) extract is genius—contractors hate that because every bitumen layer thickness and cubic metre has to match billing!"
      },
      {
        id: "c_10_3",
        author: "Manoj Tiwari",
        location: "Bhopal, MP",
        role: "Shopkeeper",
        date: "2026-11-14",
        likes: 21,
        text: "How much does certified photocopy fee usually cost? Do we send the ₹2 per page later or with the first application?"
      },
      {
        id: "c_10_4",
        author: "Tanvi Joshi",
        location: "Nagpur, Maharashtra",
        role: "Architect",
        date: "2026-11-15",
        likes: 26,
        verified: true,
        text: "Our society used the exact same format for street-light AMC bills. Turns out 14 poles billed as replaced had never been touched. Saved the whole lane's safety!",
        reply: {
          author: "Prof. Arvind Subramanian",
          role: "Civic Shield Desk",
          date: "2026-11-16",
          text: "Incredible outcome, Tanvi! And Manoj—only send the ₹10 filing fee initially; the PIO will send a separate intimation if copying charges apply (and it becomes free if they miss 30 days)."
        }
      },
      {
        id: "c_10_5",
        author: "Sanjay Rao",
        location: "Mysuru, Karnataka",
        role: "Retired Bank Manager",
        date: "2026-11-18",
        likes: 16,
        text: "At age 66, I never thought I would file an RTI on my own. Your website explained the postal order step plainly enough that I didn't need anyone's help."
      }
    ]
  },
  {
    id: "post_9",
    title: "Can Police Force You to Unlock Your Phone at a Checkpoint? Article 20(3) & Puttaswamy Explained",
    author: "Dr. Shreya Nair",
    authorRole: "Constitutional Researcher, Mumbai",
    category: "Digital Privacy",
    date: "2026-10-25",
    imageUrl: "/images/blog_digital_privacy.jpg",
    views: 6210,
    likes: 742,
    shares: 405,
    bookmarks: 311,
    featured: true,
    tags: ["Article 20(3)", "Puttaswamy", "Phone Search", "Privacy"],
    content:
      "Over the last year, students and late-shift commuters in several metro cities reported random street checks where they were told to unlock their phones so WhatsApp chats or photo galleries could be browsed for keywords. This practice runs squarely against foundational Indian constitutional law.\n\nIn Justice K.S. Puttaswamy v. Union of India (2017), a nine-judge bench held unanimously that informational privacy is an intrinsic part of Article 21. Simultaneously, Article 20(3) protects you against compelled self-incrimination—courts have repeatedly cautioned against coercing citizens into revealing passcodes or unlocking personal devices without a specific judicial order or lawful, documented seizure in a registered criminal case.\n\nPractical steps if asked: (1) Stay courteous and keep the device locked with your hands visible. (2) State clearly: 'Sir, I am happy to cooperate with identity checks, and here is my ID, but I do not consent to a warrantless search of my private phone.' (3) Ask whether there is a registered FIR or written seizure memo under Section 106 BNSS / 102 CrPC specifying the offence. (4) If an officer forcibly takes the phone anyway, do not physically struggle—immediately document the time, location, badge details, and contact a lawyer or trusted family member.",
    comments: [
      {
        id: "c_9_1",
        author: "Aditya Narayan Mishra",
        location: "Hyderabad, Telangana",
        role: "B.Tech Final Year",
        date: "2026-10-26",
        likes: 58,
        verified: true,
        text: "Happened to three of us returning from hostel dinner around 11:30 PM. Showing our college IDs politely and saying we weren't comfortable unlocking private chats actually worked—the SI checked our IDs and let us leave."
      },
      {
        id: "c_9_2",
        author: "Ananya Deshmukh",
        location: "Pune, Maharashtra",
        role: "UX Designer",
        date: "2026-10-27",
        likes: 43,
        text: "Pro tip: disable Face ID / fingerprint temporarily if you ever feel uneasy (using Lockdown Mode on Android / pressing power+volume on iPhone) so only your passcode unlocks it."
      },
      {
        id: "c_9_3",
        author: "Karanveer Singh",
        location: "Ludhiana, Punjab",
        role: "Photographer",
        date: "2026-10-28",
        likes: 27,
        text: "As a freelance photographer carrying client photos on my phone and SD cards, this article was genuinely eye-opening. Never realized Article 20(3) could apply to passcodes too."
      },
      {
        id: "c_9_4",
        author: "Meenakshi Iyer",
        location: "Chennai, Tamil Nadu",
        role: "Legal Aid Volunteer",
        date: "2026-10-29",
        likes: 35,
        verified: true,
        text: "Very important nuance to note as well: never argue or shove a phone camera aggressively into an officer's face during escalation—calm tone and witness notes go much further legally."
      },
      {
        id: "c_9_5",
        author: "Ritu Bansal",
        location: "Gurugram, Haryana",
        role: "HR Manager",
        date: "2026-10-31",
        likes: 19,
        text: "Forwarded this straight to our women's safety and late-night cab pooling group. Every employee should know these two lines by heart."
      },
      {
        id: "c_9_6",
        author: "Prashant Verma",
        location: "Kanpur, UP",
        role: "Data Analyst",
        date: "2026-11-02",
        likes: 14,
        text: "Wait—what about airport security or CISF? Obviously airport security has separate statutory inspection rules right? Good to mention that in a footnote so readers don't confuse checkpoints."
      }
    ]
  },
  {
    id: "post_8",
    title: "Security Deposit Withheld by Your Landlord? How to Draft a Formal Legal Notice Without a Lawyer",
    author: "Adv. Kavita Deshmukh",
    authorRole: "Housing & Tenancy Counsel, Pune",
    category: "Tenant & Housing",
    date: "2026-10-08",
    imageUrl: "/images/blog_home_tenant.jpg",
    views: 5110,
    likes: 589,
    shares: 341,
    bookmarks: 263,
    tags: ["Security Deposit", "Model Tenancy", "Legal Notice", "Rent Agreement"],
    content:
      "In cities like Bengaluru, Mumbai, Pune, and Gurugram, losing ₹40,000 to ₹1.5 lakh of your security deposit to fabricated 'painting and deep-cleaning deductions' has become almost routine—especially for young migrants who leave town before disputing it.\n\nBefore paying a lawyer ₹5,000–₹8,000 just to send a notice, remember you can legally send a structured Demand Notice yourself via Speed Post AD and email. Include five essentials: (1) Dates of lease start, notice served, and key handover, (2) Exact deposit amount transferred with UTR/UPI reference, (3) Timestamped move-in and move-out walkthrough photos showing normal wear and tear, (4) A clear 15-day repayment window citing your agreement's refund clause, and (5) Mention that failure to refund will compel you to approach the Rent Authority / Civil Summary Suit or Consumer Commission as applicable.\n\nRoughly 7 out of 10 landlords who ignore WhatsApp messages respond constructively once a formal, dated, registered-post notice reaches their doorstep.",
    comments: [
      {
        id: "c_8_1",
        author: "Abhishek Dubey",
        location: "Bengaluru, Karnataka",
        role: "Backend Engineer",
        date: "2026-10-09",
        likes: 64,
        verified: true,
        text: "Owner held ₹62,000 of my ₹85,000 deposit claiming 'wood polish + wall repaint' even though we lived there only 11 months. Sent the Speed Post notice formatted from Civic Shield on a Monday—₹58,500 hit my account via NEFT by the next Friday. Worth every minute I spent reading this."
      },
      {
        id: "c_8_2",
        author: "Nisha Kapoor",
        location: "Mumbai, Maharashtra",
        role: "Content Strategist",
        date: "2026-10-10",
        likes: 33,
        text: "Always record a 2-minute continuous video before handing over keys! That video alone shut down my broker's excuses about the kitchen sink."
      },
      {
        id: "c_8_3",
        author: "Varun Krishnan",
        location: "Chennai, Tamil Nadu",
        role: "Product Manager",
        date: "2026-10-12",
        likes: 21,
        text: "What if the owner only sends bills from a local painter without GST or even a phone number? Do we have to accept a handwritten slip?"
      },
      {
        id: "c_8_4",
        author: "Shalini Gupta",
        location: "Gurugram, Haryana",
        role: "Finance Associate",
        date: "2026-10-14",
        likes: 29,
        verified: true,
        text: "Also remember: if you signed a Leave & License in Maharashtra, check clause 6—if 'normal wear and tear' is excluded, they legally cannot deduct routine repainting unless explicitly agreed."
      },
      {
        id: "c_8_5",
        author: "Deepak Verma",
        location: "Ahmedabad, Gujarat",
        role: "Medical Rep",
        date: "2026-10-16",
        likes: 17,
        text: "Could you also make a short guide on societies charging illegal ₹25,000 'non-occupancy / shifting-out' fees? That hurts renters just as much."
      }
    ]
  },
  {
    id: "post_7",
    title: "Fighting Unfair E-Commerce Refunds & Hidden Service Charges via e-Daakhil (Party-in-Person)",
    author: "Nikhil Chatterjee",
    authorRole: "Consumer Advocacy Lead, Kolkata",
    category: "Consumer Rights",
    date: "2026-09-21",
    imageUrl: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=1200",
    views: 3690,
    likes: 418,
    shares: 196,
    bookmarks: 152,
    tags: ["Consumer Protection Act", "e-Daakhil", "NCH 1915", "Party-in-Person"],
    content:
      "Most people give up on a ₹12,000 defective appliance or cancelled flight refund after three weeks of copy-paste customer support emails. That quiet exhaustion is exactly what companies count on. Under the Consumer Protection Act, 2019, you do NOT need a lawyer—and for claims up to ₹5 lakh, the District Consumer Commission filing fee on e-Daakhil (edaakhil.nic.in) is ₹0.\n\nStart with the National Consumer Helpline (1915 or consumerhelpline.gov.in). Many major e-commerce, airline, and bank disputes settle right there within 15–20 days once assigned a formal grievance token. If the seller still refuses, compile your chronological story in 2 pages: Invoice, Payment proof, Ticket screenshots, Grievance number, and Relief sought. Upload as indexed PDFs via e-Daakhil—thousands of ordinary Indians now argue their own 10-minute hearings over video call.",
    comments: [
      {
        id: "c_7_1",
        author: "Komal Sharma",
        location: "Jaipur, Rajasthan",
        role: "Graphic Designer",
        date: "2026-09-22",
        likes: 49,
        verified: true,
        text: "Used NCH 1915 for a ₹19,400 washing machine dead-on-arrival replacement that the brand kept stalling for 40 days. Technician showed up with a brand-new unit 6 days after the grievance docket opened!"
      },
      {
        id: "c_7_2",
        author: "Raghavendra Kulkarni",
        location: "Hubballi, Karnataka",
        role: "School Principal",
        date: "2026-09-24",
        likes: 26,
        text: "Filing fee ₹0 up to ₹5 lakh is such an under-known fact. Everybody around me assumed going to consumer court would cost more than the product itself."
      },
      {
        id: "c_7_3",
        author: "Aishwarya Nair",
        location: "Kochi, Kerala",
        role: "Dental Surgeon",
        date: "2026-09-26",
        likes: 23,
        text: "The e-Daakhil PDF index formatting tip saved me from getting returned by the registry clerk! Before Civic Shield, my first upload was rejected for missing pagination."
      },
      {
        id: "c_7_4",
        author: "Vivek Malhotra",
        location: "Chandigarh",
        role: "Retail Manager",
        date: "2026-09-28",
        likes: 15,
        text: "Just heads up for others: they are slowly migrating portals to e-Jagriti in some states too, so check your state commission notice before uploading."
      }
    ]
  },
  {
    id: "post_6",
    title: "Nighttime Checks, Sunset Arrest Rules & Women's Safety Protections Every Family Should Know",
    author: "Adv. Meera Kulkarni",
    authorRole: "Women's Legal Literacy Desk, Mumbai",
    category: "Women's Safety",
    date: "2026-09-04",
    imageUrl: "/images/blog_civic_clinic.jpg",
    views: 4540,
    likes: 624,
    shares: 389,
    bookmarks: 278,
    tags: ["Section 43 BNSS", "Arrest Rights", "Women Safety", "Free Legal Aid"],
    content:
      "Every family—especially parents with daughters studying or working in new cities—should keep these core statutory protections saved on their phones. Under Section 43(5) of BNSS (formerly Section 46(4) CrPC), no woman shall be arrested after sunset and before sunrise except in exceptional circumstances, and even then only after obtaining prior written permission from a Judicial Magistrate First Class and ensuring the presence of a female police officer.\n\nFurthermore, under Section 179 BNSS (formerly Section 160 CrPC), a woman (or any male under 15, senior above 65, or person with physical/mental disability) cannot be summoned to a police station solely as a witness—statement recording must happen at their place of residence.\n\nFor emergencies or harassment, dial 112 (Emergency Response) or 181 (Women Helpline), and remember Section 35/154 guarantees a woman officer records sensitive statements privately.",
    comments: [
      {
        id: "c_6_1",
        author: "Pallavi Deshpande",
        location: "Nashik, Maharashtra",
        role: "Mother of two",
        date: "2026-09-05",
        likes: 53,
        verified: true,
        text: "Printed this and pasted a small checklist inside my daughter's hostel almirah when she moved to Bengaluru. Knowing about the witness summons rule gave us real peace of mind."
      },
      {
        id: "c_6_2",
        author: "Shruti Banerjee",
        location: "Kolkata, West Bengal",
        role: "Junior Architect",
        date: "2026-09-06",
        likes: 38,
        text: "Almost none of my PG roommates knew about the sunset arrest protection or 181 helpline integration. Thank you for putting the exact BNSS section numbers alongside the old CrPC numbers!"
      },
      {
        id: "c_6_3",
        author: "Dr. Lakshmi Narayanan",
        location: "Madurai, Tamil Nadu",
        role: "Pediatrician",
        date: "2026-09-08",
        likes: 27,
        text: "We shared this in our hospital nursing staff briefing too. Late-shift female staff face night-time stops all the time."
      },
      {
        id: "c_6_4",
        author: "Rameshwar Prasad",
        location: "Ranchi, Jharkhand",
        role: "Retired Teacher",
        date: "2026-09-10",
        likes: 20,
        text: "The senior citizen (above 65) witness protection deserves a separate highlighted card too. Very helpful article."
      }
    ]
  },
  {
    id: "post_5",
    title: "How to Challenge a Wrongful CCTV Speed or Red-Light e-Challan in Lok Adalat",
    author: "Anurag Tiwari",
    authorRole: "Roadside Compliance Researcher, Noida",
    category: "Roadside Rights",
    date: "2026-08-19",
    imageUrl: "/images/blog_traffic_rights.jpg",
    views: 4120,
    likes: 471,
    shares: 256,
    bookmarks: 184,
    tags: ["Lok Adalat", "e-Challan", "Parivahan", "Virtual Court"],
    content:
      "Automated ANPR cameras have improved transparency—but they also make mistakes: cloned number plates, unreadable timestamps, blurry helmet captures, or zebra-crossing fines triggered while giving way to an ambulance. You do NOT have to silently pay an inaccurate e-challan.\n\nFirst, check the official photograph at echallan.parivahan.gov.in and note the exact time, GPS location, and plate clarity. File an online grievance with screenshot evidence on the Parivahan portal. If the challan moves to Virtual Court and remains unresolved, contest it and download a token for the National Lok Adalat (held quarterly across India).\n\nBring your printed RC, DL, insurance, and photo discrepancy proof. Lok Adalats are friendly, non-adversarial forums where genuine errors are routinely cancelled—or settled cleanly with zero court fees.",
    comments: [
      {
        id: "c_5_1",
        author: "Sandeep Khurana",
        location: "New Delhi",
        role: "Sales Executive",
        date: "2026-08-20",
        likes: 42,
        verified: true,
        text: "Got a ₹2,000 red-light challan from Rohini when my car was actually parked in Faridabad with CCTV proof! Took my token to the Saturday Lok Adalat at Saket—had to wait about 2 hours in line, which was tiring, but the judge looked at the mismatch photo and cancelled it in 30 seconds."
      },
      {
        id: "c_5_2",
        author: "Nikhil Pawar",
        location: "Surat, Gujarat",
        role: "Diamond Trader",
        date: "2026-08-22",
        likes: 23,
        text: "My motorcycle plate was misread as a GJ-05 auto-rickshaw. Online Parivahan grievance got it dismissed in 11 days without even stepping into court!"
      },
      {
        id: "c_5_3",
        author: "Swati Tiwari",
        location: "Lucknow, UP",
        role: "Bank Officer",
        date: "2026-08-25",
        likes: 18,
        text: "Good tip about checking the exact Lok Adalat token window early—tokens in UP fill up within 10 minutes of opening!"
      },
      {
        id: "c_5_4",
        author: "Tushar Mehta",
        location: "Ahmedabad, Gujarat",
        role: "Logistics Owner",
        date: "2026-08-27",
        likes: 16,
        text: "Clear, practical advice without exaggerating. Appreciated reading the realistic note about queue times too."
      }
    ]
  },
  {
    id: "post_4",
    title: "Cyber Fraud Golden Hour: What to Do in the First 2 Hours After a UPI Scam (1930 & Lien Holds)",
    author: "Adv. Deepika Bansal",
    authorRole: "Cyber Law Advisor, Gurugram",
    category: "Digital Privacy",
    date: "2026-07-31",
    imageUrl: "/images/blog_digital_privacy.jpg",
    views: 5490,
    likes: 694,
    shares: 472,
    bookmarks: 329,
    tags: ["1930 Helpline", "UPI Scam", "Cyber Crime Portal", "Bank Liability"],
    content:
      "When money disappears from your account through a spoofed QR code, fake delivery link, or part-time task scam, panic steals the one thing that can recover your money: speed. The Indian Cyber Crime Coordination Centre's 1930 helpline works best inside the first 2 hours—the 'golden hour'—before scammers layer and cash out funds across mule accounts.\n\nDo these four actions in order:\n1. Call 1930 immediately AND file simultaneously on cybercrime.gov.in with the exact UTR number, timestamp, beneficiary UPI/bank ID, and screenshots.\n2. Freeze/report the transaction inside your bank's official app/branch within 24 hours citing the RBI Zero/Limited Liability circular for unauthorized electronic transactions.\n3. Get the NCRP acknowledgement number so your bank can trace the lien freeze status.\n4. Save every chat export—never delete the scammer's messages in anger.\n\nAcross dozens of readers who acted within 90 minutes, banks successfully placed lien holds on stolen funds before withdrawal.",
    comments: [
      {
        id: "c_4_1",
        author: "Pradeep Nair",
        location: "Ernakulam, Kerala",
        role: "Store Owner",
        date: "2026-08-01",
        likes: 71,
        verified: true,
        text: "My father accidentally scanned a fake 'OLX advance' QR for ₹28,000. We remembered 1930 from this post and called inside 18 minutes. Cyber cell froze ₹21,500 in the receiving account the very same afternoon! Still completing the court release order, but honestly we thought it was gone forever."
      },
      {
        id: "c_4_2",
        author: "Richa Saxena",
        location: "Bhopal, MP",
        role: "School Counselor",
        date: "2026-08-03",
        likes: 32,
        text: "Shared on our parents' group. Most elderly citizens don't even know 1930 exists—they wait until next morning to visit the bank branch and by then it's too late."
      },
      {
        id: "c_4_3",
        author: "Gopalakrishna Hegde",
        location: "Mangaluru, Karnataka",
        role: "Accountant",
        date: "2026-08-05",
        likes: 24,
        text: "Very helpful! Quick addition: keep the official RBI Ombudsman portal link handy too if a branch refuses to give a written complaint acknowledgement."
      },
      {
        id: "c_4_4",
        author: "Sameer Sheikh",
        location: "Aurangabad, Maharashtra",
        role: "Auto-Spare Dealer",
        date: "2026-08-07",
        likes: 19,
        text: "Always double-check whether someone is asking you to enter your UPI PIN to 'receive' money. PIN is ONLY for paying out!"
      },
      {
        id: "c_4_5",
        author: "Ankita Roy",
        location: "Guwahati, Assam",
        role: "Journalist",
        date: "2026-08-09",
        likes: 28,
        text: "This deserves to be pinned at the top of the Gazette. Literally saves people's life savings."
      }
    ]
  },
  {
    id: "post_3",
    title: "From Panic to Poise: Field Notes From 14 College Know-Your-Rights Clinics Across India",
    author: "Dr. Shreya Nair",
    authorRole: "Constitutional Researcher, Mumbai",
    category: "Community Clinics",
    date: "2026-07-12",
    imageUrl: "/images/blog_civic_clinic.jpg",
    views: 3120,
    likes: 368,
    shares: 152,
    bookmarks: 94,
    tags: ["Campus Clinics", "Legal Literacy", "Student Rights", "Field Report"],
    content:
      "Over the last 8 weeks, Civic Shield volunteers conducted 14 free campus and housing-society clinics across Pune, Bengaluru, Jaipur, Kochi, Kolkata, and Lucknow—speaking directly with over 1,900 students, gig-economy delivery riders, and first-time renters.\n\nOne pattern surprised us every single time: almost nobody feared 'the law' itself—they feared not knowing the first sentence to say. During our role-play drills, students went from stammering nervously during mock traffic stops to speaking calmly, politely, and firmly with clear citations in under ten minutes.\n\nWe also heard honest feedback from attendees: more regional-language pocket PDFs (Hindi, Marathi, Tamil, Telugu, Bengali, Malayalam) and simpler flowcharts without dense legalese. Our editorial team is actively rolling out plain-language pocket summaries across the Study drawer based directly on your feedback.",
    comments: [
      {
        id: "c_3_1",
        author: "Ishaan Kulkarni",
        location: "Pune, Maharashtra",
        role: "B.Com Student",
        date: "2026-07-14",
        likes: 35,
        verified: true,
        text: "Attended the Fergusson College session! The mock traffic stop roleplay was honestly the best part—reading a rule is one thing, actually saying it calmly out loud is totally different."
      },
      {
        id: "c_3_2",
        author: "Kavitha Raman",
        location: "Chennai, Tamil Nadu",
        role: "NSS Coordinator",
        date: "2026-07-15",
        likes: 22,
        text: "Would love to invite your volunteer desk for a Saturday morning session at our Anna Nagar engineering campus. Please let us know how to coordinate!"
      },
      {
        id: "c_3_3",
        author: "Arjun Deshwal",
        location: "Rohtak, Haryana",
        role: "Law Undergraduate",
        date: "2026-07-17",
        likes: 19,
        text: "Happy to help translate two of the pocket cards into Hindi if the team needs proofreaders. This kind of ground work matters way more than textbook lectures."
      },
      {
        id: "c_3_4",
        author: "Farida Begum",
        location: "Hyderabad, Telangana",
        role: "Community Volunteer",
        date: "2026-07-19",
        likes: 25,
        text: "Echoing the regional language request—even a simple two-page Urdu/Telugu/Hindi flyer for delivery riders and auto drivers would change lives."
      }
    ]
  },
  {
    id: "post_2",
    title: "Representing Yourself in Consumer & Municipal Disputes (Party-in-Person / Pro-Se Basics)",
    author: "Adv. Meera Kulkarni",
    authorRole: "Procedural Clinic Lead, Mumbai",
    category: "Pro-Se Filing",
    date: "2026-06-05",
    imageUrl: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=1200",
    views: 3480,
    likes: 392,
    shares: 184,
    bookmarks: 146,
    tags: ["Party-in-Person", "Pro-Se", "Consumer Court", "Templates"],
    content:
      "The belief that you must always hire expensive legal counsel for basic disputes is a common misconception. Procedural common-law and statutory doctrines give any citizen the inherent right to appear as a self-represented litigant (Party-in-Person / Pro-Se).\n\nOur standardized boilerplate filing templates format your facts, exhibit index, affidavit verification, and legal citations in a way court registries accept seamlessly—without wasting weeks on technical defect memos. Keep your facts chronological, stick to documents you can prove, and address the Bench respectfully as 'Your Honour' or 'Sir/Ma'am'.",
    comments: [
      {
        id: "c_2_1",
        author: "Vikramaditya Kulkarni",
        location: "Nagpur, Maharashtra",
        role: "Community Organizer",
        date: "2026-06-07",
        likes: 38,
        verified: true,
        text: "Drafted my own municipal water-billing grievance affidavit using the index layout. The clerk stamped it on the very first visit without returning it for formatting defects."
      },
      {
        id: "c_2_2",
        author: "Sonia Bhatia",
        location: "Amritsar, Punjab",
        role: "Boutique Owner",
        date: "2026-06-10",
        likes: 21,
        text: "Had to read the verification clause twice to be sure about stamp paper value, maybe add a small table by state? Otherwise super clear."
      },
      {
        id: "c_2_3",
        author: "Rajanikant Patnaik",
        location: "Bhubaneswar, Odisha",
        role: "Retired Engineer",
        date: "2026-06-14",
        likes: 29,
        text: "Saving ₹15,000 in initial retainer fees for a straightforward builder-delay notice gave me confidence to pursue the matter instead of giving up."
      },
      {
        id: "c_2_4",
        author: "Harshita Joshi",
        location: "Indore, MP",
        role: "Chartered Accountant",
        date: "2026-06-18",
        likes: 16,
        text: "Very respectful tone too—I appreciate that the site teaches people to work *with* procedure calmly rather than provoking arguments."
      }
    ]
  },
  {
    id: "post_1",
    title: "How to Safely Handle Roadside Traffic Inspections & Keep Your Ignition Keys",
    author: "Adv. Rajeshwar Rao",
    authorRole: "Constitutional Rights Counsel, Hyderabad",
    category: "Roadside Rights",
    date: "2026-05-18",
    imageUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1200",
    views: 4860,
    likes: 561,
    shares: 308,
    bookmarks: 219,
    tags: ["Traffic Check", "Ignition Key", "Motor Vehicles Act", "De-escalation"],
    content:
      "Roadside stops often trigger panic. The key is understanding that protocol protects both parties. Under constitutional due process and the Motor Vehicles Act, an officer cannot forcefully yank out your ignition key, deflate tyres, or physically snatch your phone during a routine document check. Equally, citizens should always slow down safely, switch off the engine voluntarily, remain polite, and keep verified credentials ready.\n\nCalmly asking: 'Good evening Sir, how may I assist you? Could you please state the exact violation or inspection reason?' sets a respectful, lawful tone immediately. If any disagreement remains, accept a written challan and challenge it cleanly through official channels—never escalate at the roadside.",
    comments: [
      {
        id: "c_1",
        author: "Aarav Patel",
        location: "Ahmedabad, Gujarat",
        role: "Architect",
        date: "2026-05-20",
        likes: 52,
        verified: true,
        text: "This simple question changed how I approach traffic checkpoints. Calm clarity works miracles."
      },
      {
        id: "c_1_2",
        author: "Venkatesh Iyer",
        location: "Bengaluru, Karnataka",
        role: "Delivery Partner",
        date: "2026-05-22",
        likes: 41,
        text: "Most of us delivery guys used to get our keys pulled out near Silk Board every second week. Since keeping the engine off myself and speaking politely with DigiLocker open, haven't had a single ugly argument."
      },
      {
        id: "c_1_3",
        author: "Siddharth Sengupta",
        location: "Kolkata, West Bengal",
        role: "Journalist",
        date: "2026-05-24",
        likes: 28,
        text: "Remember the 1932 Motor Vehicles rule clarification & RTI replies confirmed traffic police have no power to snatch keys to stop you once halted!"
      },
      {
        id: "c_1_4",
        author: "Priyanka Sharma",
        location: "Jaipur, Rajasthan",
        role: "Civil Services Aspirant",
        date: "2026-05-28",
        likes: 19,
        text: "Found this website right before starting exam coaching commute. Really practical—no loud activism, just calm law."
      }
    ]
  }
];

export const SEED_IMPACT_STORIES: ImpactStory[] = [
  {
    id: "st_1",
    name: "Abhishek Dubey",
    city: "Bengaluru, Karnataka",
    role: "Backend Engineer",
    category: "Tenant Rights",
    outcomeTitle: "₹58,500 Security Deposit Recovered in 5 Days",
    story:
      "My landlord stopped picking up calls after I vacated my Bellandur 2BHK and sent a random WhatsApp bill for ₹62,000 in 'repainting and deep cleaning'. I honestly almost accepted a ₹25k loss because lawyers quoted ₹7,000 just for a notice. Using the Civic Shield tenancy notice draft and timestamped move-out photos, I sent a registered Speed Post AD. Four days later he transferred ₹58,500 directly to my account.",
    helpRating: 5,
    date: "2026-12-08",
    lawUsed: "Model Tenancy Notice & Speed Post AD",
    amountSaved: "₹58,500 recovered",
    helpfulCount: 142,
    verified: true
  },
  {
    id: "st_2",
    name: "Rohan Kulkarni",
    city: "Pune, Maharashtra",
    role: "IT Consultant",
    category: "Roadside Stop",
    outcomeTitle: "Wrongful ₹2,000 'No Physical Copy' Demand Dropped",
    story:
      "I used to freeze up whenever traffic police signalled me over—my heart rate would shoot up even with valid papers. After reading the DigiLocker dispatch and practicing the exact phrasing, I calmly showed my mParivahan QR code near Hinjewadi and politely requested a formal challan mentioning the rule. The officer smiled, checked it, and let me go in two minutes without a single raised voice.",
    helpRating: 5,
    date: "2026-12-02",
    lawUsed: "Rule 139 CMVR / DigiLocker",
    amountSaved: "₹2,000 saved",
    helpfulCount: 118,
    verified: true
  },
  {
    id: "st_3",
    name: "Pradeep Nair",
    city: "Ernakulam, Kerala",
    role: "Electronics Shop Owner",
    category: "Digital Privacy",
    outcomeTitle: "₹21,500 Frozen Within Hours of a UPI Fraud",
    story:
      "My retired father fell for a fake advance QR payment on a second-hand fridge listing and lost ₹28,000. Normally we would have gone to the bank the next morning. Because I had read Civic Shield's Golden Hour post, we dialled 1930 and filed on cybercrime.gov.in within 18 minutes. The cyber cell froze ₹21,500 before it left the mule account. That alone changed our family's life that week.",
    helpRating: 5,
    date: "2026-11-26",
    lawUsed: "1930 NCRP Helpline & RBI Circular",
    amountSaved: "₹21,500 frozen",
    helpfulCount: 189,
    verified: true
  },
  {
    id: "st_4",
    name: "Sneha Chatterjee",
    city: "Kolkata, West Bengal",
    role: "Physiotherapist",
    category: "Zero FIR",
    outcomeTitle: "Zero FIR Registered Same Evening After Two Refusals",
    story:
      "When my cousin's laptop was stolen near Howrah junction, two stations bounced us around saying 'not our area'. I opened the Mythbuster section right outside the second station, remembered Section 173(1) BNSS, and politely asked for either a Zero FIR or a stamped copy of our written complaint. Ten minutes later the officer took it down formally and handed us the free FIR copy.",
    helpRating: 5,
    date: "2026-11-19",
    lawUsed: "Section 173(1) BNSS (Zero FIR)",
    amountSaved: "FIR lodged in 45 mins",
    helpfulCount: 164,
    verified: true
  },
  {
    id: "st_5",
    name: "Gaurav Agarwal",
    city: "Jaipur, Rajasthan",
    role: "Chartered Accountant",
    category: "RTI Victory",
    outcomeTitle: "Ward Road Tender Audit Opened After ₹10 RTI",
    story:
      "Our colony complained for over a year about broken drainage covers and fake resurfacing claims. One properly framed Form A RTI (without 'why' questions, just asking for certified work orders and completion certificates) plus the Section 19 First Appeal template forced the municipal office to release 44 pages of records. Repair crews actually arrived three weeks later.",
    helpRating: 5,
    date: "2026-11-12",
    lawUsed: "RTI Act 2005 Sec 6(1) & 19(1)",
    amountSaved: "₹42L public tender audited",
    helpfulCount: 131,
    verified: true
  },
  {
    id: "st_6",
    name: "Komal Sharma",
    city: "Jaipur, Rajasthan",
    role: "Freelance Designer",
    category: "Consumer Dispute",
    outcomeTitle: "₹19,400 Defective Washing Machine Replaced",
    story:
      "Customer support kept looping me on emails for 40 days about a washing machine that leaked on day one. I didn't think a normal person could push back against a giant brand. Following Civic Shield's NCH 1915 checklist and attaching my invoice and tickets got a fresh replacement delivered in 6 days—zero lawyer fees.",
    helpRating: 5,
    date: "2026-10-30",
    lawUsed: "Consumer Protection Act 2019 / NCH 1915",
    amountSaved: "₹19,400 recovered",
    helpfulCount: 97,
    verified: true
  },
  {
    id: "st_7",
    name: "Aditya Narayan Mishra",
    city: "Hyderabad, Telangana",
    role: "Final-Year B.Tech Student",
    category: "Digital Privacy",
    outcomeTitle: "Protected Private Phone During Late-Night Check",
    story:
      "Walking back from a friend's place after 11 PM, we were stopped and asked to unlock WhatsApp so they could 'check messages'. Earlier I would have handed it over trembling. Remembering Puttaswamy and Article 20(3), we calmly showed our college IDs and politely declined unlocking private chats without a legal ground. Everything stayed respectful and we walked home safely.",
    helpRating: 5,
    date: "2026-10-22",
    lawUsed: "Art. 20(3) & Puttaswamy Privacy",
    amountSaved: "Privacy protected",
    helpfulCount: 156,
    verified: true
  },
  {
    id: "st_8",
    name: "Sandeep Khurana",
    city: "New Delhi",
    role: "Sales Executive",
    category: "Roadside Stop",
    outcomeTitle: "₹2,000 Wrongful CCTV Challan Cancelled at Lok Adalat",
    story:
      "I got a red-light challan showing a different vehicle series entirely. Following the e-Challan Lok Adalat guide, I carried printed proof to Saket on Saturday. Waiting in queue for two hours was honestly tiring, so not completely effortless—but the magistrate saw the mismatch immediately and cancelled the entire fine free of cost.",
    helpRating: 4,
    date: "2026-10-14",
    lawUsed: "National Lok Adalat / Parivahan",
    amountSaved: "₹2,000 cancelled",
    helpfulCount: 84,
    verified: true
  },
  {
    id: "st_9",
    name: "Pallavi Deshpande",
    city: "Nashik, Maharashtra",
    role: "Parent & Homemaker",
    category: "Women's Safety",
    outcomeTitle: "Gave Our Daughter Real Confidence Living Away From Home",
    story:
      "Sending our 19-year-old daughter to Bengaluru for college kept me awake every night. Civic Shield didn't just quote big legal words—it gave us simple scripts, sunset arrest protections, and helpline numbers we could print and stick inside her hostel cupboard. Both of us feel calmer and more informed now.",
    helpRating: 5,
    date: "2026-09-29",
    lawUsed: "Sec 43(5) & 179 BNSS",
    amountSaved: "Family peace of mind",
    helpfulCount: 124,
    verified: true
  },
  {
    id: "st_10",
    name: "Sanjay Rao",
    city: "Mysuru, Karnataka",
    role: "Retired Bank Manager (66)",
    category: "RTI Victory",
    outcomeTitle: "Resolved Delayed Pension Arrears Without Paying Middlemen",
    story:
      "For seven months my revised municipal pension file didn't move a single desk. Agents outside the office asked ₹4,000 to 'speed it up'. I downloaded the RTI Form A from this website, walked to the post office, bought a ₹10 postal order myself, and sent a two-line status query. Within 24 days my file was traced and cleared.",
    helpRating: 5,
    date: "2026-09-18",
    lawUsed: "RTI Act 2005 Sec 6(1)",
    amountSaved: "₹4,000+ middleman fee saved",
    helpfulCount: 173,
    verified: true
  },
  {
    id: "st_11",
    name: "Vikramaditya Kulkarni",
    city: "Nagpur, Maharashtra",
    role: "Resident Welfare Secretary",
    category: "Pro-Se Filing",
    outcomeTitle: "Municipal Water Billing Dispute Filed on First Attempt",
    story:
      "Our apartment block received an erroneous ₹48,000 water surcharge. Every time I tried reading legal blogs elsewhere, I got lost in Latin terms. The Civic Shield filing pack laid out the index and affidavit cleanly enough that the registry stamped my papers on the first try—no lawyer retainer required, and the billing error got revised downwards.",
    helpRating: 5,
    date: "2026-09-04",
    lawUsed: "Party-in-Person Affidavit Format",
    amountSaved: "₹15,000 legal fee saved",
    helpfulCount: 92,
    verified: true
  },
  {
    id: "st_12",
    name: "Venkatesh Iyer",
    city: "Bengaluru, Karnataka",
    role: "Delivery Rider",
    category: "Roadside Stop",
    outcomeTitle: "Zero Roadside Arguments & Kept Ignition Key Safe",
    story:
      "I ride 110 km daily across Whitefield and Silk Board. Earlier, whenever stopped, officers pulled out my scooter key before even checking papers. This site taught me not to shout or record aggressively—just kill the switch myself, keep DigiLocker ready, and talk with respect. Things have genuinely changed on my daily route.",
    helpRating: 5,
    date: "2026-08-21",
    lawUsed: "Motor Vehicles Act Protocol",
    amountSaved: "Daily livelihood protected",
    helpfulCount: 205,
    verified: true
  },
  {
    id: "st_13",
    name: "Pooja Menon",
    city: "Thrissur, Kerala",
    role: "Assistant Professor",
    category: "Platform Feedback",
    outcomeTitle: "Best Plain-English Legal Resource I've Found (Add Regional PDFs!)",
    story:
      "What sets Civic Shield apart is that it doesn't try to make you angry at police or courts—it actually teaches calm, lawful communication. My only real suggestion is adding Malayalam, Tamil, and Hindi PDF pocket cards so older parents who aren't fluent in English can keep them handy too.",
    helpRating: 4,
    date: "2026-08-11",
    lawUsed: "Platform Review",
    amountSaved: "Constructive feedback",
    helpfulCount: 76,
    verified: true
  },
  {
    id: "st_14",
    name: "Nikhil Pawar",
    city: "Surat, Gujarat",
    role: "Small Business Owner",
    category: "Roadside Stop",
    outcomeTitle: "Duplicate Number Plate Challan Cleared Online",
    story:
      "Received an e-challan for ₹1,500 belonging to an auto-rickshaw using a mistyped digit of my bike number. Submitted the photo discrepancy following the blog guide on Parivahan grievance portal—cleared in 11 days without missing a single day of shop work.",
    helpRating: 5,
    date: "2026-07-28",
    lawUsed: "Parivahan Online Grievance",
    amountSaved: "₹1,500 cancelled",
    helpfulCount: 68,
    verified: true
  },
  {
    id: "st_15",
    name: "Aishwarya Nair",
    city: "Kochi, Kerala",
    role: "Dental Surgeon",
    category: "Consumer Dispute",
    outcomeTitle: "Airline Refund Claim Finally Settled via e-Daakhil",
    story:
      "A cancelled domestic flight refund of ₹14,800 stayed stuck in 'credit shell limbo' for five months. After uploading my indexed e-Daakhil PDF neatly following the template order, the airline settled the full amount before the very first hearing date.",
    helpRating: 5,
    date: "2026-07-10",
    lawUsed: "e-Daakhil Consumer Commission",
    amountSaved: "₹14,800 refunded",
    helpfulCount: 111,
    verified: true
  },
  {
    id: "st_16",
    name: "Tanvi Joshi",
    city: "Nagpur, Maharashtra",
    role: "Architect",
    category: "Platform Feedback",
    outcomeTitle: "Our Whole Apartment Society Shares the Mythbuster Cards",
    story:
      "We shared three Mythbuster screenshots on our 180-flat society group after a dispute with an unauthorized street towing van. Within a day, seniors and students alike were reading the site and even asking questions in the anonymous advisor box. Easily the most practical Indian civic website I've used this year.",
    helpRating: 5,
    date: "2026-06-24",
    lawUsed: "Mythbusters & RTI Templates",
    amountSaved: "180 families informed",
    helpfulCount: 138,
    verified: true
  }
];

export const SEED_BOOK_REVIEWS: BookReview[] = [
  {
    id: "rev_1",
    bookTitle: "The Sovereign Defense Doctrine",
    chapterTitle: "Chapter I: The 3 Inviolable Rules",
    reviewerName: "Adv. Rajesh Mahajan (Bombay High Court)",
    rating: 5,
    reviewText: "The procedural clarity on D.K. Basu arrest memorandums and non-consensual search objections is impeccable. Essential reading for every citizen.",
    date: "2026-06-18",
    verified: true
  },
  {
    id: "rev_2",
    bookTitle: "The Sovereign Defense Doctrine",
    chapterTitle: "Chapter II: Sanctity of the Digital Device",
    reviewerName: "Priya Sundaram (Civic Researcher, Chennai)",
    rating: 5,
    reviewText: "Citing Puttaswamy and Article 20(3) helped our student group stay composed when officials attempted an informal phone check. Clear and legally sound.",
    date: "2026-06-22",
    verified: true
  },
  {
    id: "rev_3",
    bookTitle: "The Sovereign Defense Doctrine",
    chapterTitle: "Chapter III: Pro-Se Self Representation",
    reviewerName: "Vikramaditya Kulkarni (Nagpur RWA)",
    rating: 5,
    reviewText: "Filed my first Party-in-Person municipal objection without spending thousands on private retainers. The indexed drafting format is genuinely practical.",
    date: "2026-06-25",
    verified: true
  },
  {
    id: "rev_4",
    bookTitle: "The Sovereign Defense Doctrine",
    chapterTitle: "Chapter IV: RTI & Public Audits",
    reviewerName: "Sanjay Rao (Retired Bank Manager, Mysuru)",
    rating: 5,
    reviewText: "No legal jargon, no intimidation. Used the Form A layout to trace my delayed pension file in under four weeks.",
    date: "2026-07-19",
    verified: true
  },
  {
    id: "rev_5",
    bookTitle: "The Sovereign Defense Doctrine",
    chapterTitle: "Chapter II: Sanctity of the Digital Device",
    reviewerName: "Harpreet Singh Gill (Chandigarh)",
    rating: 4,
    reviewText: "Very useful handbook for our transport drivers. Would love a Punjabi PDF summary as well so everyone on our fleet can read it comfortably.",
    date: "2026-08-14",
    verified: true
  },
  {
    id: "rev_6",
    bookTitle: "The Sovereign Defense Doctrine",
    chapterTitle: "Chapter I: The 3 Inviolable Rules",
    reviewerName: "Farida Begum (Hyderabad)",
    rating: 5,
    reviewText: "Calm, respectful, and genuinely empowering. Shared this booklet with 30+ women in our neighbourhood self-help group.",
    date: "2026-09-09",
    verified: true
  },
  {
    id: "rev_7",
    bookTitle: "The Sovereign Defense Doctrine",
    chapterTitle: "Chapter III: Pro-Se Self Representation",
    reviewerName: "Karthikeya Reddy (Visakhapatnam)",
    rating: 5,
    reviewText: "Followed the consumer complaint checklist step-by-step and finally got my defective inverter replaced in 9 days via NCH 1915.",
    date: "2026-10-12",
    verified: true
  },
  {
    id: "rev_8",
    bookTitle: "The Sovereign Defense Doctrine",
    chapterTitle: "Chapter V: Citizen Safety & Zero FIR",
    reviewerName: "Anjali Nair (Kochi)",
    rating: 5,
    reviewText: "Should be part of every college orientation week across India. Knowing BNSS Section 173(1) removes half the fear at police stations.",
    date: "2026-11-04",
    verified: true
  },
  {
    id: "rev_9",
    bookTitle: "The Sovereign Defense Doctrine",
    chapterTitle: "Chapter I: The 3 Inviolable Rules",
    reviewerName: "Manoj Agarwal (Indore)",
    rating: 4,
    reviewText: "Practical enough to keep inside my car glovebox. Great update with both old CrPC and new BNSS sections listed side by side.",
    date: "2026-12-01",
    verified: true
  }
];

export const SEED_SOCIAL_FEED: SocialPost[] = [
  {
    id: "soc_8",
    platform: "twitter",
    username: "Civic Shield Campaign",
    handle: "@TheCivicShield",
    timestamp: "3 hours ago",
    likes: 418,
    shares: 194,
    comments: 42,
    content: "Milestone update! Citizens using our DigiLocker & Lok Adalat guides just crossed 412 wrongful e-challans resolved across 74 districts this year.\n\nCalm words + verified law always beats roadside arguments. #CivicShield #LegalLiteracy #DigiLocker"
  },
  {
    id: "soc_7",
    platform: "instagram",
    username: "Civic Shield",
    handle: "@civic__shield",
    timestamp: "1 day ago",
    likes: 762,
    shares: 288,
    comments: 67,
    imageUrl: "/images/blog_traffic_rights.jpg",
    content: "Quick glovebox reminder for every Indian commuter: mParivahan & DigiLocker documents fetched LIVE carry full legal validity under Rule 139 CMVR. Plain screenshots don't count—open the official app and keep your phone in your own hand! 🚗🛡️"
  },
  {
    id: "soc_6",
    platform: "linkedin",
    username: "Civic Shield Foundation",
    handle: "linkedin.com/company/civicshield",
    timestamp: "3 days ago",
    likes: 534,
    shares: 176,
    comments: 38,
    content: "Proud to share that our 14 campus Know-Your-Rights clinics across Pune, Bengaluru, Jaipur, Kochi, Kolkata & Lucknow trained over 1,900 students and young renters this semester. Special thanks to volunteer advocates Adv. Siddharth Menon, Adv. Meera Kulkarni, and Dr. Shreya Nair!"
  },
  {
    id: "soc_5",
    platform: "youtube",
    username: "Civic Shield Channel",
    handle: "youtube.com/@civicshield",
    timestamp: "1 week ago",
    likes: 1124,
    shares: 485,
    comments: 119,
    imageUrl: "/images/blog_civic_clinic.jpg",
    content: "📺 NEW CLINIC REPLAY: Zero FIR under BNSS Section 173(1) explained with real role-play from our Pune workshop. Watch how to politely request a stamped receiving copy if a station cites 'wrong jurisdiction'."
  },
  {
    id: "soc_4",
    platform: "twitter",
    username: "Civic Shield Campaign",
    handle: "@TheCivicShield",
    timestamp: "2 weeks ago",
    likes: 645,
    shares: 352,
    comments: 54,
    content: "Golden Hour reminder for UPI scams:\n1️⃣ Call 1930 immediately (inside 90 mins!)\n2️⃣ File at cybercrime.gov.in with UTR\n3️⃣ Notify your bank branch in writing\n\nReader Pradeep Nair from Ernakulam helped freeze ₹21,500 within 18 minutes last week. Share with your parents' WhatsApp group!"
  },
  {
    id: "soc_3",
    platform: "twitter",
    username: "Civic Shield Campaign",
    handle: "@TheCivicShield",
    timestamp: "3 weeks ago",
    likes: 389,
    shares: 164,
    comments: 31,
    content: "⚠️ If an officer stops you in public and starts questioning without citing an offence, calmly ask: 'Good evening Sir, how may I assist you? Could you please state the inspection reason?'\n\nRespectful composure protects everyone. ⚖️ #LegalLiteracy #CivicShield"
  },
  {
    id: "soc_2",
    platform: "instagram",
    username: "Civic Shield",
    handle: "@civic__shield",
    timestamp: "1 month ago",
    likes: 589,
    shares: 213,
    comments: 46,
    imageUrl: "/images/blog_rti_audit.jpg",
    content: "A ₹10 RTI Form A from one Bengaluru lane just uncovered gaps in a ₹42 Lakh road repair tender! Stop asking 'Why?' in RTIs—ask for certified work orders, BOQ sheets, and inspection sign-offs. Download the exact template from our Vault! 📚🛡️"
  },
  {
    id: "soc_1",
    platform: "linkedin",
    username: "Civic Shield Foundation",
    handle: "linkedin.com/company/civicshield",
    timestamp: "2 months ago",
    likes: 412,
    shares: 149,
    comments: 29,
    content: "Representing yourself (Party-in-Person) in Consumer Commissions via e-Daakhil costs ₹0 in filing fees for claims up to ₹5 lakh. Over 2,940 citizens have already downloaded our standardized filing templates."
  }
];

export const SEED_EVIDENCE_ITEMS: EvidenceItem[] = [
  {
    id: "ev_1",
    title: "Citizen Roadside Rights Pocket Guide",
    description: "Print-ready A4 pocket guide covering DigiLocker & mParivahan validity (Rule 139 CMVR), officer ID rules, rank limits, e-challan receipts, emergency helplines (112/181/1930), and polite word-for-word scripts.",
    type: "pdf",
    fileName: "Roadside_Rights_Pocket_Card.pdf",
    fileUrl: "/downloads/Roadside_Rights_Pocket_Card.pdf",
    fileSize: "11 KB",
    uploadedAt: "2026-12-10",
    verifiedBy: "Adv. Siddharth Menon • Civic Shield Legal Desk",
    status: "approved"
  },
  {
    id: "ev_2",
    title: "Party-in-Person (Pro-Se) Filing Template Pack",
    description: "Structured Indian court paper formatting kit including Cover/Cause Title, Index, Synopsis, List of Dates, ready-to-fill Verification Affidavit template, and first-hearing courtroom etiquette.",
    type: "pdf",
    fileName: "ProSe_Filing_Template_Pack.pdf",
    fileUrl: "/downloads/ProSe_Filing_Template_Pack.pdf",
    fileSize: "9 KB",
    uploadedAt: "2026-12-08",
    verifiedBy: "Adv. Rajeshwar Rao • Procedural Desk",
    status: "approved"
  },
  {
    id: "ev_3",
    title: "Right to Information (RTI) Master Filing Kit 2026",
    description: "Complete 4-step RTI guide with ready-to-fill Section 6(1) application draft, Section 19(1) First Appeal template, fee rules (₹10 IPO / BPL exemption), Section 7(6) free-copy rule, and Section 20 penalty chart.",
    type: "pdf",
    fileName: "RTI_Master_Kit_2026.pdf",
    fileUrl: "/downloads/RTI_Master_Kit_2026.pdf",
    fileSize: "12 KB",
    uploadedAt: "2026-12-12",
    verifiedBy: "Prof. Arvind Subramanian • Transparency Wing",
    status: "approved"
  },
  {
    id: "ev_4",
    title: "Zero FIR, e-FIR & Arrest Safeguards Handbook",
    description: "Practical BNSS 2024 & CrPC reference covering Zero FIR registration, mandatory 24-hour Magistrate rule, Arnesh Kumar notice checklist, women's sunset-to-sunrise protection, and a fill-in-the-blank Zero FIR template.",
    type: "pdf",
    fileName: "Zero_FIR_And_Arrest_Safeguards_Guide.pdf",
    fileUrl: "/downloads/Zero_FIR_And_Arrest_Safeguards_Guide.pdf",
    fileSize: "10 KB",
    uploadedAt: "2026-12-04",
    verifiedBy: "Adv. Kavita Deshmukh • Criminal Procedure Desk",
    status: "approved"
  },
  {
    id: "ev_5",
    title: "Smartphone Privacy & Device Seizure Protocol",
    description: "Constitutional privacy handbook (Article 21, Article 20(3), K.S. Puttaswamy) with polite refusal scripts, mandatory IMEI/hash Seizure Memo (Panchnama) checklist, and golden-hour 1930 cyber fraud steps.",
    type: "pdf",
    fileName: "Digital_Privacy_And_Device_Seizure_Protocol.pdf",
    fileUrl: "/downloads/Digital_Privacy_And_Device_Seizure_Protocol.pdf",
    fileSize: "8 KB",
    uploadedAt: "2026-11-28",
    verifiedBy: "Dr. Shreya Nair • Digital Rights Cell",
    status: "approved"
  },
  {
    id: "ev_6",
    title: "Security Deposit & Consumer Notice Template Pack",
    description: "Self-drafted legal notice for recovering unpaid rental security deposits plus a Consumer Protection Act 2019 grievance notice and NCH 1915 / e-Daakhil filing checklist.",
    type: "pdf",
    fileName: "Tenant_And_Consumer_Rights_Notice_Pack.pdf",
    fileUrl: "/downloads/Tenant_And_Consumer_Rights_Notice_Pack.pdf",
    fileSize: "8 KB",
    uploadedAt: "2026-11-20",
    verifiedBy: "Adv. Deepika Bansal • Housing & Consumer Clinic",
    status: "approved"
  },
  {
    id: "ev_7",
    title: "Rule 139 CMVR & DigiLocker Reference Sheet",
    description: "Concise reference summary for verifying DL, RC, Insurance, and PUC digitally via DigiLocker / mParivahan and resolving wrongful traffic challans through Virtual Court or National Lok Adalat.",
    type: "pdf",
    fileName: "MVA_Rule139_Compliance_Summary.pdf",
    fileUrl: "/downloads/MVA_Rule139_Compliance_Summary.pdf",
    fileSize: "6 KB",
    uploadedAt: "2026-11-15",
    verifiedBy: "Adv. Meera Kulkarni • Civic Shield Editorial",
    status: "approved"
  },
  {
    id: "ev_8",
    title: "Ward 14 Municipal RTI Audit Ledger (Excel/CSV)",
    description: "Editable spreadsheet tracker modeled on a real municipal road & water RTI audit. Log filing dates, Speed Post tracking numbers, 30-day statutory deadlines, First Appeals, and Section 20 penalty exposure.",
    type: "spreadsheet",
    fileName: "Ward_14_Municipal_RTI_Audit_Ledger.csv",
    fileUrl: "/downloads/Ward_14_Municipal_RTI_Audit_Ledger.csv",
    fileSize: "1 KB",
    uploadedAt: "2026-11-10",
    verifiedBy: "Anurag Tiwari • Municipal Audit Volunteers",
    status: "approved"
  },
  {
    id: "ev_9",
    title: "Pro-Se & RTI Filing Checklist Tracker (Excel/CSV)",
    description: "Downloadable spreadsheet checklist guiding citizens step by step from gathering chronological evidence and sending Speed Post notices to filing affidavits and attending first hearings.",
    type: "spreadsheet",
    fileName: "ProSe_Filing_Checklist.csv",
    fileUrl: "/downloads/ProSe_Filing_Checklist.csv",
    fileSize: "1 KB",
    uploadedAt: "2026-11-02",
    verifiedBy: "Adv. Farhan Qureshi • Citizen Clinics",
    status: "approved"
  }
];

export const SEED_CASE_FILES: CaseFile[] = [
  {
    id: "cf_1",
    caseNumber: "MVA-139/2026",
    title: "Rule 139 CMVR & DigiLocker Compliance Reference",
    category: "Traffic & Roadside Rights",
    status: "precedent",
    description: "Reference dossier outlining digital document equivalence under amended Rule 139 CMVR and procedures for contesting improper roadside seizures or challans.",
    type: "pdf",
    fileName: "MVA_Rule139_Compliance_Summary.pdf",
    fileUrl: "/downloads/MVA_Rule139_Compliance_Summary.pdf",
    fileSize: "6 KB",
    uploadedAt: "2026-11-15",
    verifiedBy: "Adv. Meera Kulkarni"
  },
  {
    id: "cf_2",
    caseNumber: "RTI-WARD14/2026",
    title: "Municipal Road Tender Audit Ledger",
    category: "Transparency & RTI",
    status: "settled",
    description: "Spreadsheet log of filed Section 6(1) RTI applications, Speed Post tracking references, statutory 30-day response windows, and First Appeal follow-ups.",
    type: "spreadsheet",
    fileName: "Ward_14_Municipal_RTI_Audit_Ledger.csv",
    fileUrl: "/downloads/Ward_14_Municipal_RTI_Audit_Ledger.csv",
    fileSize: "1 KB",
    uploadedAt: "2026-11-10",
    verifiedBy: "Anurag Tiwari"
  }
];

