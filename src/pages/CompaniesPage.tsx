import { useState, useMemo, useEffect } from 'react';
import { Building2, MapPin, Users, Globe, Briefcase, Search, X, ArrowRight, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface Company {
  name: string;
  location: string;
  industry: string;
  employees: string;
  jobs: number;
  logo: string;
}

export default function CompaniesPage() {
  const navigate = useNavigate();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchingUI, setIsSearchingUI] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    fetch('/api/companies')
      .then(res => res.json())
      .then(data => {
        setCompanies(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Error fetching companies:', err);
        setIsLoading(false);
      });
  }, []);

  const handleSearch = () => {
    setIsSearchingUI(true);
    setTimeout(() => {
      setIsSearchingUI(false);
      toast.info(`Found ${filteredCompanies.length} result(s) for your search.`);
    }, 600);
  };

  const filteredCompanies = useMemo(() => {
    return companies.filter(company => 
      company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.location.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, companies]);

  return (
    <div className="pt-24 min-h-screen bg-background text-foreground">
      <section className="px-6 md:px-10 py-16 md:py-24 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto">
          <Badge variant="secondary" className="bg-primary/10 text-primary border-none font-bold text-[11px] tracking-widest uppercase px-3 py-1 mb-6 rounded-sm">Directory</Badge>
          <h1 className="text-[32px] md:text-[48px] font-[900] tracking-tight mb-4 leading-tight">Discover Top Companies</h1>
          <p className="text-muted-foreground text-[16px] md:text-[18px] max-w-2xl mb-12 font-medium leading-relaxed">Explore the world's most innovative organizations and find the one that matches your values.</p>
          
          <div className="relative max-w-2xl">
            <div className="flex flex-col sm:flex-row gap-3 bg-muted p-3 rounded-2xl border border-border/50 shadow-sm">
              <div className="flex-1 relative flex items-center">
                <Search className="absolute left-4 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search company name, industry, or location..." 
                  className="bg-white border-none shadow-none focus-visible:ring-0 h-12 pl-11 pr-10 rounded-xl font-medium text-[15px]" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 p-1.5 hover:bg-muted rounded-full transition-colors"
                  >
                    <X className="w-4 h-4 text-muted-foreground" />
                  </button>
                )}
              </div>
              <Button 
                className="h-12 px-10 font-[900] bg-primary text-white hover:bg-primary/90 rounded-xl shadow-lg shadow-primary/20 active:scale-95 transition-all w-full sm:w-auto flex items-center justify-center gap-2"
                onClick={handleSearch}
                disabled={isSearchingUI}
              >
                {isSearchingUI ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Searching...
                  </>
                ) : (
                  'Search'
                )}
              </Button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 px-1">
              {['Tech', 'Remote', 'Top Rated', 'Near Me'].map(tag => (
                <span 
                  key={tag} 
                  className="text-[11px] font-[800] uppercase tracking-widest text-muted-foreground hover:text-primary cursor-pointer transition-colors"
                  onClick={() => setSearchQuery(tag === 'Tech' ? 'Technology' : tag)}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 py-16 md:py-24 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-[20px] font-black uppercase tracking-widest text-muted-foreground/50">Company Directory</h2>
          <span className="text-[13px] font-bold text-muted-foreground">{filteredCompanies.length} Companies found</span>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-64 bg-white border border-border rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : filteredCompanies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {filteredCompanies.map((company, i) => (
              <Card 
                key={i} 
                className="rounded-2xl border border-border shadow-none bg-white group hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5 transition-all cursor-pointer flex flex-col"
                onClick={() => navigate(`/jobs?company=${encodeURIComponent(company.name)}`)}
              >
                <CardContent className="p-10 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-10">
                    <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center border border-border shadow-sm group-hover:bg-white transition-colors overflow-hidden">
                      <img src={company.logo} alt={company.name} className="w-10 h-10 object-contain rounded-md" referrerPolicy="no-referrer" />
                    </div>
                    <Badge variant="secondary" className="bg-muted text-foreground font-black text-[9px] tracking-[0.15em] uppercase px-3 py-1.5 rounded-md">{company.industry}</Badge>
                  </div>
                  
                  <h3 className="text-[22px] font-[950] mb-3 group-hover:text-primary transition-colors tracking-tight leading-none">{company.name}</h3>
                  
                  <div className="space-y-4 mb-10">
                    <div className="flex items-center gap-3 text-[14px] text-muted-foreground font-bold">
                      <MapPin className="w-4 h-4 text-primary/60" />
                      <span>{company.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[14px] text-muted-foreground font-bold">
                      <Users className="w-4 h-4 text-primary/60" />
                      <span>{company.employees} employees</span>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-8 border-t border-border/50">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2.5 mb-1">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="font-black text-[14px] text-primary uppercase tracking-wider">{company.jobs} Active Roles</span>
                      </div>
                      <span className="text-[11px] text-muted-foreground font-bold">View open positions</span>
                    </div>
                    <div className="p-2 rounded-full border border-border group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all transform group-hover:translate-x-1">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="py-32 text-center bg-white rounded-3xl border border-dashed border-border p-12">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-muted-foreground opacity-20" />
            </div>
            <h3 className="text-[24px] font-black mb-2">No companies found</h3>
            <p className="text-muted-foreground font-medium mb-8 max-w-md mx-auto">We couldn't find any companies matching "{searchQuery}". Try adjusting your search terms.</p>
            <Button 
              variant="outline" 
              className="font-black h-12 px-8 border-border rounded-xl active:scale-95 transition-all"
              onClick={() => setSearchQuery('')}
            >
              Clear Search
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}
