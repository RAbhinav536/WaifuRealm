import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Heart, 
  BookOpen, 
  Brain, 
  Shuffle, 
  Upload, 
  Newspaper,
  Sparkles,
  Users,
  TrendingUp,
  Star
} from "lucide-react";
import GlitchText from "@/components/ui/glitch-text";
import AnimatedButton from "@/components/ui/animated-button";
import GlassCard from "@/components/ui/glass-card";

const features = [
  {
    icon: Heart,
    title: "Interactive Gallery",
    description: "Browse through our extensive collection with advanced filters, smooth animations, and stunning hover effects",
    gradient: "from-primary to-accent"
  },
  {
    icon: BookOpen,
    title: "Comprehensive Wiki",
    description: "Access detailed profiles, character backgrounds, and series information with powerful search capabilities",
    gradient: "from-secondary to-primary"
  },
  {
    icon: Brain,
    title: "Personality Quiz",
    description: "Discover your perfect waifu match through our advanced personality-based quiz system with shareable results",
    gradient: "from-accent to-secondary"
  },
  {
    icon: Shuffle,
    title: "Random Generator",
    description: "Experience dramatic reveal animations with our random waifu generator featuring stunning visual effects",
    gradient: "from-primary to-secondary"
  },
  {
    icon: Upload,
    title: "User Submissions",
    description: "Contribute to our community with interactive forms, real-time preview, and animated feedback",
    gradient: "from-secondary to-accent"
  },
  {
    icon: Newspaper,
    title: "Latest News",
    description: "Stay updated with the latest anime news, releases, and community highlights in our dynamic feed",
    gradient: "from-accent to-primary"
  }
];

const stats = [
  { icon: Heart, label: "Waifus", value: "10,000+", color: "text-primary" },
  { icon: Users, label: "Users", value: "50,000+", color: "text-secondary" },
  { icon: TrendingUp, label: "Anime Series", value: "500+", color: "text-accent" }
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20" />
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/30 rounded-full blur-xl animate-float" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-secondary/30 rounded-full blur-xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-accent/30 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }} />

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center animate-fade-in">
            {/* Title */}
            <motion.h1 
              className="text-6xl md:text-8xl font-orbitron font-black mb-6"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <GlitchText className="gradient-text">WAIFU UNIVERSE</GlitchText>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Discover, explore, and connect with your favorite anime characters in a cyber-enhanced digital realm
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link href="/gallery">
                <AnimatedButton 
                  cyber 
                  glow 
                  className="px-8 py-4 text-lg font-bold"
                  data-testid="explore-gallery-button"
                >
                  <Sparkles className="mr-2 h-5 w-5" />
                  Explore Gallery
                </AnimatedButton>
              </Link>

              <Link href="/quiz">
                <AnimatedButton 
                  variant="outline" 
                  className="px-8 py-4 text-lg font-bold glass border-2 border-secondary hover:bg-secondary/20"
                  data-testid="take-quiz-button"
                >
                  <Star className="mr-2 h-5 w-5 text-secondary" />
                  Take Waifu Quiz
                </AnimatedButton>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div 
              className="grid grid-cols-3 gap-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              {stats.map((stat, index) => (
                <GlassCard key={stat.label} className="p-6 hover-scale">
                  <stat.icon className={`h-8 w-8 ${stat.color} mx-auto mb-2`} />
                  <div className={`text-4xl font-bold ${stat.color} mb-2`}>
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground text-sm">
                    {stat.label}
                  </div>
                </GlassCard>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-orbitron font-bold mb-4">
              <span className="gradient-text">EXPLORE FEATURES</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Dive into a world of interactive experiences designed for true anime enthusiasts
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard className="p-8 h-full">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6`}>
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-orbitron font-bold mb-4 text-primary">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-orbitron font-bold mb-6">
              <span className="gradient-text">JOIN THE COMMUNITY</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Connect with thousands of anime fans and discover your perfect waifu today
            </p>
            <Link href="/gallery">
              <AnimatedButton 
                cyber
                glow
                className="px-10 py-5 text-xl font-bold"
                data-testid="start-exploring-button"
              >
                <Star className="mr-3 h-6 w-6" />
                START EXPLORING NOW
              </AnimatedButton>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
