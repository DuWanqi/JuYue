export interface Poem {
  id: string;
  title: string;
  author: string;
  dynasty?: string; // e.g., Tang, Song, or Modern
  content: string[]; // Array of lines
  category: string; // e.g., "七言律诗", "五言绝句"
  tags: string[];
  date: string;
  views: number;
  likes: number;
  coverImage?: string;
  description?: string; // Short excerpt or summary
  annotations?: Record<string, string>; // Key is the word, Value is the explanation
}

export interface Author {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  tags: string[];
  representativeWorks: string[]; // List of titles
  dynasty: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: "公告" | "维护" | "活动";
  summary: string;
  date: string;
  content?: string;
}

export interface Collection {
  id: string;
  title: string;
  subtitle?: string;
  coverImage: string;
  count: number;
  type: string; // e.g., "Modern Verse", "Calligraphy"
}