import { Lightbulb } from 'lucide-react';
import { ResumeAnalysis } from '../types';

interface SuggestionsSectionProps {
  analysis: ResumeAnalysis;
}

export default function SuggestionsSection({ analysis }: SuggestionsSectionProps) {
  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-100 to-yellow-100 dark:from-amber-900/50 dark:to-yellow-900/50 flex items-center justify-center">
          <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Actionable Suggestions</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{analysis.suggestions.length} recommendations</p>
        </div>
      </div>

      <div className="space-y-3 stagger-children">
        {analysis.suggestions.map((suggestion, index) => (
          <div
            key={index}
            className="flex gap-4 p-4 rounded-xl bg-amber-50/50 dark:bg-amber-900/10 border border-amber-200/30 dark:border-amber-800/20 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
          >
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-amber-200 to-yellow-200 dark:from-amber-800 dark:to-yellow-800 flex items-center justify-center text-amber-800 dark:text-amber-200 text-sm font-bold">
              {index + 1}
            </div>
            <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed flex-1">{suggestion}</p>
          </div>
        ))}
      </div>

      {analysis.grammarIssues.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-200/50 dark:border-gray-700/50">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            Grammar & Formatting Issues
          </h3>
          <ul className="space-y-2">
            {analysis.grammarIssues.map((issue, index) => (
              <li key={index} className="text-sm text-gray-500 dark:text-gray-400 flex gap-2 items-start">
                <span className="text-amber-500 mt-0.5">•</span>
                <span>{issue}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
