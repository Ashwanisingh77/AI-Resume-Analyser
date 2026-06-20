import { Loader2, FileSearch, Brain, BarChart3, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

const steps = [
  { icon: <FileSearch className="w-5 h-5" />, label: 'Reading your file', sublabel: 'Extracting document contents' },
  { icon: <Brain className="w-5 h-5" />, label: 'Analyzing content', sublabel: 'Evaluating skills and experience' },
  { icon: <BarChart3 className="w-5 h-5" />, label: 'Computing scores', sublabel: 'Running ATS and quality checks' },
  { icon: <Sparkles className="w-5 h-5" />, label: 'Generating insights', sublabel: 'Building your personalized report' },
];

export default function LoadingSpinner() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) return prev + 1;
        return prev;
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-16 sm:py-24 animate-fade-in">
      {/* Animated loader ring */}
      <div className="relative w-24 h-24 mb-8">
        <div className="absolute inset-0 rounded-full border-4 border-gray-200 dark:border-gray-700" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-brand-500 border-r-accent-500 animate-spin" />
        <div className="absolute inset-2 rounded-full border-4 border-transparent border-b-brand-400 border-l-accent-400 animate-spin-slow" style={{ animationDirection: 'reverse' }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-brand-500 animate-pulse" />
        </div>
      </div>

      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        Analyzing Your Resume
      </h3>
      <p className="text-gray-500 dark:text-gray-400 mb-10">
        This will take just a moment…
      </p>

      {/* Progress Steps */}
      <div className="w-full max-w-sm space-y-3">
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isDone = index < currentStep;

          return (
            <div
              key={index}
              className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-500 ${
                isActive
                  ? 'bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-800/50 scale-[1.02]'
                  : isDone
                  ? 'opacity-60'
                  : 'opacity-30'
              }`}
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                isActive
                  ? 'bg-gradient-to-br from-brand-500 to-accent-500 text-white'
                  : isDone
                  ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-400'
              }`}>
                {isDone ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  step.icon
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className={`text-sm font-semibold ${
                  isActive ? 'text-brand-700 dark:text-brand-300' : 'text-gray-700 dark:text-gray-300'
                }`}>
                  {step.label}
                </div>
                <div className="text-xs text-gray-400 dark:text-gray-500 truncate">
                  {step.sublabel}
                </div>
              </div>
              {isActive && (
                <div className="w-5 h-5 flex-shrink-0">
                  <Loader2 className="w-5 h-5 text-brand-500 animate-spin" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Progress bar */}
      <div className="w-full max-w-sm mt-6">
        <div className="w-full h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500 transition-all duration-700 ease-out"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
