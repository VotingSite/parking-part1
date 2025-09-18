import { useMemo } from "react";
import { MobileContainer } from "@/components/ui/mobile-container";
import { Header } from "@/components/header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Car, Users, Calendar, Activity, Home, ArrowLeft } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "react-router-dom";
import { useParking } from "@/hooks/use-parking";

export default function Admin() {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { bookings, slots, getStats } = useParking();
  const stats = getStats();

  const recentBookings = useMemo(() => bookings.slice().sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).slice(0, 10), [bookings]);

  if (!isAuthenticated) {
    return (
      <MobileContainer>
        <Header title="Admin" onBack={() => navigate("/")} />
        <div className="p-6">
          <Card className="p-6">
            <CardContent className="p-0">
              <p className="text-muted-foreground">Please sign in to view the admin dashboard.</p>
              <Button className="mt-4" onClick={() => navigate("/")}>Go to App</Button>
            </CardContent>
          </Card>
        </div>
      </MobileContainer>
    );
  }

  return (
    <MobileContainer>
      <Header title="Admin Dashboard" onBack={() => navigate("/")} />
      <div className="p-4 space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4">
            <CardContent className="p-0 text-center">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-2">
                <Car className="w-5 h-5 text-white" />
              </div>
              <div className="text-2xl font-bold">{stats.totalSlots}</div>
              <div className="text-xs text-muted-foreground">Total Slots</div>
            </CardContent>
          </Card>
          <Card className="p-4">
            <CardContent className="p-0 text-center">
              <div className="w-10 h-10 bg-gradient-success rounded-xl flex items-center justify-center mx-auto mb-2">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div className="text-2xl font-bold">{stats.occupiedSlots}</div>
              <div className="text-xs text-muted-foreground">Occupied</div>
            </CardContent>
          </Card>
          <Card className="p-4">
            <CardContent className="p-0 text-center">
              <div className="w-10 h-10 bg-primary/20 border-2 border-primary rounded-xl flex items-center justify-center mx-auto mb-2">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div className="text-2xl font-bold">{stats.totalBookings}</div>
              <div className="text-xs text-muted-foreground">Total Bookings</div>
            </CardContent>
          </Card>
          <Card className="p-4">
            <CardContent className="p-0 text-center">
              <div className="w-10 h-10 bg-warning/20 border-2 border-warning rounded-xl flex items-center justify-center mx-auto mb-2">
                <Users className="w-5 h-5 text-warning" />
              </div>
              <div className="text-2xl font-bold">—</div>
              <div className="text-xs text-muted-foreground">Users</div>
            </CardContent>
          </Card>
        </div>

        {/* Utilization */}
        <Card className="p-6">
          <CardContent className="p-0">
            <h3 className="text-lg font-semibold mb-4">Utilization</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-xl font-bold text-success">{stats.availableSlots}</div>
                <div className="text-xs text-muted-foreground">Available</div>
              </div>
              <div>
                <div className="text-xl font-bold text-warning">{stats.occupiedSlots}</div>
                <div className="text-xs text-muted-foreground">Occupied</div>
              </div>
              <div>
                <div className="text-xl font-bold text-primary">{stats.activeBookings}</div>
                <div className="text-xs text-muted-foreground">Active</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Bookings */}
        <Card className="p-6">
          <CardContent className="p-0">
            <h3 className="text-lg font-semibold mb-4">Recent Bookings</h3>
            <div className="space-y-3">
              {recentBookings.length === 0 ? (
                <div className="text-sm text-muted-foreground">No bookings yet.</div>
              ) : (
                recentBookings.map((b) => (
                  <div key={b.id} className="flex items-center justify-between p-3 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${b.status === 'active' ? 'bg-gradient-success' : b.status === 'completed' ? 'bg-gradient-primary' : 'bg-muted'}`}>
                        <Car className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-medium">Slot {b.slotId}</div>
                        <div className="text-xs text-muted-foreground">{b.startTime.toLocaleString()} • {b.duration}h</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="capitalize">{b.status}</Badge>
                      <div className="text-sm font-semibold">₹{b.totalAmount}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-2">
          <Button onClick={() => navigate('/')} className="flex-1">
            <Home className="w-4 h-4 mr-2" /> Back to App
          </Button>
        </div>
      </div>
    </MobileContainer>
  );
}
