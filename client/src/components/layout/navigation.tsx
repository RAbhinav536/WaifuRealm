import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { 
  Heart, 
  Menu, 
  X, 
  Home, 
  Image, 
  BookOpen, 
  Brain, 
  Shuffle, 
  Upload, 
  Newspaper, 
  Settings 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import GlitchText from "@/components/ui/glitch-text";
import AnimatedButton from "@/components/ui/animated-button";

const navItems = [
  { path: "/", icon: Home, label: "Home" },
  { path: "/gallery", icon: Image, label: "Gallery" },
  { path: "/wiki", icon: BookOpen, label: "Wiki" },
  { path: "/quiz", icon: Brain, label: "Quiz" },
  { path: "/random", icon: Shuffle, label: "Random" },
  { path: "/submit", icon: Upload, label: "Submit" },
  { path: "/news", icon: Newspaper, label: "News" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const isActive = (path: string) => {
    if (path === "/") return location === "/";
    return location.startsWith(path);
  };

  return (
    <nav className="nav-cyber fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <motion.div 
              className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg neon-glow flex items-center justify-center"
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
            >
              <Heart className="h-6 w-6 text-white" />
            </motion.div>
            <span className="text-xl font-orbitron font-bold">
              <GlitchText className="gradient-text">WAIFU UNIVERSE</GlitchText>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map(({ path, icon: Icon, label }) => (
              <Link key={path} href={path}>
                <motion.div
                  className={`text-sm font-medium transition-colors duration-300 hover:text-primary flex items-center gap-2 ${
                    isActive(path) ? "text-primary" : "text-foreground"
                  }`}
                  whileHover={{ y: -2 }}
                  data-testid={`nav-link-${label.toLowerCase()}`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </motion.div>
              </Link>
            ))}
          </div>

          {/* Settings & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Link href="/settings">
              <AnimatedButton
                variant="ghost"
                size="icon"
                className="glass hover:bg-primary/20"
                glow
                data-testid="settings-button"
              >
                <Settings className="h-5 w-5 text-primary" />
              </AnimatedButton>
            </Link>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-primary"
              onClick={() => setIsOpen(!isOpen)}
              data-testid="mobile-menu-button"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ 
            height: isOpen ? "auto" : 0, 
            opacity: isOpen ? 1 : 0 
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="glass rounded-xl mt-4 p-4 space-y-2">
            {navItems.map(({ path, icon: Icon, label }) => (
              <Link key={path} href={path}>
                <motion.div
                  className={`flex items-center gap-3 p-3 rounded-lg transition-colors hover:bg-primary/20 ${
                    isActive(path) ? "bg-primary/20 text-primary" : "text-foreground"
                  }`}
                  whileHover={{ x: 5 }}
                  onClick={() => setIsOpen(false)}
                  data-testid={`mobile-nav-link-${label.toLowerCase()}`}
                >
                  <Icon className="h-5 w-5" />
                  {label}
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </nav>
  );
}
