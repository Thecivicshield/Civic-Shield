import React, { useMemo, useState } from "react";
import {
  MessageSquare,
  Calendar,
  User,
  ArrowRight,
  X,
  Sparkles,
  Send,
  Trash2,
  Heart,
  Eye,
  Bookmark,
  Share2,
  Search,
  MapPin,
  CheckCircle2,
  TrendingUp,
  CornerDownRight
} from "lucide-react";
import { BlogPost } from "../types";
import SocialShare from "./SocialShare";

interface BlogSectionProps {
  key?: string;
  posts: BlogPost[];
  onAddComment: (postId: string, name: string, commentText: string, location?: string) => Promise<any>;
  onDeleteComment?: (postId: string, commentId: string) => Promise<void>;
  onTogglePostLike?: (postId: string, delta: 1 | -1) => Promise<any>;
  onTrackPostView?: (postId: string) => Promise<any>;
  onToggleCommentLike?: (postId: string, commentId: string, delta: 1 | -1) => Promise<any>;
  isAdmin: boolean;
  onDeletePost: (id: string) => Promise<void>;
}

export default function BlogSection({
  posts,
  onAddComment,
  onDeleteComment,
  onTogglePostLike,
  onTrackPostView,
  onToggleCommentLike,
  isAdmin,
  onDeletePost
}: BlogSectionProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [commentName, setCommentName] = useState("");
  const [commentCity, setCommentCity] = useState("");
  const [commentText, setCommentText] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);

  // Filter / search / sort states
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "comments" | "likes">("newest");
  const [showAll, setShowAll] = useState(true);

  // Client interaction states
  const [likedPostIds, setLikedPostIds] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem("cs_liked_posts") || "{}");
    } catch {
      return {};
    }
  });
  const [bookmarkedPostIds, setBookmarkedPostIds] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem("cs_bookmarked_posts") || "{}");
    } catch {
      return {};
    }
  });
  const [likedCommentIds, setLikedCommentIds] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem("cs_liked_comments") || "{}");
    } catch {
      return {};
    }
  });

  // Derive categories dynamically
  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    posts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [posts]);

  // Aggregate engagement telemetry
  const totals = useMemo(() => {
    return posts.reduce(
      (acc, p) => {
        acc.views += p.views || 0;
        acc.likes += p.likes || 0;
        acc.shares += p.shares || 0;
        acc.comments += p.comments?.length || 0;
        return acc;
      },
      { views: 0, likes: 0, shares: 0, comments: 0 }
    );
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...posts]
      .filter((p) => {
        if (activeCategory !== "All" && p.category !== activeCategory) return false;
        if (!q) return true;
        return (
          p.title.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q) ||
          p.author.toLowerCase().includes(q) ||
          (p.category || "").toLowerCase().includes(q) ||
          (p.tags || []).some((t) => t.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        if (sortBy === "comments") return (b.comments?.length || 0) - (a.comments?.length || 0);
        if (sortBy === "likes") return (b.likes || 0) - (a.likes || 0);
        return (b.date || "").localeCompare(a.date || "");
      });
  }, [posts, activeCategory, searchQuery, sortBy]);

  const visiblePosts = showAll ? filteredPosts : filteredPosts.slice(0, 6);

  const handleOpenPost = async (post: BlogPost) => {
    setSelectedPost(post);
    setCommentName("");
    setCommentCity("");
    setCommentText("");
    if (onTrackPostView) {
      const updated = await onTrackPostView(post.id);
      if (updated && typeof updated.views === "number") {
        setSelectedPost((prev) => (prev && prev.id === post.id ? { ...prev, views: updated.views } : prev));
      }
    }
  };

  const handleLikePost = async (e: React.MouseEvent, post: BlogPost) => {
    e.stopPropagation();
    const isLiked = !!likedPostIds[post.id];
    const delta: 1 | -1 = isLiked ? -1 : 1;
    const next = { ...likedPostIds, [post.id]: !isLiked };
    setLikedPostIds(next);
    try {
      localStorage.setItem("cs_liked_posts", JSON.stringify(next));
    } catch {}

    setSelectedPost((prev) =>
      prev && prev.id === post.id ? { ...prev, likes: Math.max(0, (prev.likes || 0) + delta) } : prev
    );

    if (onTogglePostLike) {
      await onTogglePostLike(post.id, delta);
    }
  };

  const handleBookmarkPost = (e: React.MouseEvent, postId: string) => {
    e.stopPropagation();
    const next = { ...bookmarkedPostIds, [postId]: !bookmarkedPostIds[postId] };
    setBookmarkedPostIds(next);
    try {
      localStorage.setItem("cs_bookmarked_posts", JSON.stringify(next));
    } catch {}
  };

  const handleLikeComment = async (postId: string, commentId: string) => {
    const key = `${postId}_${commentId}`;
    const isLiked = !!likedCommentIds[key];
    const delta: 1 | -1 = isLiked ? -1 : 1;
    const next = { ...likedCommentIds, [key]: !isLiked };
    setLikedCommentIds(next);
    try {
      localStorage.setItem("cs_liked_comments", JSON.stringify(next));
    } catch {}

    setSelectedPost((prev) => {
      if (!prev || prev.id !== postId) return prev;
      return {
        ...prev,
        comments: prev.comments.map((c) =>
          c.id === commentId ? { ...c, likes: Math.max(0, (c.likes || 0) + delta) } : c
        )
      };
    });

    if (onToggleCommentLike) {
      await onToggleCommentLike(postId, commentId, delta);
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPost || !commentText.trim()) return;

    setSubmittingComment(true);
    try {
      const newComment = await onAddComment(
        selectedPost.id,
        commentName.trim() || "Anonymous Citizen",
        commentText.trim(),
        commentCity.trim() || "India"
      );
      if (newComment) {
        setSelectedPost((prev) => {
          if (!prev) return null;
          return {
            ...prev,
            comments: [...(prev.comments || []), newComment]
          };
        });
      }
      setCommentText("");
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingComment(false);
    }
  };

  return (
    <section id="blog" className="py-12 sm:py-16 bg-[#001233] border-t border-[#d4af37]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#d4af37]/10 border border-[#d4af37]/20 text-[#d4af37] text-xs font-mono tracking-wider uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Bi-Weekly Civic Gazette • May–Dec 2026
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal italic tracking-tight text-white">
              Sovereign <span className="text-[#d4af37] font-serif not-italic font-bold">Dispatch Archive</span>
            </h2>
            <p className="mt-2 text-gray-200 text-sm max-w-2xl leading-relaxed font-light">
              Consistently published legal explainers, real roadside and RTI walkthroughs, and lively community discussions written with plain-English clarity.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/25 px-3 py-1.5 rounded-sm shrink-0">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>New dispatch every 2 weeks</span>
          </div>
        </div>

        {/* Engagement Summary Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <div className="bg-[#001a4d]/75 border border-[#d4af37]/20 rounded-sm p-3.5 flex items-center gap-3">
            <Calendar className="w-5 h-5 text-[#ffd754] shrink-0" />
            <div>
              <div className="text-lg sm:text-xl font-mono font-bold text-white leading-tight">{posts.length}</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-gray-400">Published Dispatches</div>
            </div>
          </div>
          <div className="bg-[#001a4d]/75 border border-[#d4af37]/20 rounded-sm p-3.5 flex items-center gap-3">
            <Eye className="w-5 h-5 text-sky-400 shrink-0" />
            <div>
              <div className="text-lg sm:text-xl font-mono font-bold text-white leading-tight">
                {totals.views.toLocaleString()}
              </div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-gray-400">Total Dispatch Reads</div>
            </div>
          </div>
          <div className="bg-[#001a4d]/75 border border-[#d4af37]/20 rounded-sm p-3.5 flex items-center gap-3">
            <MessageSquare className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <div className="text-lg sm:text-xl font-mono font-bold text-white leading-tight">
                {totals.comments.toLocaleString()}
              </div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-gray-400">Verified Reader Comments</div>
            </div>
          </div>
          <div className="bg-[#001a4d]/75 border border-[#d4af37]/20 rounded-sm p-3.5 flex items-center gap-3">
            <Heart className="w-5 h-5 text-rose-400 shrink-0" />
            <div>
              <div className="text-lg sm:text-xl font-mono font-bold text-white leading-tight">
                {totals.likes.toLocaleString()}
              </div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-gray-400">Community Likes</div>
            </div>
          </div>
        </div>

        {/* Search, Sort & Category Controls */}
        <div className="bg-[#000e26] border border-[#d4af37]/20 rounded-sm p-4 mb-8 space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dispatches (e.g., DigiLocker, Zero FIR, RTI, deposit, UPI)..."
                className="w-full pl-9 pr-3 py-2 bg-[#001a4d] border border-[#d4af37]/25 focus:border-[#d4af37] rounded-sm text-xs text-white placeholder-gray-400 outline-none"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "newest" | "comments" | "likes")}
              aria-label="Sort dispatches"
              className="px-3 py-2 bg-[#001a4d] border border-[#d4af37]/25 rounded-sm text-xs font-mono text-[#ffd754] outline-none cursor-pointer"
            >
              <option value="newest">Sort: Newest First</option>
              <option value="comments">Sort: Most Discussed</option>
              <option value="likes">Sort: Most Liked</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setShowAll(false);
                }}
                className={`px-3 py-1 rounded-sm text-[10px] font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#d4af37] text-[#001233] border-[#d4af37] font-bold"
                    : "bg-[#001a4d]/60 text-gray-300 border-[#d4af37]/15 hover:border-[#d4af37]/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePosts.map((post) => {
            const isLiked = !!likedPostIds[post.id];
            const isBookmarked = !!bookmarkedPostIds[post.id];
            return (
              <article
                key={post.id}
                onClick={() => handleOpenPost(post)}
                className="group bg-[#001a4d] border border-[#d4af37]/20 hover:border-[#d4af37]/55 rounded-sm overflow-hidden shadow-xl flex flex-col justify-between transition-all duration-300 cursor-pointer"
              >
                <div>
                  {/* Cover Image */}
                  {post.imageUrl && (
                    <div className="aspect-[16/9] w-full overflow-hidden relative bg-[#000c1e]">
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#001a4d]/85 to-transparent pointer-events-none" />
                      {post.category && (
                        <span className="absolute top-3 left-3 px-2 py-0.5 bg-[#001233]/90 border border-[#d4af37]/40 text-[#ffd754] text-[9px] font-mono uppercase tracking-wider rounded-sm font-bold">
                          {post.category}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={(e) => handleBookmarkPost(e, post.id)}
                        title={isBookmarked ? "Remove bookmark" : "Save dispatch"}
                        className={`absolute top-3 right-3 p-1.5 rounded-sm border transition-all cursor-pointer ${
                          isBookmarked
                            ? "bg-[#d4af37] text-[#001233] border-[#d4af37]"
                            : "bg-[#001233]/80 text-gray-300 border-[#d4af37]/30 hover:text-[#ffd754]"
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? "fill-current" : ""}`} />
                      </button>
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-5">
                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-mono text-gray-400 mb-2.5 uppercase tracking-wider">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 text-[#d4af37]" /> {post.date}
                      </span>
                      <span className="flex items-center gap-1 text-gray-300">
                        <User className="w-3 text-[#d4af37]" /> {post.author}
                      </span>
                    </div>

                    <h3 className="text-base font-serif font-bold text-white group-hover:text-[#ffd754] transition-colors leading-snug line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="mt-2.5 text-xs text-gray-300/85 leading-relaxed font-sans font-light line-clamp-3">
                      {post.content}
                    </p>

                    {/* Tags */}
                    {post.tags && post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-[9px] font-mono px-2 py-0.5 rounded-sm bg-[#001233] text-gray-300 border border-[#d4af37]/15"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Engagement & Action Footer */}
                <div className="px-5 pb-4 pt-3 border-t border-[#d4af37]/15 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-gray-300">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={(e) => handleLikePost(e, post)}
                        className={`flex items-center gap-1 transition-colors cursor-pointer ${
                          isLiked ? "text-rose-400 font-bold" : "text-gray-300 hover:text-rose-300"
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isLiked ? "fill-current" : ""}`} />
                        <span>{(post.likes || 0).toLocaleString()}</span>
                      </button>
                      <span className="flex items-center gap-1 text-gray-300">
                        <MessageSquare className="w-3.5 h-3.5 text-[#d4af37]" />
                        <span>{post.comments?.length || 0}</span>
                      </span>
                      <span className="flex items-center gap-1 text-gray-400">
                        <Eye className="w-3.5 h-3.5" />
                        <span>{(post.views || 0).toLocaleString()}</span>
                      </span>
                    </div>
                    <span className="flex items-center gap-1 text-gray-400">
                      <Share2 className="w-3 h-3" />
                      <span>{post.shares || 0}</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenPost(post);
                      }}
                      className="text-[11px] font-bold uppercase tracking-wider text-[#ffd754] hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Read & Join Discussion</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>

                    {isAdmin && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeletePost(post.id);
                        }}
                        className="p-1 rounded-sm text-red-400 hover:text-white hover:bg-red-950/40 border border-red-500/15 transition-all cursor-pointer"
                        title="Delete blog post"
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

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-12 bg-[#001a4d]/50 border border-dashed border-[#d4af37]/30 rounded-sm">
            <p className="text-sm text-gray-300">No dispatches matched your filter. Try clearing your search.</p>
          </div>
        )}

        {/* Load More / Collapse Toggle */}
        {filteredPosts.length > 6 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="px-6 py-2.5 bg-[#001a4d] hover:bg-[#d4af37] text-[#ffd754] hover:text-[#001233] border border-[#d4af37]/40 rounded-sm font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              {showAll ? "Show Latest 6 Dispatches" : `View All ${filteredPosts.length} Dispatches`}
            </button>
          </div>
        )}
      </div>

      {/* Blog Detail Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-[1000] bg-[#000b1e]/92 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="bg-[#001a4d] rounded-sm w-full max-w-4xl h-[90vh] border border-[#d4af37]/35 flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#001233] px-5 sm:px-6 py-4 border-b border-[#d4af37]/20 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#d4af37] shrink-0">
                  Sovereign Gazette
                </span>
                {selectedPost.category && (
                  <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded-sm bg-[#d4af37]/15 text-[#ffd754] border border-[#d4af37]/30 truncate">
                    {selectedPost.category}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="p-1.5 rounded-sm text-gray-400 hover:text-white hover:bg-[#002366]/60 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Document Area */}
            <div className="flex-1 overflow-y-auto space-y-8 p-5 sm:p-8">
              {/* Blog Main */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-mono text-gray-300 uppercase tracking-wider">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 text-[#d4af37]" /> {selectedPost.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <User className="w-3.5 text-[#d4af37]" /> {selectedPost.author}
                    {selectedPost.authorRole && (
                      <span className="text-gray-400 normal-case font-sans">({selectedPost.authorRole})</span>
                    )}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wide leading-tight">
                  {selectedPost.title}
                </h3>

                {selectedPost.imageUrl && (
                  <div className="rounded-sm overflow-hidden border border-[#d4af37]/25 aspect-[16/9] w-full max-h-[380px] relative bg-[#000b1d]">
                    <img
                      src={selectedPost.imageUrl}
                      alt={selectedPost.title}
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                <div className="text-sm sm:text-[15px] text-gray-200 leading-relaxed font-sans font-light space-y-4 pt-2">
                  {selectedPost.content.split("\n\n").map((para, i) => (
                    <p key={i} className="whitespace-pre-line">{para}</p>
                  ))}
                </div>

                {/* Engagement Actions Row */}
                <div className="mt-6 pt-5 border-t border-[#d4af37]/20 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={(e) => handleLikePost(e, selectedPost)}
                      className={`px-3.5 py-2 rounded-sm border text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
                        likedPostIds[selectedPost.id]
                          ? "bg-rose-500/20 border-rose-400 text-rose-300 font-bold"
                          : "bg-[#001233] border-[#d4af37]/25 text-gray-200 hover:border-rose-400/60"
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${likedPostIds[selectedPost.id] ? "fill-current" : ""}`} />
                      <span>{(selectedPost.likes || 0).toLocaleString()} Likes</span>
                    </button>
                    <span className="px-3 py-2 rounded-sm bg-[#001233] border border-[#d4af37]/15 text-xs font-mono text-gray-300 flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5 text-sky-400" />
                      <span>{(selectedPost.views || 0).toLocaleString()} Reads</span>
                    </span>
                    <button
                      type="button"
                      onClick={(e) => handleBookmarkPost(e, selectedPost.id)}
                      className={`px-3 py-2 rounded-sm border text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
                        bookmarkedPostIds[selectedPost.id]
                          ? "bg-[#d4af37]/20 border-[#ffd754] text-[#ffd754]"
                          : "bg-[#001233] border-[#d4af37]/25 text-gray-300 hover:text-white"
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${bookmarkedPostIds[selectedPost.id] ? "fill-current" : ""}`} />
                      <span>{bookmarkedPostIds[selectedPost.id] ? "Saved" : "Save"}</span>
                    </button>
                  </div>

                  <SocialShare
                    title={selectedPost.title}
                    text={selectedPost.content.slice(0, 140) + "..."}
                    shareUrl={`${window.location.origin}/#blog?post=${selectedPost.id}`}
                    inline={true}
                  />
                </div>
              </div>

              {/* Comments Section */}
              <div className="border-t border-[#d4af37]/20 pt-8 space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-[#ffd754] flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#d4af37]" />
                    Community Discussion ({selectedPost.comments?.length || 0} Responses)
                  </h4>
                  <span className="text-[10px] font-mono text-gray-400">Real experiences & clarifying questions</span>
                </div>

                {/* Comment input form */}
                <form
                  onSubmit={handleCommentSubmit}
                  className="space-y-3 bg-[#001233] p-4 rounded-sm border border-[#d4af37]/20"
                >
                  <span className="text-[10px] uppercase font-mono text-[#ffd754] block">
                    Share your experience or ask a question
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={commentName}
                      onChange={(e) => setCommentName(e.target.value)}
                      placeholder="Your Name (e.g., Rohan Kulkarni)"
                      className="bg-[#001a4d] border border-[#d4af37]/25 focus:border-[#d4af37] focus:outline-none text-xs rounded-sm px-3 py-2 text-white placeholder-gray-500"
                    />
                    <input
                      type="text"
                      value={commentCity}
                      onChange={(e) => setCommentCity(e.target.value)}
                      placeholder="City / State (e.g., Pune, Maharashtra)"
                      className="bg-[#001a4d] border border-[#d4af37]/25 focus:border-[#d4af37] focus:outline-none text-xs rounded-sm px-3 py-2 text-white placeholder-gray-500"
                    />
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Write how this helped you or ask a practical question..."
                      required
                      className="bg-[#001a4d] border border-[#d4af37]/25 focus:border-[#d4af37] focus:outline-none text-xs rounded-sm px-3 py-2 text-white flex-1 placeholder-gray-500"
                    />
                    <button
                      type="submit"
                      disabled={submittingComment || !commentText.trim()}
                      className="p-2 px-4 rounded-sm bg-[#d4af37] hover:bg-[#ffd754] disabled:bg-[#002366]/40 text-[#001233] font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Post</span>
                    </button>
                  </div>
                </form>

                {/* Comments List */}
                <div className="space-y-4">
                  {!selectedPost.comments || selectedPost.comments.length === 0 ? (
                    <p className="text-xs text-gray-400 italic pl-1">
                      No comments posted yet. Be the first to join the conversation!
                    </p>
                  ) : (
                    selectedPost.comments.map((comment) => {
                      const cKey = `${selectedPost.id}_${comment.id}`;
                      const isCommentLiked = !!likedCommentIds[cKey];
                      return (
                        <div
                          key={comment.id}
                          className="p-4 rounded-sm bg-[#001233]/70 border border-[#d4af37]/15 space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-2 text-[10px] font-mono text-gray-400">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                              <span className="text-[#ffd754] font-bold text-xs font-sans">
                                {comment.author}
                              </span>
                              {comment.verified && (
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-[9px]">
                                  <CheckCircle2 className="w-2.5 h-2.5" /> Verified Reader
                                </span>
                              )}
                              {comment.role && (
                                <span className="text-gray-400 font-sans">· {comment.role}</span>
                              )}
                              {comment.location && (
                                <span className="inline-flex items-center gap-0.5 text-gray-400">
                                  <MapPin className="w-2.5 h-2.5 text-[#d4af37]" />
                                  {comment.location}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span>{comment.date}</span>
                              {isAdmin && (
                                <button
                                  type="button"
                                  onClick={async () => {
                                    if (confirm("Delete this comment permanently?") && onDeleteComment) {
                                      await onDeleteComment(selectedPost.id, comment.id);
                                      setSelectedPost((prev) =>
                                        prev
                                          ? { ...prev, comments: prev.comments.filter((c) => c.id !== comment.id) }
                                          : null
                                      );
                                    }
                                  }}
                                  className="p-1 rounded-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 cursor-pointer"
                                  title="Delete comment permanently"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>

                          <p className="text-xs sm:text-sm text-gray-200 font-sans leading-relaxed font-light">
                            {comment.text}
                          </p>

                          <div className="flex items-center gap-3 pt-1">
                            <button
                              type="button"
                              onClick={() => handleLikeComment(selectedPost.id, comment.id)}
                              className={`flex items-center gap-1 text-[10px] font-mono transition-colors cursor-pointer ${
                                isCommentLiked ? "text-rose-400 font-bold" : "text-gray-400 hover:text-[#ffd754]"
                              }`}
                            >
                              <Heart className={`w-3 h-3 ${isCommentLiked ? "fill-current" : ""}`} />
                              <span>Helpful ({comment.likes || 0})</span>
                            </button>
                          </div>

                          {/* Community Reader Reply */}
                          {comment.reply && (
                            <div className="mt-2.5 ml-3 sm:ml-6 pl-3.5 border-l-2 border-[#d4af37]/50 bg-[#001a4d]/50 p-3 rounded-r-sm space-y-1">
                              <div className="flex items-center justify-between text-[10px] font-mono text-[#ffd754]">
                                <span className="flex items-center gap-1 font-bold">
                                  <CornerDownRight className="w-3 h-3 text-[#d4af37]" />
                                  {comment.reply.author}
                                  {comment.reply.role && (
                                    <span className="text-emerald-300 font-normal ml-1">({comment.reply.role})</span>
                                  )}
                                </span>
                                <span className="text-gray-400">{comment.reply.date}</span>
                              </div>
                              <p className="text-xs text-gray-200 font-light leading-relaxed">
                                {comment.reply.text}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
