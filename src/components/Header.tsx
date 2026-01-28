import { Activity, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const handleBack = () => {
    window.location.href = "https://lovable.dev/projects/6d51d6f1-0dd3-44dc-83d1-170dae47f8ec";
  };

  return (
    <header className="w-full py-6 px-8 border-b border-glass-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={handleBack} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <div className="h-6 w-px bg-glass-border" />
          <div className="relative">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-purple to-neon-teal flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-neon-purple to-neon-teal blur-lg opacity-50" />
          </div>
          <div>
            <h1 className="text-xl font-bold gradient-text">i-Audit</h1>
            <p className="text-xs text-muted-foreground">
              Agentic AI for Live Call Auditing & Vulnerability Detection
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 border border-success/20">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-xs text-success font-medium">System Active</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
