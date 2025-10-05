import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Upload, X, Eye, CheckCircle, AlertCircle } from "lucide-react";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import GlassCard from "@/components/ui/glass-card";
import AnimatedButton from "@/components/ui/animated-button";
import { useSubmitWaifu } from "@/hooks/use-waifu-api";
import { useToast } from "@/hooks/use-toast";
import { insertWaifuSchema } from "@shared/schema";
import { z } from "zod";

const submitFormSchema = insertWaifuSchema.extend({
  imageFile: z.any().optional(),
  tagsInput: z.string().optional()
});

type SubmitFormData = z.infer<typeof submitFormSchema>;

const personalityTypes = [
  { value: "tsundere", label: "Tsundere" },
  { value: "kuudere", label: "Kuudere" },
  { value: "dandere", label: "Dandere" },
  { value: "yandere", label: "Yandere" },
  { value: "deredere", label: "Deredere" }
];

export default function SubmitPage() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const submitWaifu = useSubmitWaifu();
  const { toast } = useToast();

  const form = useForm<SubmitFormData>({
    resolver: zodResolver(submitFormSchema),
    defaultValues: {
      name: "",
      series: "",
      personality: "",
      description: "",
      imageUrl: "",
      age: undefined,
      hairColor: "",
      eyeColor: "",
      tags: [],
      tagsInput: ""
    }
  });

  const watchedValues = form.watch();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
      
      // In a real app, you'd upload to a service like Cloudinary
      // For now, we'll just set a placeholder URL
      form.setValue("imageUrl", "https://placeholder.image.url/" + file.name);
      form.setValue("imageFile", file);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    form.setValue("imageUrl", "");
    form.setValue("imageFile", undefined);
  };

  const onSubmit = async (data: SubmitFormData) => {
    setIsSubmitting(true);
    
    try {
      // Parse tags from comma-separated string
      const tags = data.tagsInput 
        ? data.tagsInput.split(',').map(tag => tag.trim()).filter(Boolean)
        : [];

      const submitData = {
        name: data.name,
        series: data.series,
        personality: data.personality,
        description: data.description,
        imageUrl: data.imageUrl,
        age: data.age,
        hairColor: data.hairColor,
        eyeColor: data.eyeColor,
        tags
      };

      await submitWaifu.mutateAsync(submitData);
      
      setSubmitSuccess(true);
      toast({
        title: "Submission Successful!",
        description: "Your waifu has been submitted for review and will be available soon."
      });
      
      // Reset form
      form.reset();
      setImagePreview(null);
      
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your waifu. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="container mx-auto px-6 max-w-2xl"
        >
          <GlassCard className="p-12 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center neon-glow"
            >
              <CheckCircle className="h-12 w-12 text-white" />
            </motion.div>
            <h1 className="text-4xl font-orbitron font-bold gradient-text mb-4">
              Submission Complete!
            </h1>
            <p className="text-muted-foreground text-lg mb-8">
              Thank you for contributing to our community! Your waifu submission is now under review and will be available in the gallery once approved.
            </p>
            <div className="flex gap-4 justify-center">
              <AnimatedButton
                cyber
                glow
                onClick={() => setSubmitSuccess(false)}
                data-testid="submit-another-button"
              >
                Submit Another
              </AnimatedButton>
              <AnimatedButton
                variant="outline"
                className="glass border-secondary text-secondary hover:bg-secondary/20"
                onClick={() => window.location.href = '/gallery'}
                data-testid="view-gallery-button"
              >
                View Gallery
              </AnimatedButton>
            </div>
          </GlassCard>
        </motion.div>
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
            <span className="gradient-text">SUBMIT WAIFU</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Contribute to our growing database
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Form Section */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <GlassCard className="p-8">
                <h2 className="text-2xl font-orbitron font-bold mb-6 text-primary">
                  <Upload className="inline mr-3 h-6 w-6" />
                  Character Details
                </h2>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {/* Character Name */}
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Character Name *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g., Sakura Haruno" 
                              className="form-cyber"
                              data-testid="character-name-input"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Anime Series */}
                    <FormField
                      control={form.control}
                      name="series"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Anime Series *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g., Naruto" 
                              className="form-cyber"
                              data-testid="anime-series-input"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Character Type and Age */}
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="personality"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Personality Type</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value || ""}>
                              <FormControl>
                                <SelectTrigger className="form-cyber" data-testid="personality-select">
                                  <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {personalityTypes.map((type) => (
                                  <SelectItem key={type.value} value={type.value}>
                                    {type.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="age"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Age</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                placeholder="18" 
                                className="form-cyber"
                                data-testid="age-input"
                                {...field} 
                                onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                                value={field.value || ""}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* Hair and Eye Color */}
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="hairColor"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Hair Color</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Pink" 
                                className="form-cyber"
                                data-testid="hair-color-input"
                                {...field}
                                value={field.value || ""}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="eyeColor"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Eye Color</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Blue" 
                                className="form-cyber"
                                data-testid="eye-color-input"
                                {...field}
                                value={field.value || ""}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* Image Upload */}
                    <FormField
                      control={form.control}
                      name="imageFile"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Character Image *</FormLabel>
                          <FormControl>
                            {!imagePreview ? (
                              <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={handleImageUpload}
                                  className="hidden"
                                  id="image-upload"
                                  data-testid="image-upload-input"
                                />
                                <label htmlFor="image-upload" className="cursor-pointer">
                                  <Upload className="h-12 w-12 text-primary mx-auto mb-4" />
                                  <p className="text-muted-foreground mb-2">
                                    Drag & drop or click to upload
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    PNG, JPG up to 5MB
                                  </p>
                                </label>
                              </div>
                            ) : (
                              <div className="relative rounded-lg overflow-hidden">
                                <img
                                  src={imagePreview}
                                  alt="Preview"
                                  className="w-full h-48 object-cover"
                                  data-testid="image-preview"
                                />
                                <Button
                                  type="button"
                                  variant="destructive"
                                  size="icon"
                                  className="absolute top-2 right-2"
                                  onClick={removeImage}
                                  data-testid="remove-image-button"
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                            )}
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Description */}
                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea 
                              rows={4} 
                              placeholder="Brief description of the character..." 
                              className="form-cyber resize-none"
                              data-testid="description-textarea"
                              {...field}
                              value={field.value || ""}
                            />
                          </FormControl>
                          <FormDescription>
                            Provide a brief description of the character's personality and background.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Tags */}
                    <FormField
                      control={form.control}
                      name="tagsInput"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tags</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="loyal, strong, determined (separated by commas)" 
                              className="form-cyber"
                              data-testid="tags-input"
                              {...field} 
                            />
                          </FormControl>
                          <FormDescription>
                            Add relevant tags separated by commas to help others find this character.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Submit Button */}
                    <AnimatedButton
                      type="submit"
                      cyber
                      glow
                      disabled={isSubmitting}
                      className="w-full text-lg font-bold"
                      data-testid="submit-waifu-button"
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="mr-2"
                          >
                            ⚡
                          </motion.div>
                          SUBMITTING...
                        </>
                      ) : (
                        <>
                          <Upload className="mr-2 h-5 w-5" />
                          SUBMIT CHARACTER
                        </>
                      )}
                    </AnimatedButton>
                  </form>
                </Form>
              </GlassCard>
            </motion.div>

            {/* Preview and Guidelines Section */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-8"
            >
              {/* Live Preview */}
              <GlassCard className="p-8">
                <h2 className="text-2xl font-orbitron font-bold mb-6 text-primary">
                  <Eye className="inline mr-3 h-6 w-6" />
                  Live Preview
                </h2>

                <div className="glass rounded-xl overflow-hidden card-cyber">
                  <div className="aspect-[3/4] bg-muted/30 flex items-center justify-center">
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        data-testid="preview-image"
                      />
                    ) : (
                      <div className="text-center">
                        <Upload className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">
                          Image preview will appear here
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 
                      className="font-orbitron text-xl font-bold text-primary mb-1"
                      data-testid="preview-name"
                    >
                      {watchedValues.name || "Character Name"}
                    </h3>
                    <p 
                      className="text-muted-foreground mb-4"
                      data-testid="preview-series"
                    >
                      {watchedValues.series || "Anime Series"}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Status:</span>
                        <span className="text-sm text-amber-400 font-medium">Pending Review</span>
                      </div>
                      {watchedValues.personality && (
                        <span className="px-3 py-1 bg-primary/20 text-primary text-xs rounded-full font-medium">
                          {watchedValues.personality}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </GlassCard>

              {/* Guidelines */}
              <GlassCard className="p-6">
                <h3 className="font-orbitron font-bold mb-4 flex items-center text-secondary">
                  <AlertCircle className="mr-2 h-5 w-5" />
                  Submission Guidelines
                </h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                    <span>Ensure character name and series are accurate</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                    <span>Use high-quality images (minimum 800x600px)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                    <span>Provide accurate character information</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                    <span>Add relevant tags for better discoverability</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                    <span>Submissions are reviewed within 24-48 hours</span>
                  </li>
                </ul>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
