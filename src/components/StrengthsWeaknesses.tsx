import { CheckCircle, AlertCircle } from 'lucide-react';
import { ResumeAnalysis } from '../types';

interface StrengthsWeaknessesProps {
  analysis: ResumeAnalysis;
}

export default function StrengthsWeaknesses({ analysis }: StrengthsWeaknessesProps) {
  return (
    <div className="grid md:grid-cols-2 gap-4 sm:gap-6 animate-fade-in">
      {/* Strengths */}
      <div className="glass-card rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-100 to-green-100 dark:from-emerald-900/50 dark:to-green-900/50 flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Strengths</h2>
        </div>
        <ul className="space-y-3 stagger-children">
          {analysis.strengths.map((strength, index) => (
            <li key={index} className="flex gap-3 p-3 rounded-xl hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10 transition-colors">
              <div className="w-6 h-6 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <span className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed">{strength}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Weaknesses */}
      <div className="glass-card rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-100 to-rose-100 dark:from-red-900/50 dark:to-rose-900/50 flex items-center justify-center">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Areas to Improve</h2>
        </div>
        {analysis.weaknesses.length > 0 ? (
          <ul className="space-y-3 stagger-children">
            {analysis.weaknesses.map((weakness, index) => (
              <li key={index} className="flex gap-3 p-3 rounded-xl hover:bg-red-50/50 dark:hover:bg-red-900/10 transition-colors">
                <div className="w-6 h-6 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <AlertCircle className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                </div>
                <span className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed">{weakness}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="p-6 rounded-xl bg-emerald-50/50 dark:bg-emerald-900/10 border border-emerald-200/30 dark:border-emerald-800/20 text-center">
            <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
            <p className="text-emerald-700 dark:text-emerald-300 font-medium">
              Great job! No major weaknesses detected.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
