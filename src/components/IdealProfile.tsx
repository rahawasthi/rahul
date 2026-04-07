import { motion } from 'motion/react';
import { Trophy, Target, TrendingUp, Dumbbell, Flame, Heart } from 'lucide-react';
import { cn } from '../lib/utils';

export default function IdealProfile() {
  const profiles = [
    {
      title: "Athletic Lean",
      bodyFat: "10-12%",
      muscleMass: "Moderate",
      focus: "Definition & Agility",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      border: "border-blue-400/20"
    },
    {
      title: "Bodybuilder",
      bodyFat: "6-9%",
      muscleMass: "High",
      focus: "Hypertrophy & Symmetry",
      icon: <Trophy className="w-6 h-6" />,
      color: "text-brand",
      bg: "bg-brand/10",
      border: "border-brand/20"
    },
    {
      title: "Powerlifter",
      bodyFat: "15-20%",
      muscleMass: "Very High",
      focus: "Strength & Power",
      icon: <Dumbbell className="w-6 h-6" />,
      color: "text-orange-400",
      bg: "bg-orange-400/10",
      border: "border-orange-400/20"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">IDEAL <span className="text-brand">PROFILES</span></h2>
        <p className="text-neutral-400 max-w-2xl mx-auto">
          Compare your current physique with industry-standard fitness benchmarks. 
          Each profile represents a different training focus and body composition goal.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {profiles.map((profile, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "p-8 rounded-3xl border transition-all hover:scale-[1.02]",
              profile.bg,
              profile.border
            )}
          >
            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6", profile.bg, "border", profile.border)}>
              <div className={profile.color}>{profile.icon}</div>
            </div>
            <h3 className="text-2xl font-bold mb-6">{profile.title}</h3>
            
            <div className="space-y-4">
              <ProfileMetric label="Body Fat" value={profile.bodyFat} />
              <ProfileMetric label="Muscle Mass" value={profile.muscleMass} />
              <ProfileMetric label="Primary Focus" value={profile.focus} />
            </div>

            <div className="mt-8 pt-8 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 uppercase tracking-widest">
                <Target className="w-4 h-4" />
                Target Benchmarks
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Benchmark Table */}
      <div className="mt-20 p-8 rounded-3xl bg-surface border border-border overflow-hidden">
        <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
          <Flame className="w-6 h-6 text-brand" />
          Physique Benchmarks by Category
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="py-4 px-4 text-xs font-mono text-neutral-500 uppercase tracking-widest">Category</th>
                <th className="py-4 px-4 text-xs font-mono text-neutral-500 uppercase tracking-widest">Low Definition</th>
                <th className="py-4 px-4 text-xs font-mono text-neutral-500 uppercase tracking-widest">Moderate</th>
                <th className="py-4 px-4 text-xs font-mono text-neutral-500 uppercase tracking-widest">Professional</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <TableRow label="Abdominal Definition" v1="Soft" v2="Visible" v3="Deeply Etched" />
              <TableRow label="Vascularity" v1="None" v2="Forearms" v3="Full Body" />
              <TableRow label="Muscle Separation" v1="Low" v2="Moderate" v3="High" />
              <TableRow label="Body Fat %" v1="20%+" v2="12-15%" v3="<8%" />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ProfileMetric({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
      <span className="text-neutral-400 text-sm">{label}</span>
      <span className="font-bold text-sm">{value}</span>
    </div>
  );
}

function TableRow({ label, v1, v2, v3 }: { label: string, v1: string, v2: string, v3: string }) {
  return (
    <tr className="border-b border-border last:border-0 hover:bg-white/5 transition-colors">
      <td className="py-4 px-4 font-medium">{label}</td>
      <td className="py-4 px-4 text-neutral-400">{v1}</td>
      <td className="py-4 px-4 text-neutral-400">{v2}</td>
      <td className="py-4 px-4 text-brand font-medium">{v3}</td>
    </tr>
  );
}
