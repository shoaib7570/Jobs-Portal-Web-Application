import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Building2, MapPin, Users, Globe, Briefcase, Mail, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { JobCard } from '../components/JobCard';
import { Job } from '../types';
import { toast } from 'sonner';

const companyDetails: Record<string, any> = {
  'Google': {
    description: 'Googles mission is to organize the worlds information and make it universally accessible and useful.',
    website: 'www.google.com',
    email: 'hr@google.com',
    industry: 'Technology',
    employees: '100k+',
    founded: '1998',
    logo: 'https://picsum.photos/seed/google/100/100'
  },
  'Microsoft': {
    description: 'Empowering every person and every organization on the planet to achieve more.',
    website: 'www.microsoft.com',
    email: 'careers@microsoft.com',
    industry: 'Software',
    employees: '150k+',
    founded: '1975',
    logo: 'https://picsum.photos/seed/microsoft/100/100'
  },
  'Airbnb': {
    description: 'Airbnb is a community marketplace for people to list, discover, and book unique accommodations around the world.',
    website: 'www.airbnb.com',
    email: 'talent@airbnb.com',
    industry: 'Travel',
    employees: '5k+',
    founded: '2008',
    logo: 'https://picsum.photos/seed/airbnb/100/100'
  },
  'Netflix': {
    description: 'Netflix is the worlds leading streaming entertainment service with 200 million paid memberships.',
    website: 'www.netflix.com',
    email: 'jobs@netflix.com',
    industry: 'Entertainment',
    employees: '10k+',
    founded: '1997',
    logo: 'https://picsum.photos/seed/netflix/100/100'
  },
  'HubSpot': {
    description: 'HubSpot is a leading CRM platform that provides software and support to help businesses grow better.',
    website: 'www.hubspot.com',
    email: 'hiring@hubspot.com',
    industry: 'Marketing',
    employees: '4k+',
    founded: '2006',
    logo: 'https://picsum.photos/seed/hubspot/100/100'
  },
  'Stripe': {
    description: 'Stripe is a technology company that builds economic infrastructure for the internet.',
    website: 'www.stripe.com',
    email: 'recruiting@stripe.com',
    industry: 'Fintech',
    employees: '8k+',
    founded: '2010',
    logo: 'https://picsum.photos/seed/stripe/100/100'
  }
};

export default function CompanyProfilePage() {
  const { name } = useParams();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [following, setFollowing] = useState(false);
  const [alerting, setAlerting] = useState(false);
  const [isFollowLoading, setIsFollowLoading] = useState(false);
  const [isAlertLoading, setIsAlertLoading] = useState(false);

  const decodedName = decodeURIComponent(name || '');

  const handleFollow = async () => {
    setIsFollowLoading(true);
    try {
      const res = await fetch('/api/follows', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 'mock-user-123', companyName: decodedName })
      });
      if (res.ok) {
        setFollowing(!following);
        toast.success(following ? `Unfollowed ${decodedName}` : `Now following ${decodedName}`);
      }
    } catch (error) {
      toast.error('Failed to update follow status');
    } finally {
      setIsFollowLoading(false);
    }
  };

  const handleSetAlert = async () => {
    setIsAlertLoading(true);
    try {
      const res = await fetch('/api/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 'mock-user-123', companyName: decodedName, email: 'user@example.com' })
      });
      if (res.ok) {
        setAlerting(true);
        toast.success(`Job alerts set for ${decodedName}`);
      }
    } catch (error) {
      toast.error('Failed to set job alert');
    } finally {
      setIsAlertLoading(false);
    }
  };
  const details = companyDetails[decodedName] || {
    description: 'Leading innovator in the industry providing cutting edge solutions.',
    website: `www.${decodedName.toLowerCase().replace(/\s+/g, '')}.com`,
    email: `contact@${decodedName.toLowerCase().replace(/\s+/g, '')}.com`,
    industry: 'Technology',
    employees: '1k+',
    founded: '2015',
    logo: `https://picsum.photos/seed/${decodedName.toLowerCase()}/100/100`
  };

  useEffect(() => {
    fetch('/api/jobs')
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter((j: Job) => j.company.toLowerCase() === decodedName.toLowerCase());
        setJobs(filtered);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [decodedName]);

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-10 py-16">
          <div className="flex flex-col md:flex-row gap-10 items-start md:items-center">
            <div className="w-24 h-24 bg-accent rounded-2xl flex items-center justify-center border border-border shadow-sm shrink-0">
              <img src={details.logo} alt={decodedName} className="w-16 h-16 object-contain rounded-lg" referrerPolicy="no-referrer" />
            </div>
            <div className="flex-1">
              <h1 className="text-[36px] font-[900] tracking-tight text-foreground mb-4">{decodedName}</h1>
              <div className="flex flex-wrap gap-6 text-[14px] font-medium text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>HQ: San Francisco, CA</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>{details.employees} Employees</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-primary" />
                  <a href={`https://${details.website}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">{details.website}</a>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <Button 
                className={`font-bold rounded-md px-8 py-6 transition-all ${following ? 'bg-muted text-foreground hover:bg-muted/80' : 'bg-primary text-white hover:bg-primary/90'}`}
                onClick={handleFollow}
                disabled={isFollowLoading}
              >
                {isFollowLoading ? '...' : following ? 'Following' : 'Follow'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-[24px] font-[800] mb-8 tracking-tight">Open Opportunities ({jobs.length})</h2>
            {loading ? (
              <div className="space-y-6">
                {[1, 2].map(i => <div key={i} className="h-40 w-full bg-white border border-border rounded-xl animate-pulse" />)}
              </div>
            ) : jobs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {jobs.map(job => (
                  <div key={job._id || job.id}>
                    <JobCard job={job} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center bg-white border border-dashed border-border rounded-2xl">
                <p className="text-muted-foreground font-medium">No open positions currently at {decodedName}.</p>
                <Button variant="outline" className="mt-6 font-bold" render={<Link to="/jobs">Explore other companies</Link>} />
              </div>
            )}
          </div>

          <aside className="space-y-8">
            <Card className="rounded-xl border-border shadow-none bg-white">
              <CardContent className="p-8">
                <h3 className="text-[12px] font-[800] uppercase tracking-widest text-muted-foreground mb-6">About {decodedName}</h3>
                <p className="text-[14px] text-foreground/80 leading-relaxed font-medium mb-8">
                  {details.description}
                </p>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-border/50 text-[14px]">
                    <span className="text-muted-foreground font-medium">Industry</span>
                    <span className="font-bold text-foreground">{details.industry}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-border/50 text-[14px]">
                    <span className="text-muted-foreground font-medium">Founded</span>
                    <span className="font-bold text-foreground">{details.founded}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 text-[14px]">
                    <span className="text-muted-foreground font-medium">Hiring Email</span>
                    <span className="font-bold text-primary">{details.email}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-xl border-border shadow-none bg-primary/5 border-primary/10">
              <CardContent className="p-8 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                  <Info className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-extrabold text-[16px] mb-2">Want to work here?</h4>
                <p className="text-[13px] text-muted-foreground font-medium mb-6">Create an account to get alerted when {decodedName} posts new tech jobs.</p>
                <Button 
                  className={`w-full font-bold h-12 rounded-md transition-all ${alerting ? 'bg-green-500 hover:bg-green-600' : ''}`}
                  onClick={handleSetAlert}
                  disabled={isAlertLoading}
                >
                  {isAlertLoading ? 'Setting...' : alerting ? 'Alert Set!' : 'Set Alert'}
                </Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
