import { useState, useMemo } from "react";
import WaifuCard from "./waifu-card";
import { useWaifus, useRandomWaifuPic } from "@/hooks/use-waifu-api";
import type { Waifu } from "@shared/schema";
import type { FilterOptions } from "@/types/waifu";

interface WaifuGridProps {
  filters?: FilterOptions;
  onWaifuView?: (waifu: Waifu) => void;
  onWaifuFavorite?: (waifu: Waifu) => void;
  className?: string;
}

export default function WaifuGrid({ 
  filters, 
  onWaifuView, 
  onWaifuFavorite,
  className 
}: WaifuGridProps) {
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const { data: waifus = [], isLoading, error } = useWaifus(filters);
  
  // Get random images from waifu.pics for each waifu
  const { data: randomImage } = useRandomWaifuPic();

  const handleFavorite = (waifu: Waifu) => {
    setFavoriteIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(waifu.id)) {
        newSet.delete(waifu.id);
      } else {
        newSet.add(waifu.id);
      }
      return newSet;
    });
    onWaifuFavorite?.(waifu);
  };

  // Memoize waifu cards to prevent unnecessary re-renders
  const waifuCards = useMemo(() => {
    return waifus.map((waifu, index) => (
      <div 
        key={waifu.id}
        className="animate-card-reveal"
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        <WaifuCard
          waifu={waifu}
          imageUrl={randomImage?.url} // Use random image from waifu.pics
          onView={onWaifuView}
          onFavorite={handleFavorite}
          isFavorited={favoriteIds.has(waifu.id)}
        />
      </div>
    ));
  }, [waifus, randomImage, favoriteIds, onWaifuView, onWaifuFavorite]);

  if (isLoading) {
    return (
      <div 
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ${className}`}
        data-testid="waifu-grid-loading"
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="glass rounded-xl overflow-hidden animate-pulse">
            <div className="aspect-[3/4] bg-muted/50" />
            <div className="p-4 space-y-2">
              <div className="h-6 bg-muted/50 rounded" />
              <div className="h-4 bg-muted/30 rounded w-2/3" />
              <div className="flex justify-between items-center">
                <div className="h-4 bg-muted/30 rounded w-16" />
                <div className="h-6 bg-muted/30 rounded w-20" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div 
        className="text-center py-12 text-muted-foreground"
        data-testid="waifu-grid-error"
      >
        <p>Failed to load waifus. Please try again later.</p>
      </div>
    );
  }

  if (waifus.length === 0) {
    return (
      <div 
        className="text-center py-12 text-muted-foreground"
        data-testid="waifu-grid-empty"
      >
        <p>No waifus found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div 
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ${className}`}
      data-testid="waifu-grid"
    >
      {waifuCards}
    </div>
  );
}
