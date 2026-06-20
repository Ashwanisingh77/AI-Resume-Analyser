import { useState, useEffect, useRef } from 'react';
import { FileText, RotateCcw } from 'lucide-react';
import LandingHero from './components/LandingHero';
import FileUpload from './components/FileUpload';
import ThemeToggle from './components/ThemeToggle';
import LoadingSpinner from './components/LoadingSpinner';
import ScoreCard from './components/ScoreCard';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import StrengthsWeaknesses from './components/StrengthsWeaknesses';
import SuggestionsSection from './components/SuggestionsSection';
import ATSSection from './components/ATSSection';
import JobRoleMatch from './components/JobRoleMatch';
import DownloadReport from './components/DownloadReport';
import AISummary from './components/AISummary';
import TabNav from './components/TabNav';
import AnalysisHistory from './components/AnalysisHistory';
import { parseFile, getExampleResume } from './utils/fileParser';
import { analyzeResume, matchJobRole } from './utils/analyzer';
import { ResumeAnalysis, JobRoleMatch as JobRoleMatchType, DashboardTab, AnalysisHistoryEntry } from './types';

function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [resumeText, setResumeText] = useState<string>('');
  const [jobMatch, setJobMatch] = useState<JobRoleMatchType | null>(null);
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [jobDescription, setJobDescription] = useState('');
  const [history, setHistory] = useState<AnalysisHistoryEntry[]>([]);
  const [currentAnalysisId, setCurrentAnalysisId] = useState<string | undefined>();
  const [currentFileName, setCurrentFileName] = useState('Example Resume');

  const uploadRef = useRef<HTMLDivElement>(null);

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem('analysisHistory');
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  // Save history to localStorage when it changes
  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem('analysisHistory', JSON.stringify(history.slice(0, 20))); // Keep max 20
    }
  }, [history]);

  const scrollToUpload = () => {
    setShowLanding(false);
    setTimeout(() => {
      uploadRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleFileSelect = async (file: File) => {
    setIsAnalyzing(true);
    setJobMatch(null);
    setCurrentFileName(file.name);

    try {
      const text = await parseFile(file);
      await analyzeResumeText(text, file.name);
    } catch (error) {
      console.error('Error parsing file:', error);
      alert('Error parsing file. Please try again or use a different file.');
      setIsAnalyzing(false);
    }
  };

  const handleExampleResume = async () => {
    setShowLanding(false);
    setIsAnalyzing(true);
    setJobMatch(null);
    setCurrentFileName('Example Resume');

    setTimeout(async () => {
      const exampleText = getExampleResume();
      await analyzeResumeText(exampleText, 'Example Resume');
    }, 300);
  };

  const analyzeResumeText = async (text: string, fileName: string) => {
    setTimeout(() => {
      const result = analyzeResume(text, jobDescription);
      setAnalysis(result);
      setResumeText(text);
      setActiveTab('overview');

      // Save to history
      const entryId = Date.now().toString();
      const newEntry: AnalysisHistoryEntry = {
        id: entryId,
        date: new Date().toISOString(),
        fileName: fileName,
        score: result.score,
        atsScore: result.atsScore,
        analysis: result,
        resumeText: text,
      };
      setCurrentAnalysisId(entryId);
      setHistory(prev => [newEntry, ...prev]);

      setIsAnalyzing(false);
    }, 2500);
  };

  const handleJobRoleMatch = (role: string) => {
    const match = matchJobRole(resumeText, role);
    setJobMatch(match);
  };

  const handleReset = () => {
    setAnalysis(null);
    setResumeText('');
    setJobMatch(null);
    setJobDescription('');
    setActiveTab('overview');
    setCurrentAnalysisId(undefined);
    setShowLanding(false);
  };

  const handleLoadHistoryEntry = (entry: AnalysisHistoryEntry) => {
    setAnalysis(entry.analysis);
    setResumeText(entry.resumeText);
    setCurrentAnalysisId(entry.id);
    setCurrentFileName(entry.fileName);
    setJobMatch(null);
    setActiveTab('overview');
    setShowLanding(false);
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('analysisHistory');
  };

  const renderTabContent = () => {
    if (!analysis) return null;

    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <ScoreCard score={analysis.score} atsScore={analysis.atsScore} />
              </div>
              <div className="lg:col-span-2">
                <ExperienceSection analysis={analysis} />
              </div>
            </div>
            <SuggestionsSection analysis={analysis} />
            <JobRoleMatch onMatch={handleJobRoleMatch} matchResult={jobMatch} />
          </div>
        );
      case 'skills':
        return <SkillsSection analysis={analysis} />;
      case 'strengths':
        return (
          <div className="space-y-6">
            <StrengthsWeaknesses analysis={analysis} />
            <SuggestionsSection analysis={analysis} />
          </div>
        );
      case 'summary':
        return <AISummary analysis={analysis} />;
      case 'ats':
        return (
          <div className="space-y-6">
            <ATSSection analysis={analysis} />
            <JobRoleMatch onMatch={handleJobRoleMatch} matchResult={jobMatch} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={() => {
                setShowLanding(true);
                setAnalysis(null);
                setResumeText('');
                setJobMatch(null);
                setJobDescription('');
              }}
              className="flex items-center gap-3 group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-accent-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:shadow-brand-500/40 transition-shadow">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
                  AI Resume Analyzer
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight">
                  AI-powered resume insights
                </p>
              </div>
            </button>
            <div className="flex items-center gap-2 sm:gap-3">
              {analysis && (
                <button
                  onClick={handleReset}
                  id="new-analysis-btn"
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/20 rounded-xl transition-all duration-200"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span className="hidden sm:inline">New Analysis</span>
                </button>
              )}
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Landing Page */}
      {showLanding && !analysis && !isAnalyzing && (
        <LandingHero
          onGetStarted={scrollToUpload}
          onTryDemo={handleExampleResume}
        />
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Upload Section */}
        {!analysis && !isAnalyzing && !showLanding && (
          <div ref={uploadRef} className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
            <div className="text-center mb-8">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
                Upload Your Resume
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl mx-auto">
                Drop your resume below and optionally paste a job description for targeted analysis
              </p>
            </div>
            <FileUpload
              onFileSelect={handleFileSelect}
              onExampleResume={handleExampleResume}
              isAnalyzing={isAnalyzing}
              jobDescription={jobDescription}
              onJobDescriptionChange={setJobDescription}
            />
          </div>
        )}

        {/* Loading State */}
        {isAnalyzing && <LoadingSpinner />}

        {/* Dashboard */}
        {analysis && !isAnalyzing && (
          <div className="animate-fadeIn">
            {/* Current file indicator */}
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="text-sm text-gray-400 dark:text-gray-500">Analyzing:</span>
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-200 px-3 py-1 rounded-lg bg-brand-50 dark:bg-brand-900/20 border border-brand-100 dark:border-brand-800/30">
                {currentFileName}
              </span>
            </div>

            {/* History */}
            <AnalysisHistory
              history={history}
              onLoadEntry={handleLoadHistoryEntry}
              onClearHistory={handleClearHistory}
              currentAnalysisId={currentAnalysisId}
            />

            {/* Tab Navigation */}
            <TabNav activeTab={activeTab} onTabChange={setActiveTab} />

            {/* Tab Content */}
            <div role="tabpanel" id={`panel-${activeTab}`} aria-labelledby={`tab-${activeTab}`}>
              {renderTabContent()}
            </div>

            {/* Download Section */}
            <div className="mt-8">
              <DownloadReport analysis={analysis} resumeText={resumeText} />
            </div>

            {/* Footer */}
            <div className="text-center text-sm text-gray-400 dark:text-gray-500 py-8 mt-4">
              <p>Analysis saved to browser. Your data stays private and secure.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
