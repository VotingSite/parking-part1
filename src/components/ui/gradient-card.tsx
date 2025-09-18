import { cn } from "@/lib/utils";
import { Card } from "./card";

interface GradientCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "success" | "card";
}

export function GradientCard({ children, className, variant = "card" }: GradientCardProps) {
  const gradientClass = {
    primary: "bg-gradient-primary text-primary-foreground",
    success: "bg-gradient-success text-success-foreground",
    card: "bg-gradient-card"
  }[variant];

  return (
    <Card className={cn(
      "border-0 shadow-md",
      gradientClass,
      className
    )}>
      {children}
    </Card>
  );
}