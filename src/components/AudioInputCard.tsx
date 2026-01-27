import { Upload, Mic, Headphones, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AudioInputCardProps {
  onUpload: () => void;
  onSampleCall: () => void;
  onLiveDemo: () => void;
  isProcessing: boolean;
}

const AudioInputCard = ({ onUpload, onSampleCall, onLiveDemo, isProcessing }: AudioInputCardProps) => {
  return (
    <div className="glass-card-hover p-8 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-neon-purple/20 to-neon-teal/20 border border-glass-border flex items-center justify-center">
          <Headphones className="w-8 h-8 text-neon-teal" />
        </div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">Audio Input</h2>
        <p className="text-muted-foreground text-sm max-w-md mx-auto">
          Select an audio source to begin the agentic audit process
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <button
          onClick={onUpload}
          disabled={isProcessing}
          className="group glass-card p-6 text-center transition-all duration-300 hover:border-neon-purple/50 hover:bg-neon-purple/5 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center group-hover:bg-neon-purple/20 transition-colors">
            <Upload className="w-5 h-5 text-neon-purple" />
          </div>
          <h3 className="font-medium text-foreground mb-1">Upload Call Audio</h3>
          <p className="text-xs text-muted-foreground">MP3, WAV formats</p>
        </button>

        <button
          onClick={onSampleCall}
          disabled={isProcessing}
          className="group glass-card p-6 text-center transition-all duration-300 hover:border-neon-teal/50 hover:bg-neon-teal/5 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-neon-teal/10 border border-neon-teal/20 flex items-center justify-center group-hover:bg-neon-teal/20 transition-colors">
            <Play className="w-5 h-5 text-neon-teal" />
          </div>
          <h3 className="font-medium text-foreground mb-1">Use Sample Call</h3>
          <p className="text-xs text-muted-foreground">Demo conversation</p>
        </button>

        <button
          onClick={onLiveDemo}
          disabled={isProcessing}
          className="group glass-card p-6 text-center transition-all duration-300 hover:border-neon-blue/50 hover:bg-neon-blue/5 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-neon-blue/10 border border-neon-blue/20 flex items-center justify-center group-hover:bg-neon-blue/20 transition-colors">
            <Mic className="w-5 h-5 text-neon-blue" />
          </div>
          <h3 className="font-medium text-foreground mb-1">Live Call</h3>
          <p className="text-xs text-muted-foreground">Demo mode</p>
        </button>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Once audio is received, i-Audit listens, transcribes, detects nudges, and audits advisor behaviour in real time.
      </p>
    </div>
  );
};

export default AudioInputCard;
