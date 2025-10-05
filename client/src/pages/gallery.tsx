import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import GlassCard from "@/components/ui/glass-card";
import AnimatedButton from "@/components/ui/animated-button";
import WaifuGrid from "@/components/waifu/waifu-grid";
import type { FilterOptions } from "@/types/waifu";
import type { Waifu } from "@shared/schema";

const personalityTypes = [
  { value: "", label: "All Types" },
  { value: "tsundere", label: "Tsundere" },
  { value: "kuudere", label: "Kuudere" },
  { value: "dandere", label: "Dandere" },
  { value: "yandere", label: "Yandere" },
  { value: "deredere", label: "Deredere" }
];

const sortOptions = [
  { value: "popular", label: "Most Popular" },
  { value: "recent", label: "Recently Added" },
  { value: "name", label: "Name (A-Z)" },
  { value: "rating", label: "Highest Rated" }
];

const categories = [
  { value: "", label: "All", active: true },
  { value: "popular", label: "Popular" },
  { value: "trending", label: "Trending" },
  { value: "new", label: "New Additions" },
  { value: "classics", label: "Classics" }
];

export default function GalleryPage() {
  const [filters, setFilters] = useState<FilterOptions>({});
  const [activeCategory, setActiveCategory] = useState("");

  const updateFilters = (newFilters: Partial<FilterOptions>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handleWaifuView = (waifu: Waifu) => {
    // TODO: Implement waifu detail modal or navigation
    console.log("Viewing waifu:", waifu);
  };

  const handleWaifuFavorite = (waifu: Waifu) => {
    // TODO: Implement favorite functionality
    console.log("Toggling favorite for waifu:", waifu);
  };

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
            <span className="gradient-text">WAIFU GALLERY</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Browse our collection of iconic anime waifus
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <GlassCard className="p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Search */}
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search waifus..."
                    className="form-cyber pl-12"
                    value={filters.search || ""}
                    onChange={(e) => updateFilters({ search: e.target.value })}
                    data-testid="search-input"
                  />
                </div>
              </div>

              {/* Series Filter */}
              <Input
                placeholder="Filter by series..."
                className="form-cyber"
                value={filters.series || ""}
                onChange={(e) => updateFilters({ series: e.target.value })}
                data-testid="series-filter"
              />

              {/* Personality Filter */}
              <Select 
                value={filters.personality || ""} 
                onValueChange={(value) => updateFilters({ personality: value })}
              >
                <SelectTrigger className="form-cyber" data-testid="personality-filter">
                  <SelectValue placeholder="Personality Type" />
                </SelectTrigger>
                <SelectContent>
                  {personalityTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Category Tags */}
            <div className="flex flex-wrap gap-3 mt-6">
              {categories.map((category) => (
                <Button
                  key={category.value}
                  variant={activeCategory === category.value ? "default" : "outline"}
                  size="sm"
                  className={
                    activeCategory === category.value
                      ? "btn-cyber"
                      : "glass border-primary/50 text-primary hover:bg-primary/20"
                  }
                  onClick={() => setActiveCategory(category.value)}
                  data-testid={`category-${category.value || 'all'}`}
                >
                  {category.label}
                </Button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center justify-between mt-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Filter className="h-4 w-4" />
                <span>Sort by:</span>
              </div>
              <Select 
                value={filters.sortBy || "popular"} 
                onValueChange={(value: any) => updateFilters({ sortBy: value })}
              >
                <SelectTrigger className="w-48 form-cyber" data-testid="sort-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </GlassCard>
        </motion.div>

        {/* Waifu Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <WaifuGrid
            filters={filters}
            onWaifuView={handleWaifuView}
            onWaifuFavorite={handleWaifuFavorite}
            data-testid="waifu-gallery-grid"
          />
        </motion.div>

        {/* Load More */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <AnimatedButton
            variant="outline"
            className="glass border-primary text-primary hover:bg-primary/20"
            data-testid="load-more-button"
          >
            <ChevronDown className="mr-2 h-4 w-4" />
            Load More Waifus
          </AnimatedButton>
        </motion.div>
      </div>
    </div>
  );
}
