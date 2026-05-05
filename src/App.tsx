/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Background } from './components/Background';
import { LoveCalculator } from './components/LoveCalculator';
import { Sparkles, Heart, Github, Twitter, Instagram } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen relative flex flex-col items-center selection:bg-primary/30">
      <Background />
      
      {/* Header / Nav */}
      <nav className="w-full max-w-7xl px-6 py-8 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <div className="bg-rose-900 p-2.5 rounded-xl rotate-12 shadow-lg">
            <Heart className="text-rose-50 fill-rose-50" size={18} />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-dark">Amora</span>
        </div>
        <div className="hidden md:flex items-center gap-10 text-[10px] font-bold uppercase letter-spacing-wide text-rose-300">
          <a href="#" className="hover:text-primary transition-colors">Aura magic</a>
          <a href="#" className="hover:text-primary transition-colors">Celestial Bonds</a>
          <a href="#" className="hover:text-primary transition-colors">Poetic Soul</a>
        </div>
        <button className="glass px-6 py-2.5 rounded-full text-[10px] font-bold uppercase letter-spacing-wide hover:bg-white/60 transition-all cursor-pointer text-dark">
          Sync Hearts
        </button>
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full flex flex-col items-center justify-center py-10 z-10">
        {/* Hero Section */}
        <div className="text-center mb-16 px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white glass text-rose-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-8"
          >
            <Sparkles size={12} className="text-primary" />
            <span>The Cosmic Compatibility Engine</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="font-serif italic text-6xl md:text-9xl mb-8 leading-[0.85] max-w-4xl mx-auto text-dark"
          >
            Aura of <span className="text-primary">Affection</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-rose-300 font-serif italic text-xl md:text-2xl max-w-xl mx-auto"
          >
            "Whatever our souls are made of, his and mine are the same."
          </motion.p>
        </div>

        {/* Form Container */}
        <LoveCalculator />

        {/* Quotes Selection */}
        <section className="w-full max-w-5xl px-6 py-32 border-t border-rose-100 mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="space-y-6">
              <h3 className="font-serif italic text-4xl md:text-5xl text-dark leading-tight">"Love isn't finding the perfect person, it's seeing an imperfect person perfectly."</h3>
              <div className="flex items-center gap-4">
                <div className="h-[1px] w-8 bg-rose-200"></div>
                <span className="text-[10px] uppercase letter-spacing-wide text-rose-300 font-bold">— Sam Keen</span>
              </div>
            </div>
            <div className="flex flex-col gap-8 text-right md:items-end">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase letter-spacing-wide text-rose-300 font-bold">Sync Date</span>
                <span className="font-serif text-2xl text-dark italic">May 05, 2026</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase letter-spacing-wide text-rose-300 font-bold">Celestial Cycle</span>
                <span className="font-serif text-2xl text-dark italic">Lyra's Zenith</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-rose-100 py-20 px-6 z-10 bg-white/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <div className="bg-dark p-2 rounded-lg">
                <Heart className="text-rose-50 fill-rose-50" size={16} />
              </div>
              <span className="font-serif text-xl font-bold text-dark">Amora</span>
            </div>
            <p className="text-rose-300 max-w-xs text-xs font-bold uppercase letter-spacing-wide">
              The Cosmic Compatibility Engine
            </p>
          </div>
          
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-6">
              <a href="#" className="text-rose-300 hover:text-primary transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-rose-300 hover:text-primary transition-colors"><Twitter size={20} /></a>
            </div>
            <div className="h-8 w-[1px] bg-rose-100"></div>
            <p className="text-[10px] font-bold uppercase letter-spacing-wide text-rose-300">
              © 2026 Amora Love Labs
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
