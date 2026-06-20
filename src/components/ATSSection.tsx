import { Shield, AlertTriangle, CheckCircle } from 'lucide-react';
import { ResumeAnalysis } from '../types';
import AnimatedScore from './AnimatedScore';

interface ATSSectionProps {
  analysis: ResumeAnalysis;
}

export default function ATSSection({ analysis }: ATSSectionProps) {
  const getATSColor = (score: number) => {
    if (score >= 80) return 'text-emerald-500';
    if (score >= 60) return 'text-amber-500';
    return 'text-red-500';
  };

  const getATSBarColor = (score: number) => {
    if (score >= 80) return 'from-emerald-500 to-teal-500';
    if (score >= 60) return 'from-amber-500 to-yellow-500';
    return 'from-red-500 to-rose-500';
  };

  const getATSLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    return 'Needs Work';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* ATS Score Card */}
      <div className="glass-card rounded-2xl p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-100 to-brand-100 dark:from-blue-900/50 dark:to-brand-900/50 flex items-center justify-center">
              <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">ATS Optimization</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Applicant Tracking System</p>
            </div>
          </div>
          <div className="text-right">
            <AnimatedScore
              target={analysis.atsScore}
              suffix="%"
              className={`text-3xl font-extrabold ${getATSColor(analysis.atsScore)}`}
              duration={1500}
            />
            <div className={`text-sm font-medium ${getATSColor(analysis.atsScore)}`}>
              {getATSLabel(analysis.atsScore)}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${getATSBarColor(analysis.atsScore)} animate-progress`}
              style={{ width: `${analysis.atsScore}%` }}
            />
          </div>
        </div>

        {/* Issues */}
        {analysis.atsIssues.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              Issues Found ({analysis.atsIssues.length})
            </h3>
            <div className="space-y-2 stagger-children">
              {analysis.atsIssues.map((issue, index) => (
                <div
                  key={index}
                  className="flex gap-3 p-3 rounded-xl bg-amber-50/50 dark:bg-amber-900/10 border border-amber-200/30 dark:border-amber-800/20"
                >
                  <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 dark:text-gray-300 text-sm">{issue}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {analysis.atsScore >= 80 && analysis.atsIssues.length === 0 && (
          <div className="p-5 rounded-xl bg-emerald-50/50 dark:bg-emerald-900/10 border border-emerald-200/30 dark:border-emerald-800/20 text-center">
            <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
            <p className="text-emerald-700 dark:text-emerald-300 font-medium text-sm">
              Your resume is well-optimized for ATS systems!
            </p>
          </div>
        )}
      </div>

      {/* Keywords Found */}
      {analysis.keywords.length > 0 && (
        <div className="glass-card rounded-2xl p-6 sm:p-8">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-500" />
            Detected Keywords ({analysis.keywords.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {analysis.keywords.map((keyword, index) => (
              <span
                key={index}
                className="px-2.5 py-1 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 rounded-lg text-xs font-medium border border-brand-200/30 dark:border-brand-800/30"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
