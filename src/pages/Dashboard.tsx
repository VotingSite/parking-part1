import { MobileContainer } from "@/components/ui/mobile-container";
import { GradientCard } from "@/components/ui/gradient-card";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/components/bottom-nav";
import { Header } from "@/components/header";
import { Car, Clock, History, User, MapPin, Zap, TrendingUp, Activity } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useParking } from "@/hooks/use-parking";

interface DashboardProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onBookParking: () => void;
}

export default function Dashboard({ activeTab, onTabChange, onBookParking }: DashboardProps) {
  const { user } = useAuth();
  const { getStats } = useParking();
  const stats = getStats();
  
  if (activeTab !== "home") return null;

  return (
    <MobileContainer>
      <Header title="ParkEasy" showNotifications />
      
      <div className="p-4 pb-20 space-y-6 animate-fade-in">
        {/* Welcome Card */}
        <GradientCard variant="primary" className="p-8 animate-slide-in-down hover-lift shadow-glow-primary">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white mb-2">
                Welcome back, {user?.name || 'Driver'}!
              </h2>
              <p className="text-white/90 text-base">Find your perfect parking spot</p>
            </div>
            <div className="animate-float">
              <Car className="w-16 h-16 text-white/90" />
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="text-center bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-3xl font-bold text-white">{stats.availableSlots}</div>
              <div className="text-sm text-white/80">Available</div>
            </div>
            <div className="text-center bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-3xl font-bold text-white">{stats.occupiedSlots}</div>
              <div className="text-sm text-white/80">Occupied</div>
            </div>
            <div className="text-center bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-3xl font-bold text-white">{stats.activeBookings}</div>
              <div className="text-sm text-white/80">Active</div>
            </div>
          </div>
        </GradientCard>

        {/* Quick Actions */}
        <div className="animate-slide-in-left">
          <h3 className="text-2xl font-bold text-foreground mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6 hover-lift cursor-pointer glass animate-scale-in" onClick={onBookParking}>
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow-primary">
                  <Car className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold text-foreground text-lg">Book Parking</h4>
              </CardContent>
            </Card>

            <Card className="p-6 hover-lift cursor-pointer glass animate-scale-in" style={{ animationDelay: '0.1s' }}>
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 bg-gradient-success rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow-accent">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold text-foreground text-lg">Extend Time</h4>
              </CardContent>
            </Card>

            <Card className="p-6 hover-lift cursor-pointer glass animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 bg-warning/20 border-2 border-warning rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <History className="w-8 h-8 text-warning" />
                </div>
                <h4 className="font-semibold text-foreground text-lg">History</h4>
              </CardContent>
            </Card>

            <Card className="p-6 hover-lift cursor-pointer glass animate-scale-in" style={{ animationDelay: '0.3s' }} onClick={() => onTabChange('profile')}>
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 bg-primary/20 border-2 border-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <User className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground text-lg">Profile</h4>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="animate-slide-in-right">
          <h3 className="text-2xl font-bold text-foreground mb-6">Your Stats</h3>
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6 text-center glass hover-lift animate-bounce-in">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold gradient-text">{stats.totalBookings}</div>
                <div className="text-sm text-muted-foreground">Total Bookings</div>
              </CardContent>
            </Card>
            
            <Card className="p-6 text-center glass hover-lift animate-bounce-in" style={{ animationDelay: '0.1s' }}>
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-gradient-success rounded-full flex items-center justify-center mx-auto mb-3">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-success">₹{stats.totalSpent}</div>
                <div className="text-sm text-muted-foreground">Total Spent</div>
              </CardContent>
            </Card>
            
            <Card className="p-6 text-center glass hover-lift animate-bounce-in" style={{ animationDelay: '0.2s' }}>
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-warning/20 border-2 border-warning rounded-full flex items-center justify-center mx-auto mb-3">
                  <Zap className="w-6 h-6 text-warning" />
                </div>
                <div className="text-3xl font-bold text-warning">₹50</div>
                <div className="text-sm text-muted-foreground">Avg Rate</div>
              </CardContent>
            </Card>
            
            <Card className="p-6 text-center glass hover-lift animate-bounce-in" style={{ animationDelay: '0.3s' }}>
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-primary/20 border-2 border-primary rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Available</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <BottomNav activeTab={activeTab} onTabChange={onTabChange} />
    </MobileContainer>
  );
}