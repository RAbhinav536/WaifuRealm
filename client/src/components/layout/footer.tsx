import { Link } from "wouter";
import { Heart, Twitter, Github, MessageSquareDiff, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import GlassCard from "@/components/ui/glass-card";

const quickLinks = [
  { label: "Gallery", href: "/gallery" },
  { label: "Wiki", href: "/wiki" },
  { label: "Quiz", href: "/quiz" },
  { label: "Random", href: "/random" }
];

const communityLinks = [
  { label: "Submit Waifu", href: "/submit" },
  { label: "News", href: "/news" },
  { label: "Guidelines", href: "#" },
  { label: "FAQ", href: "#" }
];

const socialLinks = [
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: MessageSquareDiff, href: "https://discord.com", label: "MessageSquareDiff" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" }
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Contact", href: "#" }
];

export default function Footer() {
  return (
    <footer className="relative z-10 mt-20">
      <GlassCard className="border-t border-border/50 rounded-none">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg neon-glow flex items-center justify-center">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-orbitron font-bold gradient-text">
                  WAIFU UNIVERSE
                </span>
              </div>
              <p className="text-sm text-muted-foreground max-w-xs">
                Your ultimate destination for anime character discovery and community engagement.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-rajdhani font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link 
                      href={link.href} 
                      className="text-muted-foreground hover:text-primary transition-colors"
                      data-testid={`footer-link-${link.label.toLowerCase().replace(' ', '-')}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Community */}
            <div>
              <h4 className="font-rajdhani font-bold mb-4">Community</h4>
              <ul className="space-y-2 text-sm">
                {communityLinks.map((link) => (
                  <li key={link.href}>
                    <Link 
                      href={link.href} 
                      className="text-muted-foreground hover:text-primary transition-colors"
                      data-testid={`footer-community-link-${link.label.toLowerCase().replace(' ', '-')}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="font-rajdhani font-bold mb-4">Connect</h4>
              <div className="flex space-x-3">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <Button
                    key={label}
                    variant="ghost"
                    size="icon"
                    className="glass hover:bg-primary/20 transition-all"
                    asChild
                    data-testid={`social-link-${label.toLowerCase()}`}
                  >
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      <Icon className="h-5 w-5 text-primary" />
                      <span className="sr-only">{label}</span>
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
            <p>&copy; 2024 Waifu Universe. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              {legalLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  className="hover:text-primary transition-colors"
                  data-testid={`footer-legal-link-${link.label.toLowerCase().replace(' ', '-')}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </GlassCard>
    </footer>
  );
}
