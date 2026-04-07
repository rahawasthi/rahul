import React from 'react';
import { motion } from 'motion/react';
import { Activity, Camera, Shield, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

interface LandingProps {
  onStart: () => void;
}

export default function Landing({ onStart }: LandingProps) {
  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col">
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand/5 rounded-full blur-[120px]" />
      </div>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand/30 bg-brand/5 text-brand text-xs font-mono mb-6">
            <Zap className="w-3 h-3" />
            <span>AI-POWERED PHYSIQUE ANALYSIS</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9]">
            DETECT YOUR <br />
            <span className="text-brand text-glow">MUSCLE MASS</span>
          </h1>
          
          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-12 font-light">
            Professional-grade body composition analysis using advanced CNN models. 
            Get instant insights into your muscle definition, body fat, and personalized growth recommendations.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStart}
            className="group relative px-8 py-4 bg-brand text-dark font-bold rounded-xl overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(0,255,0,0.4)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              START ANALYSIS <Activity className="w-5 h-5" />
            </span>
          </motion.button>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 max-w-6xl w-full pb-20">
          <FeatureCard 
            icon={<Camera className="w-6 h-6 text-brand" />}
            title="Instant Vision"
            description="Upload a photo and let our AI analyze your muscle structure in seconds."
          />
          <FeatureCard 
            icon={<Activity className="w-6 h-6 text-brand" />}
            title="Deep Metrics"
            description="Detailed estimates of muscle density, definition, and body fat percentage."
          />
          <FeatureCard 
            icon={<Shield className="w-6 h-6 text-brand" />}
            title="Privacy First"
            description="Your photos are processed securely and never stored on our servers."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border text-center text-neutral-500 text-sm font-mono">
        &copy; 2026 MUSCLESCAN AI • POWERED BY GEMINI VISION
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="p-8 rounded-2xl bg-surface border border-border hover:border-brand/30 transition-colors"
    >
      <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-neutral-400 text-sm leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
