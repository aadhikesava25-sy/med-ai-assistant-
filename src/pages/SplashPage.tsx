import { useEffect, useState } from 'react';
import { Activity, Heart, Shield, Pill } from 'lucide-react';

interface SplashPageProps {
  onComplete: () => void;
}

export function SplashPage({ onComplete }: SplashPageProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          onComplete();
          return 100;
        }
        return prev + 2;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-900 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }} />
        
        {/* Floating icons */}
        <div className="absolute top-[15%] left-[15%] animate-bounce" style={{ animationDuration: '3s' }}>
          <Heart className="w-8 h-8 text-red-400/30" />
        </div>
        <div className="absolute top-[25%] right-[20%] animate-bounce" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }}>
          <Shield className="w-10 h-10 text-emerald-400/30" />
        </div>
        <div className="absolute bottom-[30%] left-[25%] animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '1s' }}>
          <Pill className="w-8 h-8 text-teal-400/30" />
        </div>
        <div className="absolute bottom-[20%] right-[15%] animate-bounce" style={{ animationDuration: '2.8s', animationDelay: '0.3s' }}>
          <Activity className="w-9 h-9 text-cyan-400/30" />
        </div>
      </div>

      {/* Main Logo */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo container with pulse animation */}
        <div className="relative">
          <div className="absolute inset-0 bg-emerald-400/20 rounded-3xl blur-2xl animate-pulse scale-150" />
          <div className="relative w-28 h-28 bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-emerald-500/30 transform hover:scale-105 transition-transform">
            <div className="absolute inset-1 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-[20px]" />
            <Activity className="relative w-14 h-14 text-white drop-shadow-lg" />
          </div>
          {/* Cross symbol overlay */}
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
            <span className="text-white font-bold text-lg">+</span>
          </div>
        </div>

        {/* Title */}
        <div className="text-center space-y-3">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight">
            Med AI
            <span className="block text-3xl md:text-4xl font-light mt-1 bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
              Assistant
            </span>
          </h1>
          <p className="text-emerald-200/70 text-lg font-light tracking-wide">
            Drug Recommendation System
          </p>
        </div>

        {/* Tagline */}
        <div className="flex items-center gap-3 text-emerald-300/50 text-sm">
          <div className="w-8 h-px bg-emerald-400/30" />
          <span className="tracking-widest uppercase">Your Health, Our Priority</span>
          <div className="w-8 h-px bg-emerald-400/30" />
        </div>

        {/* Progress bar */}
        <div className="w-64 mt-4">
          <div className="h-1.5 bg-emerald-900/50 rounded-full overflow-hidden backdrop-blur-sm">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 rounded-full transition-all duration-100 ease-linear shadow-sm shadow-emerald-400/50"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-emerald-400/50 text-xs mt-3 text-center tracking-wider">
            {progress < 30 ? 'Initializing...' : progress < 60 ? 'Loading medications database...' : progress < 90 ? 'Setting up AI assistant...' : 'Ready!'}
          </p>
        </div>

        {/* College project credit */}
        <p className="text-emerald-400/30 text-xs mt-8 tracking-wider">
          A College Student Project • 2024
        </p>
      </div>
    </div>
  );
}
