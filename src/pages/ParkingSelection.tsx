import { useState } from "react";
import { MobileContainer } from "@/components/ui/mobile-container";
import { Header } from "@/components/header";
import { BottomNav } from "@/components/bottom-nav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ParkingSlot } from "@/components/parking-slot";
import { MapPin, Filter, SortAsc } from "lucide-react";
import { useParking } from "@/hooks/use-parking";

interface ParkingSelectionProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onBack: () => void;
  onSlotSelect: (slotId: string) => void;
}

export default function ParkingSelection({ 
  activeTab, 
  onTabChange, 
  onBack, 
  onSlotSelect 
}: ParkingSelectionProps) {
  if (activeTab !== "parking") return null;

  const { slots } = useParking();
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<"all" | "available" | "premium" | "regular" | "compact">("all");
  const [sortAsc, setSortAsc] = useState(true);

  const filteredSlots = slots
    .filter(slot => {
      if (filterType === "all") return true;
      if (filterType === "available") return slot.isAvailable;
      return slot.type === filterType;
    })
    .sort((a, b) => (sortAsc ? a.price - b.price : b.price - a.price));

  const handleSlotSelect = (slotId: string) => {
    setSelectedSlot(slotId);
  };

  const handleBookSlot = () => {
    if (selectedSlot) {
      onSlotSelect(selectedSlot);
    }
  };

  return (
    <MobileContainer>
      <Header title="Select Parking Slot" onBack={onBack} />
      
      <div className="p-4 pb-20 space-y-6 animate-fade-in">
        {/* Filters */}
        <div className="space-y-4 animate-slide-in-down">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Filter Slots</h3>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="p-2" onClick={() => setFilterType(prev => prev === 'all' ? 'available' : 'all')}>
                <Filter className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" className="p-2" onClick={() => setSortAsc(s => !s)}>
                <SortAsc className={`w-4 h-4 ${sortAsc ? '' : 'rotate-180'}`} />
              </Button>
            </div>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2">
            {[
              { key: "all", label: "All", count: slots.length },
              { key: "available", label: "Available", count: slots.filter(s => s.isAvailable).length },
              { key: "premium", label: "Premium", count: slots.filter(s => s.type === 'premium').length },
              { key: "regular", label: "Regular", count: slots.filter(s => s.type === 'regular').length },
              { key: "compact", label: "Compact", count: slots.filter(s => s.type === 'compact').length }
            ].map((filter, index) => (
              <Button
                key={filter.key}
                variant={filterType === filter.key ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterType(filter.key as any)}
                className={`whitespace-nowrap hover-scale ${
                  filterType === filter.key ? 'bg-gradient-primary shadow-glow-primary' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {filter.label} ({filter.count})
              </Button>
            ))}
          </div>
        </div>

        {/* Legend */}
        <Card className="p-4 glass animate-slide-in-left hover-lift">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 gap-3 text-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-primary/20 border-2 border-primary rounded-lg animate-pulse-glow"></div>
                  <span className="font-medium">Regular</span>
                </div>
                <span className="text-primary font-bold">₹50/hr</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-warning/20 border-2 border-warning rounded-lg animate-pulse-glow"></div>
                  <span className="font-medium">Premium</span>
                </div>
                <span className="text-warning font-bold">₹80/hr</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-success/20 border-2 border-success rounded-lg animate-pulse-glow"></div>
                  <span className="font-medium">Compact</span>
                </div>
                <span className="text-success font-bold">₹40/hr</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Parking Grid */}
        <div className="space-y-6 animate-slide-in-right">
          {['A', 'B', 'C', 'D', 'E'].map((row, rowIndex) => {
            const rowSlots = filteredSlots.filter(slot => slot.id.startsWith(row));
            if (rowSlots.length === 0) return null;
            
            return (
              <div key={row} className="space-y-3 animate-fade-in" style={{ animationDelay: `${rowIndex * 0.1}s` }}>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-foreground">Row {row}</h3>
                  <Badge 
                    variant="outline" 
                    className={`text-sm px-3 py-1 ${
                      rowSlots.filter(s => s.isAvailable).length > 5 
                        ? 'border-success text-success' 
                        : 'border-warning text-warning'
                    }`}
                  >
                    {rowSlots.filter(s => s.isAvailable).length} available
                  </Badge>
                </div>
                
                <div className="grid grid-cols-5 gap-3">
                  {rowSlots.map((slot, slotIndex) => (
                    <div
                      key={slot.id}
                      className="animate-scale-in hover-scale"
                      style={{ animationDelay: `${(rowIndex * 0.1) + (slotIndex * 0.05)}s` }}
                    >
                      <ParkingSlot
                        id={slot.id}
                        isAvailable={slot.isAvailable}
                        type={slot.type}
                        price={slot.price}
                        onSelect={handleSlotSelect}
                        isSelected={selectedSlot === slot.id}
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Slot Info */}
        {selectedSlot && (
          <Card className="p-6 border-2 border-primary glass animate-bounce-in shadow-glow-primary">
            <CardContent className="p-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow-primary">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-foreground gradient-text">Slot {selectedSlot}</h4>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <span>{slots.find(s => s.id === selectedSlot)?.floor}</span>
                      <span>•</span>
                      <span>{slots.find(s => s.id === selectedSlot)?.distanceFromEntrance}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">
                    ₹{slots.find(s => s.id === selectedSlot)?.price}/hr
                  </div>
                  <div className="text-sm text-muted-foreground capitalize">
                    {slots.find(s => s.id === selectedSlot)?.type} parking
                  </div>
                </div>
              </div>
              
              {/* Features */}
              <div className="mt-4 flex flex-wrap gap-2">
                {slots.find(s => s.id === selectedSlot)?.features?.map((feature, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {feature}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Book Button */}
      {selectedSlot && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-sm px-4 animate-slide-in-up">
          <Button 
            onClick={handleBookSlot}
            className="w-full bg-gradient-primary shadow-glow-primary hover-glow text-lg font-bold py-4"
            size="lg"
          >
            🚗 Book Slot {selectedSlot}
          </Button>
        </div>
      )}

      <BottomNav activeTab={activeTab} onTabChange={onTabChange} />
    </MobileContainer>
  );
}
