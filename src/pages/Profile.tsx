import { MobileContainer } from "@/components/ui/mobile-container";
import { Header } from "@/components/header";
import { BottomNav } from "@/components/bottom-nav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Car,
  CreditCard,
  History,
  Bell,
  ChevronRight,
  LogOut
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

interface ProfileProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout: () => void;
}

export default function Profile({ activeTab, onTabChange, onLogout }: ProfileProps) {
  const { user, logout } = useAuth();
  if (activeTab !== "profile") return null;

  const menuItems = [
    {
      icon: Car,
      label: "My Vehicles",
      onClick: () => {},
    },
    {
      icon: CreditCard,
      label: "Payment Methods",
      onClick: () => {},
    },
    {
      icon: History,
      label: "Booking History",
      onClick: () => {},
    },
    {
      icon: Bell,
      label: "Notifications",
      onClick: () => {},
    },
  ];

  return (
    <MobileContainer>
      <Header title="Profile" />

      <div className="p-4 pb-20 space-y-6">
        {/* Profile Info */}
        <Card className="p-6">
          <CardContent className="p-0">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarFallback className="bg-gradient-primary text-white text-xl">
                  {(user?.name || 'U').charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground">{user?.name || 'User'}</h3>
                <p className="text-sm text-muted-foreground">{user?.email || ''}</p>
              </div>

              <Button variant="outline" size="sm">
                Edit
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="p-4 text-center">
            <CardContent className="p-0">
              <div className="text-xl font-bold text-primary">0</div>
              <div className="text-xs text-muted-foreground">Total Bookings</div>
            </CardContent>
          </Card>

          <Card className="p-4 text-center">
            <CardContent className="p-0">
              <div className="text-xl font-bold text-success">₹0</div>
              <div className="text-xs text-muted-foreground">Total Spent</div>
            </CardContent>
          </Card>

          <Card className="p-4 text-center">
            <CardContent className="p-0">
              <div className="text-xl font-bold text-warning">Today</div>
              <div className="text-xs text-muted-foreground">Member Since</div>
            </CardContent>
          </Card>
        </div>

        {/* Menu Items */}
        <div className="space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <Card
                key={index}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={item.onClick}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="font-medium text-foreground">{item.label}</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Logout */}
        <Card
          className="cursor-pointer hover:shadow-md transition-shadow border-destructive/20"
          onClick={async () => { await logout(); onLogout(); }}
        >
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-destructive/10 rounded-full flex items-center justify-center">
                <LogOut className="w-5 h-5 text-destructive" />
              </div>
              <span className="font-medium text-destructive">Logout</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNav activeTab={activeTab} onTabChange={onTabChange} />
    </MobileContainer>
  );
}
