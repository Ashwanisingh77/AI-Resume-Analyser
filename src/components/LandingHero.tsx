import { FileText, Sparkles, Shield, BarChart3, ArrowDown, Zap, Target, Brain } from 'lucide-react';

interface LandingHeroProps {
  onGetStarted: () => void;
  onTryDemo: () => void;
}

export default function LandingHero({ onGetStarted, onTryDemo }: LandingHeroProps) {
  const features = [
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Resume Scoring',
      description: 'Get a comprehensive 0–100 score with detailed breakdowns'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'ATS Compatibility',
      description: 'Ensure your resume passes applicant tracking systems'
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Job Description Match',
      description: 'Compare your resume against any job posting'
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: 'AI-Powered Insights',
      description: 'Receive smart suggestions to improve your resume'
    },
  ];

  return (
    <div className="hero-gradient min-h-[90vh] flex flex-col relative overflow-hidden">
      {/* Floating decorative orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-brand-400/20 dark:bg-brand-400/10 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute top-40 right-20 w-96 h-96 bg-accent-400/20 dark:bg-accent-400/10 rounded-full blur-3xl animate-float-delayed pointer-events-none" />
      <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-brand-300/15 dark:bg-brand-600/10 rounded-full blur-3xl animate-float-slow pointer-events-none" />

      {/* Hero Content */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="animate-slide-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-brand-200 dark:border-brand-800 mb-8">
            <Sparkles className="w-4 h-4 text-brand-500" />
            <span className="text-sm font-medium text-brand-700 dark:text-brand-300">
              AI-Powered Resume Analysis
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-slide-up text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
            <span className="text-gray-900 dark:text-white">Land Your Dream Job</span>
            <br />
            <span className="gradient-text">with a Perfect Resume</span>
          </h1>

          {/* Subheading */}
          <p className="animate-slide-up-delayed text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Upload your resume and get instant AI analysis with ATS scoring, skill gap detection, 
            and actionable suggestions — all in seconds, completely free and private.
          </p>

          {/* CTA Buttons */}
          <div className="animate-slide-up-delayed-2 flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button
              onClick={onGetStarted}
              id="hero-cta-analyze"
              className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white rounded-2xl font-semibold text-lg shadow-xl shadow-brand-500/25 hover:shadow-2xl hover:shadow-brand-500/40 transition-all duration-300 hover:-translate-y-0.5"
            >
              <FileText className="w-5 h-5" />
              Analyze Your Resume
              <Zap className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button
              onClick={onTryDemo}
              id="hero-cta-demo"
              className="flex items-center gap-2 px-8 py-4 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 rounded-2xl font-semibold text-lg hover:bg-white dark:hover:bg-gray-800 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <Sparkles className="w-5 h-5 text-accent-500" />
              Try Demo Resume
            </button>
          </div>

          {/* Feature Cards */}
          <div className="animate-slide-up-delayed-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-5 rounded-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-white/40 dark:border-gray-700/40 hover:bg-white/80 dark:hover:bg-gray-800/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-100 to-accent-100 dark:from-brand-900/50 dark:to-accent-900/50 flex items-center justify-center text-brand-600 dark:text-brand-400 mb-3 mx-auto group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                  {feature.title}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="flex justify-center pb-8 animate-bounce">
        <button
          onClick={onGetStarted}
          className="p-2 rounded-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 text-gray-400 hover:text-brand-500 transition-colors"
          aria-label="Scroll to upload"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
