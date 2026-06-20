export interface ResumeAnalysis {
  score: number;
  skills: {
    found: string[];
    missing: string[];
    score: number;
  };
  education: {
    found: string[];
    score: number;
  };
  experience: {
    years: number;
    score: number;
    positions: string[];
  };
  projects: {
    found: number;
    score: number;
  };
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  atsScore: number;
  atsIssues: string[];
  keywords: string[];
  grammarIssues: string[];
  summary: string;
  jobDescriptionMatch?: JobDescriptionMatch;
}

export interface JobRoleMatch {
  role: string;
  matchPercentage: number;
  matchedSkills: string[];
  missingSkills: string[];
  recommendations: string[];
}

export interface JobDescriptionMatch {
  matchPercentage: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  recommendations: string[];
  jobDescriptionSnippet: string;
}

export interface AnalysisHistoryEntry {
  id: string;
  date: string;
  fileName: string;
  score: number;
  atsScore: number;
  analysis: ResumeAnalysis;
  resumeText: string;
}

export type DashboardTab = 'overview' | 'skills' | 'strengths' | 'summary' | 'ats';
