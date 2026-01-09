import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
export const bikes = pgTable("bikes", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(), // 'Cruiser', 'Sport', 'Adventure', 'Commuter'
  cc: integer("cc").notNull(),
  price: integer("price").notNull(), // Ex-showroom price
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  posture: text("posture").notNull(), // 'upright', 'sport', 'cruiser', 'adventure'
  specs: jsonb("specs").$type<Record<string, string>>(), // Extra specs like torque, power, mileage
});

export const insertBikeSchema = createInsertSchema(bikes);

// === EXPLICIT API CONTRACT TYPES ===
export type Bike = typeof bikes.$inferSelect;
export type InsertBike = z.infer<typeof insertBikeSchema>;

// Request types
export type CreateBikeRequest = InsertBike;
export type GetRecommendationsRequest = {
  posture: string;
  ccRange: [number, number]; // [min, max]
  budget: number; // max budget
};

// Response types
export type BikeResponse = Bike;
export type BikesListResponse = Bike[];
export type RecommendationResponse = {
  recommendedBikes: Bike[];
  aiReasoning: string; // The "Reason why it suits the user" from AI
};

// Export chat models from the integration
export * from "./models/chat";
