import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Job } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';
import { Bookmark, BookmarkCheck, Loader2, Send } from 'lucide-react';

export function JobCard({ job }: { job: Job }) {
  const { userEmail } = useAuth();
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: userEmail || '',
    coverLetter: ''
  });

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsApplying(true);
    
    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobId: job._id || job.id,
          applicantName: formData.name,
          applicantEmail: formData.email,
          coverLetter: formData.coverLetter
        })
      });

      if (response.ok) {
        toast.success(`Application sent for ${job.title}!`);
        setIsDialogOpen(false);
      } else {
        throw new Error('Failed to apply');
      }
    } catch (error) {
      toast.error('Could not send application. Please try again.');
    } finally {
      setIsApplying(false);
    }
  };

  const handleSave = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isSaving) return;
    
    setIsSaving(true);
    try {
      const response = await fetch('/api/saved-jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobId: job._id || job.id,
          userEmail: 'demo@hirewire.com' // Mock user email
        })
      });

      if (response.ok) {
        setIsSaved(true);
        toast.success(`Job saved: ${job.title}`);
      } else {
        throw new Error('Failed to save');
      }
    } catch (error) {
      toast.error('Could not save job. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <Link to={`/jobs/${job._id || job.id}`}>
        <Card className="hover:border-primary/50 transition-all border-border shadow-none rounded-xl cursor-pointer bg-white group">
          <CardContent className="p-6 flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center shrink-0">
                {job.logo ? (
                  <img src={job.logo} alt={job.company} className="w-6 h-6 object-contain" referrerPolicy="no-referrer" />
                ) : (
                  <span className="font-bold text-primary">{job.company[0]}</span>
                )}
              </div>
              <Button 
                variant={isSaved ? "secondary" : "outline"}
                size="sm" 
                className={`rounded-md border-border font-semibold h-8 text-[13px] gap-1.5 transition-all ${isSaved ? 'text-primary bg-primary/5 border-primary/20' : 'text-foreground hover:bg-muted'}`}
                onClick={handleSave}
                disabled={isSaving}
              >
                {isSaving ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : isSaved ? (
                  <>
                    <BookmarkCheck className="w-3.5 h-3.5 fill-current" />
                    Saved
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5" />
                    Save
                  </>
                )}
              </Button>
            </div>
            
            <div>
              <h3 className="font-bold text-[16px] text-foreground mb-1 group-hover:text-primary transition-colors">{job.title}</h3>
              <div className="flex items-center gap-1.5 text-[14px] text-muted-foreground whitespace-nowrap overflow-hidden">
                <span className="font-medium text-muted-foreground">{job.company}</span>
                <span>•</span>
                <span className="truncate">{job.location}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {[job.type, job.category].map((tag, i) => (
                <Badge 
                  key={i} 
                  variant="secondary" 
                  className="rounded-sm bg-background border-none text-muted-foreground font-bold text-[11px] px-2.5 py-1 tracking-tight"
                >
                  {tag}
                </Badge>
              ))}
            </div>
            
            <div className="flex items-center justify-between mt-2 pt-4 border-t border-border/50">
              <span className="font-bold text-foreground text-[15px]">{job.salary}</span>
              <div className="flex items-center gap-3">
                <span className="text-[12px] text-muted-foreground font-medium">{job.postedAt}</span>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger
                    render={
                      <Button 
                        size="sm" 
                        className="font-black text-[11px] h-8 rounded-md bg-primary hover:bg-primary/90 text-white transition-all active:scale-95"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setIsDialogOpen(true);
                        }}
                      >
                        Apply Now
                      </Button>
                    }
                  />
                  <DialogContent 
                    className="sm:max-w-[450px] rounded-2xl border-border bg-white"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-[900] tracking-tight">Apply for {job.title}</DialogTitle>
                      <DialogDescription className="font-medium text-[14px]">
                        Submit your details to start your application at <span className="text-primary font-bold">{job.company}</span>.
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleApply} className="space-y-6 pt-4">
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Full Name</label>
                          <Input 
                            required
                            placeholder="Your Name" 
                            className="h-11 rounded-xl bg-muted border-none font-medium focus:bg-white transition-all"
                            value={formData.name}
                            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Email Address</label>
                          <Input 
                            required
                            type="email"
                            placeholder="name@example.com" 
                            className="h-11 rounded-xl bg-muted border-none font-medium focus:bg-white transition-all"
                            value={formData.email}
                            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Short Cover Note (Optional)</label>
                          <textarea 
                            placeholder="Briefly state why you are a good fit..."
                            className="w-full min-h-[100px] p-4 text-[14px] rounded-xl bg-muted border-none font-medium focus:bg-white focus:ring-1 focus:ring-primary/20 transition-all resize-none outline-none"
                            value={formData.coverLetter}
                            onChange={(e) => setFormData(prev => ({ ...prev, coverLetter: e.target.value }))}
                          />
                        </div>
                      </div>
                      <DialogFooter className="pt-2">
                        <Button 
                          type="submit" 
                          className="w-full h-12 rounded-xl font-black text-[14px] flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                          disabled={isApplying}
                        >
                          {isApplying ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Sending...
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4" />
                              Submit Application
                            </>
                          )}
                        </Button>
                      </DialogFooter>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
