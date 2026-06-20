import { Award } from 'lucide-react';
import AnimatedScore from './AnimatedScore';

interface ScoreCardProps {
  score: number;
  atsScore: number;
}

export default function ScoreCard({ score, atsScore }: ScoreCardProps) {
  const getScoreColor = (s: number) => {
    if (s >= 80) return { text: 'text-emerald-500', ring: '#10b981', glow: 'shadow-emerald-500/20' };
    if (s >= 60) return { text: 'text-amber-500', ring: '#f59e0b', glow: 'shadow-amber-500/20' };
    return { text: 'text-red-500', ring: '#ef4444', glow: 'shadow-red-500/20' };
  };

  const getScoreLabel = (s: number) => {
    if (s >= 80) return 'Excellent';
    if (s >= 60) return 'Good';
    if (s >= 40) return 'Fair';
    return 'Needs Work';
  };

  const colors = getScoreColor(score);
  const atsColors = getScoreColor(atsScore);

  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;

  const atsCircumference = 2 * Math.PI * 36;
  const atsOffset = atsCircumference - (atsScore / 100) * atsCircumference;

  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 animate-scale-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-100 to-accent-100 dark:from-brand-900/50 dark:to-accent-900/50 flex items-center justify-center">
          <Award className="w-5 h-5 text-brand-600 dark:text-brand-400" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Resume Score</h2>
      </div>

      <div className="flex flex-col items-center">
        {/* Main Score Ring */}
        <div className="relative w-40 h-40 mb-4">
          <svg className="transform -rotate-90 w-40 h-40" viewBox="0 0 128 128">
            <defs>
              <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="50%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
            </defs>
            <circle
              cx="64"
              cy="64"
              r="54"
              stroke="currentColor"
              strokeWidth="10"
              fill="transparent"
              className="text-gray-200 dark:text-gray-700"
            />
            <circle
              cx="64"
              cy="64"
              r="54"
              stroke={colors.ring}
              strokeWidth="10"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-[1500ms] ease-out"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <AnimatedScore
              target={score}
              className={`text-4xl font-extrabold ${colors.text}`}
              duration={1500}
            />
            <span className="text-xs text-gray-400 dark:text-gray-500 font-medium mt-0.5">of 100</span>
          </div>
        </div>

        <div className={`text-lg font-bold ${colors.text} mb-1`}>
          {getScoreLabel(score)}
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          Overall resume quality
        </p>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent mb-6" />

        {/* ATS Score */}
        <div className="flex items-center gap-4 w-full">
          <div className="relative w-20 h-20 flex-shrink-0">
            <svg className="transform -rotate-90 w-20 h-20" viewBox="0 0 80 80">
              <circle
                cx="40"
                cy="40"
                r="36"
                stroke="currentColor"
                strokeWidth="6"
                fill="transparent"
                className="text-gray-200 dark:text-gray-700"
              />
              <circle
                cx="40"
                cy="40"
                r="36"
                stroke={atsColors.ring}
                strokeWidth="6"
                fill="transparent"
                strokeDasharray={atsCircumference}
                strokeDashoffset={atsOffset}
                className="transition-all duration-[1500ms] ease-out"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <AnimatedScore
                target={atsScore}
                className={`text-lg font-bold ${atsColors.text}`}
                duration={1500}
              />
            </div>
          </div>
          <div>
            <div className="font-semibold text-gray-900 dark:text-white text-sm">ATS Compatibility</div>
            <div className={`text-sm font-medium ${atsColors.text}`}>
              {getScoreLabel(atsScore)}
            </div>
            <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
              Tracking system ready
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
