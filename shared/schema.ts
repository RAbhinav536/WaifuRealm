import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const waifus = pgTable("waifus", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  series: text("series").notNull(),
  personality: text("personality"),
  description: text("description"),
  imageUrl: text("image_url"),
  age: integer("age"),
  hairColor: text("hair_color"),
  eyeColor: text("eye_color"),
  rating: integer("rating").default(0),
  tags: jsonb("tags").$type<string[]>().default([]),
  submittedBy: varchar("submitted_by").references(() => users.id),
  approved: integer("approved").default(0), // 0 = pending, 1 = approved, -1 = rejected
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const favorites = pgTable("favorites", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  waifuId: varchar("waifu_id").notNull().references(() => waifus.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const quizResults = pgTable("quiz_results", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  answers: jsonb("answers").$type<Record<string, string>>().notNull(),
  matchedWaifuId: varchar("matched_waifu_id").references(() => waifus.id),
  matchPercentage: integer("match_percentage"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const news = pgTable("news", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  content: text("content").notNull(),
  summary: text("summary"),
  imageUrl: text("image_url"),
  category: text("category").notNull(),
  featured: integer("featured").default(0),
  views: integer("views").default(0),
  publishedAt: timestamp("published_at").notNull().defaultNow(),
});

// Zod schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  email: true,
});

export const insertWaifuSchema = createInsertSchema(waifus).pick({
  name: true,
  series: true,
  personality: true,
  description: true,
  imageUrl: true,
  age: true,
  hairColor: true,
  eyeColor: true,
  tags: true,
});

export const insertQuizResultSchema = createInsertSchema(quizResults).pick({
  answers: true,
  matchedWaifuId: true,
  matchPercentage: true,
});

export const insertNewsSchema = createInsertSchema(news).pick({
  title: true,
  content: true,
  summary: true,
  imageUrl: true,
  category: true,
  featured: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertWaifu = z.infer<typeof insertWaifuSchema>;
export type Waifu = typeof waifus.$inferSelect;

export type InsertQuizResult = z.infer<typeof insertQuizResultSchema>;
export type QuizResult = typeof quizResults.$inferSelect;

export type InsertNews = z.infer<typeof insertNewsSchema>;
export type News = typeof news.$inferSelect;

export type Favorite = typeof favorites.$inferSelect;
