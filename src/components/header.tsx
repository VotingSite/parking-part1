import { ArrowLeft, Bell } from "lucide-react";
import { Button } from "./ui/button";
import { ThemeToggle } from "./theme-toggle";

interface HeaderProps {
  title: string;
  onBack?: () => void;
  showNotifications?: boolean;
}

export function Header({ title, onBack, showNotifications = false }: HeaderProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-card border-b border-border">
      <div className="flex items-center gap-3">
        {onBack && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onBack}
            className="p-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
        )}
        <h1 className="text-lg font-semibold text-foreground">{title}</h1>
      </div>
      
      <div className="flex items-center gap-1">
        <ThemeToggle />
        {showNotifications && (
          <Button variant="ghost" size="sm" className="p-2">
            <Bell className="w-5 h-5" />
          </Button>
        )}
      </div>
    </div>
  );
}
