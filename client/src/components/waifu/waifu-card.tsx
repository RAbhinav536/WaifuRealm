import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Star, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import GlassCard from "@/components/ui/glass-card";
import AnimatedButton from "@/components/ui/animated-button";
import type { Waifu } from "@shared/schema";

interface WaifuCardProps {
  waifu: Waifu;
  imageUrl?: string;
  onView?: (waifu: Waifu) => void;
  onFavorite?: (waifu: Waifu) => void;
  isFavorited?: boolean;
  className?: string;
}

export default function WaifuCard({ 
  waifu, 
  imageUrl,
  onView, 
  onFavorite,
  isFavorited = false,
  className 
}: WaifuCardProps) {
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  const displayImage = imageUrl || waifu.imageUrl || '/placeholder-waifu.jpg';
  const rating = ((waifu.rating || 0) / 100).toFixed(1);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      className={cn("group", className)}
    >
      <GlassCard className="overflow-hidden" animate={false}>
        <div className="relative overflow-hidden aspect-[3/4]">
          {/* Image */}
          <img
            src={displayImage}
            alt={`${waifu.name} from ${waifu.series}`}
            className={cn(
              "w-full h-full object-cover transition-transform duration-500 group-hover:scale-110",
              isImageLoading && "bg-muted animate-pulse"
            )}
            onLoad={() => setIsImageLoading(false)}
            onError={() => {
              setImageError(true);
              setIsImageLoading(false);
            }}
            data-testid={`waifu-image-${waifu.id}`}
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Favorite Button */}
          <AnimatedButton
            size="icon"
            variant="ghost"
            className="absolute top-3 right-3 w-10 h-10 bg-black/50 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-accent/80"
            onClick={(e) => {
              e.stopPropagation();
              onFavorite?.(waifu);
            }}
            data-testid={`favorite-button-${waifu.id}`}
          >
            <Heart 
              className={cn(
                "h-4 w-4 transition-colors",
                isFavorited ? "fill-accent text-accent" : "text-white"
              )} 
            />
          </AnimatedButton>

          {/* View Button */}
          <AnimatedButton
            size="icon" 
            variant="ghost"
            className="absolute top-3 left-3 w-10 h-10 bg-black/50 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={(e) => {
              e.stopPropagation();
              onView?.(waifu);
            }}
            data-testid={`view-button-${waifu.id}`}
          >
            <Eye className="h-4 w-4" />
          </AnimatedButton>
        </div>

        {/* Card Content */}
        <div className="p-4">
          <h3 
            className="text-xl font-rajdhani font-bold mb-2 text-primary truncate"
            data-testid={`waifu-name-${waifu.id}`}
          >
            {waifu.name}
          </h3>
          
          <p 
            className="text-sm text-muted-foreground mb-3 truncate"
            data-testid={`waifu-series-${waifu.id}`}
          >
            {waifu.series}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 text-accent fill-accent" />
              <span className="text-sm font-medium" data-testid={`waifu-rating-${waifu.id}`}>
                {rating}
              </span>
            </div>
            
            {waifu.personality && (
              <span 
                className={cn(
                  "px-3 py-1 text-xs rounded-full font-medium",
                  {
                    'bg-primary/20 text-primary': waifu.personality === 'Tsundere',
                    'bg-secondary/20 text-secondary': waifu.personality === 'Kuudere',
                    'bg-accent/20 text-accent': waifu.personality === 'Yandere',
                    'bg-muted/50 text-muted-foreground': waifu.personality === 'Dandere',
                  }
                )}
                data-testid={`waifu-personality-${waifu.id}`}
              >
                {waifu.personality}
              </span>
            )}
          </div>

          {/* Tags */}
          {waifu.tags && waifu.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3">
              {waifu.tags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 text-xs bg-muted/30 text-muted-foreground rounded-full"
                  data-testid={`waifu-tag-${waifu.id}-${index}`}
                >
                  {tag}
                </span>
              ))}
              {waifu.tags.length > 3 && (
                <span className="px-2 py-1 text-xs bg-muted/30 text-muted-foreground rounded-full">
                  +{waifu.tags.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </GlassCard>
    </motion.div>
  );
}
