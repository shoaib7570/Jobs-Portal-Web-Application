import React, { useState } from 'react';
import { Briefcase, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleJoin = () => {
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubscribing(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubscribing(false);
      setIsSuccess(true);
      toast.success('Welcome to HireWire! You have successfully joined our newsletter.');
      setEmail('');
      
      // Reset success state after 3 seconds
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1500);
  };

  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100 mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-9 h-9 bg-black rounded-lg flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-2xl tracking-tighter">HireWire</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-sm">
              Empowering your career journey with the best opportunities and tools. Find your dream job today with our intelligent matching platform.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-8 uppercase tracking-widest">Company</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-black transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Career Advice</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Job Boards</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-8 uppercase tracking-widest">Links</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-black transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-8 uppercase tracking-widest">Newsletter</h4>
            <p className="text-sm text-gray-500 mb-6 font-medium">Stay updated with the latest high-paying job opportunities.</p>
            <div className="flex flex-col gap-3">
              <div className="flex gap-2">
                <Input 
                  placeholder="name@company.com" 
                  className="rounded-xl bg-muted border-border/50 h-11 px-6 text-sm font-medium focus:bg-white transition-all shadow-none" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
                />
                <Button 
                  className={`rounded-xl h-11 px-8 font-black text-[11px] tracking-widest uppercase transition-all active:scale-95 shadow-lg flex items-center gap-2 shrink-0 ${isSuccess ? 'bg-green-600 hover:bg-green-700' : 'bg-black hover:bg-black/90 shadow-black/10'}`}
                  onClick={handleJoin}
                  disabled={isSubscribing}
                >
                  {isSubscribing ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : isSuccess ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    'JOIN'
                  )}
                </Button>
              </div>
              <p className="text-[10px] text-muted-foreground font-bold tracking-tight uppercase px-1">Join 5,000+ professionals</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-gray-100 gap-8">
          <p className="text-sm text-gray-400 font-medium">© 2026 HireWire. Built for the future of work.</p>
          <div className="flex gap-10 grayscale opacity-30">
            <span className="font-bold tracking-tight text-gray-500 italic">twitter</span>
            <span className="font-bold tracking-tight text-gray-500 italic">linkedin</span>
            <span className="font-bold tracking-tight text-gray-500 italic">dribbble</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
