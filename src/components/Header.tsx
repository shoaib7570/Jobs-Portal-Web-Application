import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Loader2, LogOut, User, Settings, Edit2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '../contexts/AuthContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from 'sonner';

export function Header() {
  const navigate = useNavigate();
  const { isLoggedIn, userEmail, login, logout } = useAuth();
  const [isAuthenticating, setIsAuthenticating] = useState<string | null>(null);
  const [isNavigatingProfile, setIsNavigatingProfile] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showGoogleSelector, setShowGoogleSelector] = useState(false);

  const googleAccounts = [
    { name: 'John Doe', email: 'john.doe@gmail.com', img: 'https://picsum.photos/seed/john/40/40' },
    { name: 'Professional Me', email: 'work.pro@gmail.com', img: 'https://picsum.photos/seed/work/40/40' },
  ];

  const handleProfileNav = () => {
    setIsNavigatingProfile(true);
    setTimeout(() => {
      navigate('/profile');
      setIsNavigatingProfile(false);
    }, 800);
  };

  const handleAuth = (type: string, selectedEmail?: string) => {
    // If Google login and no account selected yet, show selector
    if (type.includes('Google') && !selectedEmail) {
      setShowGoogleSelector(true);
      return;
    }

    // Basic validation for email-based flows
    if (type.includes('Email') && (!email || !email.includes('@'))) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsAuthenticating(type);
    setShowGoogleSelector(false);
    
    // Simulate authentication process
    setTimeout(() => {
      setIsAuthenticating(null);
      const currentEmail = selectedEmail || email || 'user@hirewire.com';
      login(currentEmail);

      if (type.includes('Login') || type.includes('Google')) {
        toast.success(`Welcome back! Logged in with ${currentEmail}.`);
      } else {
        toast.success(`Account created for ${currentEmail}! Welcome.`);
      }
      setEmail('');
      setPassword('');
      navigate('/profile');
    }, 1500);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border h-16 flex items-center px-6 md:px-10 justify-between">
      <div className="flex items-center gap-12">
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <div className="w-6 h-6 bg-primary rounded-sm transition-transform group-hover:rotate-12" />
          <span className="font-extrabold text-lg md:text-xl tracking-tighter text-foreground uppercase">HireWire</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-[14px] font-medium text-muted-foreground">
          <Link to="/jobs" className="text-primary font-semibold">Find Jobs</Link>
          <Link to="/companies" className="hover:text-foreground transition-colors">Companies</Link>
          <Link to="/career-advice" className="hover:text-foreground transition-colors">Career Advice</Link>
        </nav>
      </div>

      {/* Desktop Actions */}
      <div className="hidden md:flex items-center gap-6">
        {isLoggedIn ? (
          <div className="flex items-center gap-3">
            <Link to="/profile">
              <Button 
                variant="outline" 
                size="icon" 
                className={`w-10 h-10 rounded-full border-border bg-white shadow-sm hover:bg-muted transition-all active:scale-95 flex items-center justify-center ${isNavigatingProfile ? 'ring-2 ring-primary ring-offset-2' : ''}`}
                onClick={() => setIsNavigatingProfile(true)}
              >
                {isNavigatingProfile ? (
                  <Loader2 className="w-5 h-5 text-primary animate-spin" />
                ) : (
                  <User className="w-5 h-5 text-foreground" />
                )}
              </Button>
            </Link>
            
            <div className="hidden lg:flex flex-col items-start -space-y-1">
              <span className="text-[12px] font-black uppercase tracking-tight text-foreground truncate max-w-[120px]">
                {userEmail?.split('@')[0] || 'User'}
              </span>
              <span className="text-[10px] font-bold text-muted-foreground">Certified</span>
            </div>

            <Button 
              variant="ghost" 
              size="sm" 
              className="font-bold text-[13px] text-red-500 hover:text-red-600 hover:bg-red-50 gap-2 h-9 px-3 rounded-lg"
              onClick={handleLogout}
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        ) : (
          <>
            <Dialog>
              <DialogTrigger render={<Button variant="ghost" size="sm" className="font-semibold text-[14px]">Log in</Button>} />
              <DialogContent className="rounded-xl border-border sm:max-w-[400px]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-extrabold tracking-tight">Log in to HireWire</DialogTitle>
              <DialogDescription className="font-medium">
                Enter your credentials to access your account.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-4 mb-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Email Address</label>
                  <Input 
                    placeholder="name@company.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 rounded-xl bg-muted border-border/50 font-medium focus:bg-white transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Password</label>
                  <Input 
                    type="password"
                    placeholder="••••••••" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-11 rounded-xl bg-muted border-border/50 font-medium focus:bg-white transition-all"
                  />
                </div>
              </div>

              <Button 
                variant="outline" 
                className="w-full font-black h-12 flex items-center justify-center gap-2 transition-all active:scale-95 rounded-xl border-border bg-white" 
                onClick={() => handleAuth('Email Login')}
                disabled={!!isAuthenticating}
              >
                {isAuthenticating === 'Email Login' ? <Loader2 className="w-4 h-4 animate-spin text-primary" /> : null}
                {isAuthenticating === 'Email Login' ? 'Verifying...' : 'Login with Email'}
              </Button>

              <div className="relative my-2">
                <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
                <div className="relative flex justify-center text-[10px] uppercase font-black">
                  <span className="bg-white px-3 text-muted-foreground tracking-widest">Or social login</span>
                </div>
              </div>

              <Button 
                className="w-full font-black h-12 flex items-center justify-center gap-2 transition-all active:scale-95 rounded-xl shadow-none" 
                onClick={() => handleAuth('Google Login')}
                disabled={!!isAuthenticating}
              >
                {isAuthenticating?.includes('Google') ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                )}
                {isAuthenticating?.includes('Google') ? 'Connecting...' : 'Continue with Google'}
              </Button>
            </div>

            {/* Google Account Selector Overlay */}
            {showGoogleSelector && (
              <div className="absolute inset-0 z-50 bg-white rounded-xl flex flex-col animate-in fade-in zoom-in duration-200">
                <div className="p-8 border-b border-border text-center">
                  <div className="w-8 h-8 mx-auto mb-4">
                    <svg viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-foreground">Choose an account</h3>
                  <p className="text-sm text-muted-foreground mt-1">to continue to <span className="font-extrabold text-primary">HireWire</span></p>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                  {googleAccounts.map(acc => (
                    <button 
                      key={acc.email}
                      className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-muted transition-all text-left group"
                      onClick={() => handleAuth('Google Login', acc.email)}
                    >
                      <img src={acc.img} alt={acc.name} className="w-10 h-10 rounded-full border border-border" referrerPolicy="no-referrer" />
                      <div className="flex-1 overflow-hidden">
                        <p className="font-bold text-[14px] leading-tight">{acc.name}</p>
                        <p className="text-[12px] text-muted-foreground truncate">{acc.email}</p>
                      </div>
                    </button>
                  ))}
                  <button 
                    className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-muted transition-all text-left border-t border-border mt-2 pt-4"
                    onClick={() => {
                      setShowGoogleSelector(false);
                      toast.info("Please enter your account details manually.");
                    }}
                  >
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                      <User className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <span className="font-bold text-[14px]">Use another account</span>
                  </button>
                </div>
                <div className="p-6 text-[11px] text-muted-foreground leading-relaxed text-center border-t border-border/50">
                  To continue, Google will share your name, email address, language preference, and profile picture with HireWire.
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger render={<Button size="sm" className="rounded-md px-6 font-semibold bg-primary text-white hover:bg-primary/90 text-[14px]">Create Account</Button>} />
          <DialogContent className="rounded-xl border-border sm:max-w-[400px]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-extrabold tracking-tight">Create your account</DialogTitle>
              <DialogDescription className="font-medium">
                Start your career journey with HireWire today.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-4 mb-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Full Name</label>
                  <Input 
                    placeholder="John Doe" 
                    className="h-11 rounded-xl bg-muted border-border/50 font-medium focus:bg-white transition-all shadow-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Email Address</label>
                  <Input 
                    placeholder="name@company.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 rounded-xl bg-muted border-border/50 font-medium focus:bg-white transition-all shadow-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Password</label>
                  <Input 
                    type="password"
                    placeholder="Create a password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-11 rounded-xl bg-muted border-border/50 font-medium focus:bg-white transition-all shadow-none"
                  />
                </div>
              </div>

              <Button 
                variant="outline" 
                className="w-full font-black h-12 flex items-center justify-center gap-2 transition-all active:scale-95 rounded-xl border-border bg-white" 
                onClick={() => handleAuth('Email Registration')}
                disabled={!!isAuthenticating}
              >
                {isAuthenticating === 'Email Registration' ? <Loader2 className="w-4 h-4 animate-spin text-primary" /> : null}
                {isAuthenticating === 'Email Registration' ? 'Creating Account...' : 'Sign up with Email'}
              </Button>

              <div className="relative my-2">
                <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
                <div className="relative flex justify-center text-[10px] uppercase font-black">
                  <span className="bg-white px-3 text-muted-foreground tracking-widest">Or join with</span>
                </div>
              </div>

              <Button 
                className="w-full font-black h-12 flex items-center justify-center gap-2 transition-all active:scale-95 rounded-xl shadow-none" 
                onClick={() => handleAuth('Google Registration')}
                disabled={!!isAuthenticating}
              >
                {isAuthenticating?.includes('Google') ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {isAuthenticating?.includes('Google') ? 'Creating Account...' : 'Sign up with Google'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
          </>
        )}
      </div>

      {/* Mobile Menu */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger
            render={
              <Button variant="ghost" size="icon" className="text-foreground">
                <Menu className="w-6 h-6" />
              </Button>
            }
          />
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <SheetHeader className="text-left mb-8">
              <SheetTitle className="font-extrabold text-xl tracking-tighter uppercase flex items-center gap-2">
                <div className="w-5 h-5 bg-primary rounded-sm" />
                HireWire
              </SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-6">
              <nav className="flex flex-col gap-4 text-base font-semibold border-b border-border pb-6">
                <Link to="/jobs" className="text-primary">Find Jobs</Link>
                <Link to="/companies" className="text-muted-foreground hover:text-foreground transition-colors">Companies</Link>
                <Link to="/career-advice" className="text-muted-foreground hover:text-foreground transition-colors">Career Advice</Link>
              </nav>
              
              <div className="flex flex-col gap-4">
                {isLoggedIn ? (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-muted/50 border border-border/50">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <User className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-[14px] truncate max-w-[180px]">{userEmail}</span>
                          <span className="text-[12px] text-muted-foreground">Certified Professional</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-3">
                      <Button 
                        variant="outline" 
                        className="w-full font-black h-12 rounded-xl flex items-center justify-center gap-2 border-border active:scale-95 transition-all"
                        onClick={handleProfileNav}
                        disabled={isNavigatingProfile}
                      >
                        {isNavigatingProfile ? (
                          <Loader2 className="w-4 h-4 animate-spin text-primary" />
                        ) : (
                          <User className="w-4 h-4" />
                        )}
                        {isNavigatingProfile ? 'Loading...' : 'My Profile'}
                      </Button>
                      <Button 
                        variant="ghost" 
                        className="w-full font-black h-12 rounded-xl flex items-center justify-center gap-2 text-red-500 hover:text-red-600 hover:bg-red-50"
                        onClick={handleLogout}
                      >
                        <LogOut className="w-4 h-4" /> Log out
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3">
                      <Input 
                        placeholder="Email Address" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-11 rounded-xl bg-muted border-border/50 font-medium"
                      />
                      <Input 
                        type="password"
                        placeholder="Password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="h-11 rounded-xl bg-muted border-border/50 font-medium"
                      />
                    </div>
                    <div className="flex flex-col gap-3 pt-2">
                      <Button 
                        variant="outline" 
                        className="w-full font-black h-12 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all border-border" 
                        onClick={() => handleAuth('Email Login')}
                        disabled={!!isAuthenticating}
                      >
                        {isAuthenticating === 'Email Login' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Log in'}
                      </Button>
                      <Button 
                        className="w-full font-black h-12 rounded-xl bg-primary text-white active:scale-95 transition-all flex items-center justify-center gap-2" 
                        onClick={() => handleAuth('Email Registration')}
                        disabled={!!isAuthenticating}
                      >
                        {isAuthenticating === 'Email Registration' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create Account'}
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
