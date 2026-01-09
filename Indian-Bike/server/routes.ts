import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";
import { registerChatRoutes } from "./replit_integrations/chat";
import { registerImageRoutes } from "./replit_integrations/image";

// Initialize OpenAI (env vars auto-configured by integration)
const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Register integration routes
  registerChatRoutes(app);
  registerImageRoutes(app);

  app.get(api.bikes.list.path, async (req, res) => {
    const bikes = await storage.getAllBikes();
    res.json(bikes);
  });

  app.get(api.bikes.get.path, async (req, res) => {
    const bike = await storage.getBike(Number(req.params.id));
    if (!bike) {
      return res.status(404).json({ message: 'Bike not found' });
    }
    res.json(bike);
  });

  app.post(api.bikes.recommend.path, async (req, res) => {
    try {
      const input = api.bikes.recommend.input.parse(req.body);
      
      // 1. Get candidates from DB based on hard constraints (CC, Price)
      const candidates = await storage.getRecommendations(input.minCC, input.maxCC, input.budget, input.posture);
      
      if (candidates.length === 0) {
        return res.json({ 
          recommendedBikes: [], 
          aiReasoning: "No bikes found matching your strict criteria. Try adjusting your budget or CC range." 
        });
      }

      // 2. Use OpenAI to rank/filter based on Posture and "Vibe"
      const prompt = `
        User Profile:
        - Preferred Posture: ${input.posture}
        - Budget: ₹${input.budget}
        - CC Range: ${input.minCC}-${input.maxCC}cc
        
        Available Candidates:
        ${JSON.stringify(candidates.map(b => ({ id: b.id, name: b.name, type: b.type, posture: b.posture })))}

        Task: Select the top 3 bikes that best match the user's posture preference.
        Return a JSON object with:
        - "selectedIds": [id1, id2, id3]
        - "reasoning": "A short, cinematic, persuasive paragraph explaining why these bikes are perfect for the user, focusing on the riding feel."
      `;

      const completion = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      });

      const aiResult = JSON.parse(completion.choices[0].message.content || "{}");
      const selectedIds = aiResult.selectedIds || [];
      const reasoning = aiResult.reasoning || "Here are your best matches.";

      // Filter candidates to only selected ones (preserve order if possible, or just filter)
      const recommendedBikes = candidates.filter(b => selectedIds.includes(b.id));

      res.json({
        recommendedBikes,
        aiReasoning: reasoning
      });

    } catch (err) {
      console.error("Recommendation error:", err);
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error during recommendation" });
    }
  });

  // SEED DATA
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existing = await storage.getAllBikes();
  if (existing.length > 0) return;

  const bikes = [
    {
      name: "Royal Enfield Classic 350",
      type: "relaxed/cruiser",
      cc: 349,
      price: 193000,
      description: "Retro cruiser with relaxed ergonomics",
      imageUrl: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800",
      posture: "Relaxed",
      specs: { features: "Air-cooled, 5-speed, ABS" }
    },
    {
      name: "Harley-Davidson X440",
      type: "relaxed/cruiser",
      cc: 440,
      price: 239000,
      description: "Torque-focused modern cruiser",
      imageUrl: "https://images.unsplash.com/photo-1615172282427-9a5752d358cd?auto=format&fit=crop&q=80&w=800",
      posture: "Relaxed",
      specs: { features: "Oil-cooled, 6-speed" }
    },
    {
      name: "Honda CB350",
      type: "relaxed/cruiser",
      cc: 348,
      price: 215000,
      description: "Smooth cruiser with upright comfort",
      imageUrl: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&q=80&w=800",
      posture: "Relaxed",
      specs: { features: "Air-cooled, Traction control" }
    },
    {
      name: "Royal Enfield Meteor 350",
      type: "relaxed/cruiser",
      cc: 349,
      price: 206000,
      description: "Comfort-first highway cruiser",
      imageUrl: "https://images.unsplash.com/photo-1609630875171-b1321377ee53?auto=format&fit=crop&q=80&w=800",
      posture: "Relaxed",
      specs: { features: "Air-cooled, Tripper navigation" }
    },
    {
      name: "Royal Enfield Bullet 350",
      type: "relaxed/cruiser",
      cc: 349,
      price: 174000,
      description: "Classic thumping cruiser",
      imageUrl: "https://images.unsplash.com/photo-1558981359-219d6364c96f?auto=format&fit=crop&q=80&w=800",
      posture: "Relaxed",
      specs: { features: "Air-cooled, 5-speed" }
    },
    {
      name: "Jawa 42",
      type: "relaxed/cruiser",
      cc: 294,
      price: 172000,
      description: "Retro modern cruiser",
      imageUrl: "https://images.unsplash.com/photo-1558981420-c532902e58b4?auto=format&fit=crop&q=80&w=800",
      posture: "Relaxed",
      specs: { features: "Liquid-cooled, 6-speed" }
    },
    {
      name: "Jawa Perak",
      type: "relaxed/cruiser",
      cc: 334,
      price: 210000,
      description: "Bobber-style cruiser",
      imageUrl: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800",
      posture: "Relaxed",
      specs: { features: "Liquid-cooled, ABS" }
    },
    {
      name: "TVS Ronin",
      type: "relaxed/cruiser",
      cc: 225,
      price: 149000,
      description: "Modern-retro relaxed bike",
      imageUrl: "https://images.unsplash.com/photo-1622185135505-2d795003994a?auto=format&fit=crop&q=80&w=800",
      posture: "Relaxed",
      specs: { features: "Oil-cooled, Slipper clutch" }
    },
    {
      name: "Keeway V302C",
      type: "relaxed/cruiser",
      cc: 298,
      price: 429000,
      description: "Premium V-twin cruiser",
      imageUrl: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800",
      posture: "Relaxed",
      specs: { features: "Liquid-cooled, Belt drive" }
    },
    {
      name: "Benelli Imperiale 400",
      type: "relaxed/cruiser",
      cc: 374,
      price: 235000,
      description: "Old-school cruiser styling",
      imageUrl: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800",
      posture: "Relaxed",
      specs: { features: "Air-cooled, Dual ABS" }
    },
    {
      name: "KTM 390 Duke",
      type: "aggressive/sport",
      cc: 399,
      price: 311000,
      description: "High-performance street naked",
      imageUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800",
      posture: "Aggressive",
      specs: { features: "Liquid-cooled, TFT" }
    },
    {
      name: "Yamaha MT-15",
      type: "aggressive/sport",
      cc: 155,
      price: 168000,
      description: "Sharp handling naked bike",
      imageUrl: "https://images.unsplash.com/photo-1609630875171-b1321377ee53?auto=format&fit=crop&q=80&w=800",
      posture: "Aggressive",
      specs: { features: "Liquid-cooled, VVA" }
    },
    {
      name: "TVS Apache RTR 310",
      type: "aggressive/sport",
      cc: 312,
      price: 242000,
      description: "Track-inspired naked sport",
      imageUrl: "https://images.unsplash.com/photo-1615172282427-9a5752d358cd?auto=format&fit=crop&q=80&w=800",
      posture: "Aggressive",
      specs: { features: "Liquid-cooled, Riding modes" }
    },
    {
      name: "BMW G 310 R",
      type: "aggressive/sport",
      cc: 313,
      price: 285000,
      description: "Premium street sport bike",
      imageUrl: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&q=80&w=800",
      posture: "Aggressive",
      specs: { features: "Liquid-cooled, ABS" }
    },
    {
      name: "Kawasaki Z900",
      type: "aggressive/sport",
      cc: 948,
      price: 929000,
      description: "Powerful naked sport",
      imageUrl: "https://images.unsplash.com/photo-1609630875171-b1321377ee53?auto=format&fit=crop&q=80&w=800",
      posture: "Aggressive",
      specs: { features: "Inline-4, Traction control" }
    },
    {
      name: "Kawasaki Ninja 300",
      type: "aggressive/sport",
      cc: 296,
      price: 343000,
      description: "Fully-faired sport bike",
      imageUrl: "https://images.unsplash.com/photo-1609630875171-b1321377ee53?auto=format&fit=crop&q=80&w=800",
      posture: "Aggressive",
      specs: { features: "Parallel twin, 6-speed" }
    },
    {
      name: "Yamaha R15 V4",
      type: "aggressive/sport",
      cc: 155,
      price: 182000,
      description: "Entry-level supersport",
      imageUrl: "https://images.unsplash.com/photo-1609630875171-b1321377ee53?auto=format&fit=crop&q=80&w=800",
      posture: "Aggressive",
      specs: { features: "Liquid-cooled, VVA" }
    },
    {
      name: "KTM RC 390",
      type: "aggressive/sport",
      cc: 373,
      price: 321000,
      description: "Track-focused faired bike",
      imageUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800",
      posture: "Aggressive",
      specs: { features: "Quickshifter, ABS" }
    },
    {
      name: "Suzuki Gixxer SF 250",
      type: "aggressive/sport",
      cc: 249,
      price: 194000,
      description: "Faired sport commuter",
      imageUrl: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&q=80&w=800",
      posture: "Aggressive",
      specs: { features: "Oil-cooled, 6-speed" }
    },
    {
      name: "Honda CBR 650R",
      type: "aggressive/sport",
      cc: 649,
      price: 919000,
      description: "Middleweight supersport",
      imageUrl: "https://images.unsplash.com/photo-1609630875171-b1321377ee53?auto=format&fit=crop&q=80&w=800",
      posture: "Aggressive",
      specs: { features: "Inline-4, Traction control" }
    },
    {
      name: "Honda Shine",
      type: "commuter/upright",
      cc: 124,
      price: 80000,
      description: "Efficient daily commuter",
      imageUrl: "https://images.unsplash.com/photo-1622185135505-2d795003994a?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Air-cooled, 5-speed" }
    },
    {
      name: "Hero Splendor Plus",
      type: "commuter/upright",
      cc: 97,
      price: 75000,
      description: "India's most popular commuter",
      imageUrl: "https://images.unsplash.com/photo-1622185135505-2d795003994a?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Air-cooled, i3S" }
    },
    {
      name: "Bajaj Platina",
      type: "commuter/upright",
      cc: 110,
      price: 70000,
      description: "Mileage-focused commuter",
      imageUrl: "https://images.unsplash.com/photo-1622185135505-2d795003994a?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Air-cooled, Comfortec" }
    },
    {
      name: "TVS Radeon",
      type: "commuter/upright",
      cc: 110,
      price: 72000,
      description: "Rugged commuter bike",
      imageUrl: "https://images.unsplash.com/photo-1622185135505-2d795003994a?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Air-cooled, USB charger" }
    },
    {
      name: "Honda SP 125",
      type: "commuter/upright",
      cc: 124,
      price: 86000,
      description: "Premium commuter",
      imageUrl: "https://images.unsplash.com/photo-1622185135505-2d795003994a?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Air-cooled, FI" }
    },
    {
      name: "Hero Glamour",
      type: "commuter/upright",
      cc: 124,
      price: 82000,
      description: "Stylish daily ride",
      imageUrl: "https://images.unsplash.com/photo-1622185135505-2d795003994a?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Air-cooled, FI" }
    },
    {
      name: "Bajaj Pulsar 125",
      type: "commuter/upright",
      cc: 124,
      price: 85000,
      description: "Sporty commuter",
      imageUrl: "https://images.unsplash.com/photo-1622185135505-2d795003994a?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Air-cooled, ABS" }
    },
    {
      name: "TVS Raider",
      type: "commuter/upright",
      cc: 124,
      price: 95000,
      description: "Youth-focused commuter",
      imageUrl: "https://images.unsplash.com/photo-1622185135505-2d795003994a?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Ride modes, Digital dash" }
    },
    {
      name: "Honda Livo",
      type: "commuter/upright",
      cc: 109,
      price: 79000,
      description: "Simple urban commuter",
      imageUrl: "https://images.unsplash.com/photo-1622185135505-2d795003994a?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Air-cooled, FI" }
    },
    {
      name: "Hero Passion Pro",
      type: "commuter/upright",
      cc: 110,
      price: 74000,
      description: "Comfortable commuter",
      imageUrl: "https://images.unsplash.com/photo-1622185135505-2d795003994a?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Air-cooled, i3S" }
    },
    {
      name: "Royal Enfield Himalayan",
      type: "tall/adventure",
      cc: 452,
      price: 285000,
      description: "Off-road adventure tourer",
      imageUrl: "https://images.unsplash.com/photo-1625043484555-47841a752840?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Long travel suspension" }
    },
    {
      name: "BMW G 310 GS",
      type: "tall/adventure",
      cc: 313,
      price: 325000,
      description: "Entry-level ADV bike",
      imageUrl: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Liquid-cooled, ABS" }
    },
    {
      name: "KTM Adventure 390",
      type: "tall/adventure",
      cc: 373,
      price: 338000,
      description: "Performance adventure bike",
      imageUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Quickshifter, TFT" }
    },
    {
      name: "Suzuki V-Strom SX",
      type: "tall/adventure",
      cc: 249,
      price: 212000,
      description: "Touring-focused ADV",
      imageUrl: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Oil-cooled, Windscreen" }
    },
    {
      name: "Yezdi Adventure",
      type: "tall/adventure",
      cc: 334,
      price: 215000,
      description: "Rugged ADV bike",
      imageUrl: "https://images.unsplash.com/photo-1625043484555-47841a752840?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Liquid-cooled, Spoke wheels" }
    },
    {
      name: "Hero Xpulse 200",
      type: "tall/adventure",
      cc: 199,
      price: 145000,
      description: "Lightweight off-roader",
      imageUrl: "https://images.unsplash.com/photo-1625043484555-47841a752840?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Long suspension, FI" }
    },
    {
      name: "Honda CB200X",
      type: "tall/adventure",
      cc: 184,
      price: 147000,
      description: "Crossover adventure bike",
      imageUrl: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Air-cooled, ABS" }
    },
    {
      name: "Kawasaki Versys 650",
      type: "tall/adventure",
      cc: 649,
      price: 770000,
      description: "Middleweight tourer",
      imageUrl: "https://images.unsplash.com/photo-1609630875171-b1321377ee53?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Parallel twin, Traction control" }
    },
    {
      name: "Benelli TRK 502X",
      type: "tall/adventure",
      cc: 500,
      price: 585000,
      description: "Heavy-duty ADV bike",
      imageUrl: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Parallel twin, Spokes" }
    },
    {
      name: "CFMoto 650MT",
      type: "tall/adventure",
      cc: 649,
      price: 500000,
      description: "Touring ADV motorcycle",
      imageUrl: "https://images.unsplash.com/photo-1609630875171-b1321377ee53?auto=format&fit=crop&q=80&w=800",
      posture: "Upright",
      specs: { features: "Parallel twin, ABS" }
    }
  ];

  for (const bike of bikes) {
    await storage.createBike(bike);
  }
}
