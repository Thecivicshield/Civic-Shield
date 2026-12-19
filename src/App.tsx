import React, { useState, useEffect } from "react";
import { 
  ShieldCheck, AlertCircle, Edit3, Save, Plus, ArrowUpRight, Scale, Trees, Coins, 
  Sparkles, ShieldAlert, Landmark, Info, FileDown, ExternalLink, HelpCircle, BookOpen,
  Compass, Shield, FolderLock, Newspaper, FileText, Instagram
} from "lucide-react";
import { CivicShieldData, LayoutBlock, BlogPost, EvidenceItem, AnonymousQuestion, NewsletterSub, Statute, VisitorMetrics, ImpactStory } from "./types";
import { CIVIC_SHIELD_INSTAGRAM_HANDLE, CIVIC_SHIELD_INSTAGRAM_URL } from "./data/communityImpactData";
import { AnimatePresence, motion } from "motion/react";

import Header from "./components/Header";
import GlobalSearchModal from "./components/GlobalSearchModal";
import AnonymousChat from "./components/AnonymousChat";
import EvidenceSection from "./components/EvidenceSection";
import TimelineSection from "./components/TimelineSection";
import BlogSection from "./components/BlogSection";
import NewsletterSection from "./components/NewsletterSection";
import AdminPanel from "./components/AdminPanel";
import SocialFeedSection from "./components/SocialFeedSection";
import ImpactMetricsSection, { MetricItem } from "./components/ImpactMetricsSection";
import JusticeShieldSection from "./components/JusticeShieldSection";
import IntroGate from "./components/IntroGate";
import MeasurableSuccessHub from "./components/MeasurableSuccessHub";
import CyberHUD from "./components/CyberHUD";
import LoadingScreen from "./components/LoadingScreen";
import CustomCursor from "./components/CustomCursor";
import AestheticBackground from "./components/AestheticBackground";
import PremiumButton from "./components/PremiumButton";
import ScrollReveal from "./components/ScrollReveal";
import AchievementToast from "./components/AchievementToast";
import LawBlueprint from "./components/LawBlueprint";
import FloatingScrollIndicator from "./components/FloatingScrollIndicator";
import ConstitutionalNetwork from "./components/ConstitutionalNetwork";
import CivicBookReaderModal from "./components/CivicBookReaderModal";
import IntroductionSection from "./components/IntroductionSection";
import StudySection from "./components/StudySection";
import FilingCabinetSection from "./components/FilingCabinetSection";
import BlueprintSectionTransition from "./components/BlueprintSectionTransition";
import MobileBottomNav from "./components/MobileBottomNav";
import MobileSectionSwitcher from "./components/MobileSectionSwitcher";
import MobileQuickDeck from "./components/MobileQuickDeck";
import MobileScrollToTop from "./components/MobileScrollToTop";
import CabinetSectionAccordion, { SectionItem } from "./components/CabinetSectionAccordion";
import MythbustersSection from "./components/MythbustersSection";
import { playSynthSound } from "./components/JusticeShieldSection";

export default function App() {
  const [data, setData] = useState<CivicShieldData | null>(null);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [readerVolume, setReaderVolume] = useState<"rights" | "goals" | "mission">("rights");
  const [readerChapterIndex, setReaderChapterIndex] = useState(0);
  const [bookInitialGoalIndex, setBookInitialGoalIndex] = useState(0);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeFolderTab, setActiveFolderTab] = useState<"study" | "vault" | "dispatch">("study");
  const [activeCabinetSection, setActiveCabinetSection] = useState<string | null>(null);
  const [mobileSectionFilter, setMobileSectionFilter] = useState<string>("");
  const [mobileViewMode, setMobileViewMode] = useState<"focused" | "all">("focused");
  const [isMobile, setIsMobile] = useState(() => typeof window !== "undefined" && window.innerWidth < 768);
  const [isAdminMode, setIsAdminMode] = useState(() => {
    try {
      return localStorage.getItem("civic_shield_admin_mode") === "true";
    } catch {
      return false;
    }
  });
  const [loading, setLoading] = useState(true);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);
  const isFormallyLoaded = React.useRef(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [showIntro, setShowIntro] = useState(() => {
    try {
      if (window.location.hash) return false;
      return sessionStorage.getItem("civic_shield_intro_passed") !== "true";
    } catch {
      return true;
    }
  });

  const handleSelectDrawerTab = (tab: "study" | "vault" | "dispatch") => {
    setActiveFolderTab(tab);
    // Keep all sections closed by default when drawer is unsealed/opened
    setActiveCabinetSection(null);
    setMobileSectionFilter("");
  };

  // Automatically switch tabs if an anchor link or cabinet navigation is triggered
  const handleTargetSwitch = (target: string) => {
    if (!target) return;
    const lower = target.toLowerCase();
    if (lower === "introduction" || lower === "home" || lower.includes("intro")) {
      const el = document.getElementById("introduction");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else if (lower === "project-outcomes" || lower === "impact-metrics" || lower.includes("outcome") || lower.includes("metric") || lower.includes("impact")) {
      const el = document.getElementById("project-outcomes") || document.getElementById("impact-metrics");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else if (
      lower === "evidence" || 
      lower === "justice-shield" || 
      lower === "mythbusters" ||
      lower.includes("evidence") || 
      lower.includes("vault") || 
      lower.includes("shield") || 
      lower.includes("situation") || 
      lower.includes("scenario") || 
      lower.includes("myth") || 
      lower.includes("misconception") ||
      lower.includes("ev_")
    ) {
      setActiveFolderTab("vault");
      let targetSec = "justice-shield";
      if (lower === "mythbusters" || lower.includes("myth") || lower.includes("misconception")) {
        targetSec = "mythbusters";
      } else if (lower === "evidence" || lower.includes("evidence") || lower.includes("ev_") || lower.includes("locker")) {
        targetSec = "evidence";
      }
      setActiveCabinetSection(targetSec);
      setMobileSectionFilter(targetSec);
      setTimeout(() => {
        const el = document.getElementById(`dossier-card-${targetSec}`) || document.getElementById(targetSec) || document.getElementById("cabinet-stage");
        if (el) {
          const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
          window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        }
      }, 70);
    } else if (
      lower === "study" || 
      lower === "study-curriculum" || 
      lower === "constitutional-network" || 
      lower.includes("study") || 
      lower.includes("right") || 
      lower.includes("rule") || 
      lower.includes("regulat") || 
      lower.includes("responsib") || 
      lower.includes("definit") || 
      lower.includes("law") || 
      lower.includes("case") || 
      lower.includes("network")
    ) {
      setActiveFolderTab("study");
      const targetSec = (lower === "constitutional-network" || lower.includes("network") || lower.includes("map"))
        ? "constitutional-network"
        : "pillars";
      setActiveCabinetSection(targetSec);
      setMobileSectionFilter(targetSec === "pillars" ? "study-curriculum" : targetSec);
      setTimeout(() => {
        const el = document.getElementById(`dossier-card-${targetSec}`) || document.getElementById(targetSec) || document.getElementById("cabinet-stage");
        if (el) {
          const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
          window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        }
      }, 70);
    } else if (
      lower === "reading-library" || 
      lower.includes("library") || 
      lower.includes("book") || 
      lower.includes("handbook") || 
      lower.includes("goal")
    ) {
      // Books reside strictly in the Introduction section
      const el = document.getElementById("introduction") || document.getElementById("reading-library");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else if (
      lower === "blog" || 
      lower === "timeline" || 
      lower === "social-feed" || 
      lower === "newsletter" || 
      lower.includes("blog") || 
      lower.includes("timeline") || 
      lower.includes("news") || 
      lower.includes("social") || 
      lower.includes("dispatch") || 
      lower.includes("knowledge") || 
      lower.includes("road") || 
      lower.includes("gazette")
    ) {
      setActiveFolderTab("dispatch");
      let targetSec = "blog";
      if (lower === "timeline" || lower.includes("timeline") || lower.includes("road")) {
        targetSec = "timeline";
      } else if (lower === "social-feed" || lower.includes("social")) {
        targetSec = "social-feed";
      } else if (lower === "newsletter" || lower.includes("news")) {
        targetSec = "newsletter";
      }
      setActiveCabinetSection(targetSec);
      setMobileSectionFilter(targetSec);
      setTimeout(() => {
        const el = document.getElementById(`dossier-card-${targetSec}`) || document.getElementById(targetSec) || document.getElementById("cabinet-stage");
        if (el) {
          const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
          window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        }
      }, 70);
    }
  };

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        setShowIntro(false);
        try {
          sessionStorage.setItem("civic_shield_intro_passed", "true");
        } catch (e) {}
        handleTargetSwitch(hash);
      }
    };

    const handleCabinetNavEvent = (e: Event) => {
      try {
        const detail = (e as CustomEvent)?.detail;
        if (detail?.targetId) {
          setShowIntro(false);
          try {
            sessionStorage.setItem("civic_shield_intro_passed", "true");
          } catch (e) {}
          handleTargetSwitch(detail.targetId);
        }
      } catch (err) {
        console.warn("Error handling cabinet nav event:", err);
      }
    };

    window.addEventListener("hashchange", handleHashChange, { passive: true });
    window.addEventListener("popstate", handleHashChange, { passive: true });
    window.addEventListener("trigger-cabinet-nav", handleCabinetNavEvent as EventListener);

    // Run once on load
    handleHashChange();

    const handleOpenCivicBookUnified = (volume: "rights" | "goals" | "mission", chapterIndex: number = 0) => {
      setReaderVolume(volume);
      setReaderChapterIndex(chapterIndex);
      setIsBookModalOpen(true);
    };

    const handleOpenBookGoalsEvent = (e: Event) => {
      try {
        const detail = (e as CustomEvent)?.detail;
        handleOpenCivicBookUnified("goals", detail?.initialIndex ?? 0);
      } catch (err) {
        console.warn("Error handling open book of goals event:", err);
      }
    };

    const handleOpenHandbookRightsEvent = () => {
      handleOpenCivicBookUnified("rights", 0);
    };

    const handleOpenBookMissionEvent = () => {
      handleOpenCivicBookUnified("mission", 0);
    };

    const handleOpenCivicBookCustomEvent = (e: Event) => {
      try {
        const detail = (e as CustomEvent)?.detail;
        handleOpenCivicBookUnified(detail?.volume || "rights", detail?.chapterIndex ?? 0);
      } catch (err) {
        console.warn("Error handling open civic book custom event:", err);
      }
    };

    const handleOpenGlobalSearchEvent = () => {
      setIsSearchOpen(true);
    };

    window.addEventListener("open-book-of-goals", handleOpenBookGoalsEvent as EventListener);
    window.addEventListener("open-handbook-of-rights", handleOpenHandbookRightsEvent as EventListener);
    window.addEventListener("open-book-of-mission", handleOpenBookMissionEvent as EventListener);
    window.addEventListener("open-civic-book", handleOpenCivicBookCustomEvent as EventListener);
    window.addEventListener("open-global-search", handleOpenGlobalSearchEvent as EventListener);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("popstate", handleHashChange);
      window.removeEventListener("trigger-cabinet-nav", handleCabinetNavEvent as EventListener);
      window.removeEventListener("open-book-of-goals", handleOpenBookGoalsEvent as EventListener);
      window.removeEventListener("open-handbook-of-rights", handleOpenHandbookRightsEvent as EventListener);
      window.removeEventListener("open-book-of-mission", handleOpenBookMissionEvent as EventListener);
      window.removeEventListener("open-civic-book", handleOpenCivicBookCustomEvent as EventListener);
      window.removeEventListener("open-global-search", handleOpenGlobalSearchEvent as EventListener);
    };
  }, [data]);

  const handleOpenCivicBook = (volume: "rights" | "goals" | "mission", chapterIndex: number = 0) => {
    setReaderVolume(volume);
    setReaderChapterIndex(chapterIndex);
    setIsBookModalOpen(true);
  };

  const handleEnterWebsite = (sectionId?: string) => {
    setShowIntro(false);
    try {
      sessionStorage.setItem("civic_shield_intro_passed", "true");
    } catch (e) {}

    if (sectionId) {
      setTimeout(() => {
        try {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        } catch (e) {
          console.warn("Scroll on intro complete:", e);
        }
      }, 100);
    }
  };

  // Sync mobileSectionFilter when activeFolderTab changes
  useEffect(() => {
    const sectionsForStudy = ["study-curriculum", "constitutional-network"];
    const sectionsForVault = ["evidence", "justice-shield"];
    const sectionsForDispatch = ["blog", "timeline", "social-feed", "newsletter"];

    if (activeFolderTab === "study" && !sectionsForStudy.includes(mobileSectionFilter) && mobileSectionFilter !== "all") {
      setMobileSectionFilter("study-curriculum");
    } else if (activeFolderTab === "vault" && !sectionsForVault.includes(mobileSectionFilter) && mobileSectionFilter !== "all") {
      setMobileSectionFilter("evidence");
    } else if (activeFolderTab === "dispatch" && !sectionsForDispatch.includes(mobileSectionFilter) && mobileSectionFilter !== "all") {
      setMobileSectionFilter("blog");
    }
  }, [activeFolderTab]);

  // Track unique website visit on mount
  useEffect(() => {
    try {
      const hasTracked = sessionStorage.getItem("civic_visit_tracked");
      if (!hasTracked) {
        fetch("/api/track-visit", { method: "POST" })
          .then(res => res.json())
          .then(resData => {
            if (resData?.stats) {
              setData(prev => prev ? { ...prev, visitorStats: resData.stats } : null);
              sessionStorage.setItem("civic_visit_tracked", "true");
            }
          })
          .catch(err => console.warn("Track visit info:", err));
      }
    } catch (e) {}
  }, []);

  const handleUpdateVisitorStats = async (updated: VisitorMetrics) => {
    try {
      const res = await fetch("/api/update-visitor-stats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stats: updated })
      });
      const resData = await res.json();
      if (resData?.stats && data) {
        setData({ ...data, visitorStats: resData.stats });
      }
    } catch (err) {
      console.error("Failed to update visitor stats:", err);
    }
  };

  // Sync admin mode to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("civic_shield_admin_mode", isAdminMode ? "true" : "false");
    } catch (e) {
      console.error("Local storage not writable:", e);
    }
  }, [isAdminMode]);

  // Fetch campaign database on mount
  useEffect(() => {
    fetchCampaignData();
  }, [isAdminMode]);

  const fetchCampaignData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/campaign-data");
      if (!res.ok) throw new Error("Could not retrieve campaign configurations");
      let dbData = await res.json();
      
      // Auto-heal / Migrate configuration blocks with new sections (excluding deployment-map)
      const rawBlockList = dbData.blocks || [];
      const blockList = rawBlockList.filter((b: any) => b.id !== "deployment-map");
      const hasImpactMetrics = blockList.some((b: any) => b.id === "impact-metrics");
      const hasJusticeShield = blockList.some((b: any) => b.id === "justice-shield");
      
      let blocksUpdated = rawBlockList.length !== blockList.length;
      const updatedBlocks = [...blockList];
      
      if (!hasImpactMetrics) {
        updatedBlocks.push({
          id: "impact-metrics",
          title: "Impact Metrics Chart",
          visible: true,
          order: 3,
          customData: {
            metrics: [
              { label: "Cases Won & Settled", value: 148 },
              { label: "Citizens Empowered", value: 4850 },
              { label: "Handbooks Distributed", value: 3120 },
              { label: "Procedural Clinics Hosted", value: 35 }
            ]
          }
        });
        blocksUpdated = true;
      }
      
      if (!hasJusticeShield) {
        updatedBlocks.push({
          id: "justice-shield",
          title: "The Justice Shield",
          visible: true,
          order: 4,
          customData: {}
        });
        blocksUpdated = true;
      }
      
      const hasConstitutionalNetwork = blockList.some((b: any) => b.id === "constitutional-network");
      if (!hasConstitutionalNetwork) {
        updatedBlocks.push({
          id: "constitutional-network",
          title: "Constitutional Network Map",
          visible: true,
          order: 5,
          customData: {}
        });
        blocksUpdated = true;
      }
      
      let finalData = dbData;
      if (blocksUpdated) {
        // Enforce proper sorting by order
        const sorted = updatedBlocks.sort((a, b) => a.order - b.order);
        const reindexed = sorted.map((b, i) => ({ ...b, order: i + 1 }));
        
        finalData = {
          ...dbData,
          blocks: reindexed
        };
        
        // Save layout structures back to server immediately
        await fetch("/api/save-blocks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ blocks: reindexed })
        });
      }
      
      setData(finalData);
    } catch (err: any) {
      console.error(err);
      setErrorNotice("Offline or unavailable backend server. Falling back to local preview simulation.");
    } finally {
      setLoading(false);
    }
  };

  // ---------------- OPERATIONS ----------------

  // Save layout block state (visibility or order)
  const handleSaveBlocks = async (newBlocks: LayoutBlock[]) => {
    if (!data) return;
    const sorted = [...newBlocks].sort((a, b) => a.order - b.order);
    
    // Optimistic local update
    setData({ ...data, blocks: sorted });

    try {
      const res = await fetch("/api/save-blocks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blocks: sorted })
      });
      if (!res.ok) throw new Error("Failed to write layout configurations to the server");
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Update specific block variables (like title or description text)
  const handleUpdateBlockData = async (blockId: string, customFields: any) => {
    if (!data) return;
    const updatedBlocks = data.blocks.map(b => {
      if (b.id === blockId) {
        return { ...b, customData: { ...b.customData, ...customFields } };
      }
      return b;
    });

    setData({ ...data, blocks: updatedBlocks });

    try {
      const res = await fetch("/api/update-block-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: blockId, customData: customFields })
      });
      if (!res.ok) throw new Error("Could not save text changes onto the server");
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Create new Blog entry
  const handleAddBlogPost = async (title: string, content: string, author: string, imageUrl: string) => {
    if (!data) return;
    try {
      const res = await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, author, imageUrl })
      });
      if (!res.ok) throw new Error("Could not publish blog post");
      const newPost = await res.json();
      
      // Update local state
      setData({
        ...data,
        posts: [newPost, ...data.posts]
      });
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Update blog comments list
  const handleAddComment = async (postId: string, name: string, commentText: string, location?: string) => {
    if (!data) return null;
    try {
      const res = await fetch(`/api/blog/${postId}/comment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author: name, text: commentText, location })
      });
      if (!res.ok) throw new Error("Failed to post comment");
      const commentObj = await res.json();

      setData(prev => {
        if (!prev) return prev;
        const updatedPosts = prev.posts.map(p =>
          p.id === postId ? { ...p, comments: [...p.comments, commentObj] } : p
        );
        return {
          ...prev,
          posts: updatedPosts,
          visitorStats: prev.visitorStats
            ? {
                ...prev.visitorStats,
                communityComments: (prev.visitorStats.communityComments || 0) + 1
              }
            : prev.visitorStats
        };
      });
      return commentObj;
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
      return null;
    }
  };

  // Track blog post view
  const handleTrackPostView = async (postId: string) => {
    try {
      const res = await fetch(`/api/blog/${postId}/view`, { method: "POST" });
      if (!res.ok) return null;
      const result = await res.json();
      setData(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          posts: prev.posts.map(p => (p.id === postId ? { ...p, views: result.views } : p)),
          visitorStats: prev.visitorStats
            ? { ...prev.visitorStats, blogReads: (prev.visitorStats.blogReads || 0) + 1 }
            : prev.visitorStats
        };
      });
      return result;
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  // Toggle blog post like
  const handleTogglePostLike = async (postId: string, delta: 1 | -1) => {
    try {
      const res = await fetch(`/api/blog/${postId}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ delta })
      });
      if (!res.ok) return null;
      const result = await res.json();
      setData(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          posts: prev.posts.map(p => (p.id === postId ? { ...p, likes: result.likes } : p))
        };
      });
      return result;
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  // Toggle comment helpful like
  const handleToggleCommentLike = async (postId: string, commentId: string, delta: 1 | -1) => {
    try {
      const res = await fetch(`/api/blog/${postId}/comment/${commentId}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ delta })
      });
      if (!res.ok) return null;
      const result = await res.json();
      setData(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          posts: prev.posts.map(p =>
            p.id === postId
              ? {
                  ...p,
                  comments: p.comments.map(c =>
                    c.id === commentId ? { ...c, likes: result.likes } : c
                  )
                }
              : p
          )
        };
      });
      return result;
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  // Submit citizen impact story / feedback
  const handleAddImpactStory = async (
    payload: Omit<ImpactStory, "id" | "date" | "helpfulCount" | "verified">
  ): Promise<ImpactStory | null> => {
    try {
      const res = await fetch("/api/impact-stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Failed to submit impact story");
      const created: ImpactStory = await res.json();
      setData(prev => {
        if (!prev) return prev;
        const nextStories = [created, ...(prev.impactStories || [])];
        const totalRating = nextStories.reduce((acc, s) => acc + (s.helpRating || 5), 0);
        return {
          ...prev,
          impactStories: nextStories,
          visitorStats: prev.visitorStats
            ? {
                ...prev.visitorStats,
                storiesShared: nextStories.length,
                avgHelpfulness: Number((totalRating / nextStories.length).toFixed(1))
              }
            : prev.visitorStats
        };
      });
      return created;
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
      return null;
    }
  };

  // Toggle helpful vote on an impact story
  const handleHelpfulStory = async (storyId: string, delta: 1 | -1) => {
    try {
      const res = await fetch(`/api/impact-stories/${storyId}/helpful`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ delta })
      });
      if (!res.ok) return;
      const result = await res.json();
      setData(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          impactStories: (prev.impactStories || []).map(s =>
            s.id === storyId ? { ...s, helpfulCount: result.helpfulCount } : s
          )
        };
      });
    } catch (err) {
      console.error(err);
    }
  };

  // Delete impact story (admin)
  const handleDeleteImpactStory = async (storyId: string) => {
    try {
      const res = await fetch(`/api/impact-stories/${storyId}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Could not delete story");
      setData(prev => {
        if (!prev) return prev;
        const nextStories = (prev.impactStories || []).filter(s => s.id !== storyId);
        return {
          ...prev,
          impactStories: nextStories,
          visitorStats: prev.visitorStats
            ? { ...prev.visitorStats, storiesShared: nextStories.length }
            : prev.visitorStats
        };
      });
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Track real document / handbook download count
  const handleTrackDownload = (item: EvidenceItem) => {
    fetch("/api/track-download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, type: item.type })
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((result) => {
        if (!result) return;
        setData((prev) =>
          prev
            ? {
                ...prev,
                visitorStats: prev.visitorStats
                  ? {
                      ...prev.visitorStats,
                      handbookDownloads: result.handbookDownloads,
                      templatesDeployed: result.templatesDeployed
                    }
                  : prev.visitorStats
              }
            : prev
        );
      })
      .catch(() => {});
  };

  // Delete Blog post
  const handleDeletePost = async (id: string) => {
    if (!data) return;
    try {
      const res = await fetch(`/api/blog/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Could not delete blog post");
      
      setData({
        ...data,
        posts: data.posts.filter(p => p.id !== id)
      });
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Delete comment on blog post
  const handleDeleteComment = async (postId: string, commentId: string) => {
    if (!data) return;
    try {
      const res = await fetch(`/api/blog/${postId}/comment/${commentId}`, {
        method: "DELETE"
      });
      if (!res.ok) throw new Error("Could not delete comment");
      
      const updatedPosts = data.posts.map(p => {
        if (p.id === postId) {
          return {
            ...p,
            comments: p.comments.filter(c => c.id !== commentId)
          };
        }
        return p;
      });
      
      setData({ ...data, posts: updatedPosts });
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Upload Evidence File (Base64)
  const handleUploadFile = async (payload: {
    fileName: string;
    fileType: string;
    fileData: string;
    title: string;
    description: string;
    verifiedBy: string;
  }) => {
    if (!data) return;
    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Failed to upload the file. Choose smaller files (<10MB).");
      const newEvidence = await res.json();

      setData({
        ...data,
        evidence: [newEvidence, ...data.evidence]
      });
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Delete Evidence entry
  const handleDeleteEvidence = async (id: string) => {
    if (!data) return;
    try {
      const res = await fetch(`/api/evidence/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Could not erase evidence list entry");

      setData({
        ...data,
        evidence: data.evidence.filter(ev => ev.id !== id)
      });
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Update Evidence entry
  const handleUpdateEvidence = async (id: string, updatedFields: Partial<EvidenceItem>) => {
    if (!data) return;
    try {
      const res = await fetch("/api/update-evidence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, updatedFields })
      });
      if (!res.ok) throw new Error("Could not save updated evidence list entry");

      setData({
        ...data,
        evidence: data.evidence.map(ev => ev.id === id ? { ...ev, ...updatedFields } : ev)
      });
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Approve a pending evidence submission
  const handleApproveEvidence = async (id: string) => {
    if (!data) return;
    try {
      const res = await fetch(`/api/evidence/${id}/approve`, { method: "POST" });
      if (!res.ok) throw new Error("Could not approve evidence submission");
      const result = await res.json();
      if (result.evidence) {
        setData({
          ...data,
          evidence: data.evidence.map(ev => ev.id === id ? result.evidence : ev)
        });
      }
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Reject / delete a pending evidence submission
  const handleRejectEvidence = async (id: string) => {
    if (!data) return;
    try {
      const res = await fetch(`/api/evidence/${id}/reject`, { method: "POST" });
      if (!res.ok) throw new Error("Could not reject evidence submission");
      setData({
        ...data,
        evidence: data.evidence.filter(ev => ev.id !== id)
      });
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Subscribe subscriber email
  const handleSubscribe = async (email: string) => {
    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });
    const result = await res.json();
    if (!res.ok) {
      throw new Error(result.error || "Failed to subscribe to the newsletter");
    }
    
    // Refresh campaign subscribers
    if (result.subscription) {
      setData(prev => prev ? {
        ...prev,
        subscribers: [...prev.subscribers, result.subscription]
      } : null);
    }
    return result;
  };

  // Delete subscriber
  const handleDeleteSubscriber = async (id: string) => {
    if (!data) return;
    try {
      const res = await fetch(`/api/subscribe/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Could not remove subscriber");
      
      setData({
        ...data,
        subscribers: data.subscribers.filter(sub => sub.id !== id)
      });
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Submit anonymous questions from viewers (and get AI response)
  const handleNewQuestion = async (qText: string) => {
    try {
      const res = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: qText })
      });
      if (!res.ok) throw new Error("Could not post question");
      const newQ = await res.json();

      setData(prev => prev ? {
        ...prev,
        questions: [...prev.questions, newQ]
      } : null);
      return newQ;
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
      return null;
    }
  };

  // Moderator: answer/approve question
  const handleAnswerQuestion = async (id: string, answer: string, repliedBy: string, isPublic: boolean) => {
    if (!data) return;
    try {
      const res = await fetch(`/api/questions/${id}/answer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answer, repliedBy, isPublic })
      });
      if (!res.ok) throw new Error("Failed to save answer");
      const updatedQ = await res.json();

      setData({
        ...data,
        questions: data.questions.map(q => q.id === id ? updatedQ : q)
      });
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Delete Q&A
  const handleDeleteQuestion = async (id: string) => {
    if (!data) return;
    try {
      const res = await fetch(`/api/questions/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete question");

      setData({
        ...data,
        questions: data.questions.filter(q => q.id !== id)
      });
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Update existing Q&A
  const handleUpdateQuestion = async (id: string, payload: {
    text: string;
    answer: string;
    repliedBy: string;
    isPublic: boolean;
    isFAQ?: boolean;
    category?: string;
  }) => {
    if (!data) return;
    try {
      const res = await fetch(`/api/questions/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Failed to update Q&A");
      const result = await res.json();
      if (result.question) {
        setData({
          ...data,
          questions: data.questions.map(q => q.id === id ? result.question : q)
        });
      }
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Toggle FAQ on a question
  const handleToggleFaq = async (id: string) => {
    if (!data) return;
    try {
      const res = await fetch(`/api/questions/${id}/toggle-faq`, { method: "POST" });
      if (!res.ok) throw new Error("Failed to toggle FAQ status");
      const result = await res.json();
      if (result.question) {
        setData({
          ...data,
          questions: data.questions.map(q => q.id === id ? result.question : q)
        });
      }
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Add Campaign Social Broadcast Post
  const handleAddSocialPost = async (platform: "twitter" | "facebook" | "linkedin" | "instagram" | "youtube", content: string, imageUrl?: string) => {
    if (!data) return;
    try {
      const res = await fetch("/api/social-feed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ platform, content, imageUrl })
      });
      if (!res.ok) throw new Error("Could not publish social stream broadcast post");
      const newPost = await res.json();
      
      setData({
        ...data,
        socialFeed: [newPost, ...(data.socialFeed || [])]
      });
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Erase Campaign Social Broadcast Post
  const handleDeleteSocialPost = async (id: string) => {
    if (!data) return;
    try {
      const res = await fetch(`/api/social-feed/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Could not delete social post");
      
      setData({
        ...data,
        socialFeed: (data.socialFeed || []).filter(post => post.id !== id)
      });
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
    }
  };

  // Broadcast and Log Newsletter to Database
  const handleSendNewsletter = async (subject: string, badge: string, body: string) => {
    if (!data) return;
    try {
      const res = await fetch("/api/send-newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, badge, body })
      });
      if (!res.ok) throw new Error("Could not broadcast campaign dispatch newsletter");
      const result = await res.json();
      
      setData({
        ...data,
        newsletters: [result.newsletter, ...(data.newsletters || [])]
      });

      return result.message;
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
      throw err;
    }
  };

  // Passcode Update
  const handleUpdatePasscode = async (code: string) => {
    if (!data) return;
    try {
      const res = await fetch("/api/update-passcode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode: code })
      });
      if (!res.ok) throw new Error("Could not update passcode on server");
      setData({
        ...data,
        masterPasscode: code
      });
    } catch (err: any) {
      console.error(err);
      setErrorNotice(err.message);
      throw err;
    }
  };

  if (loading) {
    return <LoadingScreen />;
  }

  const sortedBlocks = data ? [...data.blocks].sort((a, b) => a.order - b.order) : [];
  const justiceShieldBlock = sortedBlocks.find((b) => b.id === "justice-shield");

  const isBlockInActiveTab = (blockId: string) => {
    if (blockId === "hero") return true;
    if (activeFolderTab === "study") {
      return blockId === "pillars" || blockId === "constitutional-network";
    }
    if (activeFolderTab === "vault") {
      return blockId === "evidence" || blockId === "justice-shield";
    }
    if (activeFolderTab === "dispatch") {
      return blockId === "blog" || blockId === "timeline" || blockId === "social-feed" || blockId === "newsletter";
    }
    return true;
  };

  const heroBlock = data?.blocks.find(b => b.id === "hero");
  const pillarsBlock = data?.blocks.find(b => b.id === "pillars");
  const timelineBlock = data?.blocks.find(b => b.id === "timeline");
  const evidenceBlock = data?.blocks.find(b => b.id === "evidence");
  const blogBlock = data?.blocks.find(b => b.id === "blog");
  const newsletterBlock = data?.blocks.find(b => b.id === "newsletter");

  const primaryColor = heroBlock?.customData.primaryColor || "#0B1B3D";
  const accentColor = heroBlock?.customData.accentColor || "#D4AF37";

  return (
    <AnimatePresence mode="wait">
      {showIntro ? (
        <motion.div
          key="intro-gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20, transition: { duration: 0.5, ease: "easeInOut" } }}
          className="fixed inset-0 z-[10000] overflow-y-auto bg-black"
        >
          <IntroGate 
            onEnter={handleEnterWebsite} 
            visitorCount={data?.visitorStats?.totalVisitors || 14892}
            subscriberCount={(data?.subscribers?.length || 0) + 1480}
          />
        </motion.div>
      ) : (
        <motion.div
          key="main-website"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="min-h-screen font-sans antialiased text-gray-100 flex flex-col justify-between bg-[#001a4d] relative overflow-hidden"
        >
          {/* Custom Premium Hover Cursor */}
          <CustomCursor />

          {/* Immersive Legal Blueprint Background with drifting particles */}
          <AestheticBackground />

          {/* Futuristic Cyber HUD Overlay */}
          <CyberHUD />

          {/* Sovereign Floating Scroll Progress and Discovery Indicator */}
          <FloatingScrollIndicator />
      
      {/* Header with Admin button */}
      <Header 
        isAdminMode={isAdminMode} 
        setIsAdminMode={setIsAdminMode} 
        primaryColor={primaryColor} 
        accentColor={accentColor} 
        onOpenBookOfGoals={() => {
          setBookInitialGoalIndex(0);
          setIsBookModalOpen(true);
        }}
        onOpenHandbookOfRights={() => {
          window.dispatchEvent(new CustomEvent("open-handbook-of-rights"));
        }}
        onOpenSearch={() => setIsSearchOpen(true)}
        onNavigate={(targetId) => handleTargetSwitch(targetId)}
      />

      {/* Connection / Error banners */}
      {errorNotice && (
        <div className="bg-red-500/10 border-b border-red-500/20 px-4 py-2 text-center text-xs text-red-400 font-semibold flex items-center justify-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-500 animate-bounce" />
          <span>{errorNotice}</span>
          <button onClick={() => setErrorNotice(null)} className="underline hover:text-white font-mono ml-3 cursor-pointer">Dismiss</button>
        </div>
      )}

      {/* ADVISORY WATERMARK / CAMPAIGN BRIEF */}
      <div className="bg-gradient-to-r from-[#001233] via-[#d4af37]/5 to-[#001233] border-b border-[#d4af37]/15 px-4 py-2.5 text-center text-[9px] font-mono text-[#d4af37] uppercase tracking-[0.2em] flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
        <span>Legal Lit Alliance: Erasing fear, empowering citizens, and defending fundamental liberties & due process</span>
      </div>

      <main className="flex-grow pb-24 md:pb-0">
        
        {/* Floating Admin Mode Control overlay on top */}
        {isAdminMode && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            <AdminPanel
              blocks={sortedBlocks}
              subscribers={data?.subscribers || []}
              questions={data?.questions || []}
              socialPosts={data?.socialFeed || []}
              newsletters={data?.newsletters || []}
              notificationLogs={data?.notificationLogs || []}
              evidence={data?.evidence || []}
              visitorStats={data?.visitorStats}
              statutes={justiceShieldBlock?.customData?.libraryStatutes || []}
              myths={justiceShieldBlock?.customData?.legalMyths || []}
              caseFiles={data?.caseFiles || []}
              bookReviews={data?.bookReviews || []}
              masterPasscode={data?.masterPasscode || "lol12ymn"}
              onUpdateVisitorStats={handleUpdateVisitorStats}
              onSaveBlocks={handleSaveBlocks}
              onAddBlogPost={handleAddBlogPost}
              onUploadFile={handleUploadFile}
              onAnswerQuestion={handleAnswerQuestion}
              onDeleteQuestion={handleDeleteQuestion}
              onAddSocialPost={handleAddSocialPost}
              onDeleteSocialPost={handleDeleteSocialPost}
              onSendNewsletter={handleSendNewsletter}
              onAddSubscriber={handleSubscribe}
              onDeleteSubscriber={handleDeleteSubscriber}
              onDeleteEvidence={handleDeleteEvidence}
              onUpdateEvidence={handleUpdateEvidence}
              onApproveEvidence={handleApproveEvidence}
              onRejectEvidence={handleRejectEvidence}
              onUpdateQuestion={handleUpdateQuestion}
              onToggleFaq={handleToggleFaq}
              onUpdateStatutes={(nextStatutes) => handleUpdateBlockData("justice-shield", { libraryStatutes: nextStatutes })}
              onUpdateMyths={(nextMyths) => handleUpdateBlockData("justice-shield", { legalMyths: nextMyths })}
              onUpdateCaseFiles={(nextCases) => setData((prev) => (prev ? { ...prev, caseFiles: nextCases } : null))}
              onUpdateBookReviews={(nextReviews) => setData((prev) => (prev ? { ...prev, bookReviews: nextReviews } : null))}
              onUpdatePasscode={handleUpdatePasscode}
              fullData={data}
              onRestoreFullData={(restoredData) => {
                setData(restoredData);
              }}
              accentColor={accentColor}
            />
          </div>
        )}

        {/* 1. INTRODUCTION SECTION: Comprehensive introductory section with project purpose, what users can do, brief intro, and connected books/resources */}
        <IntroductionSection
          onOpenBookModal={(vol, chap) => handleOpenCivicBook(vol, chap || 0)}
          onNavigateToStudy={() => {
            setActiveFolderTab("study");
            setActiveCabinetSection("pillars");
            setMobileSectionFilter("study-curriculum");
            setTimeout(() => {
              const el = document.getElementById("dossier-card-pillars") || document.getElementById("study") || document.getElementById("cabinet-stage");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }, 70);
          }}
          onNavigateToVault={() => {
            setActiveFolderTab("vault");
            setActiveCabinetSection("justice-shield");
            setMobileSectionFilter("justice-shield");
            setTimeout(() => {
              const el = document.getElementById("dossier-card-justice-shield") || document.getElementById("evidence") || document.getElementById("cabinet-stage");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }, 70);
          }}
        />

        {/* MOBILE QUICK ACTION DECK (Instant 1-tap jump to key tools & dossiers) */}
        <MobileQuickDeck
          onOpenBook={(volume) => handleOpenCivicBook(volume, 0)}
          onNavigateToSection={(tab, section) => {
            setActiveFolderTab(tab);
            const secId = section === "study-curriculum" ? "pillars" : section;
            setActiveCabinetSection(secId);
            setMobileSectionFilter(secId);
            setMobileViewMode("focused");
            setTimeout(() => {
              const el = document.getElementById(`dossier-card-${secId}`) || document.getElementById("cabinet-content-anchor") || document.getElementById("cabinet-stage");
              if (el) {
                const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
                window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
              }
            }, 70);
          }}
          onOpenChat={() => window.dispatchEvent(new CustomEvent("open-anonymous-chat"))}
        />

        {/* SUBTLE BLUEPRINT SHIELD SECTION TRANSITION */}
        <BlueprintSectionTransition
          label="ARCHITECTURAL LEGAL ARCHIVE"
          articleReference="ARTICLE 21 & 39A // CITIZEN SAFEGUARDS"
        />

        {/* 2. AUTHENTIC FILING CABINET WITH FILE POP-UP ANIMATION & UNSEALED RECORDS */}
        <FilingCabinetSection 
          activeTab={activeFolderTab} 
          onSelectTab={handleSelectDrawerTab}
        >
          {(() => {
            const studySections: SectionItem[] = [
              {
                id: "pillars",
                code: "DOSSIER ST-001",
                title: "Study Curriculum: Rights, Rules, Responsibilities & Definitions",
                subtitle: "5 Core Universal Legal Axioms, Citizen Rights, Police Rules & Penal/Civil Definitions",
                badge: "5 Universal Axioms • Police Restraints",
                icon: <Scale className="w-5 h-5 text-[#ffd754]" />,
                content: <StudySection />
              },
              {
                id: "constitutional-network",
                code: "DOSSIER ST-002",
                title: "Constitutional Jurisprudence Map: Interactive Case & Rights Network",
                subtitle: "Interactive Topological Visual Graph of Articles, Safeguards & Landmark Precedents",
                badge: "8 Fundamental Rights • Interactive Graph",
                icon: <Compass className="w-5 h-5 text-sky-400" />,
                content: <ConstitutionalNetwork />
              }
            ];

            const vaultSections: SectionItem[] = [
              {
                id: "justice-shield",
                code: "DOSSIER VT-001",
                title: "The Justice Shield: Everyday Scenario Simulator & Core Statutes",
                subtitle: "Step-by-Step Interactive Encounters, Legal Compliance Checkpoints & Core Statute References",
                badge: "6 Interactive Situations • FAQ • Core Statutes",
                icon: <Shield className="w-5 h-5 text-amber-400" />,
                content: (
                  <JusticeShieldSection
                    isAdmin={isAdminMode}
                    basicLaws={justiceShieldBlock?.customData?.basicLaws}
                    legalMyths={justiceShieldBlock?.customData?.legalMyths}
                    libraryStatutes={justiceShieldBlock?.customData?.libraryStatutes}
                    onUpdateLaws={(nextLaws) => handleUpdateBlockData("justice-shield", { basicLaws: nextLaws })}
                    onUpdateMyths={(nextMyths) => handleUpdateBlockData("justice-shield", { legalMyths: nextMyths })}
                    onUpdateLibrary={(nextLibrary) => handleUpdateBlockData("justice-shield", { libraryStatutes: nextLibrary })}
                  />
                )
              },
              {
                id: "mythbusters",
                code: "DOSSIER VT-002",
                title: "Legal Mythbusters: Common Misconceptions vs Statutory Reality",
                subtitle: "12 Common Police Stops, Arrest, Search & Administrative Myths Debunked with Verified Statutory Codes",
                badge: "12 Debunked Misconceptions • Fact vs Law",
                icon: <AlertCircle className="w-5 h-5 text-red-400" />,
                content: (
                  <MythbustersSection
                    myths={justiceShieldBlock?.customData?.legalMyths}
                    isAdmin={isAdminMode}
                    onUpdateMyths={(nextMyths) => handleUpdateBlockData("justice-shield", { legalMyths: nextMyths })}
                  />
                )
              },
              {
                id: "evidence",
                code: "DOSSIER VT-003",
                title: "Certified Evidence Vault: Official Handouts & Court Boilerplates",
                subtitle: "Downloadable Pocket Handouts, Pro-Se Filings, Roadside Guides & Precedents",
                badge: "Verified Handouts • PDF Downloads • Precedents",
                icon: <FolderLock className="w-5 h-5 text-emerald-400" />,
                content: (
                  <EvidenceSection
                    evidence={data?.evidence || []}
                    isAdmin={isAdminMode}
                    onDeleteEvidence={handleDeleteEvidence}
                    onApproveEvidence={handleApproveEvidence}
                    onRejectEvidence={handleRejectEvidence}
                    onTrackDownload={handleTrackDownload}
                    accentColor={accentColor}
                  />
                )
              }
            ];

            const dispatchSections: SectionItem[] = [
              {
                id: "blog",
                code: "DOSSIER DS-001",
                title: "Sovereign Gazette: Legal Analysis Dispatches & Articles",
                subtitle: "Deep-Dive Legal Breakdowns, Citizen Commentaries, and Practical Self-Defense Field Notes",
                badge: "Community Articles • Comments Enabled",
                icon: <Newspaper className="w-5 h-5 text-sky-400" />,
                content: (
                  <BlogSection
                    posts={data?.posts || []}
                    onAddComment={handleAddComment}
                    onDeleteComment={handleDeleteComment}
                    onTogglePostLike={handleTogglePostLike}
                    onTrackPostView={handleTrackPostView}
                    onToggleCommentLike={handleToggleCommentLike}
                    isAdmin={isAdminMode}
                    onDeletePost={handleDeletePost}
                  />
                )
              },
              {
                id: "timeline",
                code: "DOSSIER DS-002",
                title: "Campaign Roadmap: Strategic Initiatives & Milestones",
                subtitle: "Chronological Progression of Civic Literacy Clinics, Legal Tools & National Outreach",
                badge: "Campaign Progress • Milestones",
                icon: <Compass className="w-5 h-5 text-purple-400" />,
                content: (
                  <TimelineSection
                    events={timelineBlock?.customData?.timeline || []}
                    isAdmin={isAdminMode}
                    onUpdateEvent={(idx, updated) => {
                      const originalTimeline = timelineBlock?.customData?.timeline || [];
                      const nextTimeline = [...originalTimeline];
                      nextTimeline[idx] = updated;
                      handleUpdateBlockData("timeline", { timeline: nextTimeline });
                    }}
                    onAddEvent={() => {
                      const originalTimeline = timelineBlock?.customData?.timeline || [];
                      const nextTimeline = [...originalTimeline, {
                        date: "New Road target",
                        title: "Click to edit target heading",
                        description: "Click to write explanation for this campaign milestone",
                        completed: false
                      }];
                      handleUpdateBlockData("timeline", { timeline: nextTimeline });
                    }}
                    onDeleteEvent={(idx) => {
                      const originalTimeline = timelineBlock?.customData?.timeline || [];
                      const nextTimeline = originalTimeline.filter((_, i) => i !== idx);
                      handleUpdateBlockData("timeline", { timeline: nextTimeline });
                    }}
                    accentColor={accentColor}
                  />
                )
              },
              {
                id: "social-feed",
                code: "DOSSIER DS-003",
                title: "Community Live Wire: Citizen Queries & Field Broadcasts",
                subtitle: "Real-Time Queries, Verification Badges, and Community Legal Experiences",
                badge: "Live Queries • Social Posts",
                icon: <FileText className="w-5 h-5 text-amber-400" />,
                content: (
                  <SocialFeedSection
                    posts={data?.socialFeed || []}
                    isAdmin={isAdminMode}
                    onAddPost={handleAddSocialPost}
                    onDeletePost={handleDeleteSocialPost}
                  />
                )
              },
              {
                id: "newsletter",
                code: "DOSSIER DS-004",
                title: "Public Dispatch Bulletin: Official Citizen Notification Service",
                subtitle: "Zero Spam, Instant Updates for Unsealed Court Templates and Rights Updates",
                badge: "Legal Updates • Verified Alerts",
                icon: <Sparkles className="w-5 h-5 text-emerald-400" />,
                content: (
                  <NewsletterSection
                    onSubscribe={handleSubscribe}
                  />
                )
              }
            ];

            const currentDrawerSections = (() => {
              switch (activeFolderTab) {
                case "study":
                  return studySections;
                case "vault":
                  return vaultSections;
                case "dispatch":
                  return dispatchSections;
                default:
                  return studySections;
              }
            })();

            return (
              <CabinetSectionAccordion
                drawerTab={activeFolderTab}
                activeSectionId={activeCabinetSection}
                onSelectSection={(id) => {
                  setActiveCabinetSection(id);
                  if (id) setMobileSectionFilter(id);
                }}
                sections={currentDrawerSections}
              />
            );
          })()}
        </FilingCabinetSection>

      </main>

      {/* Permanent Dedicated Public Footer Section: Project Outcomes */}
      <MeasurableSuccessHub
        data={data}
        isAdmin={isAdminMode}
        onUpdateStats={handleUpdateVisitorStats}
        onAddImpactStory={handleAddImpactStory}
        onHelpfulStory={handleHelpfulStory}
        onDeleteImpactStory={handleDeleteImpactStory}
        accentColor={accentColor}
      />

      {/* Footer Block */}
      <footer className="bg-[#001233] border-t border-[#d4af37]/25 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="w-10 h-10 bg-[#d4af37] rounded-sm flex items-center justify-center rotate-45 shrink-0">
              <div className="-rotate-45 font-serif font-bold text-[#001a4d] text-sm select-none">CS</div>
            </div>
            <div>
              <p className="text-sm font-bold font-serif text-white tracking-wider flex items-center justify-center md:justify-start gap-1">
                CIVIC SHIELD <span className="text-[#d4af37] font-serif not-italic">CAMPAIGN CHRONICLE</span>
              </p>
              <p className="text-[10px] text-gray-400 font-mono mt-0.5 uppercase tracking-wider">EST. 2026. BRIDGING CITIZEN ADVOCACY, ELIMINATING FEAR, AND SECURING PROCEDURAL RIGHTS.</p>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 text-[10px] text-gray-400 font-mono">
            <button
              onClick={() => {
                try {
                  sessionStorage.removeItem("civic_shield_intro_passed");
                } catch (e) {}
                // Reset window hash and scroll to top for full immersive introduction reload
                window.scrollTo({ top: 0, behavior: "instant" });
                if (window.location.hash) {
                  window.history.pushState("", document.title, window.location.pathname + window.location.search);
                }
                setShowIntro(true);
              }}
              className="text-[#d4af37] hover:text-white transition-colors cursor-pointer flex items-center gap-1 uppercase tracking-widest font-bold"
            >
              <Sparkles className="w-3 h-3 text-[#d4af37]" /> Replay Cinematic Intro
            </button>
            <span className="hidden lg:inline">•</span>
            <a
              href={CIVIC_SHIELD_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-pink-300 hover:text-white transition-colors uppercase tracking-widest font-bold"
            >
              <Instagram className="w-3.5 h-3.5 text-pink-400" /> {CIVIC_SHIELD_INSTAGRAM_HANDLE}
            </a>
            <span className="hidden lg:inline">•</span>
            <span>SECURE ENCRYPTED SERVERS</span>
            <span className="hidden md:inline">•</span>
            <span>NO COOKIE LOGGERS</span>
            <span className="hidden md:inline">•</span>
            <span>COMMUNITY FUNDED CIVIC INITIATIVE</span>
          </div>
        </div>
      </footer>

          {/* ACHIEVEMENT TOAST SYSTEM */}
          <AchievementToast />

          {/* GLOBAL SEARCH MODAL */}
          <GlobalSearchModal
            isOpen={isSearchOpen}
            onClose={() => setIsSearchOpen(false)}
            onNavigate={(targetId) => {
              setIsSearchOpen(false);
              handleTargetSwitch(targetId);
            }}
          />

          {/* THE 3-VOLUME CIVIC ARCHIVE INTERACTIVE BOOK READER MODAL */}
          <CivicBookReaderModal
            isOpen={isBookModalOpen}
            onClose={() => setIsBookModalOpen(false)}
            initialVolume={readerVolume}
            initialChapterIndex={readerChapterIndex}
          />

          {/* FLOATING CHAT SYSTEM BOTTOM-RIGHT */}
          <AnonymousChat 
            questions={data?.questions || []} 
            onNewQuestion={handleNewQuestion} 
            evidence={data?.evidence || []}
            onAddEvidence={handleUploadFile}
            onQAAdded={(newQA) => {
              setData(prev => prev ? {
                ...prev,
                questions: [newQA, ...prev.questions.filter(q => q.id !== newQA.id)]
              } : null);
            }}
          />

          {/* MOBILE BOTTOM NAVIGATION DOCK (Persistent touch-optimized bottom bar) */}
          <MobileBottomNav
            activeTab={activeFolderTab}
            activeSection={mobileSectionFilter}
            onNavigate={(tab, section) => {
              setActiveFolderTab(tab);
              if (section) {
                setMobileSectionFilter(section);
                setMobileViewMode("focused");
              }
              setTimeout(() => {
                const el = document.getElementById("cabinet-content-anchor") || document.getElementById("cabinet-stage");
                if (el) {
                  const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
                  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
                }
              }, 60);
            }}
            onOpenChat={() => {
              window.dispatchEvent(new CustomEvent("open-anonymous-chat"));
            }}
          />

          {/* MOBILE QUICK SCROLL-TO-TOP BUTTON */}
          <MobileScrollToTop />
        </motion.div>
      )}

      {/* GLOBAL SVG DISPLACEMENT FILTERS FOR LIQUID MELTING EFFECT */}
      <svg className="fixed w-0 h-0 pointer-events-none" style={{ position: "absolute", width: 0, height: 0 }} aria-hidden="true">
        <defs>
          <filter id="melt-filter-mild">
            <feTurbulence type="fractalNoise" baseFrequency="0.015 0.05" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="12" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="melt-filter-medium">
            <feTurbulence type="fractalNoise" baseFrequency="0.02 0.08" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="28" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="melt-filter-heavy">
            <feTurbulence type="fractalNoise" baseFrequency="0.015 0.12" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="55" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="melt-filter-extreme">
            <feTurbulence type="fractalNoise" baseFrequency="0.01 0.18" numOctaves="4" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="110" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
    </AnimatePresence>
  );
}
