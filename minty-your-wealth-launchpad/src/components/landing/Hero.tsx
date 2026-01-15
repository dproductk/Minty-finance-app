import { BudgetCard, IncomeCard, MonthlyCard, QuickAddCard } from "./FloatingUICard";
import WaitlistForm from "./WaitlistForm";

const Hero = () => {
  return (
    <section className="min-h-screen pt-24 pb-16 px-6 relative overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/30 via-background to-background -z-10" />
      
      <div className="max-w-7xl mx-auto relative">
        <div className="flex items-center justify-center min-h-[80vh] relative">
          
          {/* Left side floating cards */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden lg:block space-y-6">
            <div className="relative -left-4">
              <IncomeCard />
            </div>
            <div className="relative left-8">
              <QuickAddCard />
            </div>
          </div>
          
          {/* Center content - Text + Form */}
          <div className="text-center max-w-xl mx-auto z-10 space-y-8">
            <div className="space-y-6">
              <p className="text-sm font-medium text-primary uppercase tracking-wider">
                Coming Soon
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                The{" "}
                <span className="font-serif italic font-normal">easiest</span>
                <br />
                way to{" "}
                <span className="inline-block gradient-hero-text">
                  wealth
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-md mx-auto">
                Track expenses, visualize spending, and build healthy money habits — 
                all in one beautifully simple app.
              </p>
            </div>
            
            {/* Waitlist Form */}
            <div id="waitlist" className="flex justify-center">
              <WaitlistForm />
            </div>
          </div>
          
          {/* Right side floating cards */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block space-y-6">
            <div className="relative right-8">
              <BudgetCard />
            </div>
            <div className="relative -right-4">
              <MonthlyCard />
            </div>
          </div>
          
          {/* Decorative gradient blobs */}
          <div className="absolute top-20 left-1/4 w-64 h-64 gradient-blob-1 rounded-full blur-3xl opacity-20 -z-10" />
          <div className="absolute bottom-20 right-1/4 w-72 h-72 gradient-blob-2 rounded-full blur-3xl opacity-20 -z-10" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
