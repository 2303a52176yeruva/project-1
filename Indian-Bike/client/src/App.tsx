import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { NavBar } from "@/components/NavBar";
import Home from "@/pages/Home";
import Advisor from "@/pages/Advisor";
import Results from "@/pages/Results";
import BikeDetail from "@/pages/BikeDetail";
import Showroom from "@/pages/Showroom";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/advisor" component={Advisor} />
      <Route path="/results" component={Results} />
      <Route path="/showroom" component={Showroom} />
      <Route path="/bikes/:id" component={BikeDetail} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <NavBar />
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
