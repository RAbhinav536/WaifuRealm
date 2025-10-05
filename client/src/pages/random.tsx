import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shuffle, Heart, Eye, RefreshCw, Sparkles } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import AnimatedButton from "@/components/ui/animated-button";
import { Button } from "@/components/ui/button";
import { useGenerateRandomWaifu, useRandomWaifuPic } from "@/hooks/use-waifu-api";
import { useToast } from "@/hooks/use-toast";
import type { Waifu } from "@shared/schema";

interface RecentWaifu {
  id: string;
  name: string;
  imageUrl: string;
  timestamp: Date;
}

export default function RandomPage() {
  const [currentWaifu, setCurrentWaifu] = useState<Waifu | null>(null);
  const [recentWaifus, setRecentWaifus] = useState<RecentWaifu[]>([]);
  const [isShuffling, setIsShuffling] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const generateRandomWaifu = useGenerateRandomWaifu();
  const { data: randomImage, refetch: getNewImage } = useRandomWaifuPic();
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsShuffling(true);
    setShowResult(false);

    try {
      // Get new random image
      const imageResult = await getNewImage();
      
      // Generate random waifu
      const waifuResult = await generateRandomWaifu.mutateAsync();
      
      // Add dramatic delay for the reveal
      setTimeout(() => {
        setCurrentWaifu(waifuResult);
        setShowResult(true);
        setIsShuffling(false);

        // Add to recent waifus
        if (waifuResult) {
          setRecentWaifus(prev => [
            {
              id: waifuResult.id,
              name: waifuResult.name,
              imageUrl: imageResult.data?.url || '',
              timestamp: new Date()
            },
            ...prev.slice(0, 4) // Keep only last 5
          ]);
        }
      }, 2000);
    } catch (error) {
      setIsShuffling(false);
      toast({
        title: "Error",
        description: "Failed to generate random waifu. Please try again.",
        variant: "destructive"
      });
    }
  };

  const addToFavorites = () => {
    if (currentWaifu) {
      toast({
        title: "Added to Favorites!",
        description: `${currentWaifu.name} has been added to your favorites.`
      });
    }
  };

  const viewDetails = () => {
    if (currentWaifu) {
      toast({
        title: "Coming Soon",
        description: "Detailed waifu profiles coming soon!"
      });
    }
  };

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-6 py-12 max-w-5xl">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-orbitron font-bold mb-4">
            <span className="gradient-text">RANDOM WAIFU</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Let fate decide your next favorite character
          </p>
        </motion.div>

        {/* Random Generator Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <GlassCard className="p-12 text-center mb-8 neon-glow">
            <AnimatePresence mode="wait">
              {!showResult && !isShuffling && (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center animate-pulse">
                    <Sparkles className="h-24 w-24 text-white" />
                  </div>
                  <h2 className="text-3xl font-orbitron font-bold mb-6 text-primary">
                    Ready to Discover?
                  </h2>
                  <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                    Click the button below to generate a random waifu with a dramatic reveal animation
                  </p>
                  <AnimatedButton
                    cyber
                    glow
                    className="px-12 py-5 text-xl font-bold"
                    onClick={handleGenerate}
                    disabled={isShuffling}
                    data-testid="generate-waifu-button"
                  >
                    <Shuffle className="mr-3 h-6 w-6" />
                    GENERATE WAIFU
                  </AnimatedButton>
                </motion.div>
              )}

              {isShuffling && (
                <motion.div
                  key="shuffling"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="space-y-8"
                >
                  <motion.div 
                    className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <RefreshCw className="h-24 w-24 text-white" />
                  </motion.div>
                  <h2 className="text-3xl font-orbitron font-bold text-primary animate-pulse">
                    Finding your perfect waifu...
                  </h2>
                  <div className="w-32 h-2 bg-muted/50 rounded-full mx-auto overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary to-accent"
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                </motion.div>
              )}

              {showResult && currentWaifu && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 50, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
                  className="space-y-8"
                >
                  <motion.div
                    className="inline-block px-6 py-2 bg-gradient-to-r from-primary to-accent rounded-full text-white font-orbitron font-bold mb-6 animate-glow-pulse"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    🎉 YOUR RANDOM WAIFU
                  </motion.div>

                  <div className="max-w-md mx-auto mb-6">
                    <motion.div 
                      className="aspect-[3/4] rounded-2xl overflow-hidden mb-6 neon-border"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                    >
                      <img
                        src={randomImage?.url || "/placeholder-waifu.jpg"}
                        alt={`${currentWaifu.name} from ${currentWaifu.series}`}
                        className="w-full h-full object-cover"
                        data-testid="random-waifu-image"
                      />
                    </motion.div>
                  </div>

                  <motion.h2 
                    className="text-4xl font-orbitron font-bold gradient-text mb-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                    data-testid="random-waifu-name"
                  >
                    {currentWaifu.name}
                  </motion.h2>

                  <motion.p 
                    className="text-xl text-muted-foreground mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    data-testid="random-waifu-series"
                  >
                    {currentWaifu.series}
                  </motion.p>

                  {currentWaifu.tags && currentWaifu.tags.length > 0 && (
                    <motion.div 
                      className="flex flex-wrap justify-center gap-2 mb-8"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.9 }}
                    >
                      {currentWaifu.tags.slice(0, 3).map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm"
                          data-testid={`random-waifu-tag-${index}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </motion.div>
                  )}

                  <motion.div 
                    className="grid grid-cols-3 gap-4 mb-8 max-w-lg mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.0 }}
                  >
                    <GlassCard className="p-4">
                      <div className="text-2xl font-bold gradient-text">
                        {((currentWaifu.rating || 0) / 100).toFixed(1)}
                      </div>
                      <div className="text-sm text-muted-foreground">Rating</div>
                    </GlassCard>
                    <GlassCard className="p-4">
                      <div className="text-2xl font-bold gradient-text">
                        {currentWaifu.age || "?"}
                      </div>
                      <div className="text-sm text-muted-foreground">Age</div>
                    </GlassCard>
                    <GlassCard className="p-4">
                      <div className="text-2xl font-bold gradient-text">
                        {currentWaifu.personality || "Mixed"}
                      </div>
                      <div className="text-sm text-muted-foreground">Type</div>
                    </GlassCard>
                  </motion.div>

                  <motion.div 
                    className="flex gap-4 justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.1 }}
                  >
                    <AnimatedButton
                      cyber
                      glow
                      onClick={handleGenerate}
                      disabled={isShuffling}
                      data-testid="shuffle-again-button"
                    >
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Shuffle Again
                    </AnimatedButton>
                    <AnimatedButton
                      variant="outline"
                      className="glass border-secondary text-secondary hover:bg-secondary/20"
                      onClick={addToFavorites}
                      data-testid="add-to-favorites-button"
                    >
                      <Heart className="mr-2 h-4 w-4" />
                      Add to Favorites
                    </AnimatedButton>
                    <Button
                      variant="outline"
                      className="glass border-accent text-accent hover:bg-accent/20"
                      onClick={viewDetails}
                      data-testid="view-details-button"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        </motion.div>

        {/* Recently Generated */}
        {recentWaifus.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <GlassCard className="p-8">
              <h3 className="text-2xl font-orbitron font-bold mb-6 text-primary">
                <RefreshCw className="inline mr-3 h-6 w-6" />
                Recently Generated
              </h3>
              <div className="flex justify-center gap-4 flex-wrap">
                {recentWaifus.map((waifu, index) => (
                  <motion.div
                    key={waifu.id}
                    className="w-20 h-20 rounded-lg overflow-hidden cursor-pointer hover-scale glass"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    data-testid={`recent-waifu-${index}`}
                  >
                    <img
                      src={waifu.imageUrl || "/placeholder-waifu.jpg"}
                      alt={waifu.name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}
      </div>
    </div>
  );
}
