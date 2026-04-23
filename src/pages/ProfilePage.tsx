import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { User, Mail, Calendar, Briefcase, MapPin, Award, CheckCircle2, Clock, ChevronRight, Camera, Edit2, Save, X, Loader2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from 'sonner';

export default function ProfilePage() {
  const { isLoggedIn, userEmail } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    location: '',
    skills: [] as string[]
  });

  React.useEffect(() => {
    if (isLoggedIn && userEmail) {
      fetch(`/api/users/${userEmail}`)
        .then(res => res.json())
        .then(data => {
          setFormData({
            name: data.name || '',
            role: data.role || 'Software Developer',
            location: data.location || 'Remote',
            skills: data.skills || ['React', 'JavaScript']
          });
          setProfileImage(data.profileImage || null);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [isLoggedIn, userEmail]);

  if (!isLoggedIn) {
    return <Navigate to="/" />;
  }

  const handleSaveProfile = async () => {
    try {
      const response = await fetch(`/api/users/${userEmail}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          profileImage
        })
      });
      if (response.ok) {
        toast.success('Profile updated in MongoDB!');
        setIsEditing(false);
      } else {
        throw new Error('Failed to save');
      }
    } catch (err) {
      toast.error('Could not save profile changes.');
    }
  };

  const handleActivatePremium = () => {
    setIsPremium(true);
    toast.success('Premium Scouting Activated!', {
      description: 'You now have priority access to recruiters.',
      icon: <Award className="w-5 h-5 text-yellow-500" />
    });
  };

  const stats = [
    { label: 'Jobs Applied', value: '12', icon: Briefcase, color: 'text-blue-500' },
    { label: 'Saved Jobs', value: '25', icon: Award, color: 'text-orange-500' },
    { label: 'Profile Views', value: '1.2k', icon: User, color: 'text-green-500' },
  ];

  const recentApplications = [
    { company: 'Google', role: 'Senior Frontend Engineer', date: '2 days ago', status: 'Under Review' },
    { company: 'Microsoft', role: 'React Developer', date: '5 days ago', status: 'Interviewing' },
    { company: 'Airbnb', role: 'UI/UX Designer', date: '1 week ago', status: 'Applied' },
  ];

  if (loading) {
    return (
      <div className="pt-24 min-h-screen flex flex-col items-center justify-center gap-6">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
        <p className="font-bold text-muted-foreground animate-pulse">Establishing secure connection...</p>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-muted/30 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Sidebar Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="rounded-2xl border-border shadow-none overflow-hidden bg-white">
              <div className="h-32 bg-primary/5" />
              <CardContent className="p-8 -mt-16 flex flex-col items-center text-center">
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-white p-1 shadow-lg mb-4 group/avatar relative cursor-pointer border-4 border-white overflow-visible">
                  <div className="w-full h-full rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20 transition-all group-hover/avatar:border-primary overflow-hidden relative">
                    {profileImage ? (
                      <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-10 h-10 sm:w-16 sm:h-16 text-primary transition-transform group-hover/avatar:scale-110" />
                    )}
                    <label className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-opacity cursor-pointer">
                      <Camera className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                             const url = URL.createObjectURL(file);
                             setProfileImage(url);
                             toast.success('Profile photo updated!');
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>
                <h1 className="text-2xl sm:text-3xl font-[900] tracking-tight text-foreground mb-1">{formData.name}</h1>
                <p className="text-muted-foreground text-[14px] sm:text-[16px] font-medium mb-6">{formData.role}</p>
                <Badge className="bg-primary/10 text-primary border-none font-bold text-[10px] uppercase tracking-widest px-3 py-1 mb-8">
                  Verified Talent
                </Badge>
                
                <div className="w-full space-y-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-3 text-[14px] text-muted-foreground font-medium">
                    <Mail className="w-4 h-4 text-primary" />
                    <span className="truncate">{userEmail}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[14px] text-muted-foreground font-medium">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{formData.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[14px] text-muted-foreground font-medium">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>Joined April 2026</span>
                  </div>
                </div>
                
                <Button 
                  className="w-full mt-8 font-black rounded-xl h-12 sm:h-14 active:scale-95 transition-all text-[15px] gap-2 shadow-sm"
                  onClick={() => setIsEditing(true)}
                >
                  <Edit2 className="w-4 h-4" /> Edit Profile
                </Button>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-border shadow-none bg-white p-8">
              <h3 className="font-black text-[11px] uppercase tracking-widest text-muted-foreground mb-6">Skills & Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {formData.skills.map(skill => (
                  <Badge key={skill} variant="secondary" className="bg-muted text-foreground border-none font-bold py-1.5 px-4 rounded-md text-[13px]">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stats.map(stat => (
                <Card key={stat.label} className="rounded-2xl border-border shadow-none bg-white">
                  <CardContent className="p-8 flex flex-col items-center justify-center text-center">
                    <div className={`w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center mb-4`}>
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <p className="text-3xl font-[950] tracking-tighter text-foreground mb-1">{stat.value}</p>
                    <p className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Recent Activity */}
            <Card className="rounded-2xl border-border shadow-none bg-white">
              <CardContent className="p-10">
                <div className="flex items-center justify-between mb-10">
                  <h2 className="text-xl font-[900] tracking-tight">Recent Applications</h2>
                  <Button variant="ghost" className="text-primary font-bold text-[14px] hover:bg-primary/5 flex items-center gap-2">
                    View All <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
                
                <div className="space-y-6">
                  {recentApplications.map((app, i) => (
                    <div key={i} className="flex p-6 rounded-xl border border-border bg-white hover:border-primary/30 transition-all cursor-pointer group items-center gap-6">
                      <div className="w-14 h-14 rounded-xl bg-muted flex items-center justify-center shrink-0 group-hover:bg-primary/5 transition-colors">
                        <Briefcase className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-black text-[16px] text-foreground transition-colors group-hover:text-primary leading-none mb-2">{app.role}</h4>
                        <div className="flex items-center gap-4 text-[13px] text-muted-foreground font-medium">
                          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {app.date}</span>
                          <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {app.company}</span>
                        </div>
                      </div>
                      <div className="hidden sm:block">
                        <Badge className={`${
                          app.status === 'Interviewing' ? 'bg-orange-50 text-orange-600' :
                          app.status === 'Under Review' ? 'bg-blue-50 text-blue-600' :
                          'bg-muted text-muted-foreground'
                        } border-none font-bold text-[11px] py-1.5 px-4 rounded-full`}>
                          <CheckCircle2 className="w-3 h-3 mr-1.5 inline" /> {app.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Premium Section */}
            <Card className="rounded-3xl border-none bg-primary p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl shadow-primary/20">
              <div className="relative z-10 max-w-md">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <Award className={`w-6 h-6 ${isPremium ? 'text-yellow-400' : 'text-white'}`} />
                  </div>
                  <Badge className="bg-white/20 text-white border-none font-black text-[10px] uppercase tracking-widest px-3 py-1">
                    {isPremium ? 'Priority Member' : 'Elite Status'}
                  </Badge>
                </div>
                <h3 className="text-2xl sm:text-3xl font-[950] tracking-tight mb-4">
                  {isPremium ? 'Premium Active' : 'Premium Job Scouting'}
                </h3>
                <p className="opacity-90 font-medium mb-8 leading-relaxed text-[14px] sm:text-[16px]">
                  {isPremium 
                    ? 'Congratulations! You are now appearing at the top of recruiter searches. We will email you priority leads weekly.'
                    : 'Get personalized job alerts and priority access to top tech recruiters before they post publicly.'}
                </p>
                {!isPremium ? (
                  <Button 
                    onClick={handleActivatePremium}
                    className="w-full sm:w-auto bg-white text-primary hover:bg-white/90 font-black px-10 h-12 sm:h-14 rounded-2xl active:scale-95 transition-all shadow-xl shadow-black/10 group"
                  >
                    Activate Premium <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                ) : (
                  <Button 
                    variant="outline"
                    className="w-full sm:w-auto border-white/30 bg-white/10 hover:bg-white/20 text-white font-black px-10 h-12 sm:h-14 rounded-2xl transition-all"
                  >
                    Manage Subscription
                  </Button>
                )}
              </div>
              <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-white/5 -skew-x-12 translate-x-1/2 pointer-events-none" />
              <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            </Card>
          </div>

        </div>
      </div>

      {/* Edit Profile Dialog */}
      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent className="sm:max-w-[500px] rounded-2xl border-border bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-[900] tracking-tight">Edit Profile</DialogTitle>
            <DialogDescription className="font-medium">
              Update your professional information for recruiters to see.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 pt-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Display Name</label>
                <Input 
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="h-11 rounded-xl bg-muted border-none font-medium focus:bg-white transition-all shadow-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Professional Role</label>
                <Input 
                  value={formData.role}
                  onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                  className="h-11 rounded-xl bg-muted border-none font-medium focus:bg-white transition-all shadow-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Location</label>
                <Input 
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  className="h-11 rounded-xl bg-muted border-none font-medium focus:bg-white transition-all shadow-none"
                />
              </div>
            </div>
            <DialogFooter className="flex gap-3 sm:gap-0 pt-2">
              <Button 
                variant="ghost" 
                onClick={() => setIsEditing(false)}
                className="flex-1 rounded-xl font-bold text-muted-foreground"
              >
                Cancel
              </Button>
              <Button 
                className="flex-1 rounded-xl font-black gap-2 active:scale-[0.98] transition-all"
                onClick={handleSaveProfile}
              >
                <Save className="w-4 h-4" /> Save Changes
              </Button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
