import { useState } from 'react';
import { useNavigate, createSearchParams } from 'react-router-dom';
import { Search, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export function Hero() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = () => {
    if (query || location) {
      toast.info(`Searching for ${query || 'jobs'} in ${location || 'anywhere'}...`);
    }
    
    const params: any = {};
    if (query) params.title = query;
    if (location) params.location = location;

    navigate({
      pathname: '/jobs',
      search: `?${createSearchParams(params)}`,
    });
  };

  const handlePopularTag = (tag: string) => {
    navigate({
      pathname: '/jobs',
      search: `?${createSearchParams({ title: tag })}`,
    });
  };

  return (
    <section className="pt-24 pb-16 px-6 md:px-10 bg-white border-b border-border transition-all">
      <div className="max-w-7xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[28px] md:text-[42px] font-[900] tracking-tight mb-8 text-foreground leading-tight"
        >
          Find your next <br className="hidden sm:block" /> career move.
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="w-full max-w-4xl bg-border border border-border rounded-xl flex flex-col md:flex-row items-stretch gap-[1px] overflow-hidden shadow-2xl shadow-primary/5"
        >
          <div className="flex-1 flex items-center gap-3 px-6 py-4 bg-white">
            <Search className="w-4 h-4 text-primary" />
            <Input 
              placeholder="Job title, keywords, or company" 
              className="border-none shadow-none focus-visible:ring-0 p-0 text-[15px] h-auto font-medium" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <div className="flex-1 flex items-center gap-3 px-6 py-4 bg-white border-y md:border-y-0 border-border/50">
            <MapPin className="w-4 h-4 text-primary" />
            <Input 
              placeholder="City or zip code" 
              className="border-none shadow-none focus-visible:ring-0 p-0 text-[15px] h-auto font-medium" 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <Button 
            className="px-12 bg-primary hover:bg-primary/90 text-white font-[900] text-[15px] h-auto py-5 sm:py-6 md:py-0 md:h-auto active:scale-95 transition-all"
            onClick={handleSearch}
          >
            Search Jobs
          </Button>
        </motion.div>
        
        <div className="mt-8 flex flex-wrap gap-4 items-center">
          <span className="text-[11px] font-[900] uppercase tracking-[0.2em] text-muted-foreground opacity-60">Popular:</span>
          {['Product Design', 'Remote', 'Frontend Engineer', 'Full Stack'].map(tag => (
            <Badge 
              key={tag} 
              variant="secondary" 
              className="bg-background hover:bg-primary/5 hover:text-primary border-border text-muted-foreground font-bold cursor-pointer rounded-md px-4 py-1.5 transition-all active:scale-95"
              onClick={() => handlePopularTag(tag)}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
