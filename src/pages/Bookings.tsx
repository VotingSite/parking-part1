import { useState } from "react";
import { MobileContainer } from "@/components/ui/mobile-container";
import { Header } from "@/components/header";
import { BottomNav } from "@/components/bottom-nav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Filter, Car, Clock, MapPin, MoreHorizontal, CheckCircle, X } from "lucide-react";
import { useParking } from "@/hooks/use-parking";
import { useToast } from "@/hooks/use-toast";

interface BookingsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onBookParking: () => void;
}

export default function Bookings({ activeTab, onTabChange, onBookParking }: BookingsProps) {
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'completed' | 'cancelled'>('all');
  const { bookings, getStats, cancelBooking, extendBooking } = useParking();
  const { toast } = useToast();
  const stats = getStats();

  if (activeTab !== "bookings") return null;

  const filteredBookings = bookings.filter(booking => {
    if (filterStatus === 'all') return true;
    return booking.status === filterStatus;
  });

  const handleCancelBooking = async (bookingId: string) => {
    const result = await cancelBooking(bookingId);
    if (result.success) {
      toast({
        title: "Booking Cancelled",
        description: "Your booking has been cancelled successfully.",
      });
    }
  };

  const handleExtendBooking = async (bookingId: string) => {
    const result = await extendBooking(bookingId, 1);
    if (result.success) {
      toast({
        title: "Booking Extended",
        description: "Your booking has been extended by 1 hour.",
      });
    }
  };

  return (
    <MobileContainer>
      <Header title="My Bookings" />
      
      <div className="p-4 pb-20 space-y-6 animate-fade-in">
        {/* Filter Tabs */}
        <div className="space-y-4 animate-slide-in-down">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Filter Bookings</h3>
            <Button variant="outline" size="sm" className="p-2 hover-scale" onClick={() => {
              setFilterStatus(prev => prev === 'all' ? 'active' : prev === 'active' ? 'completed' : prev === 'completed' ? 'cancelled' : 'all');
            }}>
              <Filter className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2">
            {[
              { key: "all", label: "All", count: bookings.length },
              { key: "active", label: "Active", count: bookings.filter(b => b.status === 'active').length },
              { key: "completed", label: "Completed", count: bookings.filter(b => b.status === 'completed').length },
              { key: "cancelled", label: "Cancelled", count: bookings.filter(b => b.status === 'cancelled').length }
            ].map((filter, index) => (
              <Button
                key={filter.key}
                variant={filterStatus === filter.key ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus(filter.key as any)}
                className={`whitespace-nowrap hover-scale ${
                  filterStatus === filter.key ? 'bg-gradient-primary shadow-glow-primary' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {filter.label} ({filter.count})
              </Button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 animate-slide-in-left">
          <Card className="p-4 text-center glass hover-lift animate-bounce-in">
            <CardContent className="p-0">
              <div className="w-8 h-8 bg-gradient-success rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle className="w-4 h-4 text-white" />
              </div>
              <div className="text-2xl font-bold text-success">{stats.activeBookings}</div>
              <div className="text-xs text-muted-foreground">Active</div>
            </CardContent>
          </Card>
          
          <Card className="p-4 text-center glass hover-lift animate-bounce-in" style={{ animationDelay: '0.1s' }}>
            <CardContent className="p-0">
              <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-2">
                <Calendar className="w-4 h-4 text-white" />
              </div>
              <div className="text-2xl font-bold text-primary">{stats.totalBookings}</div>
              <div className="text-xs text-muted-foreground">Total</div>
            </CardContent>
          </Card>
          
          <Card className="p-4 text-center glass hover-lift animate-bounce-in" style={{ animationDelay: '0.2s' }}>
            <CardContent className="p-0">
              <div className="w-8 h-8 bg-warning/20 border-2 border-warning rounded-full flex items-center justify-center mx-auto mb-2">
                <Clock className="w-4 h-4 text-warning" />
              </div>
              <div className="text-2xl font-bold text-warning">₹{stats.totalSpent}</div>
              <div className="text-xs text-muted-foreground">Spent</div>
            </CardContent>
          </Card>
        </div>

        {/* Bookings List or Empty State */}
        {filteredBookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center animate-fade-in">
            <div className="w-20 h-20 bg-gradient-primary rounded-3xl flex items-center justify-center mb-6 animate-float shadow-glow-primary">
              <Calendar className="w-10 h-10 text-white" />
            </div>
            
            <h3 className="text-2xl font-bold gradient-text mb-3">
              {filterStatus === 'all' ? 'No Bookings Yet' : `No ${filterStatus} Bookings`}
            </h3>
            
            <p className="text-muted-foreground mb-8 max-w-sm text-lg">
              {filterStatus === 'all' 
                ? 'Start by booking your first parking slot'
                : `You don't have any ${filterStatus} bookings`
              }
            </p>
            
            <Button 
              onClick={onBookParking}
              className="bg-gradient-primary shadow-glow-primary hover-glow text-lg py-3 px-8"
              size="lg"
            >
              🚗 Book a Slot
            </Button>
          </div>
        ) : (
          <div className="space-y-4 animate-slide-in-right">
            <h3 className="text-xl font-bold text-foreground mb-4">
              {filteredBookings.length} Booking{filteredBookings.length !== 1 ? 's' : ''}
            </h3>
            
            {filteredBookings.map((booking, index) => (
              <Card 
                key={booking.id} 
                className="p-4 glass hover-lift animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-0">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        booking.status === 'active' 
                          ? 'bg-gradient-success shadow-glow-accent'
                          : booking.status === 'completed'
                          ? 'bg-gradient-primary shadow-glow-primary'
                          : 'bg-muted'
                      }`}>
                        <Car className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-foreground">Slot {booking.slotId}</h4>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          <span>{booking.slot.location} • {booking.slot.floor}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={
                          booking.status === 'active' ? 'default' :
                          booking.status === 'completed' ? 'secondary' : 'destructive'
                        }
                        className={`${
                          booking.status === 'active' ? 'bg-gradient-success' : ''
                        }`}
                      >
                        {booking.status}
                      </Badge>
                      
                      {booking.status === 'active' && (
                        <div className="flex gap-1">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleExtendBooking(booking.id)}
                            className="hover-scale"
                          >
                            <Clock className="w-3 h-3" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleCancelBooking(booking.id)}
                            className="hover-scale text-destructive"
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-center bg-gradient-glow rounded-xl p-3">
                    <div>
                      <div className="text-lg font-bold text-primary">₹{booking.totalAmount}</div>
                      <div className="text-xs text-muted-foreground">Total</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-success">{booking.duration}h</div>
                      <div className="text-xs text-muted-foreground">Duration</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-warning">
                        {booking.startTime.toLocaleDateString()}
                      </div>
                      <div className="text-xs text-muted-foreground">Date</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <BottomNav activeTab={activeTab} onTabChange={onTabChange} />
    </MobileContainer>
  );
}
