import { useState } from "react";
import { motion } from "framer-motion";
import { useParams } from "wouter";
import { Search, Star, Flame, Sparkles, Users, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import GlassCard from "@/components/ui/glass-card";
import AnimatedButton from "@/components/ui/animated-button";
import { useWaifu, useRandomWaifuPic } from "@/hooks/use-waifu-api";
import type { Waifu } from "@shared/schema";

const tabButtons = [
  { id: "featured", label: "Featured", icon: Star },
  { id: "characters", label: "Characters", icon: Users },
  { id: "series", label: "Series", icon: Sparkles },
  { id: "trending", label: "Trending", icon: TrendingUp }
];

const featuredCharacter: Waifu = {
  id: "featured-1",
  name: "Rem",
  series: "Re:Zero − Starting Life in Another World",
  personality: "Dandere",
  description: "Rem is one of the twin maids working for Roswaal L Mathers. She tends to speak in a superficially polite manner and dislikes having to work with her sister. She is kind and loyal to those she cares about, particularly Subaru Natsuki.",
  imageUrl: "",
  age: 18,
  hairColor: "Blue",
  eyeColor: "Blue",
  rating: 480,
  tags: ["loyal", "devoted", "powerful", "caring"],
  submittedBy: null,
  approved: 1,
  createdAt: new Date(),
};

export default function WikiPage() {
  const [activeTab, setActiveTab] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const params = useParams();
  const waifuId = params.id;
  
  // If we have an ID, fetch that specific waifu
  const { data: waifu, isLoading: waifuLoading } = useWaifu(waifuId);
  const { data: randomImage } = useRandomWaifuPic();

  const displayWaifu = waifu || featuredCharacter;
  const displayImage = randomImage?.url || displayWaifu.imageUrl;

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-orbitron font-bold mb-4">
            <span className="gradient-text">WAIFU WIKI</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Complete database of anime characters and series
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <GlassCard className="p-6 mb-8 max-w-4xl mx-auto">
            <div className="relative">
              <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-muted-foreground text-xl" />
              <Input
                placeholder="Search characters, series, or keywords..."
                className="form-cyber pl-16 pr-6 py-4 text-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="wiki-search"
              />
            </div>
          </GlassCard>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <GlassCard className="p-2 mb-8">
            <div className="flex flex-wrap gap-2">
              {tabButtons.map(({ id, label, icon: Icon }) => (
                <Button
                  key={id}
                  variant={activeTab === id ? "default" : "ghost"}
                  className={
                    activeTab === id
                      ? "btn-cyber font-orbitron font-bold"
                      : "font-orbitron font-bold hover:bg-primary/20"
                  }
                  onClick={() => setActiveTab(id)}
                  data-testid={`tab-${id}`}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {label}
                </Button>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Featured Content */}
        {activeTab === "featured" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="overflow-hidden max-w-6xl mx-auto mb-8">
              <div className="grid md:grid-cols-2 gap-0">
                {/* Character Image */}
                <div className="relative overflow-hidden h-[600px]">
                  <img
                    src={displayImage || "/placeholder-waifu.jpg"}
                    alt={`${displayWaifu.name} from ${displayWaifu.series}`}
                    className="w-full h-full object-cover"
                    data-testid="featured-waifu-image"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/50" />
                </div>

                {/* Character Info */}
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium">
                      FEATURED
                    </span>
                    <span className="px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-medium">
                      Popular
                    </span>
                  </div>

                  <h3 
                    className="text-4xl font-rajdhani font-bold mb-2 text-primary"
                    data-testid="featured-waifu-name"
                  >
                    {displayWaifu.name}
                  </h3>
                  
                  <p 
                    className="text-xl text-muted-foreground mb-6"
                    data-testid="featured-waifu-series"
                  >
                    {displayWaifu.series}
                  </p>

                  {/* Character Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Age</p>
                      <p className="text-lg font-bold text-secondary">{displayWaifu.age}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Personality</p>
                      <p className="text-lg font-bold text-secondary">{displayWaifu.personality}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Hair Color</p>
                      <p className="text-lg font-bold text-secondary">{displayWaifu.hairColor}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Eye Color</p>
                      <p className="text-lg font-bold text-secondary">{displayWaifu.eyeColor}</p>
                    </div>
                  </div>

                  <p 
                    className="text-muted-foreground mb-6 leading-relaxed"
                    data-testid="featured-waifu-description"
                  >
                    {displayWaifu.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {displayWaifu.tags?.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm"
                        data-testid={`featured-waifu-tag-${index}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <AnimatedButton 
                      cyber 
                      glow 
                      className="flex-1"
                      data-testid="add-to-favorites-button"
                    >
                      <Star className="mr-2 h-4 w-4" />
                      Add to Favorites
                    </AnimatedButton>
                    <AnimatedButton 
                      variant="outline" 
                      className="glass border-secondary text-secondary hover:bg-secondary/20"
                      data-testid="share-button"
                    >
                      <Sparkles className="h-4 w-4" />
                    </AnimatedButton>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <GlassCard className="p-6 hover-scale">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-orbitron font-bold text-primary">Most Popular</h3>
                  <Star className="h-6 w-6 text-accent" />
                </div>
                <p className="text-3xl font-bold gradient-text">Zero Two</p>
                <p className="text-muted-foreground mt-1">Darling in the FranXX</p>
              </GlassCard>

              <GlassCard className="p-6 hover-scale">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-orbitron font-bold text-primary">Trending Now</h3>
                  <Flame className="h-6 w-6 text-orange-400" />
                </div>
                <p className="text-3xl font-bold gradient-text">Nezuko</p>
                <p className="text-muted-foreground mt-1">Demon Slayer</p>
              </GlassCard>

              <GlassCard className="p-6 hover-scale">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-orbitron font-bold text-primary">New Addition</h3>
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <p className="text-3xl font-bold gradient-text">Yor Forger</p>
                <p className="text-muted-foreground mt-1">Spy x Family</p>
              </GlassCard>
            </div>
          </motion.div>
        )}

        {/* Other tab contents would go here */}
        {activeTab !== "featured" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <GlassCard className="p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-orbitron font-bold mb-4 gradient-text">
                {tabButtons.find(tab => tab.id === activeTab)?.label} Content
              </h3>
              <p className="text-muted-foreground">
                This section is coming soon! We're working hard to bring you comprehensive {activeTab} information.
              </p>
            </GlassCard>
          </motion.div>
        )}
      </div>
    </div>
  );
}
