import { useRef, useState } from 'react';
import { Lightbulb, BookOpen, MessageSquare, ArrowRight, Play, X, Video, Award, TrendingUp, Wallet, Clock, Info, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

const CATEGORIES = [
  { id: 'interview', name: 'Interview Tips', icon: MessageSquare, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 'skills', name: 'Skill Building', icon: Lightbulb, color: 'text-orange-500', bg: 'bg-orange-50' },
  { id: 'path', name: 'Career Path', icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-50' },
  { id: 'finance', name: 'Finance', icon: Wallet, color: 'text-purple-500', bg: 'bg-purple-50' },
];

const articles = [
  { title: 'How to Ace Your Remote Interview', category: 'Interview Tips', categoryId: 'interview', time: '5 min read', icon: MessageSquare, color: 'text-blue-500', excerpt: 'Navigate the world of virtual interviews with confidence and clarity.' },
  { title: 'Understanding Salary Negotiating in 2026', category: 'Finance', categoryId: 'finance', time: '8 min read', icon: Wallet, color: 'text-purple-500', excerpt: 'Know your worth and learn how to ask for it in the modern job market.' },
  { title: 'Top 10 Soft Skills for Engineering Roles', category: 'Skills', categoryId: 'skills', time: '6 min read', icon: Lightbulb, color: 'text-orange-500', excerpt: 'Technical skills get you the interview; soft skills get you the job.' },
  { title: 'Transitioning into Product Management', category: 'Career Path', categoryId: 'path', time: '10 min read', icon: TrendingUp, color: 'text-green-500', excerpt: 'A comprehensive guide for engineers and designers moving into PM roles.' },
  { title: 'Behavioral Interviews: The STAR Method', category: 'Interview Tips', categoryId: 'interview', time: '12 min read', icon: Award, color: 'text-blue-600', excerpt: 'Learn how to structure your answers to impress any recruiter.' },
  { title: 'Building a Personal Brand on LinkedIn', category: 'Career Path', categoryId: 'path', time: '7 min read', icon: BookOpen, color: 'text-green-600', excerpt: 'Optimize your profile and content strategy for maximum visibility.' },
];

export default function CareerAdvicePage() {
  const articlesRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<{ title: string; thumb: string } | null>(null);
  const [readingArticle, setReadingArticle] = useState<any | null>(null);
  const [isJoiningSeminar, setIsJoiningSeminar] = useState(false);
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState<null | 'yes' | 'no'>(null);

  const handleJoinSeminar = () => {
    setIsJoiningSeminar(true);
    setTimeout(() => {
      setIsJoiningSeminar(false);
      toast.success("Registration confirmed! We've sent the meeting link to your email.");
    }, 1500);
  };

  const handleFeedback = (type: 'yes' | 'no') => {
    setIsSubmittingFeedback(type);
    setTimeout(() => {
      setIsSubmittingFeedback(null);
      if (type === 'yes') {
        toast.success("Thank you for your feedback!");
      } else {
        toast.info("Thanks for letting us know. We'll improve this content.");
      }
      setReadingArticle(null);
    }, 1000);
  };

  const scrollToArticles = () => {
    articlesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-24 min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="px-6 md:px-10 py-16 md:py-24 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16">
          <div className="flex-1 text-center md:text-left">
            <Badge variant="secondary" className="bg-primary/10 text-primary border-none font-bold text-[11px] tracking-widest uppercase px-3 py-1 mb-6 rounded-sm">Expert Guide</Badge>
            <h1 className="text-[32px] sm:text-[40px] md:text-[56px] font-[900] tracking-tight mb-6 leading-[1.1] text-foreground">
              Master your career <br className="hidden md:block" /> journey.
            </h1>
            <p className="text-muted-foreground text-[16px] md:text-[18px] font-medium leading-relaxed mb-10 max-w-xl mx-auto md:mx-0">
              Get the latest insights from industry experts on job hunting, resume building, and professional growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button 
                className="h-14 px-10 font-extrabold bg-primary text-white rounded-md shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 w-full sm:w-auto"
                onClick={scrollToArticles}
              >
                Read Latest Guides
              </Button>
              <Button 
                variant="outline" 
                className={`h-14 px-10 font-extrabold border-border rounded-md transition-all w-full sm:w-auto active:scale-95 flex items-center justify-center gap-2 ${isJoiningSeminar ? 'bg-muted' : 'bg-white hover:bg-muted'}`}
                onClick={handleJoinSeminar}
                disabled={isJoiningSeminar}
              >
                {isJoiningSeminar ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Joining...
                  </>
                ) : (
                  'Join Seminar'
                )}
              </Button>
            </div>
          </div>
          <div className="flex-1 w-full max-w-md">
            <div 
              className="bg-muted rounded-2xl aspect-square flex items-center justify-center relative shadow-2xl overflow-hidden group cursor-pointer"
              onClick={() => setActiveVideo({ title: 'Negotiating your first offer: The complete guide', thumb: 'https://picsum.photos/seed/negotiate/800/800' })}
            >
              <div className="absolute inset-0 bg-primary/5 transition-colors group-hover:bg-primary/10" />
              <div className="w-24 h-24 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform active:scale-95 z-10">
                <Play className="w-10 h-10 text-primary fill-primary ml-1.5" />
              </div>
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/95 backdrop-blur-md rounded-xl border border-border/50 z-20">
                <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest block mb-1 flex items-center gap-2">
                  <Video className="w-3 h-3" /> Featured Video
                </span>
                <p className="font-extrabold text-[15px] text-foreground">Negotiating your first offer: The complete guide</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categorized Articles Section */}
      <section ref={articlesRef} className="px-6 md:px-10 py-24 max-w-7xl mx-auto scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[28px] md:text-[36px] font-[900] mb-4 tracking-tight leading-none">Recent Articles</h2>
            <p className="text-muted-foreground font-medium">Deep dives into the skills and strategies needed for your next career move.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <Badge key={cat.id} variant="secondary" className={`${cat.bg} ${cat.color} border-none font-bold uppercase tracking-wider text-[10px] py-1.5 px-3 cursor-pointer hover:opacity-80 transition-opacity`}>
                {cat.name}
              </Badge>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {articles.map((article, i) => (
            <Card 
              key={i} 
              className="rounded-2xl border border-border shadow-none bg-white group hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all cursor-pointer overflow-hidden flex flex-col md:flex-row items-stretch"
              onClick={() => setReadingArticle(article)}
            >
              <div className="h-56 md:h-auto md:w-56 bg-muted flex items-center justify-center group-hover:bg-accent transition-colors shrink-0 relative">
                <article.icon className={`w-14 h-14 ${article.color}`} />
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-white/90 text-foreground border-none font-extrabold text-[9px] uppercase tracking-tighter shadow-sm">
                    {article.category}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-10 flex-1 flex flex-col">
                <div className="flex items-center gap-3 mb-4 text-[11px] font-[800] uppercase tracking-widest text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>{article.time}</span>
                </div>
                <h3 className="text-[22px] font-[900] mb-4 group-hover:text-primary transition-colors leading-tight">
                  {article.title}
                </h3>
                <p className="text-[14px] text-muted-foreground leading-relaxed font-medium mb-6">
                  {article.excerpt}
                </p>
                <div className="mt-auto flex items-center gap-2 text-primary font-[900] text-[15px] group/btn transition-all">
                  <span>Read full story</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Video Masterclasses Section */}
      <section className="px-6 md:px-10 py-24 bg-muted/30 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-6 text-center md:text-left">
            <div>
              <h2 className="text-[28px] md:text-[36px] font-[900] tracking-tight mb-3">Video Masterclasses</h2>
              <p className="text-muted-foreground text-[15px] font-medium leading-relaxed max-w-xl">Learn directly from hiring managers and industry veterans through high-impact video sessions.</p>
            </div>
            <Button variant="outline" className="font-extrabold border-border px-8 h-12 hover:bg-white active:scale-95 transition-all" onClick={() => toast.info("Full video gallery coming soon!")}>View All Videos</Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {[
              { title: 'Resume Building 101', dur: '12:45', author: 'Sarah Jenkins', thumb: 'https://picsum.photos/seed/resume/400/225' },
              { title: 'The Art of Networking', dur: '15:20', author: 'David Chen', thumb: 'https://picsum.photos/seed/network/400/225' },
              { title: 'Preparing for Tech Interviews', dur: '24:10', author: 'Alex Rivera', thumb: 'https://picsum.photos/seed/tech/400/225' },
            ].map((video, i) => (
              <div 
                key={i} 
                className="group cursor-pointer"
                onClick={() => setActiveVideo(video)}
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 border border-border shadow-md">
                  <img src={video.thumb} alt={video.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-125 transition-all active:scale-95">
                      <Play className="w-6 h-6 text-primary fill-primary ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/80 text-white text-[10px] font-black px-3 py-1 rounded-full backdrop-blur-sm">
                    {video.dur}
                  </div>
                </div>
                <h3 className="font-[900] text-[18px] mb-2 group-hover:text-primary transition-colors leading-tight">{video.title}</h3>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <div className="w-6 h-6 rounded-full bg-accent" />
                  <span className="text-[12px] font-bold uppercase tracking-wider">{video.author}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-zinc-900 w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl border border-white/10"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-3">
                  <Video className="w-5 h-5 text-primary" />
                  <h4 className="text-white font-extrabold text-[16px]">{activeVideo.title}</h4>
                </div>
                <button onClick={() => setActiveVideo(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>
              <div className="aspect-video bg-black relative flex items-center justify-center">
                <img src={activeVideo.thumb} alt="Preview" className="absolute inset-0 w-full h-full object-cover opacity-30" referrerPolicy="no-referrer" />
                <div className="relative z-10 flex flex-col items-center gap-6">
                  <div className="w-20 h-20 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                  <p className="text-white/60 font-bold uppercase tracking-widest text-[12px]">Connecting to secure stream...</p>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex items-center gap-6">
                    <Button size="icon" className="w-12 h-12 rounded-full"><Play className="fill-current ml-1" /></Button>
                    <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-1/3" />
                    </div>
                    <span className="text-[14px] font-mono text-white/70">04:21 / 15:00</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {readingArticle && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-white/80 backdrop-blur-xl"
            onClick={() => setReadingArticle(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-border p-10 md:p-16 relative max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setReadingArticle(null)} 
                className="absolute top-8 right-8 p-3 hover:bg-muted rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="mb-10">
                <Badge className="bg-primary/10 text-primary border-none font-black text-[10px] uppercase tracking-widest px-4 py-1.5 mb-6">
                  {readingArticle.category}
                </Badge>
                <h4 className="text-[32px] md:text-[42px] font-[950] leading-tight tracking-tight mb-6">
                  {readingArticle.title}
                </h4>
                <div className="flex items-center gap-6 text-[14px] text-muted-foreground font-bold uppercase tracking-wide">
                  <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> {readingArticle.time}</div>
                  <div>Published by HireWire Editorial</div>
                </div>
              </div>

              <div className="prose prose-zinc max-w-none text-[18px] leading-relaxed text-foreground/80 font-medium space-y-8">
                <p className="text-[22px] text-foreground font-semibold leading-relaxed border-l-4 border-primary pl-6 py-2">
                  {readingArticle.excerpt}
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <div className="bg-muted p-8 rounded-2xl border border-border">
                  <h5 className="font-extrabold text-[16px] mb-4 flex items-center gap-2">
                    <Info className="w-5 h-5 text-primary" /> Key Takeaway
                  </h5>
                  <p className="text-[16px]">Always research the industry standard for your role before entering any salary negotiation. Data is your strongest lever.</p>
                </div>
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
              </div>

              <div className="mt-16 pt-10 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-6">
                <p className="text-[14px] text-muted-foreground font-bold">Did you find this helpful?</p>
                <div className="flex gap-4 w-full sm:w-auto">
                  <Button 
                    variant="outline" 
                    className="flex-1 sm:flex-none font-bold border-border active:scale-95 transition-all h-11 flex items-center gap-2 min-w-[120px]"
                    onClick={() => handleFeedback('yes')}
                    disabled={isSubmittingFeedback !== null}
                  >
                    {isSubmittingFeedback === 'yes' ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      'Yes, thanks!'
                    )}
                  </Button>
                  <Button 
                    variant="ghost" 
                    className="flex-1 sm:flex-none font-bold active:scale-95 transition-all h-11 flex items-center gap-2 min-w-[120px]"
                    onClick={() => handleFeedback('no')}
                    disabled={isSubmittingFeedback !== null}
                  >
                    {isSubmittingFeedback === 'no' ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      'Not really'
                    )}
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
