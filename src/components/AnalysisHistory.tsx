import { Clock, Trash2, ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { useState } from 'react';
import { AnalysisHistoryEntry } from '../types';

interface AnalysisHistoryProps {
  history: AnalysisHistoryEntry[];
  onLoadEntry: (entry: AnalysisHistoryEntry) => void;
  onClearHistory: () => void;
  currentAnalysisId?: string;
}

export default function AnalysisHistory({ history, onLoadEntry, onClearHistory, currentAnalysisId }: AnalysisHistoryProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (history.length === 0) return null;

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30';
    if (score >= 60) return 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30';
    return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/30';
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden mb-8 animate-fade-in">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 sm:p-5 hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-100 to-accent-100 dark:from-brand-900/50 dark:to-accent-900/50 flex items-center justify-center">
            <Clock className="w-4 h-4 text-brand-600 dark:text-brand-400" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
              Analysis History
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {history.length} saved analysis{history.length !== 1 ? 'es' : ''}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!isExpanded && (
            <div className="hidden sm:flex -space-x-2">
              {history.slice(0, 3).map((entry) => (
                <div
                  key={entry.id}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 border-white dark:border-gray-800 ${getScoreColor(entry.score)}`}
                >
                  {entry.score}
                </div>
              ))}
            </div>
          )}
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          )}
        </div>
      </button>

      {/* Expanded History List */}
      {isExpanded && (
        <div className="border-t border-gray-200/50 dark:border-gray-700/50">
          <div className="max-h-64 overflow-y-auto">
            {history.map((entry) => (
              <button
                key={entry.id}
                onClick={() => onLoadEntry(entry)}
                className={`w-full flex items-center gap-4 p-4 hover:bg-gray-50/80 dark:hover:bg-gray-700/40 transition-colors border-b border-gray-100/50 dark:border-gray-700/30 last:border-b-0 ${
                  currentAnalysisId === entry.id ? 'bg-brand-50/50 dark:bg-brand-900/20' : ''
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700/50 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {entry.fileName}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {formatDate(entry.date)}
                  </p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className={`px-2.5 py-1 rounded-lg text-xs font-bold ${getScoreColor(entry.score)}`}>
                    {entry.score}
                  </div>
                  <div className={`px-2.5 py-1 rounded-lg text-xs font-bold ${getScoreColor(entry.atsScore)}`}>
                    ATS {entry.atsScore}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Clear history */}
          <div className="p-3 border-t border-gray-200/50 dark:border-gray-700/50 flex justify-center">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClearHistory();
              }}
              className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear History
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
