import { useBike } from "@/hooks/use-bikes";
import { useRoute, Link } from "wouter";
import { PageTransition, ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Gauge, Activity, Fuel, CheckCircle2, Zap } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export default function BikeDetail() {
  const [match, params] = useRoute("/bikes/:id");
  const id = params ? parseInt(params.id) : 0;
  const { data: bike, isLoading, error } = useBike(id);

  if (isLoading) return <div className="min-h-screen flex items-center justify-center text-primary">Loading machine data...</div>;
  if (error || !bike) return <div className="min-h-screen flex items-center justify-center">Bike not found.</div>;

  return (
    <PageTransition>
      <div className="min-h-screen pb-20">
        {/* Fullscreen Hero Image with Parallax Effect would go here in a real 3D implementation. 
            For now, we use a large fixed background image. */}
        <div className="h-[60vh] relative overflow-hidden">
           <img 
             src={bike.imageUrl} 
             alt={bike.name} 
             className="absolute inset-0 w-full h-full object-cover object-center" 
           />
           <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
           <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-transparent to-transparent" />
           
           <div className="absolute bottom-0 left-0 w-full p-4 md:p-12 z-20">
             <div className="container mx-auto">
               <Link href="/results">
                 <Button variant="ghost" className="mb-6 pl-0 hover:pl-2 transition-all text-white/70 hover:text-white hover:bg-transparent">
                   <ArrowLeft className="mr-2 w-4 h-4" /> Back to Results
                 </Button>
               </Link>
               
               <ScrollReveal direction="up">
                 <h1 className="text-5xl md:text-8xl font-black font-display uppercase text-white mb-4 tracking-tighter">
                   {bike.name}
                 </h1>
                 <div className="flex items-center gap-6 text-xl md:text-2xl font-tech text-primary">
                   <span>{bike.cc} CC</span>
                   <span className="w-2 h-2 rounded-full bg-white/20" />
                   <span>{bike.type}</span>
                   <span className="w-2 h-2 rounded-full bg-white/20" />
                   <span>{formatPrice(bike.price)}</span>
                 </div>
               </ScrollReveal>
             </div>
           </div>
        </div>

        <div className="container mx-auto px-4 mt-12 grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <ScrollReveal direction="up" delay={0.2}>
              <h2 className="text-2xl font-bold mb-4 font-display text-secondary">Overview</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {bike.description}
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.3}>
              <h2 className="text-2xl font-bold mb-6 font-display text-secondary">Specifications</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <SpecCard label="Engine" value={`${bike.cc} cc`} icon={<Zap />} delay={0} />
                <SpecCard label="Power" value={bike.specs?.power || "N/A"} icon={<Activity />} delay={0.1} />
                <SpecCard label="Torque" value={bike.specs?.torque || "N/A"} icon={<Gauge />} delay={0.2} />
                <SpecCard label="Mileage" value={bike.specs?.mileage || "N/A"} icon={<Fuel />} delay={0.3} />
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-1">
             <ScrollReveal direction="left" delay={0.4} className="sticky top-24">
               <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                 <h3 className="text-xl font-bold mb-6">Interested?</h3>
                 <div className="space-y-4 mb-8">
                   <div className="flex items-center gap-3 text-sm text-gray-300">
                     <CheckCircle2 className="w-4 h-4 text-primary" /> Verified Dealer Price
                   </div>
                   <div className="flex items-center gap-3 text-sm text-gray-300">
                     <CheckCircle2 className="w-4 h-4 text-primary" /> Test Ride Available
                   </div>
                   <div className="flex items-center gap-3 text-sm text-gray-300">
                     <CheckCircle2 className="w-4 h-4 text-primary" /> 1 Year Free Service
                   </div>
                 </div>
                 <Button className="w-full mb-3" variant="neon" size="lg">
                   Book Test Ride
                 </Button>
                 <Button className="w-full" variant="outline">
                   Download Brochure
                 </Button>
               </div>
             </ScrollReveal>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

function SpecCard({ label, value, icon, delay }: { label: string, value: string, icon: React.ReactNode, delay: number }) {
  return (
    <ScrollReveal delay={delay + 0.3} className="p-4 rounded-xl bg-card border border-white/5 hover:border-primary/30 transition-colors">
      <div className="text-primary mb-3 w-8 h-8 flex items-center justify-center bg-primary/10 rounded-lg">
        {icon}
      </div>
      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{label}</p>
      <p className="text-lg font-bold font-tech">{value}</p>
    </ScrollReveal>
  );
}
