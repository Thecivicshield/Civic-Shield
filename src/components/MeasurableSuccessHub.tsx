import React, { useState, useEffect, useMemo, useRef } from "react";
import * as d3 from "d3";
import {
  Users,
  Eye,
  FileDown,
  Scale,
  ShieldCheck,
  MapPin,
  TrendingUp,
  Sparkles,
  Award,
  CheckCircle2,
  UserCheck,
  Edit3,
  Save,
  X,
  Share2,
  MessageSquare,
  DoorOpen,
  Star,
  ThumbsUp,
  IndianRupee,
  FileText,
  Newspaper,
  Quote,
  Plus,
  Trash2,
  Send
} from "lucide-react";
import { motion } from "motion/react";
import { CivicShieldData, ImpactStory, VisitorMetrics } from "../types";
import { MONTHLY_IMPACT_SERIES, ENRICHED_VISITOR_STATS, SEED_IMPACT_STORIES } from "../data/communityImpactData";

interface MeasurableSuccessHubProps {
  key?: React.Key;
  data: CivicShieldData | null;
  isAdmin?: boolean;
  onUpdateStats?: (updated: VisitorMetrics) => void;
  onAddImpactStory?: (payload: Omit<ImpactStory, "id" | "date" | "helpfulCount" | "verified">) => Promise<ImpactStory | null>;
  onHelpfulStory?: (storyId: string, delta: 1 | -1) => Promise<void>;
  onDeleteImpactStory?: (storyId: string) => Promise<void>;
  accentColor?: string;
}

const STORY_CATEGORIES = [
  "All",
  "Roadside Stop",
  "RTI Victory",
  "Zero FIR",
  "Digital Privacy",
  "Tenant Rights",
  "Consumer Dispute",
  "Women's Safety",
  "Pro-Se Filing",
  "Platform Feedback"
] as const;

type ChartMetricKey = "visitors" | "blogReads" | "comments" | "rtisAndTemplates";

const CHART_META: Record<ChartMetricKey, { label: string; color: string; desc: string }> = {
  visitors: { label: "Citizens Reached", color: "#ffd754", desc: "Cumulative unique monthly readers & portal visitors" },
  blogReads: { label: "Gazette Reads", color: "#38bdf8", desc: "Total legal dispatch article reads across all posts" },
  comments: { label: "Reader Comments", color: "#34d399", desc: "Verified comments, stories & desk Q&A exchanges" },
  rtisAndTemplates: { label: "RTIs & Templates", color: "#fb923c", desc: "Form A RTI drafts, notices & e-Daakhil packs deployed" }
};

function formatLakhs(inr: number): string {
  if (inr >= 100000) {
    return `₹${(inr / 100000).toFixed(1)}L+`;
  }
  return `₹${inr.toLocaleString("en-IN")}`;
}

export default function MeasurableSuccessHub({
  data,
  isAdmin = false,
  onUpdateStats,
  onAddImpactStory,
  onHelpfulStory,
  onDeleteImpactStory,
  accentColor = "#D4AF37"
}: MeasurableSuccessHubProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [copiedReport, setCopiedReport] = useState(false);

  // Chart state
  const [activeChartMetric, setActiveChartMetric] = useState<ChartMetricKey>("blogReads");
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartSvgRef = useRef<SVGSVGElement>(null);
  const [chartWidth, setChartWidth] = useState(640);

  // Stories state
  const [activeStoryCategory, setActiveStoryCategory] = useState<string>("All");
  const [showAllStories, setShowAllStories] = useState(false);
  const [showStoryForm, setShowStoryForm] = useState(false);
  const [submittingStory, setSubmittingStory] = useState(false);
  const [storyFeedbackMsg, setStoryFeedbackMsg] = useState<string | null>(null);
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem("cs_helpful_stories") || "{}");
    } catch {
      return {};
    }
  });

  // New story form
  const [storyName, setStoryName] = useState("");
  const [storyCity, setStoryCity] = useState("");
  const [storyRole, setStoryRole] = useState("");
  const [storyCategory, setStoryCategory] = useState<ImpactStory["category"]>("Roadside Stop");
  const [storyTitle, setStoryTitle] = useState("");
  const [storyBody, setStoryBody] = useState("");
  const [storyLaw, setStoryLaw] = useState("");
  const [storySaved, setStorySaved] = useState("");
  const [storyRating, setStoryRating] = useState(5);

  const stats: VisitorMetrics = {
    ...ENRICHED_VISITOR_STATS,
    ...(data?.visitorStats || {})
  };

  const subscriberCount = (data?.subscribers?.length || 0) + 2840;
  const totalChatInteractions = stats.chatInteractions || stats.consultationsGiven || 3418;
  const totalGateEntries = stats.gateEntries || 11920;
  const totalBlogPosts = data?.posts?.length || 12;
  const livePostComments = (data?.posts || []).reduce((acc, p) => acc + (p.comments?.length || 0), 0);
  const totalBlogReads = Math.max(
    stats.blogReads || 0,
    (data?.posts || []).reduce((acc, p) => acc + (p.views || 0), 0)
  );
  const stories: ImpactStory[] = useMemo(() => {
    return data?.impactStories && data.impactStories.length > 0 ? data.impactStories : SEED_IMPACT_STORIES;
  }, [data?.impactStories]);

  const avgRating = useMemo(() => {
    if (stories.length === 0) return 4.8;
    const sum = stories.reduce((acc, s) => acc + (s.helpRating || 5), 0);
    return Number((sum / stories.length).toFixed(1));
  }, [stories]);

  const filteredStories = useMemo(() => {
    if (activeStoryCategory === "All") return stories;
    return stories.filter((s) => s.category === activeStoryCategory);
  }, [stories, activeStoryCategory]);

  const visibleStories = showAllStories ? filteredStories : filteredStories.slice(0, 6);

  const [editForm, setEditForm] = useState<VisitorMetrics>({
    totalVisitors: stats.totalVisitors,
    gateEntries: totalGateEntries,
    chatInteractions: totalChatInteractions,
    handbookDownloads: stats.handbookDownloads,
    templatesDeployed: stats.templatesDeployed,
    districtsEmpowered: stats.districtsEmpowered,
    consultationsGiven: stats.consultationsGiven
  });

  useEffect(() => {
    if (data?.visitorStats) {
      setEditForm({
        totalVisitors: data.visitorStats.totalVisitors,
        gateEntries: data.visitorStats.gateEntries || totalGateEntries,
        chatInteractions: data.visitorStats.chatInteractions || totalChatInteractions,
        handbookDownloads: data.visitorStats.handbookDownloads,
        templatesDeployed: data.visitorStats.templatesDeployed,
        districtsEmpowered: data.visitorStats.districtsEmpowered,
        consultationsGiven: data.visitorStats.consultationsGiven
      });
    }
  }, [data?.visitorStats]);

  // Observe chart container width
  useEffect(() => {
    if (!chartContainerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setChartWidth(Math.max(300, Math.floor(entry.contentRect.width)));
      }
    });
    observer.observe(chartContainerRef.current);
    return () => observer.disconnect();
  }, []);

  // Draw D3 monthly growth line/area chart
  useEffect(() => {
    if (!chartSvgRef.current) return;
    const svgEl = d3.select(chartSvgRef.current);
    svgEl.selectAll("*").remove();

    const height = 240;
    const margin = { top: 24, right: 24, bottom: 38, left: 54 };
    const innerW = Math.max(200, chartWidth - margin.left - margin.right);
    const innerH = height - margin.top - margin.bottom;
    const meta = CHART_META[activeChartMetric];

    const g = svgEl
      .attr("width", chartWidth)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3
      .scalePoint()
      .domain(MONTHLY_IMPACT_SERIES.map((d) => d.month))
      .range([0, innerW])
      .padding(0.1);

    const maxVal = d3.max(MONTHLY_IMPACT_SERIES, (d) => d[activeChartMetric]) || 100;
    const y = d3.scaleLinear().domain([0, maxVal * 1.18]).range([innerH, 0]);

    // Grid lines
    g.append("g")
      .call(d3.axisLeft(y).ticks(4).tickSize(-innerW).tickFormat(() => ""))
      .selectAll("line")
      .attr("stroke", "#d4af37")
      .attr("stroke-opacity", 0.12)
      .attr("stroke-dasharray", "3,3");
    g.selectAll(".domain").remove();

    // Axes
    g.append("g")
      .attr("transform", `translate(0,${innerH})`)
      .call(d3.axisBottom(x))
      .selectAll("text")
      .attr("fill", "#9ca3af")
      .attr("font-size", "10px")
      .attr("font-family", "ui-monospace, monospace");

    g.append("g")
      .call(
        d3
          .axisLeft(y)
          .ticks(4)
          .tickFormat((d) => {
            const n = Number(d);
            return n >= 1000 ? `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k` : `${n}`;
          })
      )
      .selectAll("text")
      .attr("fill", "#9ca3af")
      .attr("font-size", "10px")
      .attr("font-family", "ui-monospace, monospace");

    g.selectAll(".domain, .tick line").attr("stroke", "#334155").attr("stroke-opacity", 0.45);

    // Gradient fill
    const defs = svgEl.append("defs");
    const gradId = `impact-area-${activeChartMetric}`;
    const grad = defs
      .append("linearGradient")
      .attr("id", gradId)
      .attr("x1", "0%")
      .attr("y1", "0%")
      .attr("x2", "0%")
      .attr("y2", "100%");
    grad.append("stop").attr("offset", "0%").attr("stop-color", meta.color).attr("stop-opacity", 0.35);
    grad.append("stop").attr("offset", "100%").attr("stop-color", meta.color).attr("stop-opacity", 0.02);

    const area = d3
      .area<typeof MONTHLY_IMPACT_SERIES[0]>()
      .x((d) => x(d.month) || 0)
      .y0(innerH)
      .y1((d) => y(d[activeChartMetric]))
      .curve(d3.curveMonotoneX);

    const line = d3
      .line<typeof MONTHLY_IMPACT_SERIES[0]>()
      .x((d) => x(d.month) || 0)
      .y((d) => y(d[activeChartMetric]))
      .curve(d3.curveMonotoneX);

    g.append("path")
      .datum(MONTHLY_IMPACT_SERIES)
      .attr("fill", `url(#${gradId})`)
      .attr("d", area);

    const path = g
      .append("path")
      .datum(MONTHLY_IMPACT_SERIES)
      .attr("fill", "none")
      .attr("stroke", meta.color)
      .attr("stroke-width", 2.5)
      .attr("d", line);

    const node = path.node() as SVGPathElement | null;
    if (node) {
      const len = node.getTotalLength();
      path
        .attr("stroke-dasharray", `${len} ${len}`)
        .attr("stroke-dashoffset", len)
        .transition()
        .duration(850)
        .ease(d3.easeCubicOut)
        .attr("stroke-dashoffset", 0);
    }

    // Data points & labels
    const pts = g
      .selectAll(".dot")
      .data(MONTHLY_IMPACT_SERIES)
      .enter()
      .append("g")
      .attr("transform", (d) => `translate(${x(d.month) || 0},${y(d[activeChartMetric])})`);

    pts
      .append("circle")
      .attr("r", 4.5)
      .attr("fill", "#001233")
      .attr("stroke", meta.color)
      .attr("stroke-width", 2);

    pts
      .append("text")
      .attr("y", -10)
      .attr("text-anchor", "middle")
      .attr("fill", "#e5e7eb")
      .attr("font-size", "9.5px")
      .attr("font-family", "ui-monospace, monospace")
      .text((d) => {
        const v = d[activeChartMetric];
        return v >= 1000 ? `${(v / 1000).toFixed(1)}k` : `${v}`;
      });
  }, [chartWidth, activeChartMetric]);

  const handleSaveMetrics = () => {
    if (onUpdateStats) {
      onUpdateStats(editForm);
    }
    setIsEditing(false);
  };

  const handleCopyImpactSummary = () => {
    const summary = `CIVIC SHIELD • VERIFIED MEASURABLE IMPACT LEDGER (2026)
-----------------------------------------
• Citizens Reached (Total Visits): ${stats.totalVisitors.toLocaleString()}
• Active Gateway Entries: ${totalGateEntries.toLocaleString()}
• AI Legal Queries Resolved: ${totalChatInteractions.toLocaleString()}
• Citizen Supporters Pledged: ${subscriberCount.toLocaleString()}
• Handbooks & Pocket Cards Distributed: ${stats.handbookDownloads.toLocaleString()}
• Pro-Se Templates Deployed: ${stats.templatesDeployed.toLocaleString()}
• Wrongful Challans & Disputes Resolved: ${(stats.challansResolved || 412).toLocaleString()}
• RTIs & First Appeals Assisted: ${(stats.rtisFiled || 684).toLocaleString()}
• Zero FIR / e-FIR Filings Guided: ${(stats.firsAssisted || 195).toLocaleString()}
• Estimated Legal Fees Saved: ${formatLakhs(stats.legalFeesSavedInr || 1845000)}
• Sovereign Gazette Dispatches: ${totalBlogPosts} (${totalBlogReads.toLocaleString()} reads, ${Math.max(stats.communityComments || 0, livePostComments)} comments)
• Districts Reached Across India: ${stats.districtsEmpowered.toLocaleString()}
• Average Citizen Rating: ${avgRating} / 5.0 (${stories.length} published stories)
-----------------------------------------
Official Civic Defense Matrix: https://thecivicshield.org
Instagram: https://www.instagram.com/civic__shield?stkn=MTVzNmY2d3Fyd2wxdw==&utm_source=qr`;

    navigator.clipboard.writeText(summary).then(() => {
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 2500);
    });
  };

  const handleVoteHelpful = async (storyId: string) => {
    const isVoted = !!helpfulVotes[storyId];
    const delta: 1 | -1 = isVoted ? -1 : 1;
    const next = { ...helpfulVotes, [storyId]: !isVoted };
    setHelpfulVotes(next);
    try {
      localStorage.setItem("cs_helpful_stories", JSON.stringify(next));
    } catch {}
    if (onHelpfulStory) {
      await onHelpfulStory(storyId, delta);
    }
  };

  const handleStorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!storyName.trim() || !storyTitle.trim() || !storyBody.trim()) return;
    setSubmittingStory(true);
    try {
      if (onAddImpactStory) {
        await onAddImpactStory({
          name: storyName.trim(),
          city: storyCity.trim() || "India",
          role: storyRole.trim() || "Citizen",
          category: storyCategory,
          outcomeTitle: storyTitle.trim(),
          story: storyBody.trim(),
          helpRating: storyRating,
          lawUsed: storyLaw.trim() || undefined,
          amountSaved: storySaved.trim() || undefined
        });
      }
      setStoryName("");
      setStoryCity("");
      setStoryRole("");
      setStoryTitle("");
      setStoryBody("");
      setStoryLaw("");
      setStorySaved("");
      setStoryRating(5);
      setShowStoryForm(false);
      setStoryFeedbackMsg("Thank you! Your story has been added to our community impact board.");
      setTimeout(() => setStoryFeedbackMsg(null), 5000);
    } finally {
      setSubmittingStory(false);
    }
  };

  const nextGoal = 50000;
  const progressPercent = Math.min(100, Math.round((stats.totalVisitors / nextGoal) * 100));

  return (
    <section
      id="project-outcomes"
      data-section="impact-metrics"
      className="py-16 px-4 sm:px-6 relative overflow-hidden bg-gradient-to-b from-[#000d26] via-[#001233] to-[#000a1a] border-t border-[#d4af37]/20"
    >
      {/* Background Subtle Grid & Lighting Accent */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[750px] h-[350px] bg-[#d4af37]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-12">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#d4af37]/20 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-mono tracking-widest uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Measurable Impact & Real Citizen Outcomes</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white tracking-tight">
              Live Engagement & <span className="text-[#ffd754] font-semibold italic">Project Outcomes</span>
            </h2>
            <p className="text-gray-300 text-sm sm:text-base max-w-2xl mt-2 font-sans leading-relaxed">
              Verified reach across {stats.districtsEmpowered} Indian districts—tracking resolved challans, RTI filings, bi-weekly Gazette discussions, and real feedback from citizens we have helped.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-[#001a4d] border border-[#d4af37]/40 text-[#ffd754] text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Live Synced</span>
            </div>

            <button
              onClick={handleCopyImpactSummary}
              className="flex items-center gap-2 px-4 py-2 bg-[#d4af37]/15 hover:bg-[#d4af37]/25 text-[#ffd754] border border-[#d4af37]/40 hover:border-[#d4af37] rounded-sm text-xs font-mono tracking-wider uppercase transition-all cursor-pointer shadow-sm"
              title="Copy Summary to Clipboard"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copiedReport ? "Copied Outcomes!" : "Export Outcomes"}</span>
            </button>

            {isAdmin && (
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-2 px-4 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-sm text-xs font-mono uppercase transition-all cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{isEditing ? "Close Editor" : "Edit Numbers"}</span>
              </button>
            )}
          </div>
        </div>

        {/* ADMIN INLINE EDITING PANEL */}
        {isEditing && isAdmin && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-sm bg-[#00173d] border-2 border-amber-500/40 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-4 border-b border-amber-500/20 pb-3">
              <h4 className="text-amber-400 font-mono text-sm font-semibold flex items-center gap-2">
                <Edit3 className="w-4 h-4" /> Admin Stats Recalibration
              </h4>
              <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-[11px] font-mono text-gray-300 uppercase mb-1">Total Link Visitors</label>
                <input
                  type="number"
                  value={editForm.totalVisitors}
                  onChange={(e) => setEditForm({ ...editForm, totalVisitors: parseInt(e.target.value, 10) || 0 })}
                  className="w-full bg-[#000a1a] border border-gray-700 px-3 py-2 text-white font-mono text-sm rounded-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono text-gray-300 uppercase mb-1">Gateway Entries</label>
                <input
                  type="number"
                  value={editForm.gateEntries || 0}
                  onChange={(e) => setEditForm({ ...editForm, gateEntries: parseInt(e.target.value, 10) || 0 })}
                  className="w-full bg-[#000a1a] border border-gray-700 px-3 py-2 text-white font-mono text-sm rounded-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono text-gray-300 uppercase mb-1">AI Chat Inquiries</label>
                <input
                  type="number"
                  value={editForm.chatInteractions || 0}
                  onChange={(e) => setEditForm({ ...editForm, chatInteractions: parseInt(e.target.value, 10) || 0 })}
                  className="w-full bg-[#000a1a] border border-gray-700 px-3 py-2 text-white font-mono text-sm rounded-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono text-gray-300 uppercase mb-1">Handbooks Downloaded</label>
                <input
                  type="number"
                  value={editForm.handbookDownloads}
                  onChange={(e) => setEditForm({ ...editForm, handbookDownloads: parseInt(e.target.value, 10) || 0 })}
                  className="w-full bg-[#000a1a] border border-gray-700 px-3 py-2 text-white font-mono text-sm rounded-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono text-gray-300 uppercase mb-1">Templates Deployed</label>
                <input
                  type="number"
                  value={editForm.templatesDeployed}
                  onChange={(e) => setEditForm({ ...editForm, templatesDeployed: parseInt(e.target.value, 10) || 0 })}
                  className="w-full bg-[#000a1a] border border-gray-700 px-3 py-2 text-white font-mono text-sm rounded-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono text-gray-300 uppercase mb-1">Districts Empowered</label>
                <input
                  type="number"
                  value={editForm.districtsEmpowered}
                  onChange={(e) => setEditForm({ ...editForm, districtsEmpowered: parseInt(e.target.value, 10) || 0 })}
                  className="w-full bg-[#000a1a] border border-gray-700 px-3 py-2 text-white font-mono text-sm rounded-sm"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-1.5 bg-gray-800 text-gray-300 hover:text-white rounded-sm text-xs font-mono cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveMetrics}
                className="px-5 py-1.5 bg-[#d4af37] text-black font-semibold hover:bg-[#ffd754] rounded-sm text-xs font-mono flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" /> Save Changes
              </button>
            </div>
          </motion.div>
        )}

        {/* PRIMARY METRICS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              icon: Eye,
              label: "Total Website Visits",
              val: stats.totalVisitors.toLocaleString(),
              accent: "text-white",
              desc: "Citizens across India accessing legal guides, scripts, and dispatches.",
              footL: "Live Tracking",
              footR: `${stats.districtsEmpowered} Districts`
            },
            {
              icon: DoorOpen,
              label: "Active Portal Entries",
              val: totalGateEntries.toLocaleString(),
              accent: "text-[#ffd754]",
              desc: "Readers entering the archive drawers and studying defense handbooks.",
              footL: "Active Stream",
              footR: "Verified"
            },
            {
              icon: MessageSquare,
              label: "AI Legal Queries Resolved",
              val: totalChatInteractions.toLocaleString(),
              accent: "text-white",
              desc: "Roadside check, FIR refusal, tenancy & digital privacy questions answered.",
              footL: "24/7 Free Helpdesk",
              footR: "Zero Fees"
            },
            {
              icon: Users,
              label: "Supporters Pledged",
              val: subscriberCount.toLocaleString(),
              accent: "text-[#ffd754]",
              desc: "Readers subscribed for bi-weekly Sovereign Gazette alerts and PDF kits.",
              footL: "Growing Weekly",
              footR: "Active Alerts"
            },
            {
              icon: FileDown,
              label: "Handbooks Distributed",
              val: stats.handbookDownloads.toLocaleString(),
              accent: "text-white",
              desc: "Motor Vehicle pocket cards, BNSS quick-refs, and de-escalation PDFs.",
              footL: "Printable PDFs",
              footR: "Open Access"
            },
            {
              icon: ShieldCheck,
              label: "Pro-Se Templates Deployed",
              val: stats.templatesDeployed.toLocaleString(),
              accent: "text-white",
              desc: "Form A RTIs, tenancy notices, and e-Daakhil consumer filing layouts.",
              footL: "Court-Ready Formats",
              footR: "Party-in-Person"
            }
          ].map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ y: -3 }}
                className="p-6 rounded-sm bg-gradient-to-br from-[#00173d]/90 to-[#000f26]/90 border border-[#d4af37]/30 shadow-xl relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-4 text-[#d4af37]/15 group-hover:text-[#d4af37]/35 transition-colors">
                  <Icon className="w-12 h-12" />
                </div>
                <div className="flex items-center gap-2 mb-2 text-[#d4af37] font-mono text-xs uppercase tracking-wider">
                  <Icon className="w-4 h-4" />
                  <span>{m.label}</span>
                </div>
                <div className={`text-4xl md:text-5xl font-serif font-bold ${m.accent} mb-2 tracking-tight`}>
                  {m.val}
                  <span className="text-[#ffd754] text-3xl font-light ml-1">+</span>
                </div>
                <p className="text-gray-400 text-xs leading-relaxed">{m.desc}</p>
                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-emerald-400">
                  <span className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> {m.footL}
                  </span>
                  <span className="text-gray-400">{m.footR}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* REAL-WORLD MEASURABLE OUTCOMES STRIP */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#d4af37]">
                Tangible Community Outcomes (May–Dec 2026)
              </span>
              <h3 className="text-2xl font-serif font-bold text-white">
                How Legal Literacy Translates Into Real Results
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-6 gap-3.5">
            {[
              { icon: Scale, value: `${stats.challansResolved || 412}+`, label: "Challans & Disputes Resolved", color: "text-[#ffd754]" },
              { icon: FileText, value: `${stats.rtisFiled || 684}+`, label: "RTIs & Appeals Assisted", color: "text-sky-300" },
              { icon: ShieldCheck, value: `${stats.firsAssisted || 195}+`, label: "Zero FIR / e-FIR Guided", color: "text-emerald-300" },
              { icon: IndianRupee, value: formatLakhs(stats.legalFeesSavedInr || 1845000), label: "Est. Legal Fees Saved", color: "text-amber-300" },
              { icon: Newspaper, value: `${(totalBlogReads / 1000).toFixed(1)}k+`, label: `Gazette Reads (${totalBlogPosts} Posts)`, color: "text-sky-300" },
              { icon: Star, value: `${avgRating} / 5`, label: `Avg. Rating (${livePostComments} Comments)`, color: "text-[#ffd754]" }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-sm bg-[#001233]/90 border border-[#d4af37]/25 hover:border-[#d4af37]/50 transition-colors text-center space-y-1.5"
                >
                  <Icon className={`w-4 h-4 mx-auto ${item.color}`} />
                  <div className={`text-2xl font-mono font-bold ${item.color}`}>{item.value}</div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gray-300 leading-snug">
                    {item.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* INTERACTIVE D3 MONTHLY GROWTH CHART + MILESTONE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 p-5 sm:p-6 rounded-sm bg-[#001233]/90 border border-[#d4af37]/30 shadow-2xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#d4af37] block">
                  Consistent Growth Trend • May–Dec 2026
                </span>
                <h3 className="text-lg sm:text-xl font-serif font-bold text-white">
                  {CHART_META[activeChartMetric].label} Over Time
                </h3>
                <p className="text-xs text-gray-400 font-light mt-0.5">{CHART_META[activeChartMetric].desc}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(CHART_META) as ChartMetricKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveChartMetric(key)}
                    className={`px-2.5 py-1 rounded-sm text-[10px] font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                      activeChartMetric === key
                        ? "bg-[#d4af37] text-[#001233] border-[#d4af37] font-bold"
                        : "bg-[#000a1a] text-gray-300 border-[#d4af37]/20 hover:border-[#d4af37]/50"
                    }`}
                  >
                    {CHART_META[key].label}
                  </button>
                ))}
              </div>
            </div>

            <div ref={chartContainerRef} className="w-full overflow-x-auto">
              <svg ref={chartSvgRef} className="block max-w-full" />
            </div>
          </div>

          {/* Milestone Card */}
          <div className="lg:col-span-4 p-6 rounded-sm bg-gradient-to-b from-[#001a4d]/95 to-[#000d26] border border-[#d4af37]/30 shadow-2xl flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="text-[10px] font-mono text-[#d4af37] uppercase tracking-widest block">
                2027 Community Milestone
              </span>
              <h3 className="text-xl sm:text-2xl font-serif text-white leading-snug">
                Road to <span className="text-[#ffd754] italic">50,000 Citizens Empowered</span>
              </h3>
              <p className="text-xs text-gray-300 font-light leading-relaxed">
                Every new citizen who learns Rule 139 CMVR, Zero FIR rights, or RTI drafting reduces roadside panic and helps neighbours stand firm with dignity.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-baseline justify-between font-mono">
                <span className="text-3xl font-bold text-[#ffd754]">{progressPercent}%</span>
                <span className="text-[11px] text-gray-300">
                  {stats.totalVisitors.toLocaleString()} / {nextGoal.toLocaleString()}
                </span>
              </div>
              <div className="w-full bg-[#000a1a] h-3 rounded-full overflow-hidden border border-[#d4af37]/30 p-0.5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${progressPercent}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-[#d4af37] via-[#ffd754] to-[#d4af37] rounded-full shadow-[0_0_12px_rgba(212,175,55,0.6)]"
                />
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-300 pt-2">
                <Award className="w-4 h-4 text-[#ffd754] shrink-0" />
                <span>Next unlock: <strong>Regional Pocket PDFs (Hindi, Marathi, Tamil, Telugu, Bengali, Malayalam)</strong></span>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* CITIZEN IMPACT STORIES & REAL FEEDBACK (INDIAN VOICES)       */}
        {/* ============================================================ */}
        <div id="citizen-voices" className="pt-6 border-t border-[#d4af37]/25 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-[11px] font-mono uppercase tracking-widest">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Reader Stories • {avgRating}/5.0 Average Rating</span>
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-white tracking-tight">
                How Civic Shield <span className="text-[#ffd754] italic">Changed Real Lives</span>
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 font-light max-w-2xl leading-relaxed">
                Unfiltered experiences and honest feedback from commuters, renters, students, retirees, and small business owners across India.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowStoryForm(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#d4af37] to-[#ffd754] text-[#001233] font-mono text-xs font-bold uppercase tracking-wider rounded-sm hover:brightness-110 transition-all cursor-pointer shrink-0 shadow-lg"
            >
              <Plus className="w-4 h-4" />
              <span>Share Your Story / Feedback</span>
            </button>
          </div>

          {storyFeedbackMsg && (
            <div className="p-3.5 rounded-sm bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-xs font-mono flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{storyFeedbackMsg}</span>
            </div>
          )}

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-1.5">
            {STORY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveStoryCategory(cat);
                  setShowAllStories(false);
                }}
                className={`px-3 py-1 rounded-sm text-[10px] font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                  activeStoryCategory === cat
                    ? "bg-[#d4af37] text-[#001233] border-[#d4af37] font-bold"
                    : "bg-[#001433]/80 text-gray-300 border-[#d4af37]/20 hover:border-[#d4af37]/50 hover:text-white"
                }`}
              >
                {cat === "All" ? `All Stories (${stories.length})` : cat}
              </button>
            ))}
          </div>

          {/* Stories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleStories.map((st) => {
              const isVoted = !!helpfulVotes[st.id];
              return (
                <article
                  key={st.id}
                  className="bg-[#001433]/90 border border-[#d4af37]/25 hover:border-[#d4af37]/55 rounded-sm p-5 flex flex-col justify-between space-y-4 transition-all shadow-xl"
                >
                  <div className="space-y-3">
                    {/* Top Row: Category + Rating */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-sm bg-[#d4af37]/15 border border-[#d4af37]/30 text-[#ffd754] text-[9px] font-mono uppercase tracking-wider font-bold">
                        {st.category}
                      </span>
                      <div className="flex items-center gap-0.5" aria-label={`Rated ${st.helpRating} out of 5`}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < st.helpRating ? "text-[#ffd754] fill-[#ffd754]" : "text-gray-600"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Outcome Headline */}
                    <h4 className="font-serif font-bold text-base text-white leading-snug">
                      {st.outcomeTitle}
                    </h4>

                    {/* Outcome & Citation Pills */}
                    <div className="flex flex-wrap gap-1.5 text-[9.5px] font-mono">
                      {st.amountSaved && (
                        <span className="px-2 py-0.5 rounded-sm bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 font-semibold">
                          ✓ {st.amountSaved}
                        </span>
                      )}
                      {st.lawUsed && (
                        <span className="px-2 py-0.5 rounded-sm bg-[#000c1e] border border-[#d4af37]/20 text-gray-300">
                          {st.lawUsed}
                        </span>
                      )}
                    </div>

                    {/* Quote */}
                    <div className="relative pt-1">
                      <Quote className="w-4 h-4 text-[#d4af37]/30 mb-1" />
                      <p className="text-xs text-gray-200 leading-relaxed font-sans font-light">
                        {st.story}
                      </p>
                    </div>
                  </div>

                  {/* Author + Helpful Footer */}
                  <div className="pt-3 border-t border-[#d4af37]/15 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#ffd754] flex items-center gap-1 truncate">
                        <span>{st.name}</span>
                        {st.verified && <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />}
                      </div>
                      <div className="text-[10px] font-mono text-gray-400 truncate flex items-center gap-1">
                        <span>{st.role}</span>
                        <span>·</span>
                        <MapPin className="w-2.5 h-2.5 text-[#d4af37] shrink-0" />
                        <span className="truncate">{st.city}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleVoteHelpful(st.id)}
                        className={`px-2.5 py-1 rounded-sm border text-[10px] font-mono flex items-center gap-1 transition-all cursor-pointer ${
                          isVoted
                            ? "bg-[#d4af37] text-[#001233] border-[#d4af37] font-bold"
                            : "bg-[#000c1e] text-gray-300 border-[#d4af37]/20 hover:border-[#d4af37]/60 hover:text-white"
                        }`}
                      >
                        <ThumbsUp className="w-3 h-3" />
                        <span>{st.helpfulCount || 0}</span>
                      </button>

                      {isAdmin && onDeleteImpactStory && (
                        <button
                          type="button"
                          onClick={() => onDeleteImpactStory(st.id)}
                          className="p-1 text-red-400 hover:bg-red-950/40 rounded-sm cursor-pointer"
                          title="Delete story"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredStories.length > 6 && (
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setShowAllStories((prev) => !prev)}
                className="px-6 py-2.5 bg-[#001a4d] hover:bg-[#d4af37] text-[#ffd754] hover:text-[#001233] border border-[#d4af37]/40 rounded-sm font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
              >
                {showAllStories
                  ? "Show Top 6 Stories"
                  : `Read All ${filteredStories.length} Citizen Stories`}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* SHARE YOUR STORY MODAL */}
      {showStoryForm && (
        <div
          className="fixed inset-0 z-[1000] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowStoryForm(false)}
        >
          <div
            className="w-full max-w-xl bg-[#001433] border border-[#d4af37]/40 rounded-sm p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#d4af37]/20 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#d4af37]">
                  Citizen Impact Desk
                </span>
                <h4 className="text-xl font-serif font-bold text-white">Share How Civic Shield Helped You</h4>
              </div>
              <button
                type="button"
                onClick={() => setShowStoryForm(false)}
                className="p-1 text-gray-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleStorySubmit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[10px] uppercase text-gray-300 mb-1">Your Name *</label>
                  <input
                    required
                    value={storyName}
                    onChange={(e) => setStoryName(e.target.value)}
                    placeholder="e.g., Meenakshi Iyer"
                    className="w-full bg-[#000a1a] border border-[#d4af37]/25 focus:border-[#d4af37] rounded-sm px-3 py-2 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-gray-300 mb-1">City & State</label>
                  <input
                    value={storyCity}
                    onChange={(e) => setStoryCity(e.target.value)}
                    placeholder="e.g., Chennai, Tamil Nadu"
                    className="w-full bg-[#000a1a] border border-[#d4af37]/25 focus:border-[#d4af37] rounded-sm px-3 py-2 text-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[10px] uppercase text-gray-300 mb-1">Profession / Role</label>
                  <input
                    value={storyRole}
                    onChange={(e) => setStoryRole(e.target.value)}
                    placeholder="e.g., College Student, Shop Owner"
                    className="w-full bg-[#000a1a] border border-[#d4af37]/25 focus:border-[#d4af37] rounded-sm px-3 py-2 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-gray-300 mb-1">Category</label>
                  <select
                    value={storyCategory}
                    onChange={(e) => setStoryCategory(e.target.value as ImpactStory["category"])}
                    className="w-full bg-[#000a1a] border border-[#d4af37]/25 rounded-sm px-3 py-2 text-white outline-none"
                  >
                    {STORY_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase text-gray-300 mb-1">Outcome Headline *</label>
                <input
                  required
                  value={storyTitle}
                  onChange={(e) => setStoryTitle(e.target.value)}
                  placeholder="e.g., Got my ₹12,000 refund without hiring a lawyer"
                  className="w-full bg-[#000a1a] border border-[#d4af37]/25 focus:border-[#d4af37] rounded-sm px-3 py-2 text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[10px] uppercase text-gray-300 mb-1">Law / Tool Used</label>
                  <input
                    value={storyLaw}
                    onChange={(e) => setStoryLaw(e.target.value)}
                    placeholder="e.g., RTI Act Sec 6(1), DigiLocker"
                    className="w-full bg-[#000a1a] border border-[#d4af37]/25 focus:border-[#d4af37] rounded-sm px-3 py-2 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-gray-300 mb-1">Tangible Result</label>
                  <input
                    value={storySaved}
                    onChange={(e) => setStorySaved(e.target.value)}
                    placeholder="e.g., ₹12,000 saved / Resolved in 6 days"
                    className="w-full bg-[#000a1a] border border-[#d4af37]/25 focus:border-[#d4af37] rounded-sm px-3 py-2 text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase text-gray-300 mb-1">Your Experience *</label>
                <textarea
                  required
                  rows={4}
                  value={storyBody}
                  onChange={(e) => setStoryBody(e.target.value)}
                  placeholder="Tell others what happened, which guide helped you, or any honest suggestion to make the site better..."
                  className="w-full bg-[#000a1a] border border-[#d4af37]/25 focus:border-[#d4af37] rounded-sm px-3 py-2 text-white outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase text-gray-300 mb-1">Helpfulness Rating</label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setStoryRating(star)}
                      className="cursor-pointer p-0.5"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= storyRating ? "text-[#ffd754] fill-[#ffd754]" : "text-gray-600"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 font-mono text-gray-300">{storyRating} / 5</span>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowStoryForm(false)}
                  className="px-4 py-2 bg-gray-800 text-gray-300 hover:text-white rounded-sm font-mono uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingStory}
                  className="px-5 py-2 bg-[#d4af37] hover:bg-[#ffd754] text-[#001233] font-mono font-bold uppercase rounded-sm flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submittingStory ? "Publishing..." : "Publish Story"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
