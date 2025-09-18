import { useState } from "react";
import Auth from "./Auth";
import Dashboard from "./Dashboard";
import ParkingSelection from "./ParkingSelection";
import Bookings from "./Bookings";
import Profile from "./Profile";
import BookingFlow from "./BookingFlow";
import { useAuth } from "@/hooks/use-auth";

const Index = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState("home");
  const [currentView, setCurrentView] = useState<"dashboard" | "parking" | "booking">("dashboard");
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const handleLogin = () => {
    // Auth is handled by the hook now
  };

  const handleLogout = () => {
    setActiveTab("home");
    setCurrentView("dashboard");
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === "parking") {
      setCurrentView("parking");
    } else {
      setCurrentView("dashboard");
    }
  };

  const handleBookParking = () => {
    setActiveTab("parking");
    setCurrentView("parking");
  };

  const handleSlotSelect = (slotId: string) => {
    setSelectedSlot(slotId);
    setCurrentView("booking");
  };

  const handleBookingComplete = () => {
    setCurrentView("dashboard");
    setActiveTab("bookings");
    setSelectedSlot(null);
  };

  const handleBackFromBooking = () => {
    setCurrentView("parking");
    setSelectedSlot(null);
  };

  const handleBackFromParking = () => {
    setCurrentView("dashboard");
    setActiveTab("home");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background animate-fade-in">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mb-4 mx-auto animate-pulse-glow">
            <div className="w-8 h-8 bg-white rounded-full animate-pulse"></div>
          </div>
          <h2 className="text-xl font-bold gradient-text">Loading ParkEasy...</h2>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Auth onLogin={handleLogin} />;
  }

  if (currentView === "booking" && selectedSlot) {
    return (
      <BookingFlow
        selectedSlot={selectedSlot}
        onBack={handleBackFromBooking}
        onComplete={handleBookingComplete}
      />
    );
  }

  return (
    <>
      <Dashboard 
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onBookParking={handleBookParking}
      />
      <ParkingSelection
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onBack={handleBackFromParking}
        onSlotSelect={handleSlotSelect}
      />
      <Bookings
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onBookParking={handleBookParking}
      />
      <Profile
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onLogout={handleLogout}
      />
    </>
  );
};

export default Index;
