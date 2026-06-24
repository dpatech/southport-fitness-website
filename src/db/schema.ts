import { pgTable, serial, text, timestamp, integer } from "drizzle-orm/pg-core";

export const classes = pgTable("classes", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  level: text("level"),
  instructor: text("instructor").notNull(),
  studio: text("studio").notNull(),
  description: text("description").notNull(),
  intensity: integer("intensity").notNull(), // 1 to 5
  schedule: text("schedule").notNull(), // e.g. "Tuesday & Thursday: 9am – 10am"
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const amenities = pgTable("amenities", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  iconName: text("icon_name").notNull(), // Lucide icon name
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const faqs = pgTable("faqs", {
  id: serial("id").primaryKey(),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  order: integer("order").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  message: text("message"),
  type: text("type"), // membership, class, pt
  createdAt: timestamp("created_at").defaultNow().notNull(),
});