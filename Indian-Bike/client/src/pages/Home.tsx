import { PageTransition, ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Zap, Shield, Trophy } from "lucide-react";

export default function Home() {
  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-secondary/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <ScrollReveal direction="left" delay={0.2}>
              <div className="inline-block px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-display tracking-widest uppercase mb-4">
                The Future of Riding
              </div>
              <h1 className="text-5xl md:text-7xl font-black leading-[0.9] text-white">
                RIDE <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-600">
                  BEYOND
                </span> <br />
                LIMITS
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.4}>
              <p className="text-muted-foreground text-lg md:text-xl font-light font-body max-w-md border-l-2 border-primary/50 pl-6">
                Discover the perfect machine tailored to your riding style. 
                AI-powered recommendations for Indian roads.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.6}>
              <div className="flex flex-wrap gap-4">
                <Link href="/advisor">
                  <Button variant="neon" size="lg" className="group">
                    Find Your Bike
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/showroom">
                  <Button variant="outline" size="lg" className="border-white/10 hover:bg-white/5">
                    Explore Showroom
                  </Button>
                </Link>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="right" delay={0.4} intensity={100} className="relative hidden lg:block">
             {/* Main Hero Bike Image */}
             <div className="relative z-10">
                {/* Descriptive alt for Unsplash fallback */}
                {/* Futuristic cyberpunk motorcycle neon lights studio shot */}
                <img 
                  src="https://pixabay.com/get/g8fd1843d9bda1225670a76ddb7d05d306bcdb41e28847fe36b4e77ff14916e4eed2b5f96e2b85bfd4016226a83df3d4e1e3c2d4e757daec1c6faa41386a7a7e5_1280.jpg" 
                  alt="Hero Bike" 
                  className="w-full h-auto drop-shadow-[0_20px_50px_rgba(255,100,0,0.3)] hover:scale-105 transition-transform duration-700 ease-out"
                />
             </div>
             {/* Decorative Elements */}
             <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-20" />
          </ScrollReveal>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 relative">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Why Choose <span className="text-primary">IndianMoto</span>?
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="w-8 h-8 text-secondary" />}
              title="AI Powered"
              desc="Our neural engine analyzes your posture and preferences to find the exact match."
              delay={0.1}
            />
            <FeatureCard 
              icon={<Shield className="w-8 h-8 text-primary" />}
              title="Verified Specs"
              desc="Deep dive into torque, power, and mileage data verified for Indian conditions."
              delay={0.2}
            />
            <FeatureCard 
              icon={<Trophy className="w-8 h-8 text-accent" />}
              title="Compare & Win"
              desc="Side-by-side comparisons of the top contenders in your budget range."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Featured Bikes Ticker */}
      <section className="py-24 bg-white/5 border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <h3 className="text-2xl font-bold">Trending Machines</h3>
            <Link href="/showroom" className="text-primary hover:text-primary/80 font-display text-sm tracking-widest uppercase">
              View All
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
             {/* Placeholders for featured bikes */}
             {[1, 2, 3, 4].map((i) => (
               <ScrollReveal key={i} delay={i * 0.1}>
                 <div className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-black border border-white/10">
                   {/* motorcycle dramatic lighting studio */}
                   <img 
                     src={`https://images.unsplash.com/photo-${i === 1 ? '1558981806-2777327d515d' : i === 2 ? '1568772585407-9361f9bf3a87' : i === 3 ? '1591637333184-19aa84b3e01f' : '1558981403-c5f9899a28bc'}?w=800&auto=format&fit=crop&q=80`}
                     alt="Bike"
                     className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                   <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                     <p className="text-xs text-primary font-display mb-1">Sport</p>
                     <h4 className="text-xl font-bold">Model X-{i}00</h4>
                   </div>
                 </div>
               </ScrollReveal>
             ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

function FeatureCard({ icon, title, desc, delay }: { icon: React.ReactNode, title: string, desc: string, delay: number }) {
  return (
    <ScrollReveal delay={delay} className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/50 transition-colors group">
      <div className="mb-6 p-4 rounded-xl bg-black/50 w-fit group-hover:scale-110 transition-transform duration-300 border border-white/10">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 font-display">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {desc}
      </p>
    </ScrollReveal>
  );
}
