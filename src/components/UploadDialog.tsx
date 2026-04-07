import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, Loader2, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { analyzeMuscleMass, MuscleAnalysis } from '../services/gemini';
import { cn } from '../lib/utils';

interface UploadDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function UploadDialog({ isOpen, onClose }: UploadDialogProps) {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<MuscleAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const analysis = await analyzeMuscleMass(image);
      setResult(analysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setError(null);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-surface border border-border rounded-3xl overflow-hidden shadow-2xl"
        >
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Upload className="w-5 h-5 text-brand" />
              Analyze Physique
            </h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-white/5 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-8 max-h-[80vh] overflow-y-auto">
            {!image ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-border rounded-2xl p-12 flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-brand/50 hover:bg-brand/5 transition-all group"
              >
                <div className="w-16 h-16 rounded-full bg-brand/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Upload className="w-8 h-8 text-brand" />
                </div>
                <div className="text-center">
                  <p className="text-lg font-medium">Click to upload or drag and drop</p>
                  <p className="text-neutral-500 text-sm mt-1">Clear photo of upper body or full physique recommended</p>
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />
              </div>
            ) : (
              <div className="space-y-6">
                <div className="relative rounded-2xl overflow-hidden bg-black/40 border border-border aspect-video flex items-center justify-center">
                  <img src={image} alt="Preview" className="max-h-full object-contain" />
                  {!result && !isAnalyzing && (
                    <button 
                      onClick={reset}
                      className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-black/80 rounded-full text-white transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {error && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p className="text-sm">{error}</p>
                  </div>
                )}

                {result ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <ResultStat label="Muscle Mass" value={result.muscleMassEstimate} />
                      <ResultStat label="Body Fat" value={result.bodyFatEstimate} />
                      <ResultStat label="Definition" value={result.muscleDefinition} />
                      <ResultStat label="Confidence" value={`${result.confidenceScore}%`} />
                    </div>

                    <div className="p-6 rounded-2xl bg-brand/5 border border-brand/20">
                      <h3 className="text-brand font-bold mb-4 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5" />
                        Recommendations
                      </h3>
                      <ul className="space-y-3">
                        {result.recommendations.map((rec, i) => (
                          <li key={i} className="flex gap-3 text-sm text-neutral-300">
                            <span className="text-brand font-mono">•</span>
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button 
                      onClick={reset}
                      className="w-full py-4 rounded-xl border border-border hover:bg-white/5 transition-colors font-bold"
                    >
                      ANALYZE ANOTHER PHOTO
                    </button>
                  </motion.div>
                ) : (
                  <button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="w-full py-4 bg-brand text-dark font-bold rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        ANALYZING PHYSIQUE...
                      </>
                    ) : (
                      "RUN AI ANALYSIS"
                    )}
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="p-6 bg-black/20 border-t border-border flex items-center gap-3 text-xs text-neutral-500">
            <Info className="w-4 h-4" />
            <p>AI analysis is an estimation based on visual data. For medical-grade composition, consult a professional DEXA scan.</p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

function ResultStat({ label, value }: { label: string, value: string }) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-border">
      <p className="text-[10px] uppercase tracking-wider text-neutral-500 font-mono mb-1">{label}</p>
      <p className="text-lg font-bold text-white">{value}</p>
    </div>
  );
}
