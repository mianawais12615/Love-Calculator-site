import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, RefreshCw, Sparkles, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { cn } from '@/src/lib/utils';

interface Result {
  score: number;
  message: string;
  category: 'soulmate' | 'perfect' | 'good' | 'neutral' | 'bad';
}

const getLoveMessage = (score: number) => {
  if (score >= 95) return { message: "True Soulmates! A match made in heaven.", category: 'soulmate' as const };
  if (score >= 85) return { message: "Perfect Couple! Your love is legendary.", category: 'perfect' as const };
  if (score >= 70) return { message: "Great Match! Sparks are definitely flying.", category: 'good' as const };
  if (score >= 50) return { message: "Good Potential! There's a sweet connection here.", category: 'neutral' as const };
  return { message: "Friends for now? Or maybe a mystery to solve!", category: 'bad' as const };
};

export const LoveCalculator = () => {
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const calculateLove = async () => {
    if (!name1.trim() || !name2.trim()) return;

    setIsCalculating(true);
    setResult(null);

    // Simulate calculation time
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Deterministic random score based on names
    const combinedNames = (name1.trim() + name2.trim()).toLowerCase().split('').sort().join('');
    let hash = 0;
    for (let i = 0; i < combinedNames.length; i++) {
      hash = ((hash << 5) - hash) + combinedNames.charCodeAt(i);
      hash |= 0; 
    }
    const score = Math.abs(hash % 101);
    
    const { message, category } = getLoveMessage(score);
    setResult({ score, message, category });
    setIsCalculating(false);

    if (score >= 85) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff4d6d', '#ff758f', '#ffffff']
      });
    }
  };

  const handleReset = () => {
    setName1('');
    setName2('');
    setResult(null);
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-12">
      <AnimatePresence mode="wait">
        {!result && !isCalculating ? (
          <motion.div
            key="input-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass-dark p-8 md:p-12 rounded-[2rem] shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Heart size={120} />
            </div>

            <div className="text-center mb-10">
              <h2 className="font-serif italic text-4xl md:text-6xl mb-4 leading-tight text-dark">
                Aura of <span className="text-primary italic">Affection</span>
              </h2>
              <div className="flex items-center justify-center gap-4">
                <div className="h-[1px] w-8 bg-rose-200"></div>
                <p className="text-[10px] text-rose-400 uppercase letter-spacing-wide font-bold">
                  The Cosmic Compatibility Engine
                </p>
                <div className="h-[1px] w-8 bg-rose-200"></div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
                <div className="space-y-3">
                  <label className="text-[10px] uppercase letter-spacing-wide text-rose-300 font-bold ml-1">First Heart</label>
                  <input
                    type="text"
                    value={name1}
                    onChange={(e) => setName1(e.target.value)}
                    placeholder="Valentina Rossi"
                    className="w-full bg-rose-50/50 border-b-2 border-rose-100 px-0 py-3 font-serif text-2xl text-dark focus:outline-none focus:border-primary transition-all placeholder:text-rose-200/50"
                    id="input-name-1"
                  />
                </div>
                
                <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center justify-center z-10">
                  <div className="bg-rose-50 p-2 rounded-full border border-rose-100 shadow-sm">
                    <Heart className="text-rose-200" size={20} />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] uppercase letter-spacing-wide text-rose-300 font-bold ml-1">Second Heart</label>
                  <input
                    type="text"
                    value={name2}
                    onChange={(e) => setName2(e.target.value)}
                    placeholder="Julian Thorne"
                    className="w-full bg-rose-50/50 border-b-2 border-rose-100 px-0 py-3 font-serif text-2xl text-dark focus:outline-none focus:border-primary transition-all placeholder:text-rose-200/50"
                    id="input-name-2"
                  />
                </div>
              </div>

              <button
                onClick={calculateLove}
                disabled={!name1.trim() || !name2.trim()}
                className="w-full relative group overflow-hidden bg-dark hover:bg-dark/95 text-rose-50 font-bold py-5 rounded-full transition-all shadow-xl shadow-rose-900/10 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-3 text-xs tracking-widest uppercase"
                id="calculate-btn"
              >
                <span>Recalculate Destiny</span>
              </button>
            </div>
          </motion.div>
        ) : isCalculating ? (
          <motion.div
            key="calculating"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <div className="relative">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="text-primary"
              >
                <Heart fill="currentColor" size={80} />
              </motion.div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                className="absolute inset-0 border-t-2 border-primary/30 rounded-full"
              />
            </div>
            <p className="mt-8 font-serif text-2xl italic animate-pulse">Scanning Hearts...</p>
            <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest">Finding the cosmic frequencies</p>
          </motion.div>
        ) : (
          <ResultCard 
            score={result!.score} 
            message={result!.message} 
            category={result!.category}
            onReset={handleReset}
            name1={name1}
            name2={name2}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const ResultCard = ({ score, message, category, onReset, name1, name2 }: any) => {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const startTime = Date.now();
    
    const update = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      
      setDisplayScore(Math.floor(easeProgress * score));
      
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };
    
    requestAnimationFrame(update);
  }, [score]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-dark p-10 md:p-16 rounded-[3rem] shadow-soft relative overflow-hidden"
    >
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-rose-100 rounded-full blur-[100px]" />
      
      <div className="text-center relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div className="flex-1 text-center md:text-right">
            <span className="text-[10px] uppercase tracking-[0.3em] text-rose-300 font-bold block mb-2">First Heart</span>
            <div className="font-serif text-3xl md:text-5xl text-dark border-b-2 border-rose-50 pb-2">{name1}</div>
          </div>

          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="absolute inset-0 w-full h-full text-rose-500 opacity-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            <div className="glass w-36 h-36 rounded-full flex flex-col items-center justify-center relative z-10 shadow-soft border-white/80">
              <div className="font-serif text-5xl md:text-6xl font-black text-primary leading-none">
                {displayScore}<span className="text-2xl font-normal opacity-50">%</span>
              </div>
              <div className="bg-primary text-white text-[8px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full mt-2">
                {category}
              </div>
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <span className="text-[10px] uppercase tracking-[0.3em] text-rose-300 font-bold block mb-2">Second Heart</span>
            <div className="font-serif text-3xl md:text-5xl text-dark border-b-2 border-rose-50 pb-2">{name2}</div>
          </div>
        </div>

        <div className="mb-12">
          <motion.h3 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-serif italic text-3xl md:text-4xl text-dark leading-snug max-w-2xl mx-auto"
          >
            "{message}"
          </motion.h3>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button
            onClick={onReset}
            className="px-10 bg-dark text-white font-bold py-5 rounded-full transition-all flex items-center justify-center gap-3 cursor-pointer text-xs tracking-widest uppercase hover:scale-105"
            id="calculate-again-btn"
          >
            <RefreshCw size={14} />
            <span>Recalculate Destiny</span>
          </button>
          <button
            className="px-10 glass text-dark font-bold py-5 rounded-full transition-all flex items-center justify-center gap-3 cursor-pointer text-xs tracking-widest uppercase hover:bg-white/60"
            id="share-btn"
          >
            <Send size={14} />
            <span>Share Secret</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
