import React, { useEffect, useState } from "react";
import { Twitter, Facebook, Instagram, Linkedin, Youtube, MessageSquare, Heart, Share2, Sparkles, Plus, Trash2, ExternalLink, RefreshCw } from "lucide-react";
import { SocialPost } from "../types";
import {
  CIVIC_SHIELD_INSTAGRAM_EMBED_URL,
  CIVIC_SHIELD_INSTAGRAM_HANDLE,
  CIVIC_SHIELD_INSTAGRAM_URL
} from "../data/communityImpactData";

interface LiveInstaPost {
  id: string;
  caption: string;
  mediaUrl?: string;
  permalink: string;
  mediaType: string;
  timestamp: string;
}

interface SocialFeedSectionProps {
  key?: string;
  posts: SocialPost[];
  isAdmin: boolean;
  onAddPost?: (platform: "twitter" | "facebook" | "linkedin" | "instagram" | "youtube", content: string, imageUrl?: string) => Promise<void>;
  onDeletePost?: (id: string) => Promise<void>;
}

export default function SocialFeedSection({ posts, isAdmin, onAddPost, onDeletePost }: SocialFeedSectionProps) {
  const [activeTab, setActiveTab] = useState<"all" | "twitter" | "instagram" | "facebook" | "linkedin" | "youtube">("all");
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [likeCountDiff, setLikeCountDiff] = useState<Record<string, number>>({});
  const [igConnected, setIgConnected] = useState(false);
  const [igPosts, setIgPosts] = useState<LiveInstaPost[]>([]);
  const [igLoading, setIgLoading] = useState(false);
  const [showEmbed, setShowEmbed] = useState(true);

  const loadInstagramFeed = () => {
    setIgLoading(true);
    fetch("/api/instagram-feed")
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!payload) return;
        setIgConnected(!!payload.connected);
        setIgPosts(Array.isArray(payload.posts) ? payload.posts : []);
      })
      .catch(() => {})
      .finally(() => setIgLoading(false));
  };

  useEffect(() => {
    loadInstagramFeed();
  }, []);

  // Sorting: newest first (numeric suffix aware)
  const filteredPosts = posts
    .filter((post) => activeTab === "all" || post.platform === activeTab)
    .sort((a, b) => {
      const na = parseInt(a.id.replace(/\D+/g, ""), 10) || 0;
      const nb = parseInt(b.id.replace(/\D+/g, ""), 10) || 0;
      if (nb !== na) return nb - na;
      return b.id.localeCompare(a.id);
    });

  const socialTotals = posts.reduce(
    (acc, p) => {
      acc.likes += p.likes + (likeCountDiff[p.id] || 0);
      acc.shares += p.shares;
      acc.comments += p.comments;
      return acc;
    },
    { likes: 0, shares: 0, comments: 0 }
  );

  const getPlatformIcon = (platform: "twitter" | "facebook" | "linkedin" | "instagram" | "youtube") => {
    switch (platform) {
      case "twitter":
        return <Twitter className="w-4 h-4 text-sky-400" />;
      case "linkedin":
        return <Linkedin className="w-4 h-4 text-blue-400" />;
      case "youtube":
        return <Youtube className="w-4 h-4 text-red-500" />;
      case "instagram":
        return <Instagram className="w-4 h-4 text-pink-400" />;
      case "facebook":
        return <Facebook className="w-4 h-4 text-blue-500" />;
    }
  };

  const getPlatformClass = (platform: "twitter" | "facebook" | "linkedin" | "instagram" | "youtube") => {
    switch (platform) {
      case "twitter":
        return "border-sky-500/20 bg-sky-950/10";
      case "linkedin":
        return "border-blue-500/20 bg-blue-950/10";
      case "youtube":
        return "border-red-500/20 bg-red-950/10";
      case "instagram":
        return "border-pink-500/20 bg-pink-950/10";
      case "facebook":
        return "border-blue-500/20 bg-blue-950/10";
    }
  };

  const handleLike = (postId: string) => {
    const isLiked = likedPosts[postId];
    setLikedPosts((prev) => ({ ...prev, [postId]: !isLiked }));
    setLikeCountDiff((prev) => ({
      ...prev,
      [postId]: (prev[postId] || 0) + (isLiked ? -1 : 1),
    }));
  };

  return (
    <section id="social-feed" className="py-24 bg-[#001a4d] border-t border-[#d4af37]/25 relative">
      <div className="absolute inset-0 bg-radial-gradient(from 50% 50%, #002366 0%, #001233 100%) opacity-30 select-none pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#d4af37]/10 border border-[#d4af37]/20 text-[#d4af37] text-xs font-mono tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Live Social Feed
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal italic tracking-tight text-white">
            Frontline Dispatch <span className="text-[#d4af37] font-serif not-italic font-bold">Broadcast Network</span>
          </h2>
          <p className="mt-4 text-gray-200 text-sm leading-relaxed max-w-xl mx-auto font-light">
            Stay aligned with our primary social broadcast accounts. Real-time community alerts, basic legal guides, and transparency bulletins compiled in one single hub.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex flex-wrap items-center justify-center gap-4 sm:gap-6 px-5 py-2.5 rounded-sm bg-[#001233]/90 border border-[#d4af37]/25 text-xs font-mono">
              <span className="flex items-center gap-1.5 text-rose-300">
                <Heart className="w-3.5 h-3.5 fill-current" /> <strong>{socialTotals.likes.toLocaleString()}</strong> Likes
              </span>
              <span className="flex items-center gap-1.5 text-[#ffd754]">
                <MessageSquare className="w-3.5 h-3.5" /> <strong>{socialTotals.comments.toLocaleString()}</strong> Comments
              </span>
              <span className="flex items-center gap-1.5 text-emerald-300">
                <Share2 className="w-3.5 h-3.5" /> <strong>{socialTotals.shares.toLocaleString()}</strong> Shares
              </span>
            </div>
            <a
              href={CIVIC_SHIELD_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-gradient-to-r from-pink-600 via-fuchsia-600 to-amber-500 text-white text-xs font-mono font-bold tracking-wider uppercase shadow-[0_0_20px_rgba(236,72,153,0.3)] hover:brightness-110 transition-all"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow {CIVIC_SHIELD_INSTAGRAM_HANDLE}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-90" />
            </a>
          </div>
        </div>

        {/* Official Instagram Live Display / Profile Embed Panel */}
        <div className="mb-12 rounded-sm border border-pink-500/30 bg-[#001233]/90 shadow-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-pink-500/20 bg-gradient-to-r from-pink-950/40 via-[#00173f] to-amber-950/25 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full p-[2px] bg-gradient-to-tr from-amber-400 via-pink-500 to-fuchsia-600 shrink-0">
                <div className="w-full h-full rounded-full bg-[#001233] flex items-center justify-center font-serif font-bold text-[#ffd754] text-sm">
                  CS
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-serif font-bold text-white">Civic Shield on Instagram</span>
                  <span className="text-[10px] font-mono text-pink-300 bg-pink-500/15 border border-pink-500/30 px-2 py-0.5 rounded-sm">
                    {CIVIC_SHIELD_INSTAGRAM_HANDLE}
                  </span>
                </div>
                <p className="text-[11px] text-gray-300 font-light mt-0.5">
                  {igConnected && igPosts.length > 0
                    ? `Live-synced ${igPosts.length} recent posts directly from Instagram.`
                    : "Official profile preview of our reels, rights carousels, and community highlights."}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {igConnected && (
                <button
                  onClick={loadInstagramFeed}
                  disabled={igLoading}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm bg-[#001a4d] border border-[#d4af37]/30 text-[10px] font-mono uppercase text-[#ffd754] hover:border-[#ffd754] transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-3 h-3 ${igLoading ? "animate-spin" : ""}`} /> Refresh
                </button>
              )}
              {!igConnected && (
                <button
                  onClick={() => setShowEmbed((prev) => !prev)}
                  className="px-3 py-2 rounded-sm bg-[#001a4d] border border-pink-500/30 text-[10px] font-mono uppercase text-pink-200 hover:border-pink-400 transition-colors cursor-pointer"
                >
                  {showEmbed ? "Hide Embed" : "Show Profile Embed"}
                </button>
              )}
              <a
                href={CIVIC_SHIELD_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-gradient-to-r from-pink-600 to-amber-500 text-white text-[10px] font-mono font-bold uppercase tracking-wider hover:brightness-110 transition-all"
              >
                <Instagram className="w-3.5 h-3.5" /> Open Profile <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* When INSTAGRAM_ACCESS_TOKEN is configured in Secrets, display real synced Graph API posts */}
          {igConnected && igPosts.length > 0 ? (
            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {igPosts.map((item) => (
                <a
                  key={item.id}
                  href={item.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-sm border border-pink-500/20 bg-[#000e26] overflow-hidden hover:border-pink-400 transition-all flex flex-col"
                >
                  {item.mediaUrl && (
                    <div className="aspect-square w-full overflow-hidden bg-black/40 relative">
                      <img
                        src={item.mediaUrl}
                        alt={item.caption ? item.caption.slice(0, 80) : "Civic Shield Instagram post"}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                  <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                    <p className="text-xs text-gray-200 line-clamp-3 font-light leading-relaxed">
                      {item.caption || "View this update on Instagram."}
                    </p>
                    <div className="flex items-center justify-between text-[10px] font-mono text-pink-300 pt-2 border-t border-pink-500/10">
                      <span>{item.timestamp ? item.timestamp.split("T")[0] : CIVIC_SHIELD_INSTAGRAM_HANDLE}</span>
                      <span className="inline-flex items-center gap-1">View <ExternalLink className="w-2.5 h-2.5" /></span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          ) : showEmbed ? (
            <div className="p-5 flex flex-col lg:flex-row items-stretch gap-5 bg-[#000e26]/60">
              <div className="flex-1 min-h-[420px] rounded-sm overflow-hidden border border-pink-500/25 bg-white">
                <iframe
                  src={CIVIC_SHIELD_INSTAGRAM_EMBED_URL}
                  title="Civic Shield Instagram Profile"
                  className="w-full h-[460px] border-none"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="lg:w-72 flex flex-col justify-between gap-4 p-4 rounded-sm border border-[#d4af37]/20 bg-[#001233]/90">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-pink-300 font-bold">
                    <Instagram className="w-3.5 h-3.5" /> Official Channel
                  </div>
                  <h3 className="text-lg font-serif text-white font-bold leading-snug">
                    Daily Reels, Pocket Cards & Rights Alerts
                  </h3>
                  <p className="text-xs text-gray-300 font-light leading-relaxed">
                    Follow <strong className="text-[#ffd754]">{CIVIC_SHIELD_INSTAGRAM_HANDLE}</strong> for quick traffic-stop guides, RTI walkthroughs, and real citizen stories formatted for sharing.
                  </p>
                </div>
                <div className="space-y-2.5">
                  <a
                    href={CIVIC_SHIELD_INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-gradient-to-r from-pink-600 via-fuchsia-600 to-amber-500 text-white text-xs font-mono font-bold uppercase tracking-wider hover:brightness-110 transition-all"
                  >
                    <Instagram className="w-4 h-4" /> Visit {CIVIC_SHIELD_INSTAGRAM_HANDLE}
                  </a>
                  <p className="text-[10px] text-gray-400 font-light leading-relaxed">
                    If Instagram restricts the preview inside your browser, use the button above to open the profile directly.
                  </p>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Platform Selection Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-11">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-5 py-2.5 rounded-sm text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
              activeTab === "all"
                ? "bg-[#d4af37] text-[#001a4d] shadow-[0_0_15px_rgba(212,175,55,0.25)]"
                : "bg-[#002366]/40 text-gray-300 hover:text-white border border-gray-500/10 hover:border-[#d4af37]/25"
            }`}
          >
            All Activity
          </button>
          <button
            onClick={() => setActiveTab("twitter")}
            className={`flex items-center gap-1.5 px-5 py-2.5 rounded-sm text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
              activeTab === "twitter"
                ? "bg-sky-500 text-white shadow-[0_0_15px_rgba(14,165,233,0.25)]"
                : "bg-[#002366]/40 text-gray-300 hover:text-white border border-gray-500/10 hover:border-sky-500/25"
            }`}
          >
            <Twitter className="w-3.5 h-3.5" />
            <span>Twitter/X</span>
          </button>
          <button
            onClick={() => setActiveTab("instagram")}
            className={`flex items-center gap-1.5 px-5 py-2.5 rounded-sm text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
              activeTab === "instagram"
                ? "bg-pink-500 text-white shadow-[0_0_15px_rgba(236,72,153,0.25)]"
                : "bg-[#002366]/40 text-gray-300 hover:text-white border border-gray-500/10 hover:border-pink-500/25"
            }`}
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>Instagram</span>
          </button>
          <button
            onClick={() => setActiveTab("linkedin")}
            className={`flex items-center gap-1.5 px-5 py-2.5 rounded-sm text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
              activeTab === "linkedin"
                ? "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.25)]"
                : "bg-[#002366]/40 text-gray-300 hover:text-white border border-gray-500/10 hover:border-blue-500/25"
            }`}
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </button>
          <button
            onClick={() => setActiveTab("youtube")}
            className={`flex items-center gap-1.5 px-5 py-2.5 rounded-sm text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
              activeTab === "youtube"
                ? "bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.25)]"
                : "bg-[#002366]/40 text-gray-300 hover:text-white border border-gray-500/10 hover:border-red-600/25"
            }`}
          >
            <Youtube className="w-3.5 h-3.5" />
            <span>YouTube</span>
          </button>
        </div>

        {/* Feed Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => {
            const isLiked = likedPosts[post.id];
            const displayLikes = post.likes + (likeCountDiff[post.id] || 0);

            return (
              <article
                key={post.id}
                className={`border rounded-sm p-6 flex flex-col justify-between shadow-xl transition-all duration-300 hover:translate-y-[-4px] relative bg-[#001233]/90 ${getPlatformClass(
                  post.platform
                )}`}
              >
                <div>
                  {/* Account Metadata */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center font-serif text-[#d4af37] text-xs font-bold uppercase select-none">
                        CS
                      </div>
                      <div>
                        <div className="text-[11px] font-bold text-white flex items-center gap-1 heading-font">
                          {post.username}
                        </div>
                        {post.platform === "instagram" ? (
                          <a
                            href={CIVIC_SHIELD_INSTAGRAM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[9px] font-mono text-pink-300 hover:text-pink-200 underline underline-offset-2 inline-flex items-center gap-1"
                          >
                            {post.handle} <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        ) : (
                          <div className="text-[9px] font-mono text-gray-400">
                            {post.handle}
                          </div>
                        )}
                      </div>
                    </div>
                    {post.platform === "instagram" ? (
                      <a
                        href={CIVIC_SHIELD_INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Visit ${CIVIC_SHIELD_INSTAGRAM_HANDLE} on Instagram`}
                        className="hover:scale-110 transition-transform"
                      >
                        {getPlatformIcon(post.platform)}
                      </a>
                    ) : (
                      getPlatformIcon(post.platform)
                    )}
                  </div>

                  {/* Body Content */}
                  <p className="text-xs text-gray-200 leading-relaxed font-light font-sans mb-4 whitespace-pre-wrap">
                    {post.content}
                  </p>

                  {/* Optional Post Image */}
                  {post.imageUrl && (
                    <div className="rounded-sm overflow-hidden border border-gray-500/10 mt-3 mb-4 h-44 w-full relative bg-black/20">
                      <img
                        src={post.imageUrl}
                        alt="Social update"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                </div>

                {/* Footer Metrics */}
                <div className="flex items-center justify-between border-t border-gray-500/10 pt-4 mt-2">
                  <span className="text-[9px] font-mono text-gray-400 uppercase">
                    {post.timestamp}
                  </span>
                  
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center gap-1 text-[10px] uppercase font-mono transition-colors cursor-pointer ${
                        isLiked ? "text-red-400" : "text-gray-400 hover:text-[#d4af37]"
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? "fill-current" : ""}`} />
                      <span>{displayLikes}</span>
                    </button>
                    <div className="flex items-center gap-1 text-[10px] text-gray-400 font-mono">
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{post.comments}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-gray-400 font-mono">
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{post.shares}</span>
                    </div>

                    {/* Admin Delete */}
                    {isAdmin && onDeletePost && (
                      <button
                        onClick={() => onDeletePost(post.id)}
                        className="p-1 text-red-400 hover:text-white hover:bg-red-950/30 rounded-sm ml-2 transition-all cursor-pointer"
                        title="Delete social post"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          {filteredPosts.length === 0 && (
            <div className="col-span-full py-16 text-center border border-dashed border-[#d4af37]/25 rounded-sm bg-[#001233]/40">
              <MessageSquare className="w-10 h-10 text-[#d4af37]/35 mx-auto mb-3" />
              <p className="text-xs text-gray-400 font-light">
                No recent social broadcasts available under this platform.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
