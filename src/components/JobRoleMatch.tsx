import { Target, TrendingUp, X } from 'lucide-react';
import { useState } from 'react';
import { JobRoleMatch as JobRoleMatchType } from '../types';

interface JobRoleMatchProps {
  onMatch: (role: string) => void;
  matchResult: JobRoleMatchType | null;
}

export default function JobRoleMatch({ onMatch, matchResult }: JobRoleMatchProps) {
  const [jobRole, setJobRole] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (jobRole.trim()) {
      onMatch(jobRole.trim());
    }
  };

  const getMatchColor = (percentage: number) => {
    if (percentage >= 80) return 'text-emerald-500';
    if (percentage >= 60) return 'text-amber-500';
    return 'text-red-500';
  };

  const getMatchBarColor = (percentage: number) => {
    if (percentage >= 80) return 'from-emerald-500 to-teal-500';
    if (percentage >= 60) return 'from-amber-500 to-yellow-500';
    return 'from-red-500 to-rose-500';
  };

  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-100 to-cyan-100 dark:from-teal-900/50 dark:to-cyan-900/50 flex items-center justify-center">
          <Target className="w-5 h-5 text-teal-600 dark:text-teal-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Job Role Matching</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Compare against standard role requirements</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            value={jobRole}
            onChange={(e) => setJobRole(e.target.value)}
            placeholder="Enter job role (e.g., Software Engineer)"
            id="job-role-input"
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white/50 dark:bg-gray-700/50 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-teal-500/30 focus:border-teal-400 dark:focus:border-teal-500 outline-none text-sm transition-all"
          />
          <button
            type="submit"
            id="job-role-match-btn"
            className="px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white rounded-xl font-medium transition-all duration-300 shadow-lg shadow-teal-500/20 hover:shadow-xl hover:shadow-teal-500/30 hover:-translate-y-0.5"
          >
            Match
          </button>
        </div>
      </form>

      {matchResult && (
        <div className="space-y-6 animate-fade-in">
          <div className="text-center p-6 rounded-xl bg-gray-50/50 dark:bg-gray-900/30 border border-gray-100 dark:border-gray-700/30">
            <div className={`text-5xl font-extrabold ${getMatchColor(matchResult.matchPercentage)} mb-2`}>
              {matchResult.matchPercentage}%
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Match for <span className="font-semibold text-gray-700 dark:text-gray-200">{matchResult.role}</span>
            </p>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-4 overflow-hidden">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${getMatchBarColor(matchResult.matchPercentage)} animate-progress`}
                style={{ width: `${matchResult.matchPercentage}%` }}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                Matched ({matchResult.matchedSkills.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {matchResult.matchedSkills.map((skill, index) => (
                  <span key={index} className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 rounded-lg text-xs font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3 flex items-center gap-2">
                <X className="w-4 h-4 text-red-500" />
                Missing ({matchResult.missingSkills.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {matchResult.missingSkills.map((skill, index) => (
                  <span key={index} className="px-2.5 py-1 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 rounded-lg text-xs font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
              Recommendations
            </h3>
            <ul className="space-y-2">
              {matchResult.recommendations.map((rec, index) => (
                <li key={index} className="flex gap-2 text-gray-600 dark:text-gray-300 text-sm">
                  <span className="text-teal-500 flex-shrink-0">→</span>
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
