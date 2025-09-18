import { cn } from "@/lib/utils";
import { Car } from "lucide-react";

interface ParkingSlotProps {
  id: string;
  isAvailable: boolean;
  type: "regular" | "premium" | "compact";
  price?: number;
  onSelect?: (id: string) => void;
  isSelected?: boolean;
}

export function ParkingSlot({ 
  id, 
  isAvailable, 
  type, 
  price, 
  onSelect, 
  isSelected 
}: ParkingSlotProps) {
  const typeColors = {
    regular: "bg-primary/10 border-primary text-primary",
    premium: "bg-warning/10 border-warning text-warning",
    compact: "bg-success/10 border-success text-success"
  };

  const unavailableColor = "bg-muted border-border text-muted-foreground";
  
  return (
    <button
      onClick={() => isAvailable && onSelect?.(id)}
      disabled={!isAvailable}
      className={cn(
        "aspect-square rounded-lg border-2 flex flex-col items-center justify-center gap-1 text-xs font-medium transition-all duration-200",
        isAvailable ? typeColors[type] : unavailableColor,
        isSelected && "ring-2 ring-primary ring-offset-2",
        isAvailable && "hover:scale-105 active:scale-95"
      )}
    >
      <Car className="w-4 h-4" />
      <span className="text-[10px]">{id}</span>
      {price && (
        <span className="text-[8px] opacity-75">₹{price}/hr</span>
      )}
    </button>
  );
}