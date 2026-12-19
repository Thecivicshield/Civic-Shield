export interface Statute {
  id: string;
  title: string;
  citation: string;
  category: string;
  description: string;
  keyPoints: string[];
  relevance: string;
}

export interface LayoutBlock {
  id: string;
  title: string;
  visible: boolean;
  order: number;
  customData: {
    heroTitle?: string;
    heroSubtitle?: string;
    heroAlertText?: string;
    pillars?: Array<{
      title: string;
      description: string;
      iconName: string;
    }>;
    timeline?: Array<{
      date: string;
      title: string;
      description: string;
      completed: boolean;
    }>;
    metrics?: Array<{
      label: string;
      value: number;
    }>;
    primaryColor?: string; // CSS-compatible class or hex
    accentColor?: string;
    basicLaws?: any[];
    legalMyths?: any[];
    libraryStatutes?: Statute[];
  };
}

export interface BlogCommentReply {
  author: string;
  role?: string;
  text: string;
  date: string;
}

export interface BlogComment {
  id: string;
  author: string;
  text: string;
  date: string;
  location?: string;
  role?: string;
  likes?: number;
  verified?: boolean;
  reply?: BlogCommentReply;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  authorRole?: string;
  category?: string;
  tags?: string[];
  imageUrl?: string;
  views?: number;
  likes?: number;
  shares?: number;
  bookmarks?: number;
  featured?: boolean;
  comments: BlogComment[];
}

export interface ImpactStory {
  id: string;
  name: string;
  city: string;
  role: string;
  category:
    | "Roadside Stop"
    | "Zero FIR"
    | "RTI Victory"
    | "Digital Privacy"
    | "Consumer Dispute"
    | "Tenant Rights"
    | "Women's Safety"
    | "Pro-Se Filing"
    | "Platform Feedback";
  outcomeTitle: string;
  story: string;
  helpRating: number;
  date: string;
  lawUsed?: string;
  amountSaved?: string;
  helpfulCount?: number;
  verified?: boolean;
}

export interface EvidenceItem {
  id: string;
  title: string;
  description: string;
  type: 'pdf' | 'video' | 'spreadsheet' | 'text' | 'image';
  fileName: string;
  fileUrl: string; // Dynamic local endpoint or base64 data
  uploadedAt: string;
  fileSize: string;
  verifiedBy: string;
  status?: 'pending' | 'approved' | 'rejected';
  submittedBy?: string;
}

export interface AnonymousQuestion {
  id: string;
  text: string;
  timestamp: string;
  answered: boolean;
  answer?: string;
  isPublic: boolean;
  repliedBy?: string;
  sources?: Array<{ title: string; url: string }>;
  isFAQ?: boolean;
  category?: string;
}

export interface ChatMessage {
  id?: string;
  sender: 'user' | 'bot' | 'admin';
  text: string;
  time: string;
  sources?: Array<{ title: string; url: string }>;
  isGrounded?: boolean;
  isQuickRead?: boolean;
}

export interface NewsletterSub {
  id: string;
  email: string;
  subscribedAt: string;
}

export interface SocialPost {
  id: string;
  platform: "twitter" | "facebook" | "linkedin" | "instagram" | "youtube";
  username: string;
  handle: string;
  content: string;
  imageUrl?: string;
  timestamp: string;
  likes: number;
  shares: number;
  comments: number;
}

export interface SentNewsletter {
  id: string;
  subject: string;
  badge: string;
  body: string;
  sentAt: string;
  recipientCount: number;
}

export interface BookReview {
  id: string;
  bookTitle: string;
  chapterTitle?: string;
  reviewerName: string;
  rating: number;
  reviewText: string;
  date: string;
  verified?: boolean;
}

export interface CaseFile {
  id: string;
  caseNumber?: string;
  title: string;
  category?: string;
  status?: 'open' | 'settled' | 'archived' | 'precedent';
  description: string;
  type: 'pdf' | 'video' | 'spreadsheet' | 'text' | 'image';
  fileName: string;
  fileUrl: string;
  uploadedAt: string;
  fileSize: string;
  verifiedBy: string;
}

export interface VisitorMetrics {
  totalVisitors: number;
  gateEntries?: number;
  chatInteractions?: number;
  handbookDownloads: number;
  templatesDeployed: number;
  districtsEmpowered: number;
  consultationsGiven: number;
  pagesRead?: number;
  reviewsCount?: number;
  blogReads?: number;
  communityComments?: number;
  storiesShared?: number;
  challansResolved?: number;
  rtisFiled?: number;
  firsAssisted?: number;
  avgHelpfulness?: number;
  legalFeesSavedInr?: number;
  lastUpdated?: number;
}

export interface CivicShieldData {
  blocks: LayoutBlock[];
  posts: BlogPost[];
  evidence: EvidenceItem[];
  caseFiles?: CaseFile[];
  bookReviews?: BookReview[];
  impactStories?: ImpactStory[];
  masterPasscode?: string;
  questions: AnonymousQuestion[];
  subscribers: NewsletterSub[];
  socialFeed?: SocialPost[];
  newsletters?: SentNewsletter[];
  notificationLogs?: NotificationLog[];
  visitorStats?: VisitorMetrics;
  lastUpdated?: number;
}

export interface NotificationLog {
  id: string;
  timestamp: string;
  recipient: string;
  subject: string;
  body: string;
  status: 'sent' | 'failed' | 'simulated';
  previewUrl?: string;
}
