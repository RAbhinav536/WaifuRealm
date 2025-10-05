import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWaifuSchema, insertQuizResultSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Waifu routes
  app.get("/api/waifus", async (req, res) => {
    try {
      const { search, personality, series, limit = "20", offset = "0" } = req.query;
      const waifus = await storage.getWaifus({
        search: search as string,
        personality: personality as string,
        series: series as string,
        limit: parseInt(limit as string),
        offset: parseInt(offset as string),
      });
      res.json(waifus);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch waifus" });
    }
  });

  app.get("/api/waifus/:id", async (req, res) => {
    try {
      const waifu = await storage.getWaifu(req.params.id);
      if (!waifu) {
        return res.status(404).json({ error: "Waifu not found" });
      }
      res.json(waifu);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch waifu" });
    }
  });

  app.post("/api/waifus", async (req, res) => {
    try {
      const validatedData = insertWaifuSchema.parse(req.body);
      const waifu = await storage.createWaifu(validatedData);
      res.status(201).json(waifu);
    } catch (error) {
      res.status(400).json({ error: "Invalid waifu data" });
    }
  });

  app.get("/api/waifus/random/generate", async (req, res) => {
    try {
      const waifu = await storage.getRandomWaifu();
      if (!waifu) {
        return res.status(404).json({ error: "No waifus available" });
      }
      res.json(waifu);
    } catch (error) {
      res.status(500).json({ error: "Failed to generate random waifu" });
    }
  });

  // External waifu.pics API proxy
  app.get("/api/waifu-pics/:type", async (req, res) => {
    try {
      const { type } = req.params;
      const response = await fetch(`https://api.waifu.pics/sfw/${type}`);
      const data = await response.json();
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch from waifu.pics" });
    }
  });

  // Quiz routes
  app.post("/api/quiz/results", async (req, res) => {
    try {
      const validatedData = insertQuizResultSchema.parse(req.body);
      const result = await storage.saveQuizResult(validatedData);
      res.status(201).json(result);
    } catch (error) {
      res.status(400).json({ error: "Invalid quiz result data" });
    }
  });

  // News routes
  app.get("/api/news", async (req, res) => {
    try {
      const { category, featured, limit = "10", offset = "0" } = req.query;
      const news = await storage.getNews({
        category: category as string,
        featured: featured === 'true',
        limit: parseInt(limit as string),
        offset: parseInt(offset as string),
      });
      res.json(news);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch news" });
    }
  });

  app.get("/api/news/:id", async (req, res) => {
    try {
      const news = await storage.getNewsItem(req.params.id);
      if (!news) {
        return res.status(404).json({ error: "News item not found" });
      }
      res.json(news);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch news item" });
    }
  });

  // Favorites routes (for future user authentication)
  app.post("/api/favorites", async (req, res) => {
    try {
      const { userId, waifuId } = req.body;
      const favorite = await storage.addFavorite(userId, waifuId);
      res.status(201).json(favorite);
    } catch (error) {
      res.status(400).json({ error: "Failed to add favorite" });
    }
  });

  app.delete("/api/favorites", async (req, res) => {
    try {
      const { userId, waifuId } = req.body;
      const success = await storage.removeFavorite(userId, waifuId);
      if (success) {
        res.json({ message: "Favorite removed" });
      } else {
        res.status(404).json({ error: "Favorite not found" });
      }
    } catch (error) {
      res.status(400).json({ error: "Failed to remove favorite" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
