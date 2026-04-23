import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Briefcase, Filter, Building2, User as UserIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Hero } from '../components/Hero';
import { JobCard } from '../components/JobCard';
import { Job } from '../types';
import { toast } from 'sonner';

export default function HomePage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortType, setSortType] = useState<'recent' | 'popular'>('recent');
  const navigate = useNavigate();

  const handleCategoryClick = (name: string) => {
    navigate(`/jobs?category=${name.toLowerCase()}`);
  };

  useEffect(() => {
    fetch('/api/jobs')
      .then(res => res.json())
      .then(data => {
        let sorted = [...data];
        if (sortType === 'recent') {
          // Sort by createdAt or postedAt string if complex
          sorted = sorted.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
        } else {
          // Sort by views
          sorted = sorted.sort((a, b) => (b.views || 0) - (a.views || 0));
        }
        setJobs(sorted.slice(0, 6)); // Show top 6
        setLoading(false);
      })
      .catch(err => console.error('Error fetching jobs:', err));
  }, [sortType]);

  return (
    <>
      <Hero />
      
      <section className="px-10 py-24 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-4">
          <div>
            <h2 className="text-[24px] font-[800] mb-2 text-foreground tracking-tight">Featured Jobs</h2>
            <p className="text-muted-foreground text-[14px]">Explore our curated list of high-quality opportunities.</p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant={sortType === 'recent' ? 'outline' : 'ghost'} 
              size="sm" 
              className={`rounded-md px-6 border-border font-bold text-[13px] ${sortType === 'recent' ? 'bg-white shadow-sm' : 'text-muted-foreground'}`}
              onClick={() => setSortType('recent')}
            >
              Recent
            </Button>
            <Button 
              variant={sortType === 'popular' ? 'outline' : 'ghost'} 
              size="sm" 
              className={`rounded-md px-6 border-border font-bold text-[13px] ${sortType === 'popular' ? 'bg-white shadow-sm' : 'text-muted-foreground'}`}
              onClick={() => setSortType('popular')}
            >
              Popular
            </Button>
          </div>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-[320px] w-full bg-white border border-border animate-pulse rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jobs.map(job => (
              <div key={job._id || job.id}>
                <JobCard job={job} />
              </div>
            ))}
          </div>
        )}
        
        <div className="mt-16 text-center">
          <Button 
            variant="outline" 
            size="lg" 
            className="rounded-md px-12 border-border font-bold text-[14px] bg-white hover:bg-muted text-foreground transition-all"
            onClick={() => navigate('/jobs')}
          >
            Browse all opportunities
          </Button>
        </div>
      </section>
      
      <section className="py-24 bg-white border-y border-border overflow-hidden">
        <div className="max-w-7xl mx-auto px-10 text-center">
          <p className="text-muted-foreground font-[800] tracking-[0.2em] text-[10px] uppercase mb-16">Trusted by 100+ Companies Worldwide</p>
          <div className="flex flex-wrap items-center justify-center gap-16 md:gap-24 opacity-30 grayscale contrast-125">
            {['Airbnb', 'HubSpot', 'Google', 'Microsoft', 'Walmart', 'FedEx', 'Netflix'].map(company => (
              <Link 
                key={company} 
                to={`/companies/${company}`}
                className="text-[20px] font-[900] tracking-tighter text-foreground uppercase hover:opacity-100 hover:text-primary transition-all cursor-pointer"
                title={`View ${company} Profile`}
              >
                {company}
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Categories Section */}
      <section className="px-10 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-[24px] font-[800] mb-4 text-foreground tracking-tight">Explore by Category</h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-[14px]">Browse jobs in your favorite field and find the perfect match for your expertise.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { name: 'Engineering', icon: Briefcase, count: '1.2k+' },
            { name: 'Design', icon: Filter, count: '800+' },
            { name: 'Marketing', icon: Building2, count: '600+' },
            { name: 'Support', icon: UserIcon, count: '400+' },
          ].map((cat, i) => (
            <Card 
              key={i} 
              className="border border-border shadow-none bg-white hover:border-primary/50 transition-all cursor-pointer group rounded-xl"
              onClick={() => handleCategoryClick(cat.name)}
            >
              <CardContent className="p-10 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                  <cat.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-extrabold text-[16px] text-foreground mb-2">{cat.name}</h3>
                <p className="text-[10px] text-muted-foreground font-[800] tracking-widest uppercase">{cat.count} Jobs</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
