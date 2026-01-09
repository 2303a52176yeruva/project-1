import { useState } from "react";
import { useLocation } from "wouter";
import { PageTransition, ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useRecommendBikes } from "@/hooks/use-bikes";
import { Loader2, ArrowRight, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

type Step = "posture" | "engine" | "budget";

const postures = [
  { id: "upright", title: "Commuter / Upright", desc: "Comfortable for daily city rides.", img: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=500&auto=format&fit=crop" },
  { id: "sport", title: "Aggressive / Sport", desc: "Leaning forward for speed and control.", img: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=500&auto=format&fit=crop" },
  { id: "cruiser", title: "Relaxed / Cruiser", desc: "Laid back for long highway stretches.", img: "https://images.unsplash.com/photo-1558981806-2777327d515d?w=500&auto=format&fit=crop" },
  { id: "adventure", title: "Tall / Adventure", desc: "Commanding view for any terrain.", img: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=500&auto=format&fit=crop" },
];

export default function Advisor() {
  const [_, setLocation] = useLocation();
  const [step, setStep] = useState<Step>("posture");
  
  // Form State
  const [posture, setPosture] = useState<string>("");
  const [ccRange, setCcRange] = useState<[number, number]>([150, 400]);
  const [budget, setBudget] = useState<number>(200000);

  const recommendMutation = useRecommendBikes();

  const handleNext = async () => {
    if (step === "posture" && posture) setStep("engine");
    else if (step === "engine") setStep("budget");
    else if (step === "budget") {
      // Submit
      try {
        const result = await recommendMutation.mutateAsync({
          posture,
          minCC: ccRange[0],
          maxCC: ccRange[1],
          budget,
        });
        
        // Store result in session/local storage to pass to results page simpler
        sessionStorage.setItem("recommendationResults", JSON.stringify(result));
        setLocation("/results");
      } catch (error) {
        console.error("Failed to get recommendations", error);
      }
    }
  };

  const handleBack = () => {
    if (step === "engine") setStep("posture");
    if (step === "budget") setStep("engine");
  };

  return (
    <PageTransition>
      <div className="min-h-screen pt-24 pb-12 flex flex-col justify-center">
        <div className="container mx-auto px-4 max-w-4xl">
          
          {/* Progress Indicator */}
          <div className="flex justify-between items-center mb-12 relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -z-10" />
            <div className={cn("absolute top-1/2 left-0 h-0.5 bg-primary transition-all duration-500", 
              step === "posture" ? "w-[15%]" : step === "engine" ? "w-[50%]" : "w-[100%]"
            )} />
            
            {["posture", "engine", "budget"].map((s, i) => (
              <div key={s} className={cn(
                "w-4 h-4 rounded-full border-2 transition-colors duration-300",
                step === s || (step === "engine" && i === 0) || (step === "budget" && i <= 1)
                  ? "bg-primary border-primary shadow-[0_0_10px_hsl(var(--primary))]" 
                  : "bg-background border-muted-foreground"
              )} />
            ))}
          </div>

          <ScrollReveal key={step} direction="up" className="min-h-[400px]">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">
                {step === "posture" && "How do you like to ride?"}
                {step === "engine" && "How much power do you need?"}
                {step === "budget" && "What is your budget?"}
              </h1>
              <p className="text-muted-foreground">
                {step === "posture" && "Select your preferred riding stance."}
                {step === "engine" && "Select the engine capacity range (CC)."}
                {step === "budget" && "Max ex-showroom price in INR."}
              </p>
            </div>

            {/* Step 1: Posture */}
            {step === "posture" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {postures.map((p) => (
                  <div 
                    key={p.id}
                    onClick={() => setPosture(p.id)}
                    className={cn(
                      "cursor-pointer group relative overflow-hidden rounded-xl border-2 transition-all duration-300 h-48",
                      posture === p.id 
                        ? "border-primary shadow-[0_0_20px_-5px_hsl(var(--primary))]" 
                        : "border-white/5 hover:border-white/20"
                    )}
                  >
                    <img src={p.img} alt={p.title} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-6">
                      <h3 className={cn("text-xl font-bold mb-1", posture === p.id && "text-primary")}>{p.title}</h3>
                      <p className="text-sm text-gray-300">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Step 2: Engine */}
            {step === "engine" && (
              <div className="max-w-xl mx-auto py-12 space-y-12">
                <div className="text-center">
                  <span className="text-6xl font-black text-primary font-display tabular-nums">
                    {ccRange[0]} - {ccRange[1]}
                  </span>
                  <span className="text-2xl ml-2 font-bold text-muted-foreground">CC</span>
                </div>
                <Slider
                  defaultValue={[150, 400]}
                  max={1200}
                  min={100}
                  step={50}
                  value={ccRange}
                  onValueChange={(val) => setCcRange(val as [number, number])}
                  className="py-4"
                />
                <div className="flex justify-between text-sm text-muted-foreground font-tech uppercase tracking-widest">
                  <span>Commuter (100cc)</span>
                  <span>Superbike (1000cc+)</span>
                </div>
              </div>
            )}

            {/* Step 3: Budget */}
            {step === "budget" && (
              <div className="max-w-xl mx-auto py-12 space-y-12">
                <div className="text-center">
                  <span className="text-2xl font-bold text-muted-foreground mr-2">₹</span>
                  <span className="text-6xl font-black text-primary font-display tabular-nums">
                    {(budget / 100000).toFixed(1)}
                  </span>
                  <span className="text-2xl ml-2 font-bold text-muted-foreground">Lakh</span>
                </div>
                <Slider
                  defaultValue={[200000]}
                  max={2000000}
                  min={50000}
                  step={10000}
                  value={[budget]}
                  onValueChange={(val) => setBudget(val[0])}
                  className="py-4"
                />
                <div className="text-center text-muted-foreground text-sm">
                  Adjust slider to set your maximum budget
                </div>
              </div>
            )}
          </ScrollReveal>

          {/* Controls */}
          <div className="flex justify-between mt-16 border-t border-white/10 pt-8">
            <Button 
              variant="ghost" 
              onClick={handleBack} 
              disabled={step === "posture" || recommendMutation.isPending}
              className={cn(step === "posture" && "opacity-0")}
            >
              <ArrowLeft className="mr-2 w-4 h-4" /> Back
            </Button>
            
            <Button 
              variant="neon" 
              size="lg" 
              onClick={handleNext}
              disabled={step === "posture" && !posture || recommendMutation.isPending}
              className="min-w-[150px]"
            >
              {recommendMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 w-4 h-4 animate-spin" /> Analyzing...
                </>
              ) : step === "budget" ? (
                "See Results"
              ) : (
                <>Next <ArrowRight className="ml-2 w-4 h-4" /></>
              )}
            </Button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
