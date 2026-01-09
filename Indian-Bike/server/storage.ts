import { db } from "./db";
import { bikes, type Bike, type InsertBike } from "@shared/schema";
import { eq, lte, gte, and } from "drizzle-orm";

export interface IStorage {
  getAllBikes(): Promise<Bike[]>;
  getBike(id: number): Promise<Bike | undefined>;
  createBike(bike: InsertBike): Promise<Bike>;
  getRecommendations(minCC: number, maxCC: number, budget: number, posture: string): Promise<Bike[]>;
}

export class DatabaseStorage implements IStorage {
  async getAllBikes(): Promise<Bike[]> {
    return await db.select().from(bikes);
  }

  async getBike(id: number): Promise<Bike | undefined> {
    const [bike] = await db.select().from(bikes).where(eq(bikes.id, id));
    return bike;
  }

  async createBike(insertBike: InsertBike): Promise<Bike> {
    const [bike] = await db.insert(bikes).values(insertBike).returning();
    return bike;
  }

  async getRecommendations(minCC: number, maxCC: number, budget: number, posture: string): Promise<Bike[]> {
    // Basic filtering logic
    // In a real app, posture would be mapped to bike types more strictly
    // For now, we filter by CC and Budget, then let AI layer refine or just return these
    
    // Posture mapping (simplified)
    // Upright -> Commuter, Roadster, naked
    // Sport -> Sport, faired
    // Cruiser -> Cruiser
    // Adventure -> Adventure

    const result = await db.select().from(bikes)
      .where(and(
        gte(bikes.cc, minCC),
        lte(bikes.cc, maxCC),
        lte(bikes.price, budget)
      ));
    
    // Simple client-side filtering for posture if needed, or rely on AI reasoning
    // For this MVP, we return all matching technical specs and let the route handler/AI pick the best
    return result;
  }
}

export const storage = new DatabaseStorage();
