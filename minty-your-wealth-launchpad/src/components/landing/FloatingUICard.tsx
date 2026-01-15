import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FloatingUICardProps {
  children: ReactNode;
  className?: string;
  animationClass?: string;
}

const FloatingUICard = ({ children, className, animationClass = "animate-float" }: FloatingUICardProps) => {
  return (
    <div 
      className={cn(
        "bg-card rounded-2xl shadow-2xl border border-border/50 p-4",
        animationClass,
        className
      )}
    >
      {children}
    </div>
  );
};

// Budget Category Card
export const BudgetCard = () => (
  <FloatingUICard className="w-56" animationClass="animate-float">
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        <span className="text-xl">☕</span>
        <span className="font-medium text-sm">Coffee shops</span>
      </div>
    </div>
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">$50.00</span>
      <span className="text-primary font-semibold">$50.00</span>
    </div>
  </FloatingUICard>
);

// Income Card
export const IncomeCard = () => (
  <FloatingUICard className="w-48" animationClass="animate-float-delayed">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-xl">💰</span>
        <span className="font-medium text-sm">Income</span>
      </div>
      <span className="text-primary font-semibold text-sm">$0.00 ▾</span>
    </div>
  </FloatingUICard>
);

// Monthly Overview Card
export const MonthlyCard = () => (
  <FloatingUICard className="w-64" animationClass="animate-float-slow">
    <div className="text-xs text-muted-foreground mb-2">MONTHLY · 17 DAYS LEFT</div>
    <div className="flex items-center justify-between mb-3">
      <span className="font-semibold">$1620.00</span>
      <span className="text-primary font-semibold">$1555.00</span>
    </div>
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <span>🎬</span>
          <span>Entertainment</span>
        </div>
        <span className="text-primary">$200.00</span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <span>⛽</span>
          <span>Gas</span>
        </div>
        <span className="text-primary">$97.00</span>
      </div>
    </div>
  </FloatingUICard>
);

// Quick Add Card
export const QuickAddCard = () => (
  <FloatingUICard className="w-40" animationClass="animate-float-delayed">
    <div className="flex items-center justify-center">
      <div className="w-12 h-12 rounded-full bg-foreground flex items-center justify-center">
        <span className="text-background text-2xl">+</span>
      </div>
    </div>
    <p className="text-center text-xs text-muted-foreground mt-2">Quick Add</p>
  </FloatingUICard>
);

export default FloatingUICard;
