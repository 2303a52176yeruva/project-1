import { Link, useLocation } from "wouter";
import { Bike, Search, Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function NavBar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const NavLinks = () => (
    <>
      <Link href="/" className={`text-sm font-display tracking-widest hover:text-primary transition-colors ${location === "/" ? "text-primary" : "text-muted-foreground"}`}>
        Home
      </Link>
      <Link href="/advisor" className={`text-sm font-display tracking-widest hover:text-primary transition-colors ${location === "/advisor" ? "text-primary" : "text-muted-foreground"}`}>
        Advisor
      </Link>
      <Link href="/showroom" className={`text-sm font-display tracking-widest hover:text-primary transition-colors ${location === "/showroom" ? "text-primary" : "text-muted-foreground"}`}>
        Showroom
      </Link>
    </>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center group-hover:bg-primary/40 transition-colors">
            <Bike className="w-5 h-5 text-primary" />
          </div>
          <span className="font-display font-bold text-lg tracking-wider text-white">
            INDIAN<span className="text-primary">MOTO</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <NavLinks />
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-primary">
            <Search className="w-5 h-5" />
          </Button>
          
          <Link href="/advisor">
            <Button variant="neon" size="sm" className="hidden md:flex">
              Find My Bike
            </Button>
          </Link>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent className="w-[300px] border-l border-white/10 bg-background/95 backdrop-blur-xl">
                <div className="flex flex-col gap-8 mt-12">
                  <NavLinks />
                  <Link href="/advisor" onClick={() => setIsOpen(false)}>
                    <Button variant="neon" className="w-full">
                      Start Advisor
                    </Button>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
