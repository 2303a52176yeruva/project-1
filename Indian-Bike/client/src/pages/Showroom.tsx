import { useState } from "react";
import { useBikes } from "@/hooks/use-bikes";
import { PageTransition, ScrollReveal } from "@/components/ScrollReveal";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

export default function Showroom() {
  const { data: bikes, isLoading } = useBikes();
  const [filter, setFilter] = useState<string>("All");
  
  const categories = ["All", "Sport", "Cruiser", "Adventure", "Commuter"];

  const filteredBikes = filter === "All" 
    ? bikes 
    : bikes?.filter(b => b.type.toLowerCase() === filter.toLowerCase());

  if (isLoading) return <div className="min-h-screen pt-24 text-center">Loading showroom...</div>;

  return (
    <PageTransition>
      <div className="min-h-screen pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <ScrollReveal direction="right">
              <h1 className="text-4xl md:text-6xl font-bold font-display">
                THE <span className="text-primary">COLLECTION</span>
              </h1>
              <p className="text-muted-foreground mt-2">Explore our full range of engineering marvels.</p>
            </ScrollReveal>
            
            <ScrollReveal direction="left" className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-display tracking-wider uppercase border transition-all ${
                    filter === cat 
                      ? "bg-white text-black border-white" 
                      : "bg-transparent text-muted-foreground border-white/10 hover:border-white/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </ScrollReveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBikes?.map((bike, idx) => (
              <ScrollReveal key={bike.id} delay={idx * 0.05} direction="up">
                <Link href={`/bikes/${bike.id}`} className="group block h-full">
                  <div className="relative h-full bg-card rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-500">
                    <div className="aspect-[4/3] overflow-hidden bg-black">
                      <img 
                        src={bike.imageUrl} 
                        alt={bike.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold font-display uppercase group-hover:text-primary transition-colors">
                          {bike.name}
                        </h3>
                        <ArrowUpRight className="w-5 h-5 text-white/30 group-hover:text-primary transition-colors group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                        {bike.description}
                      </p>
                      <div className="flex items-center gap-3 text-xs font-tech uppercase tracking-wider text-white/50">
                        <span>{bike.cc} CC</span>
                        <span className="w-1 h-1 bg-white/20 rounded-full" />
                        <span>{bike.type}</span>
                        <span className="w-1 h-1 bg-white/20 rounded-full" />
                        <span className="text-primary">{formatPrice(bike.price)}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
