import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { initializeApp } from "firebase/app";
import { initializeFirestore, doc, setDoc, getDoc, Firestore, setLogLevel } from "firebase/firestore";
import { CivicShieldData, BlogPost, EvidenceItem, AnonymousQuestion, NewsletterSub, LayoutBlock, NotificationLog, BookReview, CaseFile, ImpactStory } from "./src/types";
import { getAutonomousLegalResponse } from "./src/utils/legalAdvisor";
import { initialData as baseInitialData } from "./src/data/initialData";
import {
  SEED_BLOG_POSTS,
  SEED_IMPACT_STORIES,
  SEED_BOOK_REVIEWS,
  SEED_SOCIAL_FEED,
  SEED_EVIDENCE_ITEMS,
  SEED_CASE_FILES,
  ENRICHED_VISITOR_STATS,
  CIVIC_SHIELD_INSTAGRAM_HANDLE,
  CIVIC_SHIELD_INSTAGRAM_URL,
  CIVIC_SHIELD_INSTAGRAM_EMBED_URL
} from "./src/data/communityImpactData";

const app = express();
const PORT = 3000;

// Increase limit to allow larger base64 file uploads (PDFs, videos, sheets)
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

const DATA_DIR = path.join(process.cwd(), "data");
const JOURNAL_STORE_PATH = path.join(DATA_DIR, "journal_store.json");
const CIVIC_DATA_PATH = path.join(process.cwd(), "civic_data.json");
const INITIAL_DATA_TS_PATH = path.join(process.cwd(), "src", "data", "initialData.ts");
const UPLOADS_DIR = path.join(process.cwd(), "uploads");

// Ensure data and uploads folders exist
try {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
} catch (error) {
  console.warn("Could not create directories (might be read-only filesystem):", error);
}

// Initialize Firebase
let firestore: Firestore | null = null;
try {
  setLogLevel("silent");

  const CONFIG_FILE_PATH = path.join(process.cwd(), "firebase-applet-config.json");
  let firebaseConfig: any = {
    projectId: "yodeling-bongo-ks6r9",
    firestoreDatabaseId: "ai-studio-civicshield-fba088c2-6576-44ca-a680-2913ae5ad65e"
  };

  if (fs.existsSync(CONFIG_FILE_PATH)) {
    const rawConfig = fs.readFileSync(CONFIG_FILE_PATH, "utf-8");
    firebaseConfig = { ...firebaseConfig, ...JSON.parse(rawConfig) };
  }

  const firebaseApp = initializeApp({
    apiKey: firebaseConfig.apiKey,
    authDomain: firebaseConfig.authDomain,
    projectId: firebaseConfig.projectId,
    storageBucket: firebaseConfig.storageBucket,
    messagingSenderId: firebaseConfig.messagingSenderId,
    appId: firebaseConfig.appId,
    measurementId: firebaseConfig.measurementId
  });

  firestore = initializeFirestore(firebaseApp, {
    experimentalForceLongPolling: true,
    ignoreUndefinedProperties: true
  }, firebaseConfig.firestoreDatabaseId);
  console.log("Firestore client SDK successfully initialized on database (Long Polling): " + (firebaseConfig.firestoreDatabaseId || "(default)"));
} catch (error) {
  console.error("Failed to initialize Firebase / Firestore via client SDK:", error);
}

// Function to write code-level persistence into src/data/initialData.ts
function writeInitialDataTs(data: CivicShieldData) {
  try {
    const srcDataDir = path.join(process.cwd(), "src", "data");
    if (!fs.existsSync(srcDataDir)) {
      fs.mkdirSync(srcDataDir, { recursive: true });
    }
    const tsCode = `import { CivicShieldData } from "../types";\n\nexport const initialData: CivicShieldData = ${JSON.stringify(data, null, 2)};\n`;
    fs.writeFileSync(INITIAL_DATA_TS_PATH, tsCode, "utf-8");
  } catch (err) {
    console.warn("Could not sync src/data/initialData.ts:", err);
  }
}

// Helper for reading data file across disk sources
function loadData(): CivicShieldData {
  const candidatePaths = [
    path.join(process.cwd(), "civic_data (2).json"),
    JOURNAL_STORE_PATH,
    CIVIC_DATA_PATH,
    path.join(process.cwd(), "civic_data (1).json")
  ];

  let bestData: CivicShieldData | null = null;
  let bestTimestamp = 0;

  for (const candidatePath of candidatePaths) {
    try {
      if (fs.existsSync(candidatePath)) {
        const content = fs.readFileSync(candidatePath, "utf-8");
        const parsed = JSON.parse(content);
        if (parsed && Array.isArray(parsed.blocks) && parsed.blocks.length > 0) {
          const timestamp = typeof parsed.lastUpdated === "number" ? parsed.lastUpdated : 1;
          if (!bestData || timestamp >= bestTimestamp) {
            bestData = parsed;
            bestTimestamp = timestamp;
          }
        }
      }
    } catch (e) {
      console.warn(`Could not read candidate ${candidatePath}:`, e);
    }
  }

  if (bestData) {
    return bestData;
  }

  // Fallback: Base initialData from source
  return baseInitialData;
}

// Deeply remove undefined properties so Firestore setDoc() never rejects payloads
function sanitizeForFirestore<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}

// Helper for writing complete persistent data across all targets
function saveData(newData: CivicShieldData) {
  try {
    newData.lastUpdated = Date.now();
    const jsonStr = JSON.stringify(newData, null, 2);

    // 1. Write to data/journal_store.json (primary disk persistence)
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(JOURNAL_STORE_PATH, jsonStr, "utf-8");
    } catch (e) {
      console.warn("Failed writing to data/journal_store.json:", e);
    }

    // 2. Write to civic_data.json (canonical master)
    try {
      fs.writeFileSync(CIVIC_DATA_PATH, jsonStr, "utf-8");
    } catch (e) {
      console.warn("Failed writing to civic_data.json:", e);
    }

    // 2b. Also sync to secondary workspace backup files if present so all JSON files match
    const altBackups = [
      path.join(process.cwd(), "civic_data (2).json"),
      path.join(process.cwd(), "civic_data (1).json")
    ];
    for (const altPath of altBackups) {
      try {
        if (fs.existsSync(altPath)) {
          fs.writeFileSync(altPath, jsonStr, "utf-8");
        }
      } catch (e) {}
    }

    // 3. Automatically sync changes directly to src/data/initialData.ts for redeployment retention
    writeInitialDataTs(newData);

    // 4. Asynchronously persist sanitized snapshot to Firestore database
    if (firestore) {
      const firestorePayload = sanitizeForFirestore(newData);
      setDoc(doc(firestore, "campaign", "data"), firestorePayload)
        .then(() => {
          console.log("✓ Successfully persisted updated campaignData to Firestore!");
        })
        .catch((error) => {
          console.error("Failed to write to Firestore:", error);
        });
    }
  } catch (error) {
    console.error("Failed to save data across stores:", error);
  }
}

// Legacy seed ID matchers so old overlapping/inflated seed items are cleanly replaced
// while preserving any genuine user-created items (which use 13-digit timestamp IDs).
const isLegacyCommentId = (id: string) => /^c_(\d+_)?\d{1,2}$/.test(id);
const isLegacyStoryId = (id: string) => /^st_([1-9]|1[0-6])$/.test(id);
const isLegacyReviewId = (id: string) => /^rev_[1-9]$/.test(id);
const isLegacySocialId = (id: string) => /^soc_([1-8]|youtube_1)$/.test(id);

// Smart merge helper ensuring refreshed unique content and realistic 2-year stats sync cleanly across disk & Firestore
function mergeEnrichedContent(target: CivicShieldData): CivicShieldData {
  // 1. Merge Blog Posts (all posts authored by Civic Shield; all comments/replies by unique independent readers)
  const existingPosts = Array.isArray(target.posts) ? [...target.posts] : [];
  const seedPostIds = new Set(SEED_BLOG_POSTS.map((p) => p.id));

  for (const seedPost of SEED_BLOG_POSTS) {
    const idx = existingPosts.findIndex((p) => p.id === seedPost.id);
    if (idx === -1) {
      existingPosts.push(seedPost);
    } else {
      const current = existingPosts[idx];
      // Drop legacy seed comments (c_1..c_12_6) while keeping real user-created comments
      const preservedUserComments = (Array.isArray(current.comments) ? current.comments : []).filter(
        (c) => !isLegacyCommentId(c.id) && !c.id.startsWith("cm_")
      );
      const existingComments = [...seedPost.comments];
      const seedCommentIds = new Set(seedPost.comments.map((c) => c.id));
      for (const uc of preservedUserComments) {
        if (!seedCommentIds.has(uc.id)) {
          existingComments.push(uc);
        }
      }
      // If a user previously liked/modified one of the new cm_* comments, preserve its like count
      const oldCmMap = new Map(
        (Array.isArray(current.comments) ? current.comments : [])
          .filter((c) => c.id.startsWith("cm_"))
          .map((c) => [c.id, c])
      );
      const finalComments = existingComments.map((sc) => {
        const prev = oldCmMap.get(sc.id);
        return prev ? { ...sc, likes: prev.likes ?? sc.likes } : sc;
      });

      const wasInflatedPost = (current.views || 0) > 800 || (current.likes || 0) > 150;
      existingPosts[idx] = {
        ...seedPost,
        title: seedPost.title,
        content: seedPost.content,
        author: "Civic Shield",
        authorRole: "Official Editorial Desk",
        category: seedPost.category,
        tags: seedPost.tags,
        imageUrl: seedPost.imageUrl,
        views: wasInflatedPost ? seedPost.views : Math.max(current.views || 0, seedPost.views || 0),
        likes: wasInflatedPost ? seedPost.likes : Math.max(current.likes || 0, seedPost.likes || 0),
        shares: wasInflatedPost ? seedPost.shares : Math.max(current.shares || 0, seedPost.shares || 0),
        bookmarks: wasInflatedPost ? seedPost.bookmarks : Math.max(current.bookmarks || 0, seedPost.bookmarks || 0),
        comments: finalComments
      };
    }
  }
  // Ensure even user-created posts show Civic Shield as official publisher
  for (let i = 0; i < existingPosts.length; i++) {
    if (!seedPostIds.has(existingPosts[i].id)) {
      existingPosts[i] = {
        ...existingPosts[i],
        author: "Civic Shield",
        authorRole: "Official Editorial Desk"
      };
    }
  }
  existingPosts.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  target.posts = existingPosts;

  // 2. Merge Impact Stories / Reader Feedback (replace legacy st_1..st_16 with unique fb_1..fb_12)
  const existingStoriesRaw = Array.isArray(target.impactStories) ? target.impactStories : [];
  const oldFbMap = new Map(existingStoriesRaw.filter((s) => s.id.startsWith("fb_")).map((s) => [s.id, s]));
  const userStories = existingStoriesRaw.filter((s) => !isLegacyStoryId(s.id) && !s.id.startsWith("fb_"));
  const mergedStories = SEED_IMPACT_STORIES.map((ss) => {
    const prev = oldFbMap.get(ss.id);
    return prev ? { ...ss, helpfulCount: prev.helpfulCount ?? ss.helpfulCount } : ss;
  });
  for (const us of userStories) {
    mergedStories.push(us);
  }
  mergedStories.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  target.impactStories = mergedStories;

  // 3. Merge Book Reviews (replace legacy rev_1..rev_9 with unique br_1..br_7)
  const existingReviewsRaw = Array.isArray(target.bookReviews) ? target.bookReviews : [];
  const userReviews = existingReviewsRaw.filter((r) => !isLegacyReviewId(r.id) && !r.id.startsWith("br_"));
  target.bookReviews = [...SEED_BOOK_REVIEWS, ...userReviews];

  // 4. Merge Social Feed (replace legacy soc_* with realistic sf_* items)
  const existingSocialRaw = Array.isArray(target.socialFeed) ? target.socialFeed : [];
  const userSocial = existingSocialRaw.filter((s) => !isLegacySocialId(s.id) && !s.id.startsWith("sf_"));
  const mergedSocial = [...SEED_SOCIAL_FEED, ...userSocial];
  target.socialFeed = mergedSocial.map((post) =>
    post.platform === "instagram" && post.handle === "@thecivicshield"
      ? { ...post, handle: CIVIC_SHIELD_INSTAGRAM_HANDLE }
      : post
  );

  // 4b. Merge Real Downloadable Evidence Vault Documents
  const existingEvidence = Array.isArray(target.evidence) ? [...target.evidence] : [];
  for (const seedEv of SEED_EVIDENCE_ITEMS) {
    const idx = existingEvidence.findIndex((e) => e.id === seedEv.id);
    if (idx === -1) {
      existingEvidence.push(seedEv);
    } else {
      const cur = existingEvidence[idx];
      const isFakeRemote = !cur.fileUrl || cur.fileUrl.includes("images.unsplash.com");
      if (isFakeRemote || cur.fileUrl.startsWith("/downloads/")) {
        existingEvidence[idx] = {
          ...cur,
          ...seedEv,
          status: cur.status || "approved"
        };
      }
    }
  }
  target.evidence = existingEvidence;

  // 4c. Merge Real Downloadable Case Files
  const existingCases = Array.isArray(target.caseFiles) ? [...target.caseFiles] : [];
  for (const seedCf of SEED_CASE_FILES) {
    const idx = existingCases.findIndex((c) => c.id === seedCf.id);
    if (idx === -1) {
      existingCases.push(seedCf);
    } else {
      const cur = existingCases[idx];
      if (!cur.fileUrl || cur.fileUrl.includes("images.unsplash.com")) {
        existingCases[idx] = { ...cur, ...seedCf };
      }
    }
  }
  target.caseFiles = existingCases;

  // 5. Recalibrate inflated legacy VisitorStats to realistic 2-year student-project numbers
  const curStats = target.visitorStats || ENRICHED_VISITOR_STATS;
  const totalBlogComments = target.posts.reduce((sum, p) => sum + (p.comments?.length || 0), 0);
  const totalBlogViews = target.posts.reduce((sum, p) => sum + (p.views || 0), 0);
  const avgStoryRating = target.impactStories.length > 0
    ? Number((target.impactStories.reduce((acc, s) => acc + (s.helpRating || 4), 0) / target.impactStories.length).toFixed(1))
    : 4.3;
  const isLegacyInflatedStats = (curStats.totalVisitors || 0) > 4000 || (curStats.blogReads || 0) > 8000 || (curStats.handbookDownloads || 0) > 1500;

  if (isLegacyInflatedStats) {
    target.visitorStats = {
      ...ENRICHED_VISITOR_STATS,
      reviewsCount: target.bookReviews.length,
      blogReads: totalBlogViews,
      communityComments: totalBlogComments,
      storiesShared: target.impactStories.length,
      avgHelpfulness: avgStoryRating,
      lastUpdated: Date.now()
    };
  } else {
    target.visitorStats = {
      totalVisitors: Math.max(curStats.totalVisitors || 0, ENRICHED_VISITOR_STATS.totalVisitors),
      gateEntries: Math.max(curStats.gateEntries || 0, ENRICHED_VISITOR_STATS.gateEntries || 0),
      chatInteractions: Math.max(curStats.chatInteractions || 0, ENRICHED_VISITOR_STATS.chatInteractions || 0),
      handbookDownloads: Math.max(curStats.handbookDownloads || 0, ENRICHED_VISITOR_STATS.handbookDownloads),
      templatesDeployed: Math.max(curStats.templatesDeployed || 0, ENRICHED_VISITOR_STATS.templatesDeployed),
      districtsEmpowered: Math.max(curStats.districtsEmpowered || 0, ENRICHED_VISITOR_STATS.districtsEmpowered),
      consultationsGiven: Math.max(curStats.consultationsGiven || 0, ENRICHED_VISITOR_STATS.consultationsGiven),
      pagesRead: Math.max(curStats.pagesRead || 0, ENRICHED_VISITOR_STATS.pagesRead || 0),
      reviewsCount: target.bookReviews.length,
      blogReads: Math.max(curStats.blogReads || 0, totalBlogViews),
      communityComments: totalBlogComments,
      storiesShared: target.impactStories.length,
      challansResolved: Math.max(curStats.challansResolved || 0, ENRICHED_VISITOR_STATS.challansResolved || 0),
      rtisFiled: Math.max(curStats.rtisFiled || 0, ENRICHED_VISITOR_STATS.rtisFiled || 0),
      firsAssisted: Math.max(curStats.firsAssisted || 0, ENRICHED_VISITOR_STATS.firsAssisted || 0),
      avgHelpfulness: avgStoryRating,
      legalFeesSavedInr: Math.max(curStats.legalFeesSavedInr || 0, ENRICHED_VISITOR_STATS.legalFeesSavedInr || 0),
      lastUpdated: Date.now()
    };
  }

  // 6. Sync impact-metrics block with realistic 2-year numbers
  if (Array.isArray(target.blocks)) {
    target.blocks = target.blocks.map((b) => {
      if (b.id === "impact-metrics") {
        return {
          ...b,
          customData: {
            ...b.customData,
            metrics: [
              { label: "Challan Guides Looked Up", value: target.visitorStats!.challansResolved || 14 },
              { label: "RTI Drafts Started", value: target.visitorStats!.rtisFiled || 27 },
              { label: "Total Website Visits", value: target.visitorStats!.totalVisitors || 1480 },
              { label: "PDF Guides Downloaded", value: target.visitorStats!.handbookDownloads || 312 },
              { label: "Sample Templates Opened", value: target.visitorStats!.templatesDeployed || 94 },
              { label: "Procedure Checks", value: target.visitorStats!.firsAssisted || 8 }
            ]
          }
        };
      }
      return b;
    });
  }

  return target;
}

// Load global database
let campaignData = mergeEnrichedContent(loadData());

// Seed initial files of DB across all disk stores
saveData(campaignData);

// Asynchronously sync with Firestore on boot
async function syncWithFirestore() {
  if (!firestore) return;
  try {
    console.log("Syncing database with Firestore on boot...");
    const docRef = doc(firestore, "campaign", "data");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const remoteData = docSnap.data() as CivicShieldData;
      if (remoteData && Array.isArray(remoteData.blocks)) {
        campaignData = mergeEnrichedContent({
          ...campaignData,
          ...remoteData,
          masterPasscode: remoteData.masterPasscode || campaignData.masterPasscode || "lol12ymn",
          bookReviews: remoteData.bookReviews || campaignData.bookReviews || baseInitialData.bookReviews || [],
          caseFiles: remoteData.caseFiles || campaignData.caseFiles || baseInitialData.caseFiles || [],
          impactStories: remoteData.impactStories || campaignData.impactStories || [],
          visitorStats: remoteData.visitorStats || campaignData.visitorStats || baseInitialData.visitorStats
        });
        // Update all local stores with merged data
        saveData(campaignData);
        console.log("✓ Success: Synced and enriched campaignData from persistent Firestore and updated disk stores!");
      }
    } else {
      console.log("No remote database document found in Firestore. Seeding current state...");
      await setDoc(docRef, sanitizeForFirestore(campaignData));
      console.log("✓ Success: Seeded initial campaignData to Firestore!");
    }
  } catch (error) {
    console.error("Failed to sync with Firestore on boot:", error);
  }
}
syncWithFirestore();

// Dynamic Gemini Client getter (supports dynamic or runtime environment keys like GEMINI_API_KEY1)
function getGeminiApiKey(): string | null {
  const candidates = [
    process.env.GEMINI_API_KEY1,
    process.env.gemini_api_key_1,
    process.env["GEMINI_API_KEY_1"],
    process.env["gemini api key 1"],
    process.env.GEMINI_API_KEY,
    process.env.gemini_api_key
  ];

  for (const raw of candidates) {
    if (raw && typeof raw === "string" && raw.trim().length > 0) {
      const cleaned = raw.replace(/^["']|["']$/g, "").trim();
      if (cleaned.length > 0) return cleaned;
    }
  }

  // Scan case-insensitively
  for (const key of Object.keys(process.env)) {
    const lower = key.toLowerCase().replace(/[\s_-]+/g, "");
    if (lower.includes("gemini") && (lower.includes("key1") || lower.includes("key") || lower.includes("1"))) {
      const val = process.env[key];
      if (val && typeof val === "string" && val.trim().length > 0) {
        return val.replace(/^["']|["']$/g, "").trim();
      }
    }
  }

  return null;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = getGeminiApiKey();
  if (apiKey && apiKey.length > 0) {
    try {
      return new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    } catch (err) {
      console.error("Error creating Google GenAI client:", err);
    }
  }
  return null;
}

// Serve static uploads, real downloadable PDF/CSV files, and public images
app.use("/uploads", express.static(UPLOADS_DIR));
app.use("/downloads", express.static(path.join(process.cwd(), "public", "downloads"), {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith(".pdf")) {
      res.setHeader("Content-Type", "application/pdf");
    } else if (filePath.endsWith(".csv")) {
      res.setHeader("Content-Type", "text/csv; charset=utf-8");
    }
  }
}));
app.use("/images", express.static(path.join(process.cwd(), "public", "images")));

// ---------------- API ENDPOINTS ----------------

// Helper to ensure visitorStats structure is complete
function ensureVisitorStats() {
  if (!campaignData.visitorStats) {
    campaignData.visitorStats = {
      ...ENRICHED_VISITOR_STATS,
      reviewsCount: (campaignData.bookReviews || []).length || 7,
      lastUpdated: Date.now()
    };
  }
  if (campaignData.visitorStats.gateEntries === undefined) {
    campaignData.visitorStats.gateEntries = ENRICHED_VISITOR_STATS.gateEntries || 890;
  }
  if (campaignData.visitorStats.chatInteractions === undefined) {
    campaignData.visitorStats.chatInteractions = campaignData.visitorStats.consultationsGiven || 214;
  }
  if (campaignData.visitorStats.pagesRead === undefined) {
    campaignData.visitorStats.pagesRead = ENRICHED_VISITOR_STATS.pagesRead || 1120;
  }
  if (campaignData.visitorStats.reviewsCount === undefined) {
    campaignData.visitorStats.reviewsCount = (campaignData.bookReviews || []).length || 7;
  }
}

// Master Passcode Verification
app.post("/api/verify-passcode", (req, res) => {
  try {
    const { passcode } = req.body;
    const currentPasscode = campaignData.masterPasscode || "lol12ymn";
    if (passcode === currentPasscode) {
      return res.json({ success: true, authorized: true });
    }
    return res.status(401).json({ success: false, authorized: false, error: "Invalid master authorization code." });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Master Passcode Update
app.post("/api/update-passcode", (req, res) => {
  try {
    const { currentPasscode, newPasscode } = req.body;
    const existing = campaignData.masterPasscode || "lol12ymn";
    if (currentPasscode !== existing) {
      return res.status(401).json({ success: false, error: "Current passcode is incorrect." });
    }
    if (!newPasscode || newPasscode.trim().length < 4) {
      return res.status(400).json({ success: false, error: "New passcode must be at least 4 characters long." });
    }
    campaignData.masterPasscode = newPasscode.trim();
    saveData(campaignData);
    console.log("✓ Master passcode successfully updated and saved across disk stores and initialData.ts");
    res.json({ success: true, message: "Master passcode updated and permanently synced across redeployments!" });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Force-sync current campaignData to all disk JSON files and initialData.ts
app.post("/api/sync-to-json-file", (req, res) => {
  try {
    saveData(campaignData);
    res.json({
      success: true,
      message: "Master database successfully committed and synchronized across civic_data.json, data/journal_store.json, and src/data/initialData.ts!",
      lastUpdated: campaignData.lastUpdated,
      questionsCount: campaignData.questions?.length || 0,
      evidenceCount: campaignData.evidence?.length || 0
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Download / export current master JSON file
app.get("/api/export-master-json", (req, res) => {
  try {
    res.setHeader("Content-Disposition", 'attachment; filename="civic_data.json"');
    res.setHeader("Content-Type", "application/json");
    res.send(JSON.stringify(campaignData, null, 2));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Track reading pages in the Interactive Vintage Book
app.post("/api/track-reading-page", (req, res) => {
  try {
    ensureVisitorStats();
    campaignData.visitorStats!.pagesRead = (campaignData.visitorStats!.pagesRead || 1120) + 1;
    campaignData.visitorStats!.lastUpdated = Date.now();
    saveData(campaignData);
    res.json({ success: true, pagesRead: campaignData.visitorStats!.pagesRead });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Track real document / handbook downloads
app.post("/api/track-download", (req, res) => {
  try {
    ensureVisitorStats();
    const { type } = req.body || {};
    campaignData.visitorStats!.handbookDownloads = (campaignData.visitorStats!.handbookDownloads || 312) + 1;
    if (type === "spreadsheet" || type === "template") {
      campaignData.visitorStats!.templatesDeployed = (campaignData.visitorStats!.templatesDeployed || 94) + 1;
    }
    campaignData.visitorStats!.lastUpdated = Date.now();
    saveData(campaignData);
    res.json({
      success: true,
      handbookDownloads: campaignData.visitorStats!.handbookDownloads,
      templatesDeployed: campaignData.visitorStats!.templatesDeployed
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// --- Book Reviews Endpoints ---
app.get("/api/book-reviews", (req, res) => {
  if (!campaignData.bookReviews) {
    campaignData.bookReviews = baseInitialData.bookReviews || [];
  }
  res.json(campaignData.bookReviews);
});

app.post("/api/book-reviews", (req, res) => {
  try {
    const { bookTitle, chapterTitle, reviewerName, rating, reviewText } = req.body;
    if (!reviewText || !reviewerName) {
      return res.status(400).json({ error: "Reviewer name and review text are required." });
    }
    if (!campaignData.bookReviews) {
      campaignData.bookReviews = [];
    }
    const newReview: BookReview = {
      id: "rev_" + Date.now(),
      bookTitle: bookTitle || "The Sovereign Defense Doctrine",
      chapterTitle: chapterTitle || "Chapter I",
      reviewerName: reviewerName.trim(),
      rating: Number(rating) || 5,
      reviewText: reviewText.trim(),
      date: new Date().toISOString().split("T")[0],
      verified: true
    };
    campaignData.bookReviews.unshift(newReview);
    ensureVisitorStats();
    campaignData.visitorStats!.reviewsCount = campaignData.bookReviews.length;
    saveData(campaignData);
    res.json({ success: true, review: newReview, totalReviews: campaignData.bookReviews.length });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/book-reviews/:id", (req, res) => {
  try {
    const { id } = req.params;
    if (campaignData.bookReviews) {
      campaignData.bookReviews = campaignData.bookReviews.filter((r) => r.id !== id);
      ensureVisitorStats();
      campaignData.visitorStats!.reviewsCount = campaignData.bookReviews.length;
      saveData(campaignData);
    }
    res.json({ success: true, message: "Book review removed from persistent store." });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// --- Case Files Endpoints ---
app.get("/api/case-files", (req, res) => {
  if (!campaignData.caseFiles) {
    campaignData.caseFiles = baseInitialData.caseFiles || [];
  }
  res.json(campaignData.caseFiles);
});

app.post("/api/case-files", (req, res) => {
  try {
    const { caseNumber, title, category, status, description, type, fileName, fileUrl, fileSize, verifiedBy } = req.body;
    if (!title || !caseNumber) {
      return res.status(400).json({ error: "Title and Case Number are required." });
    }
    if (!campaignData.caseFiles) {
      campaignData.caseFiles = [];
    }
    const newCaseFile: CaseFile = {
      id: "cf_" + Date.now(),
      caseNumber: caseNumber.trim(),
      title: title.trim(),
      category: category || "Constitutional Rights",
      status: status || "precedent",
      description: description || "",
      type: type || "pdf",
      fileName: fileName || "Case_Document.pdf",
      fileUrl: fileUrl || "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800",
      fileSize: fileSize || "1.5 MB",
      uploadedAt: new Date().toISOString().split("T")[0],
      verifiedBy: verifiedBy || "Civic Legal Research Desk"
    };
    campaignData.caseFiles.unshift(newCaseFile);
    saveData(campaignData);
    res.json({ success: true, caseFile: newCaseFile });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/update-case-file", (req, res) => {
  try {
    const { id, updatedFields } = req.body;
    if (!id || !updatedFields) {
      return res.status(400).json({ error: "Missing case file ID or updatedFields." });
    }
    if (campaignData.caseFiles) {
      campaignData.caseFiles = campaignData.caseFiles.map((cf) => {
        if (cf.id === id) {
          return { ...cf, ...updatedFields };
        }
        return cf;
      });
      saveData(campaignData);
    }
    res.json({ success: true, message: "Case file updated and persisted to disk!" });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/case-files/:id", (req, res) => {
  try {
    const { id } = req.params;
    if (campaignData.caseFiles) {
      campaignData.caseFiles = campaignData.caseFiles.filter((cf) => cf.id !== id);
      saveData(campaignData);
    }
    res.json({ success: true, message: "Case file deleted from disk storage." });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Track a new unique visit
app.post("/api/track-visit", (req, res) => {
  try {
    ensureVisitorStats();
    campaignData.visitorStats!.totalVisitors = (campaignData.visitorStats!.totalVisitors || 1480) + 1;
    campaignData.visitorStats!.lastUpdated = Date.now();
    saveData(campaignData);
    res.json({ success: true, stats: campaignData.visitorStats });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Track an intro gate entry unseal
app.post("/api/track-entry", (req, res) => {
  try {
    ensureVisitorStats();
    campaignData.visitorStats!.gateEntries = (campaignData.visitorStats!.gateEntries || 890) + 1;
    campaignData.visitorStats!.lastUpdated = Date.now();
    saveData(campaignData);
    res.json({ success: true, stats: campaignData.visitorStats });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Track a chat query / consultation interaction
app.post("/api/track-chat", (req, res) => {
  try {
    ensureVisitorStats();
    campaignData.visitorStats!.chatInteractions = (campaignData.visitorStats!.chatInteractions || 214) + 1;
    campaignData.visitorStats!.consultationsGiven = (campaignData.visitorStats!.consultationsGiven || 214) + 1;
    campaignData.visitorStats!.lastUpdated = Date.now();
    saveData(campaignData);
    res.json({ success: true, stats: campaignData.visitorStats });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Track handbook / file download
app.post("/api/track-download", (req, res) => {
  try {
    ensureVisitorStats();
    campaignData.visitorStats!.handbookDownloads = (campaignData.visitorStats!.handbookDownloads || 312) + 1;
    campaignData.visitorStats!.lastUpdated = Date.now();
    saveData(campaignData);
    res.json({ success: true, stats: campaignData.visitorStats });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Admin update of visitor and impact metrics
app.post("/api/update-visitor-stats", (req, res) => {
  try {
    const { stats } = req.body;
    if (stats && typeof stats === "object") {
      ensureVisitorStats();
      campaignData.visitorStats = {
        ...campaignData.visitorStats!,
        ...stats,
        lastUpdated: Date.now()
      };
      saveData(campaignData);
      return res.json({ success: true, stats: campaignData.visitorStats });
    }
    res.status(400).json({ error: "Invalid stats object" });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get all campaigning data
app.get("/api/campaign-data", (req, res) => {
  ensureVisitorStats();
  res.json(campaignData);
});

// Save/Restore full campaign dataset (JSON Import or Direct Copy-Paste on Website)
app.post("/api/save-campaign-data", (req, res) => {
  try {
    let incoming = req.body?.data !== undefined ? req.body.data : req.body;
    if (typeof incoming === "string") {
      try {
        incoming = JSON.parse(incoming);
      } catch (err: any) {
        return res.status(400).json({ error: "Invalid JSON format: " + err.message });
      }
    }
    if (!incoming || typeof incoming !== "object") {
      return res.status(400).json({ error: "Data payload must be a JSON object." });
    }

    // Merge or overwrite cleanly with validation
    campaignData = {
      ...campaignData,
      ...incoming,
      blocks: Array.isArray(incoming.blocks) && incoming.blocks.length > 0 ? incoming.blocks : campaignData.blocks,
      posts: Array.isArray(incoming.posts) ? incoming.posts : campaignData.posts,
      evidence: Array.isArray(incoming.evidence) ? incoming.evidence : campaignData.evidence,
      questions: Array.isArray(incoming.questions) ? incoming.questions : campaignData.questions,
      subscribers: Array.isArray(incoming.subscribers) ? incoming.subscribers : campaignData.subscribers,
      socialFeed: Array.isArray(incoming.socialFeed) ? incoming.socialFeed : campaignData.socialFeed,
      newsletters: Array.isArray(incoming.newsletters) ? incoming.newsletters : campaignData.newsletters,
      caseFiles: Array.isArray(incoming.caseFiles) ? incoming.caseFiles : (campaignData.caseFiles || []),
      bookReviews: Array.isArray(incoming.bookReviews) ? incoming.bookReviews : (campaignData.bookReviews || []),
      masterPasscode: incoming.masterPasscode || campaignData.masterPasscode || "lol12ymn",
      visitorStats: incoming.visitorStats ? { ...campaignData.visitorStats, ...incoming.visitorStats } : campaignData.visitorStats,
      lastUpdated: Date.now()
    };

    saveData(campaignData);
    console.log("✓ Live campaignData updated via direct JSON import/save!");
    res.json({
      success: true,
      message: "Campaign data successfully updated and saved across all storage targets!",
      data: campaignData
    });
  } catch (err: any) {
    console.error("Error in save-campaign-data:", err);
    res.status(500).json({ error: err.message });
  }
});

// List all available backup JSON files in the workspace
app.get("/api/backup-files", (req, res) => {
  try {
    const rootFiles = fs.readdirSync(process.cwd());
    const jsonBackups = rootFiles.filter(f => f.startsWith("civic_data") && f.endsWith(".json"));
    
    // Also check if data/journal_store.json exists
    const filesInfo = jsonBackups.map(filename => {
      const fullPath = path.join(process.cwd(), filename);
      const stats = fs.statSync(fullPath);
      let summary = "";
      let blocksCount = 0;
      let casesCount = 0;
      let reviewsCount = 0;
      let subscribersCount = 0;
      try {
        const raw = fs.readFileSync(fullPath, "utf-8");
        const parsed = JSON.parse(raw);
        blocksCount = parsed.blocks?.length || 0;
        casesCount = parsed.caseFiles?.length || 0;
        reviewsCount = parsed.bookReviews?.length || 0;
        subscribersCount = parsed.subscribers?.length || 0;
        summary = `${blocksCount} sections, ${casesCount} cases, ${reviewsCount} reviews, ${subscribersCount} subscribers`;
      } catch {
        summary = "File unparsed";
      }
      return {
        filename,
        sizeKb: (stats.size / 1024).toFixed(1) + " KB",
        modifiedAt: stats.mtime.toLocaleString(),
        summary,
        isLatest: filename.includes("(2)")
      };
    });

    res.json({ files: filesInfo });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Read the raw content of a specific backup file so user can load it into the copy-paste box
app.get("/api/backup-file-content", (req, res) => {
  try {
    const filename = req.query.filename as string;
    if (!filename || !filename.startsWith("civic_data") || !filename.endsWith(".json") || filename.includes("/") || filename.includes("..")) {
      return res.status(400).json({ error: "Invalid filename parameter" });
    }
    const fullPath = path.join(process.cwd(), filename);
    if (!fs.existsSync(fullPath)) {
      return res.status(404).json({ error: "Backup file not found" });
    }
    const content = fs.readFileSync(fullPath, "utf-8");
    res.json({ filename, content });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 1-Click Restore from an existing backup file
app.post("/api/restore-backup-file", (req, res) => {
  try {
    const { filename } = req.body;
    if (!filename || !filename.startsWith("civic_data") || !filename.endsWith(".json") || filename.includes("/") || filename.includes("..")) {
      return res.status(400).json({ error: "Invalid backup filename parameter" });
    }
    const fullPath = path.join(process.cwd(), filename);
    if (!fs.existsSync(fullPath)) {
      return res.status(404).json({ error: "Specified file does not exist." });
    }
    const raw = fs.readFileSync(fullPath, "utf-8");
    const incoming = JSON.parse(raw);

    campaignData = {
      ...campaignData,
      ...incoming,
      blocks: Array.isArray(incoming.blocks) && incoming.blocks.length > 0 ? incoming.blocks : campaignData.blocks,
      posts: Array.isArray(incoming.posts) ? incoming.posts : campaignData.posts,
      evidence: Array.isArray(incoming.evidence) ? incoming.evidence : campaignData.evidence,
      questions: Array.isArray(incoming.questions) ? incoming.questions : campaignData.questions,
      subscribers: Array.isArray(incoming.subscribers) ? incoming.subscribers : campaignData.subscribers,
      socialFeed: Array.isArray(incoming.socialFeed) ? incoming.socialFeed : campaignData.socialFeed,
      newsletters: Array.isArray(incoming.newsletters) ? incoming.newsletters : campaignData.newsletters,
      caseFiles: Array.isArray(incoming.caseFiles) ? incoming.caseFiles : (campaignData.caseFiles || []),
      bookReviews: Array.isArray(incoming.bookReviews) ? incoming.bookReviews : (campaignData.bookReviews || []),
      masterPasscode: incoming.masterPasscode || campaignData.masterPasscode || "lol12ymn",
      visitorStats: incoming.visitorStats ? { ...campaignData.visitorStats, ...incoming.visitorStats } : campaignData.visitorStats,
      lastUpdated: Date.now()
    };
    saveData(campaignData);
    console.log(`✓ Restored dataset directly from ${filename}!`);
    res.json({ success: true, message: `Successfully applied and updated website from ${filename}!`, data: campaignData });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Update Master Passcode
app.post("/api/update-passcode", (req, res) => {
  try {
    const { passcode } = req.body;
    if (!passcode || typeof passcode !== "string" || passcode.trim().length < 4) {
      return res.status(400).json({ error: "Passcode must be at least 4 characters." });
    }
    campaignData.masterPasscode = passcode.trim();
    saveData(campaignData);
    res.json({ success: true, message: "Master passcode updated successfully!", passcode: campaignData.masterPasscode });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Update blocks layout (for complete customization & drag-n-drop sorting)
app.post("/api/save-blocks", (req, res) => {
  try {
    const { blocks } = req.body;
    if (Array.isArray(blocks)) {
      campaignData.blocks = blocks;
      saveData(campaignData);
      return res.json({ success: true, message: "Campaign layout updated." });
    }
    res.status(400).json({ error: "Invalid blocks payload structure." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Update particular block variables directly (Admin inline typing updates)
app.post("/api/update-block-data", (req, res) => {
  try {
    const { id, customData } = req.body;
    const blockIndex = campaignData.blocks.findIndex((b) => b.id === id);
    if (blockIndex !== -1) {
      campaignData.blocks[blockIndex].customData = {
        ...campaignData.blocks[blockIndex].customData,
        ...customData
      };
      saveData(campaignData);
      return res.json({ success: true, block: campaignData.blocks[blockIndex] });
    }
    res.status(404).json({ error: "Block not found." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Create blog post
app.post("/api/blog", (req, res) => {
  try {
    const { title, content, author, imageUrl } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: "Title and content are required." });
    }
    const newPost: BlogPost = {
      id: "post_" + Date.now(),
      title,
      content,
      author: "Civic Shield",
      authorRole: "Official Editorial Desk",
      date: new Date().toISOString().split("T")[0],
      imageUrl: imageUrl || "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200",
      comments: []
    };
    campaignData.posts.unshift(newPost);
    saveData(campaignData);
    res.json(newPost);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Delete blog post
app.delete("/api/blog/:id", (req, res) => {
  try {
    const { id } = req.params;
    campaignData.posts = campaignData.posts.filter((p) => p.id !== id);
    saveData(campaignData);
    res.json({ success: true, message: "Blog post removed." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Add comment to blog post
app.post("/api/blog/:id/comment", (req, res) => {
  try {
    const { id } = req.params;
    const { author, text, location, role } = req.body;
    if (!text) return res.status(400).json({ error: "Comment text is required." });
    
    const postIndex = campaignData.posts.findIndex((p) => p.id === id);
    if (postIndex !== -1) {
      const newComment = {
        id: "c_" + Date.now(),
        author: (author && author.trim()) || "Anonymous Citizen",
        location: location?.trim() || "India",
        role: role?.trim() || "Reader",
        text: text.trim(),
        likes: 0,
        verified: false,
        date: new Date().toISOString().split("T")[0]
      };
      if (!Array.isArray(campaignData.posts[postIndex].comments)) {
        campaignData.posts[postIndex].comments = [];
      }
      campaignData.posts[postIndex].comments.push(newComment);
      ensureVisitorStats();
      campaignData.visitorStats!.communityComments = (campaignData.visitorStats!.communityComments || 0) + 1;
      saveData(campaignData);
      return res.json(newComment);
    }
    res.status(404).json({ error: "Post not found." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Increment blog post view count
app.post("/api/blog/:id/view", (req, res) => {
  try {
    const { id } = req.params;
    const postIndex = campaignData.posts.findIndex((p) => p.id === id);
    if (postIndex !== -1) {
      campaignData.posts[postIndex].views = (campaignData.posts[postIndex].views || 0) + 1;
      ensureVisitorStats();
      campaignData.visitorStats!.blogReads = (campaignData.visitorStats!.blogReads || 0) + 1;
      saveData(campaignData);
      return res.json({ views: campaignData.posts[postIndex].views });
    }
    res.status(404).json({ error: "Post not found." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Toggle/increment blog post like count
app.post("/api/blog/:id/like", (req, res) => {
  try {
    const { id } = req.params;
    const { delta } = req.body || {};
    const step = delta === -1 ? -1 : 1;
    const postIndex = campaignData.posts.findIndex((p) => p.id === id);
    if (postIndex !== -1) {
      campaignData.posts[postIndex].likes = Math.max(0, (campaignData.posts[postIndex].likes || 0) + step);
      saveData(campaignData);
      return res.json({ likes: campaignData.posts[postIndex].likes });
    }
    res.status(404).json({ error: "Post not found." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Like a comment on a blog post
app.post("/api/blog/:postId/comment/:commentId/like", (req, res) => {
  try {
    const { postId, commentId } = req.params;
    const { delta } = req.body || {};
    const step = delta === -1 ? -1 : 1;
    const postIndex = campaignData.posts.findIndex((p) => p.id === postId);
    if (postIndex !== -1) {
      const cIdx = campaignData.posts[postIndex].comments.findIndex((c) => c.id === commentId);
      if (cIdx !== -1) {
        const nextLikes = Math.max(0, (campaignData.posts[postIndex].comments[cIdx].likes || 0) + step);
        campaignData.posts[postIndex].comments[cIdx].likes = nextLikes;
        saveData(campaignData);
        return res.json({ likes: nextLikes });
      }
    }
    res.status(404).json({ error: "Comment not found." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Delete comment on blog post
app.delete("/api/blog/:postId/comment/:commentId", (req, res) => {
  try {
    const { postId, commentId } = req.params;
    const postIndex = campaignData.posts.findIndex((p) => p.id === postId);
    if (postIndex !== -1) {
      campaignData.posts[postIndex].comments = campaignData.posts[postIndex].comments.filter((c) => c.id !== commentId);
      saveData(campaignData);
      return res.json({ success: true, message: "Comment permanently deleted." });
    }
    res.status(404).json({ error: "Post not found." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// --- Citizen Impact Stories & Feedback Endpoints ---
app.get("/api/impact-stories", (req, res) => {
  res.json(campaignData.impactStories || []);
});

app.post("/api/impact-stories", (req, res) => {
  try {
    const { name, city, role, category, outcomeTitle, story, helpRating, lawUsed, amountSaved } = req.body;
    if (!name || !story || !outcomeTitle) {
      return res.status(400).json({ error: "Name, headline, and story are required." });
    }
    const newStory: ImpactStory = {
      id: "st_" + Date.now(),
      name: String(name).trim(),
      city: String(city || "India").trim(),
      role: String(role || "Citizen Contributor").trim(),
      category: category || "Platform Feedback",
      outcomeTitle: String(outcomeTitle).trim(),
      story: String(story).trim(),
      helpRating: Math.min(5, Math.max(1, Number(helpRating) || 5)),
      date: new Date().toISOString().split("T")[0],
      lawUsed: lawUsed ? String(lawUsed).trim() : undefined,
      amountSaved: amountSaved ? String(amountSaved).trim() : undefined,
      helpfulCount: 1,
      verified: true
    };
    if (!Array.isArray(campaignData.impactStories)) {
      campaignData.impactStories = [];
    }
    campaignData.impactStories.unshift(newStory);
    ensureVisitorStats();
    campaignData.visitorStats!.storiesShared = campaignData.impactStories.length;
    const totalRating = campaignData.impactStories.reduce((acc, s) => acc + (s.helpRating || 5), 0);
    campaignData.visitorStats!.avgHelpfulness = Number((totalRating / campaignData.impactStories.length).toFixed(1));
    saveData(campaignData);
    res.json(newStory);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

app.post("/api/impact-stories/:id/helpful", (req, res) => {
  try {
    const { id } = req.params;
    const { delta } = req.body || {};
    const step = delta === -1 ? -1 : 1;
    const stories = campaignData.impactStories || [];
    const idx = stories.findIndex((s) => s.id === id);
    if (idx !== -1) {
      stories[idx].helpfulCount = Math.max(0, (stories[idx].helpfulCount || 0) + step);
      saveData(campaignData);
      return res.json({ helpfulCount: stories[idx].helpfulCount });
    }
    res.status(404).json({ error: "Story not found." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

app.delete("/api/impact-stories/:id", (req, res) => {
  try {
    const { id } = req.params;
    campaignData.impactStories = (campaignData.impactStories || []).filter((s) => s.id !== id);
    saveData(campaignData);
    res.json({ success: true });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Create evidence file list entry
app.post("/api/evidence", (req, res) => {
  try {
    const { title, description, type, fileName, fileUrl, verifiedBy, fileSize } = req.body;
    if (!title || !fileUrl) {
      return res.status(400).json({ error: "Title and file link are required." });
    }
    const newItem: EvidenceItem = {
      id: "ev_" + Date.now(),
      title,
      description: description || "Unofficial campaign evidence file",
      type: type || "pdf",
      fileName: fileName || "unnamed_document",
      fileUrl,
      uploadedAt: new Date().toISOString().split("T")[0],
      fileSize: fileSize || "Unknown size",
      verifiedBy: verifiedBy || "Campaign Lead"
    };
    campaignData.evidence.unshift(newItem);
    saveData(campaignData);
    res.json(newItem);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Delete evidence entry
app.delete("/api/evidence/:id", (req, res) => {
  try {
    const { id } = req.params;
    campaignData.evidence = campaignData.evidence.filter((ev) => ev.id !== id);
    saveData(campaignData);
    res.json({ success: true, message: "Evidence dossier removed." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Update evidence entry
app.post("/api/update-evidence", (req, res) => {
  try {
    const { id, updatedFields } = req.body;
    if (!id || !updatedFields) {
      return res.status(400).json({ error: "Missing ID or updatedFields." });
    }
    campaignData.evidence = campaignData.evidence.map((ev) => {
      if (ev.id === id) {
        return { ...ev, ...updatedFields };
      }
      return ev;
    });
    saveData(campaignData);
    res.json({ success: true, message: "Evidence dossier updated." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Newsletter subscription
app.post("/api/subscribe", (req, res) => {
  try {
    const { email } = req.body;
    if (!email || !email.includes("@")) {
      return res.status(400).json({ error: "A valid email address is required." });
    }
    // Avoid double subscribers
    const exists = campaignData.subscribers.some((s) => s.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return res.json({ success: true, alreadySubscribed: true, message: "Email is already registered!" });
    }
    const newSub: NewsletterSub = {
      id: "sub_" + Date.now(),
      email,
      subscribedAt: new Date().toLocaleString()
    };
    campaignData.subscribers.push(newSub);
    saveData(campaignData);
    res.json({ success: true, subscription: newSub, message: "Thank you for subscribing to Civic Shield!" });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Delete newsletter subscriber
app.delete("/api/subscribe/:id", (req, res) => {
  try {
    const { id } = req.params;
    campaignData.subscribers = campaignData.subscribers.filter((s) => s.id !== id);
    saveData(campaignData);
    res.json({ success: true, message: "Subscriber removed from pool." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// File upload (base64 upload for PDFs, videos, images, sheets)
app.post("/api/upload", (req, res) => {
  try {
    const { fileName, fileType, fileData, title, description, verifiedBy, status, submittedBy } = req.body;
    if (!fileName || !fileData) {
      return res.status(400).json({ error: "Missing uploaded file components." });
    }
    
    // Extract base64 or external link
    let fileUrl = "";
    let calculatedSize = "";
    let finalFileName = fileName;

    if (fileData.startsWith("http://") || fileData.startsWith("https://")) {
      fileUrl = fileData;
      calculatedSize = "URL Link";
      finalFileName = fileName || "External Web Resource";
    } else {
      // Extract base64
      const matches = fileData.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      if (!matches || matches.length !== 3) {
        return res.status(400).json({ error: "Incorrect base64 document stream." });
      }
      
      const buffer = Buffer.from(matches[2], "base64");
      const sanitizedSafeName = Date.now() + "_" + fileName.replace(/[^a-zA-Z0-9.\-_]/g, "_");
      const finalFilePath = path.join(UPLOADS_DIR, sanitizedSafeName);
      
      fs.writeFileSync(finalFilePath, buffer);
      
      fileUrl = `/uploads/${sanitizedSafeName}`;
      calculatedSize = (buffer.length / (1024 * 1024)).toFixed(2) + " MB";
    }
    
    // Check if submitted resource requires approval
    const isPending = status === "pending" || (typeof verifiedBy === "string" && verifiedBy.toLowerCase().includes("pending"));
    const resourceStatus = isPending ? "pending" : (status || "approved");

    const newEvidence: EvidenceItem = {
      id: "ev_" + Date.now(),
      title: title || finalFileName,
      description: description || "Uploaded citizen legal resource material",
      type: fileType || "pdf",
      fileName: finalFileName,
      fileUrl: fileUrl,
      uploadedAt: new Date().toISOString().split("T")[0],
      fileSize: calculatedSize,
      verifiedBy: isPending ? "Pending Verification" : (verifiedBy || "Campaign Legal Desk"),
      status: resourceStatus,
      submittedBy: submittedBy || (isPending ? "Citizen Contributor" : "Campaign Administrator")
    };
    
    campaignData.evidence.unshift(newEvidence);
    saveData(campaignData);
    
    res.json(newEvidence);
  } catch (error: any) {
    console.error("Upload process crash:", error);
    res.status(500).json({ error: "Failed to upload file to the server: " + error.message });
  }
});

// Approve a submitted legal resource
app.post("/api/evidence/:id/approve", (req, res) => {
  try {
    const { id } = req.params;
    const evIndex = campaignData.evidence.findIndex((e) => e.id === id);
    if (evIndex !== -1) {
      campaignData.evidence[evIndex].status = "approved";
      campaignData.evidence[evIndex].verifiedBy = "Campaign Legal Desk (Approved)";
      saveData(campaignData);
      return res.json({ success: true, evidence: campaignData.evidence[evIndex] });
    }
    res.status(404).json({ error: "Legal resource not found." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Reject or Remove a submitted legal resource
app.post("/api/evidence/:id/reject", (req, res) => {
  try {
    const { id } = req.params;
    campaignData.evidence = campaignData.evidence.filter((e) => e.id !== id);
    saveData(campaignData);
    res.json({ success: true, message: "Resource submission removed." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Autonomous offline knowledge & response engine for Civic Shield (Key-Free)
function getOfflineSmartAnswer(text: string): { answered: boolean; answer: string; repliedBy: string; category?: string } {
  const result = getAutonomousLegalResponse(text);
  return {
    answered: result.answered,
    answer: result.answer,
    repliedBy: result.repliedBy,
    category: result.category
  };
}

// Automatically send email notification to the civic campaign champion on new anonymous questions
async function sendQuestionEmailNotification(question: AnonymousQuestion) {
  const recipient = "thecivicshield@gmail.com";
  const subject = `🛡️ [Civic Shield Alert] New Anonymous Question Received (${question.id})`;
  const body = `Hello Civic Shield Champion,

A new anonymous legal query has been submitted through your Civic Shield website:

- Question ID: ${question.id}
- Submitted At: ${question.timestamp}
- Message Content:
"${question.text}"

Please visit your Administration Operations Center to review, answer, or publish this query publicly.

Best regards,
Civic Shield Alert System`;

  const logId = "mail_" + Date.now();
  const newLog: NotificationLog = {
    id: logId,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " " + new Date().toLocaleDateString(),
    recipient,
    subject,
    body,
    status: 'simulated',
    previewUrl: undefined
  };

  try {
    // Dynamic import of nodemailer to shield the startup from module resolution errors
    const nodemailerModule = await import("nodemailer");
    const nodemailer = (nodemailerModule as any).default || nodemailerModule;

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    let transporter;
    if (smtpHost && smtpUser && smtpPass) {
      transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort || "587"),
        secure: smtpPort === "465",
        auth: {
          user: smtpUser,
          pass: smtpPass
        }
      });
      newLog.status = 'sent';
    } else {
      // Create a test account automatically via Ethereal to output a genuine preview URL
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass
        }
      });
    }

    const info = await transporter.sendMail({
      from: '"Civic Shield Notification" <no-reply@civicshield.org>',
      to: recipient,
      subject: subject,
      text: body,
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px; max-width: 600px; color: #1e293b; background-color: #ffffff;">
          <h2 style="color: #0f172a; margin-top: 0; border-bottom: 2px solid #d4af37; padding-bottom: 10px;">🛡️ Civic Shield Notification</h2>
          <p>Hello Civic Shield Champion,</p>
          <p>A new anonymous legal query has been submitted through your Civic Shield website:</p>
          <div style="background-color: #f8fafc; border-left: 4px solid #d4af37; padding: 15px; margin: 20px 0; border-radius: 4px; font-style: italic; color: #334155;">
            "${question.text}"
          </div>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #64748b; width: 120px;">Question ID:</td>
              <td style="padding: 6px 0; font-family: monospace;">${question.id}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #64748b;">Submitted At:</td>
              <td>${question.timestamp}</td>
            </tr>
          </table>
          <p style="margin-bottom: 30px;">Please check your Operations Center Dashboard to answer or publish this question.</p>
          <div style="font-size: 11px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 15px;">
            This email was automatically triggered on anonymous question submit. For offline sandbox tests, log feeds are simulated via Ethereal.
          </div>
        </div>
      `
    });

    if (newLog.status === 'simulated') {
      const previewUrl = nodemailer.getTestMessageUrl(info);
      if (previewUrl) {
        newLog.previewUrl = previewUrl;
        console.log(`[Email Notification] Email simulated on Ethereal sandbox. Preview: ${previewUrl}`);
      }
    } else {
      console.log(`[Email Notification] Email sent successfully to ${recipient}. Message Id: ${info.messageId}`);
    }
  } catch (err: any) {
    console.error("Failed to deliver question email notification:", err);
    newLog.status = 'failed';
    newLog.body = `${newLog.body}\n\n[ERROR LOG]: ${err.message || err}`;
  }

  // Push log to state
  if (!campaignData.notificationLogs) {
    campaignData.notificationLogs = [];
  }
  campaignData.notificationLogs.unshift(newLog);
  if (campaignData.notificationLogs.length > 50) {
    campaignData.notificationLogs = campaignData.notificationLogs.slice(0, 50);
  }
}

// AI Legal Advice Engine with Google GenAI & Multi-Tier Resilient Pipeline
async function generateAiLegalAnswer(
  text: string, 
  history: Array<{ role: string; content: string }> = [],
  quickRead: boolean = false
): Promise<{ answer: string; repliedBy: string; sources?: Array<{ title: string; url: string }> }> {
  const systemInstruction = quickRead
    ? `You are the Official AI Legal Advocate & Constitutional Advisor for Civic Shield (https://thecivicshield.org) operating in "Quick Read / Executive Brief" mode.
The citizen requires a fast, high-level, ultra-condensed summary for immediate situational awareness (e.g., roadside traffic stop, urgent police questioning, rapid legal triage).

STRICT CONDENSED FORMAT (Keep under 140 words total):
⚡ **DIRECT VERDICT / BOTTOM LINE**: Exactly 1-2 punchy, unambiguous sentences answering the question directly.
⚖️ **CORE LEGAL RIGHTS & STATUTES**: Exactly 2-3 brief bullet points (maximum 1 line each) highlighting the essential Articles/Sections/Precedents (e.g., Art 21, Sec 185 BNSS/165 CrPC, Puttaswamy).
🎯 **WHAT TO DO / WHAT TO SAY**: A single, assertive, polite 1-2 sentence script or concrete action the citizen should immediately use.

Do NOT provide lengthy historical background, academic treatise, or filler. Deliver only high-impact, actionable, scannable clarity.`
    : `You are the Official AI Legal Advocate & Constitutional Advisor for Civic Shield (https://thecivicshield.org).
You function as an intelligent, empathetic, authoritative, and practical AI legal assistant (similar to ChatGPT / Gemini) tailored for public legal literacy, constitutional rights, administrative justice, police interactions, RTI, tenant rights, consumer protection, and pro-se self-representation.

Core Guidelines:
1. Answer ANY Question: Thoroughly address the user's specific prompt or situation directly and dynamically. If they ask a conversational, general, hypothetical, or follow-up question (e.g., "why do I need to know them", "how do I do this", "is it legal", "what is civic shield", "draft a notice for me"), answer that exact question directly with nuanced, high-value explanations.
2. Structured Markdown:
   - Direct clear assessment & answer
   - Relevant statutory provisions, Constitutional Articles (e.g., Art 14, 19(1)(a), 20(3), 21, 22, 32, 226), or Landmark Supreme Court Precedents (e.g., D.K. Basu, Lalita Kumari, Puttaswamy, Arnesh Kumar) when applicable
   - Step-by-step actionable advice for the citizen
   - Assertive, polite sample dialogue or scripts if relevant
3. Tone: Calm, fearless, objective, empowering, and articulate.`;

  // Tier 1: Dynamic Gemini API Integration with Multi-Model Fallback and Retry
  const geminiAi = getGeminiClient();
  if (geminiAi) {
    // Build sanitized multi-turn contents array ensuring strictly alternating user / model roles
    const formattedContents: any[] = [];
    
    if (Array.isArray(history) && history.length > 0) {
      for (const item of history.slice(-10)) {
        if (!item || !item.content || typeof item.content !== "string" || !item.content.trim()) continue;
        const normalizedRole: "user" | "model" = item.role === "model" || item.role === "assistant" ? "model" : "user";
        
        // Merge consecutive identical roles to prevent Gemini 400 Bad Request error
        if (formattedContents.length > 0 && formattedContents[formattedContents.length - 1].role === normalizedRole) {
          formattedContents[formattedContents.length - 1].parts[0].text += `\n\n${item.content.trim()}`;
        } else {
          formattedContents.push({
            role: normalizedRole,
            parts: [{ text: item.content.trim() }]
          });
        }
      }
    }

    // Ensure the last item in contents is the user's latest query
    if (formattedContents.length > 0 && formattedContents[formattedContents.length - 1].role === "user") {
      const lastText = formattedContents[formattedContents.length - 1].parts[0].text;
      if (!lastText.includes(text.trim())) {
        formattedContents[formattedContents.length - 1].parts[0].text += `\n\nCitizen Query: ${text.trim()}`;
      }
    } else {
      formattedContents.push({
        role: "user",
        parts: [{ text: text.trim() }]
      });
    }

    // Direct generation models (Gemini 3.1 Flash Lite, 3.8 Flash, 3.6 Flash)
    const directModels = [
      { name: "gemini-3.1-flash-lite", label: "Gemini 3.1 Flash Lite" },
      { name: "gemini-3.8-flash", label: "Gemini 3.8 Flash" },
      { name: "gemini-3.6-flash", label: "Gemini 3.6 Flash" },
      { name: "gemini-flash-latest", label: "Gemini Flash" }
    ];

    for (const modelConfig of directModels) {
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const response = await geminiAi.models.generateContent({
            model: modelConfig.name,
            contents: formattedContents,
            config: {
              systemInstruction,
              temperature: quickRead ? 0.3 : 0.6,
              maxOutputTokens: quickRead ? 600 : 1800,
            }
          });

          if (response.text && response.text.trim().length > 0) {
            return {
              answer: response.text.trim(),
              repliedBy: `AI Legal Advocate (${modelConfig.label}${quickRead ? " • Quick Read" : ""})`
            };
          }
        } catch (modelErr: any) {
          const errMsg = modelErr?.message || String(modelErr);
          const is503 = errMsg.includes("503") || errMsg.includes("UNAVAILABLE") || errMsg.includes("high demand");
          if (is503 && attempt === 0) {
            await new Promise((resolve) => setTimeout(resolve, 300));
            continue;
          }
          break;
        }
      }
    }
  }

  // Tier 2: Secondary Cloud AI Fallback (OpenAI if available via environment variable)
  const openAiKey = process.env.OPENAI_API_KEY;
  if (openAiKey && openAiKey.startsWith("sk-")) {
    try {
      const messages: any[] = [
        { role: "system", content: systemInstruction }
      ];
      if (Array.isArray(history)) {
        for (const h of history.slice(-6)) {
          messages.push({
            role: h.role === "user" ? "user" : "assistant",
            content: h.content
          });
        }
      }
      messages.push({ role: "user", content: text });

      const openAiRes = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${openAiKey.trim()}`
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages,
          max_tokens: quickRead ? 280 : 700,
          temperature: quickRead ? 0.3 : 0.6
        })
      });

      if (openAiRes.ok) {
        const data = await openAiRes.json();
        const content = data.choices?.[0]?.message?.content;
        if (content && content.trim()) {
          return {
            answer: content.trim(),
            repliedBy: `AI Legal Advocate (OpenAI GPT-4o${quickRead ? " • Quick Read" : ""})`
          };
        }
      }
    } catch (openAiError: any) {
      console.warn("OpenAI fallback failed:", openAiError.message || openAiError);
    }
  }

  // Tier 3: Autonomous Dynamic Legal Knowledge Engine
  const autoMatch = getAutonomousLegalResponse(text);
  if (autoMatch.answered && autoMatch.answer) {
    let answerText = autoMatch.answer;
    if (quickRead) {
      const lines = answerText.split("\n").filter(l => l.trim().length > 0);
      const topLines = lines.slice(0, 4).join("\n");
      answerText = `⚡ **Quick Read Summary**\n\n${topLines}\n\n*Toggle off Quick Read for complete statutory provisions.*`;
    }
    return {
      answer: answerText,
      repliedBy: (autoMatch.repliedBy || "AI Legal Advocate (Civic Shield Engine)") + (quickRead ? " • Quick Read" : "")
    };
  }

  if (quickRead) {
    return {
      answer: `⚡ **Quick Read Summary: "${text.trim()}"**\n\n` +
        `• **Direct Rule**: Officials must possess explicit statutory jurisdiction for any order. You always have the legal right to ask for the authorizing section.\n` +
        `• **Constitutional Anchors**: Device privacy is protected under Article 21; right against self-incrimination is protected under Article 20(3). Recording in public is protected under Article 19(1)(a).\n` +
        `• **What to Say**: *"Officer, I am cooperating with lawful directives. Please cite the specific statutory section authorizing this request."*`,
      repliedBy: "AI Legal Advocate (Civic Shield Engine • Quick Read)"
    };
  }

  return {
    answer: `### Civic Shield Advisory: "${text.trim()}"\n\n` +
      `1. **Statutory Due Process:** Every official action or directive must have backing in enacted law or procedural guidelines. You have the right to ask: *"Officer/Official, could you please cite the specific statutory section or rule under which this is requested?"*\n` +
      `2. **Right to Record & Observe:** Citizens may peacefully record interactions in public spaces without interfering with official duties (Article 19(1)(a)).\n` +
      `3. **Protection of Privacy & Self-Incrimination:** You cannot be compelled to unlock devices or provide self-incriminating statements without a lawful warrant or magistrate order (Articles 20(3) & 21).\n` +
      `4. **Remedies & Redressal:** If your rights are compromised, remedies include filing a First Information Report (FIR), approaching the Magistrate under Section 156(3) CrPC, or initiating a Writ Petition under Article 226/32.`,
    repliedBy: "AI Legal Advocate (Civic Shield Engine)"
  };
}

// Interactive Multi-Turn AI Chat Endpoint (ChatGPT / Gemini style)
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history, quickRead } = req.body;
    if (!message || typeof message !== "string" || message.trim().length === 0) {
      return res.status(400).json({ error: "Message cannot be empty." });
    }

    const isQuickRead = Boolean(quickRead);
    const aiResult = await generateAiLegalAnswer(
      message.trim(), 
      Array.isArray(history) ? history : [],
      isQuickRead
    );
    
    // Track chat interaction count in visitor stats
    ensureVisitorStats();
    if (campaignData.visitorStats) {
      campaignData.visitorStats.chatInteractions = (campaignData.visitorStats.chatInteractions || 0) + 1;
      campaignData.visitorStats.consultationsGiven = (campaignData.visitorStats.consultationsGiven || 0) + 1;
    }

    // Record every Q&A into campaignData.questions so it can be reviewed, edited, and added to the FAQ
    const recordedQA: AnonymousQuestion = {
      id: "qa_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
      text: message.trim(),
      answer: aiResult.answer,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " • " + new Date().toLocaleDateString(),
      answered: true,
      repliedBy: aiResult.repliedBy || "AI Legal Advocate",
      sources: aiResult.sources || [],
      isPublic: false,
      isFAQ: false,
      category: isQuickRead ? "Quick Read" : "Constitutional Rights"
    };

    if (!Array.isArray(campaignData.questions)) {
      campaignData.questions = [];
    }
    campaignData.questions.unshift(recordedQA);
    saveData(campaignData);

    return res.json({
      success: true,
      answer: aiResult.answer,
      repliedBy: aiResult.repliedBy,
      sources: aiResult.sources || [],
      quickRead: isQuickRead,
      recordedQA: recordedQA
    });
  } catch (error: any) {
    console.error("Error in /api/chat:", error);
    res.status(500).json({ error: error.message || "Failed to process chat message." });
  }
});

// Submit an anonymous question (with real-time smart answer from Gemini Search Grounding / Cloud AI / Legal Engine)
app.post("/api/questions", async (req, res) => {
  try {
    const { text, timestamp } = req.body;
    if (!text || text.trim().length === 0) {
      return res.status(400).json({ error: "Question cannot be empty." });
    }
    
    const newQuestion: AnonymousQuestion = {
      id: "q_" + Date.now(),
      text,
      timestamp: timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " " + new Date().toLocaleDateString(),
      answered: false,
      isPublic: true,
      isFAQ: false,
      category: "Citizen Query"
    };
    
    // Generate authoritative legal answer in real time using Gemini AI with Google Search Grounding
    const aiResult = await generateAiLegalAnswer(text);
    if (aiResult && aiResult.answer) {
      newQuestion.answered = true;
      newQuestion.answer = aiResult.answer;
      newQuestion.repliedBy = aiResult.repliedBy;
      if (aiResult.sources && aiResult.sources.length > 0) {
        newQuestion.sources = aiResult.sources;
      }
    } else {
      newQuestion.answer = "Thank you for reaching out to Civic Shield! We have received your query. A campaign legal advocate has been notified of your question, and we will review and reply here shortly.";
      newQuestion.answered = false;
      newQuestion.repliedBy = "Campaign Legal Desk";
    }
    
    // Send email notification in the background so the response is very fast for the user!
    sendQuestionEmailNotification(newQuestion).catch((err) => {
      console.error("Async email notification error:", err);
    });

    campaignData.questions.unshift(newQuestion);
    saveData(campaignData);
    res.json(newQuestion);
  } catch (e: any) {
    console.error("Error submitting question:", e);
    res.status(500).json({ error: e.message });
  }
});

// Full update / edit a question & answer (for adding or refining FAQ entries)
app.put("/api/questions/:id", (req, res) => {
  try {
    const { id } = req.params;
    const { text, answer, repliedBy, isPublic, isFAQ, category } = req.body;
    const qIndex = campaignData.questions.findIndex((q) => q.id === id);
    if (qIndex !== -1) {
      if (typeof text === "string" && text.trim().length > 0) {
        campaignData.questions[qIndex].text = text.trim();
      }
      if (typeof answer === "string") {
        campaignData.questions[qIndex].answer = answer;
        campaignData.questions[qIndex].answered = !!answer.trim();
      }
      if (typeof repliedBy === "string") {
        campaignData.questions[qIndex].repliedBy = repliedBy;
      }
      if (typeof isPublic === "boolean") {
        campaignData.questions[qIndex].isPublic = isPublic;
      }
      if (typeof isFAQ === "boolean") {
        campaignData.questions[qIndex].isFAQ = isFAQ;
        if (isFAQ) {
          campaignData.questions[qIndex].isPublic = true;
        }
      }
      if (typeof category === "string") {
        campaignData.questions[qIndex].category = category;
      }
      saveData(campaignData);
      return res.json({ success: true, question: campaignData.questions[qIndex] });
    }
    res.status(404).json({ error: "Question not found." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Toggle FAQ status on a question & answer
app.post("/api/questions/:id/toggle-faq", (req, res) => {
  try {
    const { id } = req.params;
    const qIndex = campaignData.questions.findIndex((q) => q.id === id);
    if (qIndex !== -1) {
      const currentFaq = Boolean(campaignData.questions[qIndex].isFAQ);
      const nextFaq = !currentFaq;
      campaignData.questions[qIndex].isFAQ = nextFaq;
      if (nextFaq) {
        campaignData.questions[qIndex].isPublic = true;
      }
      saveData(campaignData);
      return res.json({ 
        success: true, 
        isFAQ: nextFaq, 
        question: campaignData.questions[qIndex] 
      });
    }
    res.status(404).json({ error: "Question not found." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Answer or Update a question (Admin custom response / edit)
app.post("/api/questions/:id/answer", (req, res) => {
  try {
    const { id } = req.params;
    const { answer, repliedBy, isPublic } = req.body;
    
    const qIndex = campaignData.questions.findIndex((q) => q.id === id);
    if (qIndex !== -1) {
      campaignData.questions[qIndex].answer = answer || "";
      campaignData.questions[qIndex].answered = !!answer;
      campaignData.questions[qIndex].repliedBy = repliedBy || "Campaign Manager";
      if (typeof isPublic === "boolean") {
        campaignData.questions[qIndex].isPublic = isPublic;
      }
      saveData(campaignData);
      return res.json(campaignData.questions[qIndex]);
    }
    res.status(404).json({ error: "Question not found." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Delete anonymous question
app.delete("/api/questions/:id", (req, res) => {
  try {
    const { id } = req.params;
    campaignData.questions = campaignData.questions.filter((q) => q.id !== id);
    saveData(campaignData);
    res.json({ success: true, message: "Question removed." });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// ---------------- Campaign social-feed endpoints ----------------

// Create a new social post
app.post("/api/social-feed", (req, res) => {
  try {
    const { platform, content, imageUrl } = req.body;
    if (!platform || !content) {
      return res.status(400).json({ error: "Platform and content are required." });
    }
    
    // Ensure socialFeed array exists
    if (!campaignData.socialFeed) {
      campaignData.socialFeed = [];
    }

    const newSocialPost = {
      id: "soc_" + Date.now(),
      platform,
      username: platform === "twitter" ? "Civic Shield Campaign" : platform === "linkedin" ? "Civic Shield Foundation" : platform === "youtube" ? "Civic Shield Channel" : platform === "instagram" ? "Civic Shield" : "Civic Shield - Citizens Legal Alliance",
      handle: platform === "twitter" ? "@TheCivicShield" : platform === "linkedin" ? "linkedin.com/company/civicshield" : platform === "youtube" ? "youtube.com/@civicshield" : platform === "instagram" ? CIVIC_SHIELD_INSTAGRAM_HANDLE : "/civicshield",
      content,
      imageUrl: imageUrl || undefined,
      timestamp: "Just now",
      likes: 0,
      shares: 0,
      comments: 0
    };

    campaignData.socialFeed.unshift(newSocialPost);
    saveData(campaignData);
    res.json(newSocialPost);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Cached server-side Instagram Graph API live feed proxy (reads INSTAGRAM_ACCESS_TOKEN from env/Secrets)
let instagramCache: { fetchedAt: number; payload: any } | null = null;
app.get("/api/instagram-feed", async (req, res) => {
  const token = (process.env.INSTAGRAM_ACCESS_TOKEN || "").trim();
  const basePayload = {
    handle: CIVIC_SHIELD_INSTAGRAM_HANDLE,
    profileUrl: CIVIC_SHIELD_INSTAGRAM_URL,
    embedUrl: CIVIC_SHIELD_INSTAGRAM_EMBED_URL
  };

  if (!token) {
    return res.json({ ...basePayload, connected: false, posts: [] });
  }

  // Return cached response for 5 minutes to avoid hitting Instagram rate limits
  if (instagramCache && Date.now() - instagramCache.fetchedAt < 5 * 60 * 1000) {
    return res.json(instagramCache.payload);
  }

  try {
    const apiUrl = `https://graph.instagram.com/me/media?fields=id,caption,media_url,permalink,media_type,thumbnail_url,timestamp&limit=9&access_token=${encodeURIComponent(token)}`;
    const igRes = await fetch(apiUrl);
    if (!igRes.ok) {
      const errText = await igRes.text();
      console.warn("Instagram Graph API error:", igRes.status, errText);
      return res.json({ ...basePayload, connected: false, error: "Could not refresh Instagram posts right now.", posts: [] });
    }
    const json: any = await igRes.json();
    const posts = Array.isArray(json.data)
      ? json.data.map((m: any) => ({
          id: m.id,
          caption: m.caption || "",
          mediaUrl: m.media_type === "VIDEO" ? m.thumbnail_url || m.media_url : m.media_url,
          permalink: m.permalink || CIVIC_SHIELD_INSTAGRAM_URL,
          mediaType: m.media_type || "IMAGE",
          timestamp: m.timestamp || ""
        }))
      : [];
    const payload = { ...basePayload, connected: true, syncedAt: new Date().toISOString(), posts };
    instagramCache = { fetchedAt: Date.now(), payload };
    return res.json(payload);
  } catch (err: any) {
    console.warn("Instagram fetch failed:", err?.message || err);
    return res.json({ ...basePayload, connected: false, error: "Instagram sync unavailable.", posts: [] });
  }
});

// Delete a social post
app.delete("/api/social-feed/:id", (req, res) => {
  try {
    const { id } = req.params;
    if (campaignData.socialFeed) {
      campaignData.socialFeed = campaignData.socialFeed.filter((post) => post.id !== id);
      saveData(campaignData);
    }
    res.json({ success: true, message: "Social network post erased." });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ---------------- Newsletter Broadcaster Endpoint ----------------

// Broadcast newsletter update simulated delivery
app.post("/api/send-newsletter", (req, res) => {
  try {
    const { subject, badge, body } = req.body;
    if (!subject || !body) {
      return res.status(400).json({ error: "Newsletter Subject and Body are required parameters." });
    }

    // Ensure newsletters array exists in database
    if (!campaignData.newsletters) {
      campaignData.newsletters = [];
    }

    const recipientCount = campaignData.subscribers ? campaignData.subscribers.length : 0;

    const newNewsletter = {
      id: "news_" + Date.now(),
      subject,
      badge: badge || "Community Dispatch",
      body,
      sentAt: new Date().toISOString().replace("T", " ").slice(0, 16),
      recipientCount
    };

    campaignData.newsletters.unshift(newNewsletter);
    saveData(campaignData);

    res.json({
      success: true,
      newsletter: newNewsletter,
      message: `Successfully queued and broadcasted dispatch to ${recipientCount} subscribers!`
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ---------------- GITHUB OAUTH & SYNC ENDPOINTS ----------------

// Get the GitHub Auth URL
app.get("/api/auth/github-url", (req, res) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) {
    return res.status(400).json({ error: "GITHUB_CLIENT_ID environment variable is not configured." });
  }

  // Construct standard GitHub OAuth authorization URL
  const redirectUri = `${req.protocol}://${req.get("host")}/auth/callback`;
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: "repo,read:user",
    response_type: "code",
  });

  const authUrl = `https://github.com/login/oauth/authorize?${params.toString()}`;
  res.json({ url: authUrl });
});

// Exchange authorization code for tokens
app.get(["/auth/callback", "/auth/callback/"], async (req, res) => {
  const { code } = req.query;
  if (!code) {
    return res.send(`
      <html>
        <body style="font-family: sans-serif; background-color: #001233; color: white; text-align: center; padding-top: 50px;">
          <h3 style="color: #ff6b6b;">Authentication Error</h3>
          <p>Missing authorization code from GitHub.</p>
          <button onclick="window.close()" style="background: #d4af37; border: none; padding: 10px 20px; color: #001a4d; font-weight: bold; cursor: pointer; border-radius: 4px;">Close Window</button>
        </body>
      </html>
    `);
  }

  try {
    const clientId = process.env.GITHUB_CLIENT_ID;
    const clientSecret = process.env.GITHUB_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
      throw new Error("GITHUB_CLIENT_ID or GITHUB_CLIENT_SECRET is missing on the server.");
    }

    const redirectUri = `${req.protocol}://${req.get("host")}/auth/callback`;

    // Exchange code for Access Token
    const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: redirectUri,
      }),
    });

    const tokenData = await tokenResponse.json() as any;
    const accessToken = tokenData.access_token;

    if (!accessToken) {
      throw new Error(tokenData.error_description || "Failed to exchange code for GitHub access token.");
    }

    // Fetch authorized user details
    const userResponse = await fetch("https://api.github.com/user", {
      headers: {
        Authorization: `token ${accessToken}`,
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "aistudio-build",
      },
    });

    const userData = await userResponse.json() as any;
    const username = userData.login;
    const avatarUrl = userData.avatar_url;

    // Send success message back to parent window and self-close
    res.send(`
      <html>
        <body style="font-family: sans-serif; background-color: #001233; color: white; text-align: center; padding-top: 50px;">
          <h3 style="color: #d4af37;">✓ GitHub Connected!</h3>
          <p>Authenticated successfully as <strong>${username}</strong>.</p>
          <p>This window will close automatically.</p>
          <script>
            if (window.opener) {
              window.opener.postMessage({
                type: 'OAUTH_AUTH_SUCCESS',
                provider: 'github',
                token: '${accessToken}',
                user: {
                  username: '${username}',
                  avatarUrl: '${avatarUrl}'
                }
              }, '*');
              window.close();
            } else {
              window.location.href = '/';
            }
          </script>
        </body>
      </html>
    `);
  } catch (err: any) {
    console.error("GitHub exchange token error:", err);
    res.send(`
      <html>
        <body style="font-family: sans-serif; background-color: #001233; color: white; text-align: center; padding-top: 50px;">
          <h3 style="color: #ff6b6b;">OAuth Sync Connection Failed</h3>
          <p>${err.message || err}</p>
          <button onclick="window.close()" style="background: #d4af37; border: none; padding: 10px 20px; color: #001a4d; font-weight: bold; cursor: pointer; border-radius: 4px;">Close Window</button>
        </body>
      </html>
    `);
  }
});

// Fetch connected user's repositories
app.get("/api/github/repos", async (req, res) => {
  try {
    const token = req.query.token as string;
    if (!token) {
      return res.status(400).json({ error: "Missing GitHub authentication token." });
    }

    const reposResponse = await fetch("https://api.github.com/user/repos?per_page=100&sort=updated", {
      headers: {
        Authorization: `token ${token}`,
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "aistudio-build",
      },
    });

    if (!reposResponse.ok) {
      const errText = await reposResponse.text();
      return res.status(reposResponse.status).json({ error: `GitHub API error: ${errText}` });
    }

    const repos = await reposResponse.json() as any[];
    const formattedRepos = repos.map(r => ({
      name: r.name,
      fullName: r.full_name,
      owner: r.owner.login,
      defaultBranch: r.default_branch,
      private: r.private
    }));

    res.json(formattedRepos);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Validate GitHub Personal Access Token (PAT)
app.post("/api/github/validate-pat", async (req, res) => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({ error: "Missing token parameter." });
    }

    const userResponse = await fetch("https://api.github.com/user", {
      headers: {
        Authorization: `token ${token}`,
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "aistudio-build",
      },
    });

    if (!userResponse.ok) {
      return res.status(401).json({ error: "Invalid Personal Access Token." });
    }

    const userData = await userResponse.json() as any;
    res.json({
      success: true,
      username: userData.login,
      avatarUrl: userData.avatar_url
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Commit and Push database to GitHub Repo
app.post("/api/github/sync", async (req, res) => {
  try {
    const { token, owner, repo, branch, path: filePath } = req.body;
    if (!token || !owner || !repo) {
      return res.status(400).json({ error: "Missing required integration parameters (token, owner, repo)." });
    }

    const targetBranch = branch || "main";
    const fileTarget = filePath || "civic_data.json";

    const getUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${fileTarget}?ref=${targetBranch}`;

    // 1. Get current file sha if it exists
    let sha: string | undefined;
    const checkResponse = await fetch(getUrl, {
      headers: {
        Authorization: `token ${token}`,
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "aistudio-build",
      },
    });

    if (checkResponse.ok) {
      const existingData = await checkResponse.json() as any;
      sha = existingData.sha;
    }

    // 2. Read the local database content
    const dbContent = JSON.stringify(campaignData, null, 2);
    const base64Content = Buffer.from(dbContent).toString("base64");

    // 3. Put/create file on GitHub repo
    const putResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${fileTarget}`, {
      method: "PUT",
      headers: {
        Authorization: `token ${token}`,
        "Content-Type": "application/json",
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "aistudio-build",
      },
      body: JSON.stringify({
        message: "sync: update campaign database from Civic Shield Console 🛡️",
        content: base64Content,
        sha,
        branch: targetBranch,
      }),
    });

    if (putResponse.ok) {
      const putResult = await putResponse.json() as any;
      return res.json({
        success: true,
        message: `Successfully synchronized and committed 'civic_data.json' directly to your '${targetBranch}' branch!`,
        commitUrl: putResult.commit.html_url,
      });
    } else {
      const errorData = await putResponse.json() as any;
      return res.status(putResponse.status).json({
        error: errorData.message || "Failed to commit files to GitHub repository.",
      });
    }
  } catch (error: any) {
    console.error("GitHub Sync error:", error);
    res.status(500).json({ error: error.message });
  }
});

// ---------------- VITE INTERPOLATION ----------------

async function startServer() {
  const distPath = path.join(process.cwd(), "dist");
  const isProd = process.env.NODE_ENV === "production";

  if (!isProd) {
    try {
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: "spa",
      });
      app.use(vite.middlewares);
      console.log("Vite dev middleware loaded successfully.");
    } catch (err) {
      console.warn("Failed to load Vite dev middleware. Checking if dist folder can be served:", err);
      if (fs.existsSync(distPath)) {
        app.use(express.static(distPath));
        app.get("*", (req, res) => {
          res.sendFile(path.join(distPath, "index.html"));
        });
        console.log("Vite loading failed but dist directory exists. Serving static build instead.");
      } else {
        console.error("Critical: Vite failed to launch and no dist directory was found. App might be inaccessible.");
      }
    }
  } else {
    // Production serving
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production build from:", distPath);
  }
  
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server launched and listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
