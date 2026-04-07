import React, { useState } from 'react';
import Landing from './components/Landing';
import UploadDialog from './components/UploadDialog';
import IdealProfile from './components/IdealProfile';
import { cn } from './lib/utils';
import { LayoutDashboard, Target, Info } from 'lucide-react';

export default function App() {
  const [isLanding, setIsLanding] = useState(true);
  const [activeTab, setActiveTab] = useState<'analysis' | 'ideal'>('analysis');
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  if (isLanding) {
    return <Landing onStart={() => setIsLanding(false)} />;
  }

  return (
    <div className="min-h-screen bg-dark text-white flex flex-col">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-40 bg-dark/80 backdrop-blur-md border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setIsLanding(true)}>
          <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center">
            <Target className="w-5 h-5 text-dark" />
          </div>
          <span className="font-bold tracking-tighter text-xl">MUSCLESCAN <span className="text-brand">AI</span></span>
        </div>

        <div className="flex items-center gap-1 bg-surface p-1 rounded-xl border border-border">
          <TabButton 
            active={activeTab === 'analysis'} 
            onClick={() => setActiveTab('analysis')}
            icon={<LayoutDashboard className="w-4 h-4" />}
            label="Analysis"
          />
          <TabButton 
            active={activeTab === 'ideal'} 
            onClick={() => setActiveTab('ideal')}
            icon={<Target className="w-4 h-4" />}
            label="Ideal Profile"
          />
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => setIsUploadOpen(true)}
            className="px-4 py-2 bg-brand text-dark font-bold rounded-lg text-sm transition-transform hover:scale-105"
          >
            NEW ANALYSIS
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {activeTab === 'analysis' ? (
          <div className="max-w-6xl mx-auto px-6 py-20 text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">READY TO <span className="text-brand">ANALYZE?</span></h2>
            <p className="text-neutral-400 max-w-2xl mx-auto mb-12">
              Upload your physique photo to get a detailed breakdown of your muscle mass, 
              body fat, and personalized fitness recommendations.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="p-10 rounded-3xl bg-surface border border-border flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-brand/10 flex items-center justify-center mb-6">
                  <LayoutDashboard className="w-8 h-8 text-brand" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Start Analysis</h3>
                <p className="text-neutral-400 text-sm mb-8">Get instant AI-powered insights into your current physique.</p>
                <button 
                  onClick={() => setIsUploadOpen(true)}
                  className="w-full py-4 bg-brand text-dark font-bold rounded-xl transition-all hover:shadow-[0_0_20px_rgba(0,255,0,0.3)]"
                >
                  UPLOAD PHOTO
                </button>
              </div>

              <div className="p-10 rounded-3xl bg-surface border border-border flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-blue-400/10 flex items-center justify-center mb-6">
                  <Info className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4">How it works</h3>
                <p className="text-neutral-400 text-sm mb-8">Our CNN model analyzes muscle separation, vascularity, and density.</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <Tag label="CNN Vision" />
                  <Tag label="Gemini 3" />
                  <Tag label="Real-time" />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <IdealProfile />
        )}
      </main>

      {/* Upload Dialog */}
      <UploadDialog isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border bg-black/40">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="text-neutral-500 text-sm font-mono">
            &copy; 2026 MUSCLESCAN AI • ALL RIGHTS RESERVED
          </div>
          <div className="flex md:justify-end gap-6 text-neutral-500 text-sm">
            <a href="#" className="hover:text-brand transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
        active ? "bg-brand text-dark shadow-lg" : "text-neutral-400 hover:bg-white/5 hover:text-white"
      )}
    >
      {icon}
      {label}
    </button>
  );
}

function Tag({ label }: { label: string }) {
  return (
    <span className="px-3 py-1 rounded-full bg-white/5 border border-border text-[10px] uppercase tracking-widest text-neutral-500">
      {label}
    </span>
  );
}

