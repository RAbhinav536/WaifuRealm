import { useState } from "react";
import { motion } from "framer-motion";
import { useParams } from "wouter";
import { Eye, Clock, TrendingUp, Flame, Newspaper, Users, Calendar, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import GlassCard from "@/components/ui/glass-card";
import AnimatedButton from "@/components/ui/animated-button";
import { useNews, useNewsItem } from "@/hooks/use-waifu-api";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";

const categoryFilters = [
  { value: "", label: "All News", icon: Newspaper },
  { value: "announcements", label: "Releases", icon: TrendingUp },
  { value: "community", label: "Community", icon: Users },
  { value: "events", label: "Events", icon: Calendar }
];

const mockNewsletterStats = {
  subscribers: "25,000+",
  weeklyReads: "10,000+",
  topicsCovered: "150+"
};

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("");
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  
  const params = useParams();
  const newsId = params.id;
  
  // If we have an ID, fetch that specific news item
  const { data: newsItem, isLoading: newsLoading } = useNewsItem(newsId);
  const { data: allNews = [], isLoading } = useNews({ 
    category: activeCategory || undefined,
    featured: activeCategory === "featured" 
  });
  
  const { toast } = useToast();

  // Filter featured vs regular news
  const featuredNews = allNews.filter(item => item.featured === 1);
  const regularNews = allNews.filter(item => item.featured !== 1);
  const displayNews = featuredNews.length > 0 ? [featuredNews[0], ...regularNews] : regularNews;

  const handleNewsletterSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubscribed(true);
    toast({
      title: "Successfully subscribed!",
      description: "You'll receive our weekly newsletter with the latest anime news."
    });
    setEmail("");
  };

  const shareNews = async (newsItem: any) => {
    const text = `Check out this anime news: ${newsItem.title}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: newsItem.title,
          text: text,
          url: window.location.href
        });
      } catch (err) {
        navigator.clipboard?.writeText(`${text} - ${window.location.origin}/news/${newsItem.id}`);
        toast({
          title: "Link copied!",
          description: "Share this news with your friends!"
        });
      }
    } else {
      navigator.clipboard?.writeText(`${text} - ${window.location.origin}/news/${newsItem.id}`);
      toast({
        title: "Link copied!",
        description: "Share this news with your friends!"
      });
    }
  };

  // If viewing a specific news item
  if (newsId && newsItem) {
    return (
      <div className="min-h-screen pt-20">
        <div className="container mx-auto px-6 py-12 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="overflow-hidden">
              {newsItem.imageUrl && (
                <div className="aspect-video overflow-hidden">
                  <img
                    src={newsItem.imageUrl}
                    alt={newsItem.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  {newsItem.featured === 1 && (
                    <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-medium">
                      FEATURED
                    </span>
                  )}
                  <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-medium">
                    {newsItem.category.toUpperCase()}
                  </span>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-1" />
                    {formatDistanceToNow(new Date(newsItem.publishedAt))} ago
                  </div>
                </div>

                <h1 className="text-4xl font-orbitron font-bold mb-4 gradient-text">
                  {newsItem.title}
                </h1>

                {newsItem.summary && (
                  <p className="text-xl text-muted-foreground mb-6">
                    {newsItem.summary}
                  </p>
                )}

                <div className="prose prose-invert max-w-none mb-8">
                  <p className="text-foreground leading-relaxed">
                    {newsItem.content}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      <span>{newsItem.views?.toLocaleString()} views</span>
                    </div>
                  </div>

                  <AnimatedButton
                    variant="outline"
                    className="glass border-secondary text-secondary hover:bg-secondary/20"
                    onClick={() => shareNews(newsItem)}
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </AnimatedButton>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    );
  }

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
            <span className="gradient-text">ANIME NEWS</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Stay updated with the latest anime releases and community highlights
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <GlassCard className="p-2 mb-8">
            <div className="flex flex-wrap gap-2">
              {categoryFilters.map(({ value, label, icon: Icon }) => (
                <Button
                  key={value}
                  variant={activeCategory === value ? "default" : "ghost"}
                  className={
                    activeCategory === value
                      ? "btn-cyber font-orbitron font-bold"
                      : "font-orbitron font-bold hover:bg-primary/20"
                  }
                  onClick={() => setActiveCategory(value)}
                  data-testid={`category-${value || 'all'}`}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {label}
                </Button>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* News Content */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <GlassCard key={i} className="p-6 animate-pulse">
                <div className="aspect-video bg-muted/50 rounded-lg mb-4" />
                <div className="h-4 bg-muted/50 rounded mb-2" />
                <div className="h-4 bg-muted/30 rounded w-2/3 mb-4" />
                <div className="flex justify-between">
                  <div className="h-3 bg-muted/30 rounded w-20" />
                  <div className="h-3 bg-muted/30 rounded w-16" />
                </div>
              </GlassCard>
            ))}
          </div>
        ) : displayNews.length > 0 ? (
          <>
            {/* Featured Article */}
            {featuredNews.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mb-8"
              >
                <GlassCard className="overflow-hidden hover-scale">
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="aspect-video md:aspect-auto">
                      <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <Newspaper className="h-24 w-24 text-primary/50" />
                      </div>
                    </div>
                    
                    <div className="p-8 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-bold">
                          FEATURED
                        </span>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="h-4 w-4 mr-1" />
                          {formatDistanceToNow(new Date(featuredNews[0].publishedAt))} ago
                        </div>
                      </div>
                      
                      <h2 className="text-3xl font-rajdhani font-bold mb-4 gradient-text">
                        {featuredNews[0].title}
                      </h2>
                      
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {featuredNews[0].summary || featuredNews[0].content.substring(0, 200) + "..."}
                      </p>
                      
                      <AnimatedButton
                        cyber
                        glow
                        className="self-start"
                        onClick={() => window.location.href = `/news/${featuredNews[0].id}`}
                        data-testid={`read-news-${featuredNews[0].id}`}
                      >
                        Read Full Article
                        <span className="ml-2">→</span>
                      </AnimatedButton>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            )}

            {/* News Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
            >
              {regularNews.slice(0, 6).map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <GlassCard className="overflow-hidden hover-scale cursor-pointer h-full">
                    <div 
                      className="aspect-video bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center"
                      onClick={() => window.location.href = `/news/${item.id}`}
                    >
                      <Newspaper className="h-12 w-12 text-primary/50" />
                    </div>
                    
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2 py-1 bg-primary/20 text-primary rounded text-xs font-medium uppercase">
                          {item.category}
                        </span>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Clock className="h-3 w-3 mr-1" />
                          {formatDistanceToNow(new Date(item.publishedAt))} ago
                        </div>
                      </div>
                      
                      <h3 
                        className="text-lg font-rajdhani font-bold mb-2 cursor-pointer hover:text-primary transition-colors"
                        onClick={() => window.location.href = `/news/${item.id}`}
                        data-testid={`news-title-${item.id}`}
                      >
                        {item.title}
                      </h3>
                      
                      <p className="text-sm text-muted-foreground mb-4 flex-1">
                        {item.summary || item.content.substring(0, 100) + "..."}
                      </p>
                      
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Eye className="h-3 w-3" />
                          <span>{(item.views || 0).toLocaleString()} views</span>
                        </div>
                        <button
                          onClick={() => window.location.href = `/news/${item.id}`}
                          className="text-primary font-medium hover:underline"
                          data-testid={`read-more-${item.id}`}
                        >
                          Read More →
                        </button>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <GlassCard className="p-8 max-w-2xl mx-auto">
              <Newspaper className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-orbitron font-bold mb-2">No News Found</h3>
              <p className="text-muted-foreground">
                {activeCategory ? 
                  `No news articles found in the ${categoryFilters.find(c => c.value === activeCategory)?.label} category.` :
                  "No news articles available at the moment. Check back later!"
                }
              </p>
            </GlassCard>
          </motion.div>
        )}

        {/* Newsletter Subscription */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <GlassCard className="p-8 text-center">
            <h3 className="text-3xl font-orbitron font-bold mb-4 gradient-text">
              Stay Updated
            </h3>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Subscribe to our newsletter and never miss the latest anime news, waifu releases, and community updates.
            </p>

            {/* Newsletter Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold gradient-text">
                  {mockNewsletterStats.subscribers}
                </div>
                <div className="text-sm text-muted-foreground">Subscribers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold gradient-text">
                  {mockNewsletterStats.weeklyReads}
                </div>
                <div className="text-sm text-muted-foreground">Weekly Reads</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold gradient-text">
                  {mockNewsletterStats.topicsCovered}
                </div>
                <div className="text-sm text-muted-foreground">Topics</div>
              </div>
            </div>
            
            {isSubscribed ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="max-w-lg mx-auto"
              >
                <div className="p-6 glass rounded-xl border border-primary/50">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      ✓
                    </motion.div>
                  </div>
                  <h4 className="font-bold text-primary mb-2">Successfully Subscribed!</h4>
                  <p className="text-sm text-muted-foreground">
                    Welcome to the community! You'll receive our weekly digest every Sunday.
                  </p>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleNewsletterSignup} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                <Input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="form-cyber flex-1"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  data-testid="newsletter-email-input"
                />
                <AnimatedButton
                  type="submit" 
                  cyber
                  glow
                  className="whitespace-nowrap"
                  data-testid="newsletter-subscribe-button"
                >
                  <Newspaper className="mr-2 h-4 w-4" />
                  Subscribe
                </AnimatedButton>
              </form>
            )}
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
