import { Code, Plus, Target } from 'lucide-react';
import { ResumeAnalysis } from '../types';

interface SkillsSectionProps {
  analysis: ResumeAnalysis;
}

export default function SkillsSection({ analysis }: SkillsSectionProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Skills Score + Found Skills */}
      <div className="glass-card rounded-2xl p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-100 to-brand-100 dark:from-purple-900/50 dark:to-brand-900/50 flex items-center justify-center">
              <Code className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Skills Analysis</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">{analysis.skills.found.length} skills detected</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-extrabold gradient-text">
              {analysis.skills.score}%
            </div>
            <div className="text-xs text-gray-400 dark:text-gray-500 font-medium">Skills Score</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500 animate-progress"
              style={{ width: `${analysis.skills.score}%` }}
            />
          </div>
        </div>

        {/* Found Skills */}
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Found Skills ({analysis.skills.found.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {analysis.skills.found.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 rounded-xl text-sm font-medium border border-emerald-200/50 dark:border-emerald-800/30 hover:scale-105 transition-transform cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {analysis.skills.missing.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3 flex items-center gap-2">
                <Plus className="w-4 h-4 text-gray-400" />
                Suggested Skills to Add
              </h3>
              <div className="flex flex-wrap gap-2">
                {analysis.skills.missing.slice(0, 8).map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-gray-100 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 rounded-xl text-sm border border-gray-200/50 dark:border-gray-600/30 border-dashed hover:border-brand-300 dark:hover:border-brand-600 hover:text-brand-600 dark:hover:text-brand-400 transition-colors cursor-default"
                  >
                    + {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Job Description Match */}
      {analysis.jobDescriptionMatch && (
        <div className="glass-card rounded-2xl p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-100 to-cyan-100 dark:from-teal-900/50 dark:to-cyan-900/50 flex items-center justify-center">
                <Target className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Job Description Match</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">Keyword comparison results</p>
              </div>
            </div>
            <div className="text-right">
              <div className={`text-3xl font-extrabold ${
                analysis.jobDescriptionMatch.matchPercentage >= 70 ? 'text-emerald-500' :
                analysis.jobDescriptionMatch.matchPercentage >= 50 ? 'text-amber-500' : 'text-red-500'
              }`}>
                {analysis.jobDescriptionMatch.matchPercentage}%
              </div>
              <div className="text-xs text-gray-400 dark:text-gray-500 font-medium">JD Match</div>
            </div>
          </div>

          {/* Match progress bar */}
          <div className="mb-6">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
              <div
                className={`h-full rounded-full animate-progress ${
                  analysis.jobDescriptionMatch.matchPercentage >= 70 ? 'bg-emerald-500' :
                  analysis.jobDescriptionMatch.matchPercentage >= 50 ? 'bg-amber-500' : 'bg-red-500'
                }`}
                style={{ width: `${analysis.jobDescriptionMatch.matchPercentage}%` }}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Matched Keywords ({analysis.jobDescriptionMatch.matchedKeywords.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {analysis.jobDescriptionMatch.matchedKeywords.map((kw, i) => (
                  <span key={i} className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 rounded-lg text-xs font-medium">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                Missing Keywords ({analysis.jobDescriptionMatch.missingKeywords.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {analysis.jobDescriptionMatch.missingKeywords.map((kw, i) => (
                  <span key={i} className="px-2.5 py-1 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 rounded-lg text-xs font-medium">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="space-y-2">
            {analysis.jobDescriptionMatch.recommendations.map((rec, i) => (
              <div key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-300">
                <span className="text-teal-500 flex-shrink-0">→</span>
                {rec}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
