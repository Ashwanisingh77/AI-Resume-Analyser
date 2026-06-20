import { Sparkles, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { ResumeAnalysis } from '../types';

interface AISummaryProps {
  analysis: ResumeAnalysis;
}

export default function AISummary({ analysis }: AISummaryProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(analysis.summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = analysis.summary;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-100 to-brand-100 dark:from-accent-900/50 dark:to-brand-900/50 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-accent-600 dark:text-accent-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">AI Candidate Summary</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Generated profile overview</p>
          </div>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-700/50 hover:bg-gray-200 dark:hover:bg-gray-600/50 text-gray-600 dark:text-gray-300 text-sm font-medium transition-all duration-200"
          aria-label="Copy summary"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-green-500" />
              <span className="text-green-600 dark:text-green-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span className="hidden sm:inline">Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Summary content */}
      <div className="relative">
        <div className="absolute -left-2 top-0 bottom-0 w-1 rounded-full bg-gradient-to-b from-brand-500 via-accent-500 to-brand-400" />
        <div className="pl-6">
          <p className="text-gray-700 dark:text-gray-200 leading-relaxed text-base sm:text-lg">
            {analysis.summary}
          </p>
        </div>
      </div>

      {/* Key metrics bar */}
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-xl bg-brand-50 dark:bg-brand-900/20 border border-brand-100 dark:border-brand-800/30 text-center">
          <div className="text-2xl font-bold text-brand-600 dark:text-brand-400">{analysis.skills.found.length}</div>
          <div className="text-xs text-brand-600/70 dark:text-brand-400/70 font-medium">Skills Found</div>
        </div>
        <div className="p-3 rounded-xl bg-accent-50 dark:bg-accent-900/20 border border-accent-100 dark:border-accent-800/30 text-center">
          <div className="text-2xl font-bold text-accent-600 dark:text-accent-400">{analysis.experience.years}</div>
          <div className="text-xs text-accent-600/70 dark:text-accent-400/70 font-medium">Years Exp.</div>
        </div>
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/30 text-center">
          <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{analysis.projects.found}</div>
          <div className="text-xs text-emerald-600/70 dark:text-emerald-400/70 font-medium">Projects</div>
        </div>
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800/30 text-center">
          <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">{analysis.education.found.length}</div>
          <div className="text-xs text-amber-600/70 dark:text-amber-400/70 font-medium">Education</div>
        </div>
      </div>
    </div>
  );
}
