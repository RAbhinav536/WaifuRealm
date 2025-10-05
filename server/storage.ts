import { type User, type InsertUser, type Waifu, type InsertWaifu, type QuizResult, type InsertQuizResult, type News, type InsertNews, type Favorite } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Waifu operations
  getWaifu(id: string): Promise<Waifu | undefined>;
  getWaifus(filters?: { search?: string; personality?: string; series?: string; limit?: number; offset?: number }): Promise<Waifu[]>;
  createWaifu(waifu: InsertWaifu): Promise<Waifu>;
  updateWaifu(id: string, updates: Partial<Waifu>): Promise<Waifu | undefined>;
  getRandomWaifu(): Promise<Waifu | undefined>;
  searchWaifus(query: string): Promise<Waifu[]>;

  // Favorites operations
  addFavorite(userId: string, waifuId: string): Promise<Favorite>;
  removeFavorite(userId: string, waifuId: string): Promise<boolean>;
  getUserFavorites(userId: string): Promise<Waifu[]>;

  // Quiz operations
  saveQuizResult(result: InsertQuizResult): Promise<QuizResult>;
  getQuizResults(userId?: string): Promise<QuizResult[]>;

  // News operations
  getNews(filters?: { category?: string; featured?: boolean; limit?: number; offset?: number }): Promise<News[]>;
  getNewsItem(id: string): Promise<News | undefined>;
  createNews(news: InsertNews): Promise<News>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private waifus: Map<string, Waifu>;
  private favorites: Map<string, Favorite>;
  private quizResults: Map<string, QuizResult>;
  private newsItems: Map<string, News>;

  constructor() {
    this.users = new Map();
    this.waifus = new Map();
    this.favorites = new Map();
    this.quizResults = new Map();
    this.newsItems = new Map();
    
    // Initialize with some sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample waifus
    const sampleWaifus: Waifu[] = [
      {
        id: '1',
        name: 'Asuna Yuuki',
        series: 'Sword Art Online',
        personality: 'Tsundere',
        description: 'A skilled swordsman and one of the main characters in Sword Art Online.',
        imageUrl: '',
        age: 17,
        hairColor: 'Chestnut',
        eyeColor: 'Hazel',
        rating: 490,
        tags: ['skilled', 'determined', 'loyal'],
        submittedBy: null,
        approved: 1,
        createdAt: new Date(),
      },
      {
        id: '2',
        name: 'Zero Two',
        series: 'Darling in the FranXX',
        personality: 'Yandere',
        description: 'A mysterious and powerful pilot known for her exceptional abilities.',
        imageUrl: '',
        age: 16,
        hairColor: 'Pink',
        eyeColor: 'Blue',
        rating: 485,
        tags: ['mysterious', 'powerful', 'unique'],
        submittedBy: null,
        approved: 1,
        createdAt: new Date(),
      },
      {
        id: '3',
        name: 'Rem',
        series: 'Re:Zero',
        personality: 'Dandere',
        description: 'One of the twin maids working for Roswaal L Mathers.',
        imageUrl: '',
        age: 17,
        hairColor: 'Blue',
        eyeColor: 'Blue',
        rating: 478,
        tags: ['loyal', 'devoted', 'strong'],
        submittedBy: null,
        approved: 1,
        createdAt: new Date(),
      }
    ];

    sampleWaifus.forEach(waifu => {
      this.waifus.set(waifu.id, waifu);
    });

    // Sample news
    const sampleNews: News[] = [
      {
        id: '1',
        title: 'New Season Announcement: Top 10 Most Anticipated Waifus of 2024',
        content: 'The anime community is buzzing with excitement as studios reveal their upcoming series lineup...',
        summary: 'Upcoming anime series reveal exciting new characters',
        imageUrl: '',
        category: 'announcements',
        featured: 1,
        views: 12500,
        publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      },
      {
        id: '2',
        title: 'Community Poll Results: Fan Favorite Waifus',
        content: 'Over 50,000 votes were cast in our latest community poll...',
        summary: 'See which characters topped the charts in our community poll',
        imageUrl: '',
        category: 'community',
        featured: 0,
        views: 8200,
        publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
      }
    ];

    sampleNews.forEach(news => {
      this.newsItems.set(news.id, news);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async getWaifu(id: string): Promise<Waifu | undefined> {
    return this.waifus.get(id);
  }

  async getWaifus(filters?: { search?: string; personality?: string; series?: string; limit?: number; offset?: number }): Promise<Waifu[]> {
    let waifus = Array.from(this.waifus.values()).filter(w => w.approved === 1);
    
    if (filters?.search) {
      const search = filters.search.toLowerCase();
      waifus = waifus.filter(w => 
        w.name.toLowerCase().includes(search) || 
        w.series.toLowerCase().includes(search) ||
        (w.tags && w.tags.some(tag => tag.toLowerCase().includes(search)))
      );
    }

    if (filters?.personality) {
      waifus = waifus.filter(w => w.personality?.toLowerCase() === filters.personality?.toLowerCase());
    }

    if (filters?.series) {
      waifus = waifus.filter(w => w.series.toLowerCase().includes(filters.series!.toLowerCase()));
    }

    // Sort by rating descending
    waifus.sort((a, b) => (b.rating || 0) - (a.rating || 0));

    const offset = filters?.offset || 0;
    const limit = filters?.limit || 20;
    return waifus.slice(offset, offset + limit);
  }

  async createWaifu(insertWaifu: InsertWaifu): Promise<Waifu> {
    const id = randomUUID();
    const waifu: Waifu = {
      ...insertWaifu,
      id,
      rating: 0,
      submittedBy: null,
      approved: 0, // Pending approval
      createdAt: new Date(),
    };
    this.waifus.set(id, waifu);
    return waifu;
  }

  async updateWaifu(id: string, updates: Partial<Waifu>): Promise<Waifu | undefined> {
    const waifu = this.waifus.get(id);
    if (!waifu) return undefined;
    
    const updated = { ...waifu, ...updates };
    this.waifus.set(id, updated);
    return updated;
  }

  async getRandomWaifu(): Promise<Waifu | undefined> {
    const waifus = Array.from(this.waifus.values()).filter(w => w.approved === 1);
    if (waifus.length === 0) return undefined;
    return waifus[Math.floor(Math.random() * waifus.length)];
  }

  async searchWaifus(query: string): Promise<Waifu[]> {
    return this.getWaifus({ search: query });
  }

  async addFavorite(userId: string, waifuId: string): Promise<Favorite> {
    const id = randomUUID();
    const favorite: Favorite = {
      id,
      userId,
      waifuId,
      createdAt: new Date(),
    };
    this.favorites.set(id, favorite);
    return favorite;
  }

  async removeFavorite(userId: string, waifuId: string): Promise<boolean> {
    const favoriteId = Array.from(this.favorites.entries())
      .find(([_, fav]) => fav.userId === userId && fav.waifuId === waifuId)?.[0];
    
    if (favoriteId) {
      return this.favorites.delete(favoriteId);
    }
    return false;
  }

  async getUserFavorites(userId: string): Promise<Waifu[]> {
    const userFavorites = Array.from(this.favorites.values())
      .filter(fav => fav.userId === userId);
    
    const waifus = [];
    for (const fav of userFavorites) {
      const waifu = this.waifus.get(fav.waifuId);
      if (waifu) waifus.push(waifu);
    }
    return waifus;
  }

  async saveQuizResult(insertResult: InsertQuizResult): Promise<QuizResult> {
    const id = randomUUID();
    const result: QuizResult = {
      id,
      userId: null, // For anonymous users
      answers: insertResult.answers,
      matchedWaifuId: insertResult.matchedWaifuId ?? null,
      matchPercentage: insertResult.matchPercentage ?? null,
      createdAt: new Date(),
    };
    this.quizResults.set(id, result);
    return result;
  }

  async getQuizResults(userId?: string): Promise<QuizResult[]> {
    if (userId) {
      return Array.from(this.quizResults.values()).filter(r => r.userId === userId);
    }
    return Array.from(this.quizResults.values());
  }

  async getNews(filters?: { category?: string; featured?: boolean; limit?: number; offset?: number }): Promise<News[]> {
    let news = Array.from(this.newsItems.values());
    
    if (filters?.category) {
      news = news.filter(n => n.category === filters.category);
    }

    if (filters?.featured) {
      news = news.filter(n => n.featured === 1);
    }

    // Sort by publishedAt descending
    news.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());

    const offset = filters?.offset || 0;
    const limit = filters?.limit || 10;
    return news.slice(offset, offset + limit);
  }

  async getNewsItem(id: string): Promise<News | undefined> {
    const news = this.newsItems.get(id);
    if (news) {
      // Increment view count
      news.views = (news.views || 0) + 1;
      this.newsItems.set(id, news);
    }
    return news;
  }

  async createNews(insertNews: InsertNews): Promise<News> {
    const id = randomUUID();
    const news: News = {
      id,
      title: insertNews.title,
      content: insertNews.content,
      summary: insertNews.summary ?? null,
      imageUrl: insertNews.imageUrl ?? null,
      category: insertNews.category,
      featured: insertNews.featured ?? null,
      views: 0,
      publishedAt: new Date(),
    };
    this.newsItems.set(id, news);
    return news;
  }
}

export const storage = new MemStorage();
