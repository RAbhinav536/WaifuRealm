import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Brain, Share2, RefreshCw, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import GlassCard from "@/components/ui/glass-card";
import AnimatedButton from "@/components/ui/animated-button";
import { useSubmitQuizResult, useRandomWaifuPic } from "@/hooks/use-waifu-api";
import { useToast } from "@/hooks/use-toast";
import type { QuizQuestion, QuizAnswer, QuizMatch } from "@/types/waifu";

const quizQuestions: QuizQuestion[] = [
  {
    id: "1",
    question: "What type of personality attracts you most?",
    answers: [
      { id: "a", text: "Sweet & Caring", value: "dandere" },
      { id: "b", text: "Strong & Independent", value: "kuudere" },
      { id: "c", text: "Cheerful & Energetic", value: "deredere" },
      { id: "d", text: "Mysterious & Reserved", value: "tsundere" }
    ]
  },
  {
    id: "2",
    question: "What's your ideal way to spend a weekend?",
    answers: [
      { id: "a", text: "Reading manga or watching anime at home", value: "dandere" },
      { id: "b", text: "Hanging out with a small group of close friends", value: "kuudere" },
      { id: "c", text: "Outdoor adventures and exploring new places", value: "deredere" },
      { id: "d", text: "Working on creative projects or hobbies", value: "tsundere" }
    ]
  },
  {
    id: "3", 
    question: "How do you handle difficult situations?",
    answers: [
      { id: "a", text: "Stay calm and think through solutions carefully", value: "kuudere" },
      { id: "b", text: "Ask friends and family for support", value: "dandere" },
      { id: "c", text: "Face them head-on with determination", value: "tsundere" },
      { id: "d", text: "Stay optimistic and look for the bright side", value: "deredere" }
    ]
  },
  {
    id: "4",
    question: "What quality do you value most in relationships?",
    answers: [
      { id: "a", text: "Loyalty and devotion", value: "dandere" },
      { id: "b", text: "Intelligence and depth", value: "kuudere" },
      { id: "c", text: "Honesty and directness", value: "tsundere" },
      { id: "d", text: "Joy and positivity", value: "deredere" }
    ]
  },
  {
    id: "5",
    question: "Which environment appeals to you most?",
    answers: [
      { id: "a", text: "A quiet library or bookstore", value: "dandere" },
      { id: "b", text: "A sophisticated art gallery", value: "kuudere" },
      { id: "c", text: "A bustling city street", value: "tsundere" },
      { id: "d", text: "A sunny park or garden", value: "deredere" }
    ]
  },
  {
    id: "6",
    question: "How do you prefer to express affection?",
    answers: [
      { id: "a", text: "Through small, thoughtful gestures", value: "dandere" },
      { id: "b", text: "Through actions rather than words", value: "kuudere" },
      { id: "c", text: "Through playful teasing and banter", value: "tsundere" },
      { id: "d", text: "Through open displays of affection", value: "deredere" }
    ]
  },
  {
    id: "7",
    question: "What's your approach to new challenges?",
    answers: [
      { id: "a", text: "Take time to prepare and plan carefully", value: "dandere" },
      { id: "b", text: "Analyze the situation objectively first", value: "kuudere" },
      { id: "c", text: "Jump in and figure it out as I go", value: "tsundere" },
      { id: "d", text: "Approach with enthusiasm and confidence", value: "deredere" }
    ]
  },
  {
    id: "8",
    question: "Which trait describes you best?",
    answers: [
      { id: "a", text: "Gentle and compassionate", value: "dandere" },
      { id: "b", text: "Logical and composed", value: "kuudere" },
      { id: "c", text: "Passionate and determined", value: "tsundere" },
      { id: "d", text: "Cheerful and outgoing", value: "deredere" }
    ]
  },
  {
    id: "9",
    question: "How do you handle compliments?",
    answers: [
      { id: "a", text: "Get shy and modest", value: "dandere" },
      { id: "b", text: "Accept them gracefully", value: "kuudere" },
      { id: "c", text: "Deflect with humor or denial", value: "tsundere" },
      { id: "d", text: "Feel happy and thank them warmly", value: "deredere" }
    ]
  },
  {
    id: "10",
    question: "What's your ideal relationship dynamic?",
    answers: [
      { id: "a", text: "Quiet, deep emotional connection", value: "dandere" },
      { id: "b", text: "Mutual respect and understanding", value: "kuudere" },
      { id: "c", text: "Exciting with lots of growth", value: "tsundere" },
      { id: "d", text: "Fun, warm, and supportive", value: "deredere" }
    ]
  }
];

const waifuMatches = {
  dandere: {
    name: "Rem",
    series: "Re:Zero",
    percentage: 95,
    traits: ["Loyal", "Devoted", "Caring"],
    description: "Based on your answers, Rem is your perfect match! You both value loyalty, dedication, and have a caring nature. Her devotion and strength align perfectly with your personality traits."
  },
  kuudere: {
    name: "Mikasa Ackerman", 
    series: "Attack on Titan",
    percentage: 92,
    traits: ["Strong", "Protective", "Determined"],
    description: "Your logical and composed nature matches perfectly with Mikasa! You both share incredible strength and the ability to stay calm under pressure while being fiercely protective of those you love."
  },
  tsundere: {
    name: "Asuna Yuuki",
    series: "Sword Art Online", 
    percentage: 88,
    traits: ["Passionate", "Independent", "Brave"],
    description: "Like Asuna, you have a fiery spirit and strong determination! Your direct approach and passionate nature make you two a perfect match, both willing to fight for what you believe in."
  },
  deredere: {
    name: "Nezuko Kamado",
    series: "Demon Slayer",
    percentage: 90,
    traits: ["Cheerful", "Optimistic", "Loving"],
    description: "Your bright and positive personality shines just like Nezuko's! Both of you bring joy and warmth to those around you, with an infectious optimism that lights up any room."
  }
};

export default function QuizPage() {
  const [currentStep, setCurrentStep] = useState<'start' | 'questions' | 'results'>('start');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [result, setResult] = useState<QuizMatch | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: randomImage } = useRandomWaifuPic();
  const submitQuizResult = useSubmitQuizResult();
  const { toast } = useToast();

  const progress = (currentQuestion + 1) / quizQuestions.length * 100;

  const calculateResult = (quizAnswers: QuizAnswer[]): QuizMatch => {
    const counts: Record<string, number> = {};
    
    quizAnswers.forEach(answer => {
      counts[answer.value] = (counts[answer.value] || 0) + 1;
    });

    const topPersonality = Object.entries(counts)
      .sort(([,a], [,b]) => b - a)[0][0];

    return {
      waifuId: topPersonality,
      ...waifuMatches[topPersonality as keyof typeof waifuMatches]
    };
  };

  const handleAnswerSelect = (answer: QuizAnswer) => {
    const newAnswers = [...answers];
    const existingIndex = newAnswers.findIndex(a => a.questionId === answer.questionId);
    
    if (existingIndex >= 0) {
      newAnswers[existingIndex] = answer;
    } else {
      newAnswers.push(answer);
    }
    
    setAnswers(newAnswers);
    
    // Auto-advance to next question after a short delay
    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
      } else {
        // Quiz completed, calculate results
        const quizResult = calculateResult(newAnswers);
        setResult(quizResult);
        setCurrentStep('results');

        // Submit results to backend
        const answerMap: Record<string, string> = {};
        newAnswers.forEach(a => {
          answerMap[a.questionId] = a.answerId;
        });

        submitQuizResult.mutate({
          answers: answerMap,
          matchedWaifuId: quizResult.waifuId,
          matchPercentage: quizResult.percentage
        });
      }
    }, 500);
  };

  const startQuiz = () => {
    setCurrentStep('questions');
    setCurrentQuestion(0);
    setAnswers([]);
  };

  const restartQuiz = () => {
    setCurrentStep('start');
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  const shareResult = async () => {
    if (!result) return;
    
    const text = `I got ${result.name} from ${result.series} as my waifu match with ${result.percentage}% compatibility! Take the quiz at Waifu Universe!`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Waifu Quiz Result',
          text,
          url: window.location.href
        });
      } catch (err) {
        // Fallback to clipboard
        navigator.clipboard?.writeText(text);
        toast({
          title: "Result copied!",
          description: "Share this with your friends!"
        });
      }
    } else {
      navigator.clipboard?.writeText(text);
      toast({
        title: "Result copied!",
        description: "Share this with your friends!"
      });
    }
  };

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-6 py-12 max-w-4xl">
        <AnimatePresence mode="wait">
          {/* Quiz Start Screen */}
          {currentStep === 'start' && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="mb-8">
                <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 neon-glow animate-glow-pulse">
                  <Brain className="h-16 w-16 text-white" />
                </div>
                <h1 className="text-5xl md:text-6xl font-orbitron font-bold mb-4">
                  <span className="gradient-text">WAIFU QUIZ</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-8">
                  Discover your perfect anime waifu match
                </p>
              </div>

              <GlassCard className="p-8 mb-8">
                <h2 className="text-2xl font-orbitron font-bold mb-6 text-primary">
                  How It Works
                </h2>
                <div className="grid md:grid-cols-3 gap-6 text-left">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Brain className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-2">Answer Questions</h3>
                      <p className="text-sm text-muted-foreground">
                        Complete 10 personality questions
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                      <Star className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-2">Get Results</h3>
                      <p className="text-sm text-muted-foreground">
                        See your waifu compatibility
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <Share2 className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-2">Share & Compare</h3>
                      <p className="text-sm text-muted-foreground">
                        Share results with friends
                      </p>
                    </div>
                  </div>
                </div>
              </GlassCard>

              <AnimatedButton
                cyber
                glow
                className="px-12 py-4 text-xl font-bold"
                onClick={startQuiz}
                data-testid="start-quiz-button"
              >
                <Brain className="mr-3 h-6 w-6" />
                START QUIZ
              </AnimatedButton>
            </motion.div>
          )}

          {/* Quiz Questions */}
          {currentStep === 'questions' && (
            <motion.div
              key="questions"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.6 }}
            >
              {/* Progress */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-muted-foreground">
                    Question <span className="text-primary font-bold">{currentQuestion + 1}</span> of {quizQuestions.length}
                  </span>
                  <span className="text-sm text-primary font-medium">
                    {Math.round(progress)}% Complete
                  </span>
                </div>
                <Progress 
                  value={progress} 
                  className="h-3 bg-muted/50"
                  data-testid="quiz-progress"
                />
              </div>

              {/* Question Card */}
              <GlassCard className="p-8 mb-8">
                <h2 className="text-3xl font-rajdhani font-bold mb-8 text-center gradient-text">
                  {quizQuestions[currentQuestion].question}
                </h2>

                <div className="space-y-4">
                  {quizQuestions[currentQuestion].answers.map((answer, index) => (
                    <motion.button
                      key={answer.id}
                      className="w-full p-6 glass rounded-xl border-2 border-transparent hover:border-primary hover:bg-primary/10 transition-all duration-300 text-left group"
                      onClick={() => handleAnswerSelect({
                        questionId: quizQuestions[currentQuestion].id,
                        answerId: answer.id,
                        value: answer.value
                      })}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      data-testid={`answer-${answer.id}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center font-bold text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                            {String.fromCharCode(65 + index)}
                          </div>
                          <span className="text-lg">{answer.text}</span>
                        </div>
                        <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </motion.button>
                  ))}
                </div>
              </GlassCard>

              {/* Navigation */}
              <div className="flex justify-between">
                <Button
                  variant="outline"
                  className="glass border-secondary text-secondary hover:bg-secondary/20"
                  onClick={() => currentQuestion > 0 ? setCurrentQuestion(prev => prev - 1) : null}
                  disabled={currentQuestion === 0}
                  data-testid="previous-question"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Previous
                </Button>
                <span className="flex items-center text-muted-foreground">
                  {currentQuestion + 1} / {quizQuestions.length}
                </span>
              </div>
            </motion.div>
          )}

          {/* Quiz Results */}
          {currentStep === 'results' && result && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center mb-8">
                <motion.div
                  className="inline-block px-6 py-3 bg-gradient-to-r from-primary to-accent rounded-full text-lg font-bold mb-6 neon-glow"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  Quiz Complete!
                </motion.div>
                <h1 className="text-3xl font-rajdhani font-bold mb-4">
                  Your Perfect Match
                </h1>
              </div>

              <GlassCard className="overflow-hidden mb-8">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <motion.div 
                    className="relative"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    <img
                      src={randomImage?.url || "/placeholder-waifu.jpg"}
                      alt={`${result.name} from ${result.series}`}
                      className="rounded-xl w-full object-cover neon-glow aspect-[3/4]"
                      data-testid="result-waifu-image"
                    />
                    <div className="absolute top-4 right-4 px-4 py-2 bg-black/70 backdrop-blur-sm rounded-full">
                      <div className="flex items-center space-x-1">
                        <span className="text-accent">●</span>
                        <span className="font-bold text-white" data-testid="match-percentage">
                          {result.percentage}% Match
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    className="p-8"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                  >
                    <h4 
                      className="text-4xl font-rajdhani font-bold mb-4 text-primary"
                      data-testid="result-waifu-name"
                    >
                      {result.name}
                    </h4>
                    <p 
                      className="text-xl text-muted-foreground mb-6"
                      data-testid="result-waifu-series"
                    >
                      {result.series}
                    </p>

                    <h3 className="text-xl font-rajdhani font-bold mb-4 text-secondary">
                      Compatibility Analysis
                    </h3>

                    <div className="space-y-4 mb-6">
                      {result.traits.map((trait, index) => (
                        <div key={trait} className="flex items-center justify-between">
                          <span className="text-sm">{trait}</span>
                          <div className="flex-1 mx-4 bg-muted/50 rounded-full h-2 overflow-hidden">
                            <motion.div
                              className="bg-gradient-to-r from-primary to-accent h-full rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${result.percentage - (index * 3)}%` }}
                              transition={{ duration: 0.8, delay: 0.8 + (index * 0.1) }}
                            />
                          </div>
                          <span className="text-sm font-bold text-primary">
                            {result.percentage - (index * 3)}%
                          </span>
                        </div>
                      ))}
                    </div>

                    <p 
                      className="text-muted-foreground mb-6"
                      data-testid="result-description"
                    >
                      {result.description}
                    </p>

                    <div className="flex gap-4">
                      <AnimatedButton
                        cyber
                        glow
                        className="flex-1"
                        onClick={shareResult}
                        data-testid="share-result-button"
                      >
                        <Share2 className="mr-2 h-4 w-4" />
                        Share Result
                      </AnimatedButton>
                      <AnimatedButton
                        variant="outline"
                        className="glass border-secondary text-secondary hover:bg-secondary/20"
                        onClick={restartQuiz}
                        data-testid="retake-quiz-button"
                      >
                        <RefreshCw className="h-4 w-4" />
                      </AnimatedButton>
                    </div>
                  </motion.div>
                </div>
              </GlassCard>

              {/* Other Good Matches */}
              <GlassCard className="p-8">
                <h3 className="text-2xl font-orbitron font-bold mb-6 text-primary">
                  Other Good Matches
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {Object.entries(waifuMatches)
                    .filter(([key]) => key !== result.waifuId)
                    .slice(0, 3)
                    .map(([key, match], index) => (
                      <motion.div
                        key={key}
                        className="glass rounded-xl p-4 hover-glow"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 1.2 + (index * 0.1) }}
                      >
                        <div className="aspect-[3/4] rounded-lg overflow-hidden mb-3 bg-muted/30 flex items-center justify-center">
                          <span className="text-4xl">💝</span>
                        </div>
                        <h4 className="font-orbitron font-bold text-primary mb-1">
                          {match.name}
                        </h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          {match.series}
                        </p>
                        <div className="text-sm text-accent font-bold">
                          {match.percentage - 10}% Match
                        </div>
                      </motion.div>
                    ))}
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
