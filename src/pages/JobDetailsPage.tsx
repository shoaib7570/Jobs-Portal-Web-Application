import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Building2, MapPin, DollarSign, Clock, Briefcase, 
  ChevronLeft, Share2, Bookmark, CheckCircle2,
  Globe, Mail, Phone, Loader2, ArrowRight, User, FileText, Send, X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Job } from '../types';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

export default function JobDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    resume: ''
  });

  const handleApplyClick = () => {
    setShowForm(true);
  };

  useEffect(() => {
    fetch(`/api/jobs/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Job not found');
        return res.json();
      })
      .then(data => {
        setJob(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    setIsApplying(true);
    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobId: job?._id || job?.id,
          applicantName: formData.name,
          applicantEmail: formData.email,
          coverLetter: `Portfolio: ${formData.resume}`
        })
      });

      if (response.ok) {
        setHasApplied(true);
        setShowForm(false);
        toast.success('Your application has been received!');
      } else {
        throw new Error('Submission failed');
      }
    } catch (err) {
      toast.error('Failed to submit application. Please try again.');
    } finally {
      setIsApplying(false);
    }
  };

  if (loading) return <div className="pt-24 min-h-screen flex items-center justify-center">Loading...</div>;
  if (!job) return <div className="pt-24 min-h-screen flex items-center justify-center">Job not found.</div>;

  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="max-w-5xl mx-auto px-10 mb-8">
        <Button variant="ghost" onClick={() => navigate(-1)} className="gap-2 text-muted-foreground hover:text-foreground p-0 mb-8 font-semibold text-[14px]">
          <ChevronLeft className="w-4 h-4" />
          Back to listings
        </Button>
        
        <div className="flex flex-col md:flex-row gap-10 items-start">
          <div className="flex-1 bg-white rounded-xl border border-border overflow-hidden">
            <div className="p-10 border-b border-border bg-white">
              <div className="flex justify-between items-start mb-8">
                <div className="w-16 h-16 bg-accent rounded-lg flex items-center justify-center border border-border shrink-0">
                  {job.logo ? (
                    <img src={job.logo} alt={job.company} className="w-8 h-8 object-contain" referrerPolicy="no-referrer" />
                  ) : (
                    <span className="text-xl font-bold text-primary">{job.company[0]}</span>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" className="rounded-md border-border h-10 w-10" onClick={() => toast.success('Link copied to clipboard!')}><Share2 className="w-4 h-4" /></Button>
                  <Button variant="outline" size="icon" className="rounded-md border-border h-10 w-10" onClick={() => toast.success('Job saved for later!')}><Bookmark className="w-4 h-4" /></Button>
                </div>
              </div>
              
              <h1 className="text-[28px] font-[800] mb-6 text-foreground tracking-tight">{job.title}</h1>
              
              <div className="flex flex-wrap gap-6 text-[14px] text-muted-foreground font-medium">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  <span className="text-foreground font-bold">{job.company}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Posted {job.postedAt}</span>
                </div>
              </div>
            </div>
            
            <div className="p-10 space-y-12">
              <div>
                <h3 className="text-[18px] font-extrabold mb-6 uppercase tracking-wider text-muted-foreground">About the role</h3>
                <p className="text-[15px] text-foreground/80 leading-[1.6] font-medium">
                  {job.description}
                  <br /><br />
                  As a {job.title} at {job.company}, you will collaborate with our engineering and design teams to deliver high-quality products. We are looking for someone who is passionate about building scalable solutions and has a strong foundation in modern technologies.
                </p>
              </div>
              
              <div>
                <h3 className="text-[18px] font-extrabold mb-6 uppercase tracking-wider text-muted-foreground">Requirements</h3>
                <ul className="space-y-4">
                  {(job.requirements || [
                    "Strong proficiency in core technologies.",
                    "Excellent communication and problem-solving skills.",
                    "Experience with version control systems.",
                    "Degree in Computer Science or equivalent field."
                  ]).map((req, i) => (
                    <li key={i} className="flex gap-4 items-start">
                      <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-[15px] text-foreground/80 font-medium leading-tight">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          
          <aside className="w-full md:w-80 shrink-0">
            <AnimatePresence mode="wait">
              {hasApplied ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-8"
                >
                  <Card className="rounded-xl border-green-200 shadow-xl shadow-green-500/5 overflow-hidden bg-green-50">
                    <CardContent className="p-10 text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-[20px] font-black text-green-900 mb-2">Application Sent!</h3>
                      <p className="text-[14px] text-green-800/70 font-medium mb-8">
                        {job.company} has received your application. We'll notify you of any updates.
                      </p>
                      <Button 
                        variant="outline" 
                        className="w-full border-green-200 text-green-700 hover:bg-green-100 font-bold"
                        onClick={() => navigate('/jobs')}
                      >
                        Browse More Jobs
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : showForm ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <Card className="rounded-xl border-primary/20 shadow-2xl shadow-primary/5 overflow-hidden bg-white">
                    <CardContent className="p-8">
                      <div className="flex items-center justify-between mb-8">
                        <h3 className="text-[18px] font-black tracking-tight">Apply to {job.company}</h3>
                        <Button variant="ghost" size="icon" onClick={() => setShowForm(false)} className="rounded-full h-8 w-8">
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                      <form onSubmit={handleFormSubmit} className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-[12px] font-black uppercase tracking-widest text-muted-foreground ml-1">Full Name</label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input 
                              placeholder="John Doe" 
                              className="pl-10 h-12 rounded-xl bg-muted/30 border-border/50 focus:bg-white transition-all font-medium"
                              value={formData.name}
                              onChange={(e) => setFormData({...formData, name: e.target.value})}
                              required
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[12px] font-black uppercase tracking-widest text-muted-foreground ml-1">Email Address</label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input 
                              type="email"
                              placeholder="john@example.com" 
                              className="pl-10 h-12 rounded-xl bg-muted/30 border-border/50 focus:bg-white transition-all font-medium"
                              value={formData.email}
                              onChange={(e) => setFormData({...formData, email: e.target.value})}
                              required
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[12px] font-black uppercase tracking-widest text-muted-foreground ml-1">Portfolio or LinkedIn</label>
                          <div className="relative">
                            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input 
                              placeholder="https://linkedin.com/in/..." 
                              className="pl-10 h-12 rounded-xl bg-muted/30 border-border/50 focus:bg-white transition-all font-medium"
                              value={formData.resume}
                              onChange={(e) => setFormData({...formData, resume: e.target.value})}
                            />
                          </div>
                        </div>
                        <Button 
                          type="submit"
                          className="w-full h-12 rounded-xl font-black text-[14px] uppercase tracking-widest bg-primary text-white shadow-lg shadow-primary/20 active:scale-95 transition-all gap-2"
                          disabled={isApplying}
                        >
                          {isApplying ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Applying...
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4" />
                              Submit Application
                            </>
                          )}
                        </Button>
                        <p className="text-[10px] text-center text-muted-foreground font-bold uppercase tracking-tight">By submitting, you agree to HireWire terms</p>
                      </form>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : (
                <motion.div
                  key="info"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-8"
                >
                  <Card className="rounded-xl border-border shadow-none overflow-hidden bg-white">
                    <CardContent className="p-10">
                      <div className="space-y-8 mb-10">
                        <div>
                          <span className="text-muted-foreground text-[11px] font-[800] uppercase tracking-[0.1em] block mb-2">Salary Estimate</span>
                          <p className="text-[24px] font-[800] tracking-tight">{job.salary}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground text-[11px] font-[800] uppercase tracking-[0.1em] block mb-3">Employment Type</span>
                          <Badge variant="outline" className="rounded-sm bg-accent/50 text-primary border-primary/20 px-3 py-1 font-bold text-[12px]">{job.type}</Badge>
                        </div>
                      </div>
                      <Button 
                        className="w-full rounded-md h-12 font-[900] text-[15px] uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center gap-2 bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20"
                        onClick={handleApplyClick}
                      >
                        Apply for this position
                      </Button>
                      <p className="text-[11px] text-muted-foreground text-center font-bold mt-4 uppercase tracking-wider">Reference: #HW-{id?.slice(-4)}</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="rounded-xl border-border shadow-none overflow-hidden bg-white mt-8">
                    <CardContent className="p-10">
                      <h4 className="text-[12px] font-[900] uppercase tracking-widest text-muted-foreground mb-8">Connect with {job.company}</h4>
                      <div className="space-y-4">
                        <a 
                          href={`https://www.${job.company.toLowerCase().replace(/\s+/g, '')}.com`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-4 p-4 rounded-xl border border-border bg-white text-[14px] text-foreground font-[800] group cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all active:scale-[0.98]"
                        >
                          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors shrink-0">
                            <Globe className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
                          </div>
                          <span>Company Website</span>
                          <ArrowRight className="w-4 h-4 ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                        </a>
                        
                        <a 
                          href={`mailto:careers@${job.company.toLowerCase().replace(/\s+/g, '')}.com?subject=Application for ${job.title}`}
                          className="flex items-center gap-4 p-4 rounded-xl border border-border bg-white text-[14px] text-foreground font-[800] group cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all active:scale-[0.98]"
                        >
                          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors shrink-0">
                            <Mail className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
                          </div>
                          <span>Contact Hiring Team</span>
                          <ArrowRight className="w-4 h-4 ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </aside>
        </div>
      </div>
    </div>
  );
}
