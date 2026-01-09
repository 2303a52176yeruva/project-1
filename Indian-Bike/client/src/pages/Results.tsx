import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { PageTransition, ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Bike } from "@shared/schema";
import { Info, ChevronRight, Zap } from "lucide-react";
import { formatPrice } from "@/lib/utils";

type RecommendationResult = {
  recommendedBikes: Bike[];
  aiReasoning: string;
};

export default function Results() {
  const [_, setLocation] = useLocation();
  const [data, setData] = useState<RecommendationResult | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("recommendationResults");
    if (!stored) {
      setLocation("/advisor");
      return;
    }
    setData(JSON.parse(stored));
  }, [setLocation]);

  if (!data) return null;

  return (
    <PageTransition>
      <div className="min-h-screen pt-24 pb-12">
        <div className="container mx-auto px-4">
          
          <ScrollReveal direction="down">
            <div className="mb-12 text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary mb-6">
                <Zap className="w-4 h-4" />
                <span className="font-display text-xs tracking-widest uppercase">AI Analysis Complete</span>
              </div>
              
              <h1 className="text-3xl md:text-5xl font-bold mb-8">
                Your <span className="text-primary">Perfect Match</span>
              </h1>
              
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-left relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-secondary" />
                 <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                   <Info className="w-5 h-5 text-secondary" /> 
                   Why these bikes?
                 </h3>
                 <p className="text-muted-foreground leading-relaxed">
                   {data.aiReasoning}
                 </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-3 gap-8 mt-16">
            {data.recommendedBikes.map((bike, idx) => (
              <ScrollReveal key={bike.id} delay={idx * 0.2} direction="up" className="h-full">
                <div className="group h-full flex flex-col bg-card border border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_-10px_rgba(255,100,0,0.2)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-black">
                    <img 
                      src={bike.imageUrl} 
                      alt={bike.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-80" />
                    <div className="absolute top-4 right-4 bg-black/80 backdrop-blur border border-white/20 px-3 py-1 rounded text-xs font-display tracking-widest uppercase text-white">
                      {bike.type}
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <h2 className="text-2xl font-bold font-display uppercase">{bike.name}</h2>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Ex-Showroom</p>
                        <p className="text-primary font-bold">{formatPrice(bike.price)}</p>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-6 flex-1">
                      {bike.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                      <div className="p-3 rounded bg-white/5 border border-white/5">
                        <p className="text-muted-foreground text-xs uppercase mb-1">Engine</p>
                        <p className="font-bold font-tech text-lg">{bike.cc} cc</p>
                      </div>
                      <div className="p-3 rounded bg-white/5 border border-white/5">
                        <p className="text-muted-foreground text-xs uppercase mb-1">Torque</p>
                        <p className="font-bold font-tech text-lg">{bike.specs?.torque || "N/A"}</p>
                      </div>
                    </div>

                    <Link href={`/bikes/${bike.id}`} className="w-full">
                      <Button className="w-full group" variant="secondary">
                        View Details <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link href="/advisor">
              <Button variant="ghost" className="text-muted-foreground hover:text-white">
                Start Over
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
