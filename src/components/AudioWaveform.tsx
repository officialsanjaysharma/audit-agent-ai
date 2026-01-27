import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface AudioWaveformProps {
  isPlaying: boolean;
  audioContext?: AudioContext;
  analyser?: AnalyserNode;
  className?: string;
}

const AudioWaveform = ({ isPlaying, audioContext, analyser, className }: AudioWaveformProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [bars] = useState(48);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      const width = canvas.width;
      const height = canvas.height;
      const barWidth = (width / bars) * 0.6;
      const gap = (width / bars) * 0.4;

      ctx.clearRect(0, 0, width, height);

      if (analyser && isPlaying) {
        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(dataArray);

        for (let i = 0; i < bars; i++) {
          const dataIndex = Math.floor((i / bars) * dataArray.length);
          const value = dataArray[dataIndex];
          const normalizedValue = value / 255;
          const barHeight = Math.max(4, normalizedValue * height * 0.85);

          const x = i * (barWidth + gap);
          const y = (height - barHeight) / 2;

          // Gradient from teal to purple
          const gradient = ctx.createLinearGradient(x, y, x, y + barHeight);
          gradient.addColorStop(0, "hsl(187, 100%, 42%)"); // neon-teal
          gradient.addColorStop(1, "hsl(263, 70%, 60%)"); // neon-purple

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.roundRect(x, y, barWidth, barHeight, 2);
          ctx.fill();
        }
      } else if (isPlaying) {
        // Fallback animated waveform when no analyser
        for (let i = 0; i < bars; i++) {
          const time = Date.now() / 1000;
          const wave1 = Math.sin(time * 3 + i * 0.3) * 0.3;
          const wave2 = Math.sin(time * 5 + i * 0.5) * 0.2;
          const wave3 = Math.sin(time * 2 + i * 0.2) * 0.2;
          const normalizedValue = 0.3 + wave1 + wave2 + wave3;
          const barHeight = Math.max(4, normalizedValue * height * 0.7);

          const x = i * (barWidth + gap);
          const y = (height - barHeight) / 2;

          const gradient = ctx.createLinearGradient(x, y, x, y + barHeight);
          gradient.addColorStop(0, "hsl(187, 100%, 42%)");
          gradient.addColorStop(1, "hsl(263, 70%, 60%)");

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.roundRect(x, y, barWidth, barHeight, 2);
          ctx.fill();
        }
      } else {
        // Static idle state
        for (let i = 0; i < bars; i++) {
          const barHeight = 4;
          const x = i * (barWidth + gap);
          const y = (height - barHeight) / 2;

          ctx.fillStyle = "hsl(240, 10%, 25%)";
          ctx.beginPath();
          ctx.roundRect(x, y, barWidth, barHeight, 2);
          ctx.fill();
        }
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying, analyser, bars]);

  return (
    <div className={cn("relative", className)}>
      <canvas
        ref={canvasRef}
        width={320}
        height={80}
        className="w-full h-20"
      />
      {isPlaying && (
        <div className="absolute inset-0 bg-gradient-to-r from-neon-teal/5 via-transparent to-neon-purple/5 pointer-events-none" />
      )}
    </div>
  );
};

export default AudioWaveform;
