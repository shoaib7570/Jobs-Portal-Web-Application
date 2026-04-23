import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, MapPin, Filter as FilterIcon, Briefcase, Building2, DollarSign, Clock, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { JobCard } from '../components/JobCard';
import { Job } from '../types';
import { toast } from 'sonner';

export default function JobSearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Local state for search bar
  const [titleInput, setTitleInput] = useState(searchParams.get('title') || '');
  const [locationInput, setLocationInput] = useState(searchParams.get('location') || '');
  const [isSearchingUI, setIsSearchingUI] = useState(false);

  const categoryFilter = searchParams.get('category');
  const titleFilter = searchParams.get('title');
  const locationFilter = searchParams.get('location');
  const companyFilter = searchParams.get('company');

  useEffect(() => {
    setLoading(true);
    
    const params = new URLSearchParams();
    if (categoryFilter) params.append('category', categoryFilter);
    if (titleFilter) params.append('title', titleFilter);
    if (locationFilter) params.append('location', locationFilter);
    if (companyFilter) params.append('company', companyFilter);

    fetch(`/api/jobs?${params.toString()}`)
      .then(res => res.json())
      .then(data => {
        setJobs(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching jobs:', err);
        setLoading(false);
      });
  }, [categoryFilter, titleFilter, locationFilter, companyFilter]);

  const handleSearchTrigger = () => {
    setIsSearchingUI(true);
    const params: any = {};
    if (titleInput) params.title = titleInput;
    if (locationInput) params.location = locationInput;
    if (categoryFilter) params.category = categoryFilter;
    setSearchParams(params);
    
    // Smooth reset of searching state
    setTimeout(() => {
      setIsSearchingUI(false);
      if (titleInput || locationInput) {
        toast.info(`Searching for "${titleInput}" in "${locationInput}"...`);
      }
    }, 600);
  };

  const resetFilters = () => {
    setSearchParams({});
    setTitleInput('');
    setLocationInput('');
  };

  return (
    <div className="pt-24 min-h-screen bg-background">
      {/* Top Search Bar */}
      <div className="bg-white border-b border-border py-8 px-6 md:px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative flex items-center bg-muted/30 rounded-xl border border-border/50 overflow-hidden px-4">
            <Search className="w-4 h-4 text-primary shrink-0" />
            <Input 
              placeholder="Job title, keywords, or company" 
              className="border-none shadow-none focus-visible:ring-0 h-14 font-medium"
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearchTrigger()}
            />
          </div>
          <div className="flex-1 relative flex items-center bg-muted/30 rounded-xl border border-border/50 overflow-hidden px-4">
            <MapPin className="w-4 h-4 text-primary shrink-0" />
            <Input 
              placeholder="City or zip code" 
              className="border-none shadow-none focus-visible:ring-0 h-14 font-medium"
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearchTrigger()}
            />
          </div>
          <Button 
            className="h-14 px-12 font-black bg-primary text-white hover:bg-primary/90 rounded-xl transition-all active:scale-95 shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
            onClick={handleSearchTrigger}
            disabled={isSearchingUI}
          >
            {isSearchingUI ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Searching...
              </>
            ) : (
              'Find Jobs'
            )}
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full shrink-0">
            <div className="space-y-12 sticky top-24">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-[12px] uppercase tracking-widest text-muted-foreground">Filters</h3>
                <Button 
                  variant="link" 
                  size="sm" 
                  className="text-[11px] text-primary p-0 h-auto font-bold uppercase tracking-wider"
                  onClick={resetFilters}
                >
                  Reset
                </Button>
              </div>
              
              <div className="space-y-10">
                <div className="filter-group">
                  <h4 className="font-extrabold text-[12px] mb-6 uppercase tracking-widest text-muted-foreground">Employment Type</h4>
                  <div className="space-y-4">
                    {['Full-time', 'Part-time', 'Contract', 'Remote'].map((type) => (
                      <div key={type} className="flex items-center space-x-3 group cursor-pointer">
                        <Checkbox id={type} className="w-4 h-4 rounded-sm border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                        <label htmlFor={type} className="text-[14px] font-medium text-foreground cursor-pointer group-hover:text-primary transition-colors">{type}</label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="filter-group">
                  <h4 className="font-extrabold text-[12px] mb-6 uppercase tracking-widest text-muted-foreground">Experience Level</h4>
                  <div className="space-y-4">
                    {['Entry Level', 'Mid Level', 'Senior Level', 'Director'].map((level) => (
                      <div key={level} className="flex items-center space-x-3 group cursor-pointer">
                        <Checkbox id={level} className="w-4 h-4 rounded-sm border-border data-[state=checked]:bg-primary" />
                        <label htmlFor={level} className="text-[14px] font-medium text-foreground cursor-pointer group-hover:text-primary transition-colors">{level}</label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>
          
          {/* Content Area */}
          <main className="flex-1">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-border">
              <p className="text-muted-foreground text-[14px]">Showing <span className="font-bold text-foreground">{jobs.length}</span> jobs found</p>
              <div className="flex items-center gap-2">
                <span className="text-[14px] text-muted-foreground">Sort By:</span>
                <Button variant="ghost" size="sm" className="font-bold text-[14px] p-0">Newest</Button>
              </div>
            </div>
            
            {loading ? (
              <div className="grid grid-cols-2 gap-6">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-48 bg-white border border-border rounded-xl animate-pulse" />
                ))}
              </div>
            ) : jobs.length > 0 ? (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {jobs.map(job => (
                  <div key={job._id || job.id}>
                    <JobCard job={job} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-24 text-center bg-white rounded-2xl border border-dashed border-border p-12">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-8 h-8 text-muted-foreground opacity-20" />
                </div>
                <h3 className="text-[20px] font-black mb-2">No jobs found</h3>
                <p className="text-muted-foreground font-medium mb-8 max-w-sm mx-auto">We couldn't find any positions matching your search criteria. Try adjusting your filters or search terms.</p>
                <Button 
                  variant="outline" 
                  className="font-black h-12 px-8 border-border rounded-xl active:scale-95 transition-all"
                  onClick={resetFilters}
                >
                  Clear all filters
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
