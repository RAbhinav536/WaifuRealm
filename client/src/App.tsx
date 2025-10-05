import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navigation from "@/components/layout/navigation";
import Footer from "@/components/layout/footer";
import ParticleBackground from "@/components/ui/particle-background";
import HomePage from "@/pages/home";
import GalleryPage from "@/pages/gallery";
import WikiPage from "@/pages/wiki";
import QuizPage from "@/pages/quiz";
import RandomPage from "@/pages/random";
import SubmitPage from "@/pages/submit";
import NewsPage from "@/pages/news";
import SettingsPage from "@/pages/settings";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/gallery" component={GalleryPage} />
      <Route path="/wiki" component={WikiPage} />
      <Route path="/wiki/:id" component={WikiPage} />
      <Route path="/quiz" component={QuizPage} />
      <Route path="/random" component={RandomPage} />
      <Route path="/submit" component={SubmitPage} />
      <Route path="/news" component={NewsPage} />
      <Route path="/news/:id" component={NewsPage} />
      <Route path="/settings" component={SettingsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background text-foreground">
          <ParticleBackground />
          <Navigation />
          <main className="relative z-10">
            <Router />
          </main>
          <Footer />
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
