import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Settings, Palette, Zap, Volume2, Monitor, Moon, Sun, Sparkles, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import GlassCard from "@/components/ui/glass-card";
import AnimatedButton from "@/components/ui/animated-button";
import { useToast } from "@/hooks/use-toast";

interface SettingsData {
  // Appearance
  colorScheme: 'default' | 'ocean' | 'sunset' | 'forest';
  particleEffects: boolean;
  animatedGradients: boolean;
  glowIntensity: number;
  darkMode: boolean;
  
  // Animations  
  animationSpeed: number;
  cardHoverEffects: boolean;
  pageTransitions: boolean;
  reducedMotion: boolean;
  
  // Audio
  soundEffects: boolean;
  backgroundMusic: boolean;
  volume: number;
  
  // Performance
  highQualityImages: boolean;
  autoLoadContent: boolean;
  dataUsage: 'low' | 'medium' | 'high';
}

const colorSchemes = [
  {
    id: 'default',
    name: 'Cyber Default',
    colors: ['from-purple-500 to-pink-500', 'from-cyan-500 to-blue-500'],
    description: 'Classic cyber aesthetic with purple and cyan'
  },
  {
    id: 'ocean',
    name: 'Ocean Depths',
    colors: ['from-blue-500 to-indigo-500', 'from-teal-500 to-green-500'],
    description: 'Cool blues and teals for a calming experience'
  },
  {
    id: 'sunset',
    name: 'Sunset Glow',
    colors: ['from-red-500 to-orange-500', 'from-yellow-500 to-amber-500'],
    description: 'Warm oranges and reds for vibrant energy'
  },
  {
    id: 'forest',
    name: 'Forest Night',
    colors: ['from-green-500 to-emerald-500', 'from-purple-500 to-violet-500'],
    description: 'Natural greens with mystical purples'
  }
];

const SETTINGS_KEY = 'waifu-universe-settings';

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsData>({
    colorScheme: 'default',
    particleEffects: true,
    animatedGradients: true,
    glowIntensity: 70,
    darkMode: true,
    animationSpeed: 50,
    cardHoverEffects: true,
    pageTransitions: true,
    reducedMotion: false,
    soundEffects: true,
    backgroundMusic: false,
    volume: 50,
    highQualityImages: true,
    autoLoadContent: true,
    dataUsage: 'high'
  });

  const [hasChanges, setHasChanges] = useState(false);
  const { toast } = useToast();

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem(SETTINGS_KEY);
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setSettings(prev => ({ ...prev, ...parsed }));
      } catch (error) {
        console.error('Failed to load settings:', error);
      }
    }
  }, []);

  const updateSetting = <K extends keyof SettingsData>(
    key: K, 
    value: SettingsData[K]
  ) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const saveSettings = () => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      setHasChanges(false);
      
      // Apply settings to document
      applySettings();
      
      toast({
        title: "Settings Saved!",
        description: "Your preferences have been applied successfully."
      });
    } catch (error) {
      toast({
        title: "Save Failed",
        description: "Could not save your settings. Please try again.",
        variant: "destructive"
      });
    }
  };

  const resetSettings = () => {
    const defaultSettings: SettingsData = {
      colorScheme: 'default',
      particleEffects: true,
      animatedGradients: true,
      glowIntensity: 70,
      darkMode: true,
      animationSpeed: 50,
      cardHoverEffects: true,
      pageTransitions: true,
      reducedMotion: false,
      soundEffects: true,
      backgroundMusic: false,
      volume: 50,
      highQualityImages: true,
      autoLoadContent: true,
      dataUsage: 'high'
    };
    
    setSettings(defaultSettings);
    setHasChanges(true);
    
    toast({
      title: "Settings Reset",
      description: "All settings have been reset to default values."
    });
  };

  const applySettings = () => {
    const root = document.documentElement;
    
    // Apply dark mode
    if (settings.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    
    // Apply glow intensity
    root.style.setProperty('--glow-intensity', `${settings.glowIntensity}%`);
    
    // Apply animation speed
    root.style.setProperty('--animation-speed', `${settings.animationSpeed / 50}s`);
    
    // Apply particle effects
    const particles = document.getElementById('particles');
    if (particles) {
      particles.style.display = settings.particleEffects ? 'block' : 'none';
    }
    
    // Apply reduced motion
    if (settings.reducedMotion) {
      root.style.setProperty('--animation-duration', '0.01ms');
      root.classList.add('reduce-motion');
    } else {
      root.style.removeProperty('--animation-duration');
      root.classList.remove('reduce-motion');
    }
  };

  // Apply settings on mount and when settings change
  useEffect(() => {
    applySettings();
  }, [settings]);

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
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 neon-glow">
            <Settings className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-orbitron font-bold mb-4">
            <span className="gradient-text">SETTINGS</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Customize your Waifu Universe experience
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GlassCard className="p-8">
              <Tabs defaultValue="appearance" className="w-full">
                <TabsList className="grid w-full grid-cols-4 glass p-2">
                  <TabsTrigger value="appearance" className="font-orbitron" data-testid="tab-appearance">
                    <Palette className="h-4 w-4 mr-2" />
                    Appearance
                  </TabsTrigger>
                  <TabsTrigger value="animations" className="font-orbitron" data-testid="tab-animations">
                    <Zap className="h-4 w-4 mr-2" />
                    Animations
                  </TabsTrigger>
                  <TabsTrigger value="audio" className="font-orbitron" data-testid="tab-audio">
                    <Volume2 className="h-4 w-4 mr-2" />
                    Audio
                  </TabsTrigger>
                  <TabsTrigger value="performance" className="font-orbitron" data-testid="tab-performance">
                    <Monitor className="h-4 w-4 mr-2" />
                    Performance
                  </TabsTrigger>
                </TabsList>

                {/* Appearance Settings */}
                <TabsContent value="appearance" className="space-y-8 mt-8">
                  {/* Theme Toggle */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-rajdhani font-bold text-primary">Theme</h3>
                    <div className="flex items-center justify-between p-4 glass rounded-lg">
                      <div className="flex items-center space-x-3">
                        {settings.darkMode ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                        <div>
                          <p className="font-medium">Dark Mode</p>
                          <p className="text-sm text-muted-foreground">
                            Switch between light and dark themes
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={settings.darkMode}
                        onCheckedChange={(checked) => updateSetting('darkMode', checked)}
                        data-testid="dark-mode-toggle"
                      />
                    </div>
                  </div>

                  {/* Color Schemes */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-rajdhani font-bold text-primary">Color Scheme</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {colorSchemes.map((scheme) => (
                        <motion.div
                          key={scheme.id}
                          className={`p-4 glass rounded-lg cursor-pointer border-2 transition-all ${
                            settings.colorScheme === scheme.id
                              ? 'border-primary bg-primary/10'
                              : 'border-transparent hover:border-primary/50'
                          }`}
                          onClick={() => updateSetting('colorScheme', scheme.id as any)}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          data-testid={`color-scheme-${scheme.id}`}
                        >
                          <div className="flex space-x-2 mb-3">
                            {scheme.colors.map((gradient, index) => (
                              <div
                                key={index}
                                className={`w-8 h-8 rounded-full bg-gradient-to-br ${gradient}`}
                              />
                            ))}
                          </div>
                          <h4 className="font-medium mb-1">{scheme.name}</h4>
                          <p className="text-sm text-muted-foreground">{scheme.description}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Visual Effects */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-rajdhani font-bold text-primary">Visual Effects</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 glass rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Sparkles className="h-5 w-5" />
                          <div>
                            <p className="font-medium">Particle Effects</p>
                            <p className="text-sm text-muted-foreground">
                              Animated particles in the background
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={settings.particleEffects}
                          onCheckedChange={(checked) => updateSetting('particleEffects', checked)}
                          data-testid="particle-effects-toggle"
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 glass rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-5 h-5 rounded bg-gradient-to-br from-primary to-accent" />
                          <div>
                            <p className="font-medium">Animated Gradients</p>
                            <p className="text-sm text-muted-foreground">
                              Moving gradient backgrounds
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={settings.animatedGradients}
                          onCheckedChange={(checked) => updateSetting('animatedGradients', checked)}
                          data-testid="animated-gradients-toggle"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Glow Intensity */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-rajdhani font-bold text-primary">Glow Intensity</h3>
                    <div className="p-4 glass rounded-lg">
                      <div className="space-y-4">
                        <Slider
                          value={[settings.glowIntensity]}
                          onValueChange={([value]) => updateSetting('glowIntensity', value)}
                          max={100}
                          min={0}
                          step={10}
                          className="w-full"
                          data-testid="glow-intensity-slider"
                        />
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>Subtle</span>
                          <span>{settings.glowIntensity}%</span>
                          <span>Intense</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* Animation Settings */}
                <TabsContent value="animations" className="space-y-8 mt-8">
                  <div className="space-y-4">
                    <h3 className="text-xl font-rajdhani font-bold text-primary">Animation Speed</h3>
                    <div className="p-4 glass rounded-lg">
                      <div className="space-y-4">
                        <Slider
                          value={[settings.animationSpeed]}
                          onValueChange={([value]) => updateSetting('animationSpeed', value)}
                          max={100}
                          min={10}
                          step={10}
                          className="w-full"
                          data-testid="animation-speed-slider"
                        />
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>Slow</span>
                          <span>{settings.animationSpeed}%</span>
                          <span>Fast</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-rajdhani font-bold text-primary">Animation Options</h3>
                    
                    <div className="flex items-center justify-between p-4 glass rounded-lg">
                      <div>
                        <p className="font-medium">Card Hover Effects</p>
                        <p className="text-sm text-muted-foreground">
                          Scale and glow effects on card hover
                        </p>
                      </div>
                      <Switch
                        checked={settings.cardHoverEffects}
                        onCheckedChange={(checked) => updateSetting('cardHoverEffects', checked)}
                        data-testid="card-hover-effects-toggle"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 glass rounded-lg">
                      <div>
                        <p className="font-medium">Page Transitions</p>
                        <p className="text-sm text-muted-foreground">
                          Smooth transitions between pages
                        </p>
                      </div>
                      <Switch
                        checked={settings.pageTransitions}
                        onCheckedChange={(checked) => updateSetting('pageTransitions', checked)}
                        data-testid="page-transitions-toggle"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 glass rounded-lg">
                      <div>
                        <p className="font-medium">Reduced Motion</p>
                        <p className="text-sm text-muted-foreground">
                          Minimize animations for better accessibility
                        </p>
                      </div>
                      <Switch
                        checked={settings.reducedMotion}
                        onCheckedChange={(checked) => updateSetting('reducedMotion', checked)}
                        data-testid="reduced-motion-toggle"
                      />
                    </div>
                  </div>
                </TabsContent>

                {/* Audio Settings */}
                <TabsContent value="audio" className="space-y-8 mt-8">
                  <div className="space-y-3">
                    <h3 className="text-xl font-rajdhani font-bold text-primary">Audio Options</h3>
                    
                    <div className="flex items-center justify-between p-4 glass rounded-lg">
                      <div>
                        <p className="font-medium">Sound Effects</p>
                        <p className="text-sm text-muted-foreground">
                          Button clicks and interaction sounds
                        </p>
                      </div>
                      <Switch
                        checked={settings.soundEffects}
                        onCheckedChange={(checked) => updateSetting('soundEffects', checked)}
                        data-testid="sound-effects-toggle"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 glass rounded-lg">
                      <div>
                        <p className="font-medium">Background Music</p>
                        <p className="text-sm text-muted-foreground">
                          Ambient cyber music while browsing
                        </p>
                      </div>
                      <Switch
                        checked={settings.backgroundMusic}
                        onCheckedChange={(checked) => updateSetting('backgroundMusic', checked)}
                        data-testid="background-music-toggle"
                      />
                    </div>
                  </div>

                  {(settings.soundEffects || settings.backgroundMusic) && (
                    <div className="space-y-4">
                      <h3 className="text-xl font-rajdhani font-bold text-primary">Volume</h3>
                      <div className="p-4 glass rounded-lg">
                        <div className="space-y-4">
                          <Slider
                            value={[settings.volume]}
                            onValueChange={([value]) => updateSetting('volume', value)}
                            max={100}
                            min={0}
                            step={5}
                            className="w-full"
                            data-testid="volume-slider"
                          />
                          <div className="flex justify-between text-sm text-muted-foreground">
                            <span>Muted</span>
                            <span>{settings.volume}%</span>
                            <span>Max</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </TabsContent>

                {/* Performance Settings */}
                <TabsContent value="performance" className="space-y-8 mt-8">
                  <div className="space-y-3">
                    <h3 className="text-xl font-rajdhani font-bold text-primary">Image Quality</h3>
                    
                    <div className="flex items-center justify-between p-4 glass rounded-lg">
                      <div>
                        <p className="font-medium">High Quality Images</p>
                        <p className="text-sm text-muted-foreground">
                          Load full resolution waifu images
                        </p>
                      </div>
                      <Switch
                        checked={settings.highQualityImages}
                        onCheckedChange={(checked) => updateSetting('highQualityImages', checked)}
                        data-testid="high-quality-images-toggle"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 glass rounded-lg">
                      <div>
                        <p className="font-medium">Auto-load Content</p>
                        <p className="text-sm text-muted-foreground">
                          Automatically load more content as you scroll
                        </p>
                      </div>
                      <Switch
                        checked={settings.autoLoadContent}
                        onCheckedChange={(checked) => updateSetting('autoLoadContent', checked)}
                        data-testid="auto-load-content-toggle"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-rajdhani font-bold text-primary">Data Usage</h3>
                    <div className="p-4 glass rounded-lg">
                      <Select 
                        value={settings.dataUsage} 
                        onValueChange={(value: any) => updateSetting('dataUsage', value)}
                      >
                        <SelectTrigger className="form-cyber" data-testid="data-usage-select">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low (Slower loading, less data)</SelectItem>
                          <SelectItem value="medium">Medium (Balanced performance)</SelectItem>
                          <SelectItem value="high">High (Best experience, more data)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </GlassCard>
          </motion.div>

          {/* Action Buttons */}
          <motion.div 
            className="flex gap-4 mt-8 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <AnimatedButton
              cyber
              glow
              onClick={saveSettings}
              disabled={!hasChanges}
              className={`px-8 py-4 text-lg font-bold ${!hasChanges ? 'opacity-50 cursor-not-allowed' : ''}`}
              data-testid="save-settings-button"
            >
              <Settings className="mr-2 h-5 w-5" />
              Save Changes
              {hasChanges && <span className="ml-2 w-2 h-2 bg-accent rounded-full animate-pulse" />}
            </AnimatedButton>

            <AnimatedButton
              variant="outline"
              className="glass border-secondary text-secondary hover:bg-secondary/20 px-8 py-4 text-lg font-bold"
              onClick={resetSettings}
              data-testid="reset-settings-button"
            >
              <RefreshCw className="mr-2 h-5 w-5" />
              Reset to Default
            </AnimatedButton>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
