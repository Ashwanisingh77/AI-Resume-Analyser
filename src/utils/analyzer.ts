import { ResumeAnalysis, JobRoleMatch, JobDescriptionMatch } from '../types';

const COMMON_SKILLS = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'React', 'Node.js', 'Angular',
  'Vue.js', 'HTML', 'CSS', 'SQL', 'MongoDB', 'PostgreSQL', 'AWS', 'Azure',
  'Docker', 'Kubernetes', 'Git', 'REST API', 'GraphQL', 'Agile', 'Scrum',
  'Machine Learning', 'AI', 'Data Analysis', 'Leadership', 'Communication',
  'Problem Solving', 'Team Collaboration', 'Project Management', 'C++', 'C#',
  'Ruby', 'Go', 'Rust', 'Swift', 'Kotlin', 'PHP', 'Redis', 'Elasticsearch',
  'Terraform', 'Jenkins', 'CI/CD', 'Linux', 'Firebase', 'Tailwind CSS',
  'Next.js', 'Express', 'Django', 'Flask', 'Spring Boot', 'Microservices'
];

const ATS_KEYWORDS = [
  'experience', 'skills', 'education', 'projects', 'achievements',
  'responsibilities', 'technologies', 'certifications', 'languages'
];

const EDUCATION_KEYWORDS = [
  'Bachelor', 'Master', 'PhD', 'Degree', 'University', 'College',
  'GPA', 'Computer Science', 'Engineering', 'MBA', 'Certification'
];

export function analyzeResume(resumeText: string, jobDescription?: string): ResumeAnalysis {
  const text = resumeText.toLowerCase();

  const foundSkills = COMMON_SKILLS.filter(skill =>
    text.includes(skill.toLowerCase())
  );

  const missingSkills = COMMON_SKILLS.filter(skill =>
    !text.includes(skill.toLowerCase())
  ).slice(0, 10);

  const foundEducation = EDUCATION_KEYWORDS.filter(keyword =>
    text.includes(keyword.toLowerCase())
  );

  const experienceYears = extractExperienceYears(text);
  const positions = extractPositions(resumeText);
  const projectCount = countProjects(text);

  const skillsScore = Math.min(100, (foundSkills.length / 15) * 100);
  const educationScore = Math.min(100, (foundEducation.length / 5) * 100);
  const experienceScore = Math.min(100, (experienceYears / 5) * 100);
  const projectsScore = Math.min(100, (projectCount / 3) * 100);

  const overallScore = Math.round(
    (skillsScore * 0.35 + educationScore * 0.2 + experienceScore * 0.3 + projectsScore * 0.15)
  );

  const atsScore = calculateATSScore(text, resumeText);
  const atsIssues = identifyATSIssues(text, resumeText);

  const strengths = identifyStrengths(foundSkills.length, experienceYears, projectCount, text);
  const weaknesses = identifyWeaknesses(foundSkills.length, experienceYears, projectCount, text);
  const suggestions = generateSuggestions(foundSkills.length, experienceYears, projectCount, text);

  const grammarIssues = performBasicGrammarCheck(resumeText);

  const summary = generateCandidateSummary(foundSkills, experienceYears, positions, foundEducation, projectCount, overallScore);

  let jobDescriptionMatch: JobDescriptionMatch | undefined;
  if (jobDescription && jobDescription.trim().length > 0) {
    jobDescriptionMatch = matchJobDescription(resumeText, jobDescription);
  }

  return {
    score: overallScore,
    skills: {
      found: foundSkills,
      missing: missingSkills,
      score: Math.round(skillsScore)
    },
    education: {
      found: foundEducation,
      score: Math.round(educationScore)
    },
    experience: {
      years: experienceYears,
      score: Math.round(experienceScore),
      positions
    },
    projects: {
      found: projectCount,
      score: Math.round(projectsScore)
    },
    strengths,
    weaknesses,
    suggestions,
    atsScore,
    atsIssues,
    keywords: foundSkills.concat(foundEducation),
    grammarIssues,
    summary,
    jobDescriptionMatch
  };
}

export function matchJobRole(resumeText: string, jobRole: string): JobRoleMatch {
  const roleSkillsMap: { [key: string]: string[] } = {
    'software engineer': ['JavaScript', 'Python', 'Java', 'React', 'Node.js', 'Git', 'SQL', 'REST API'],
    'frontend developer': ['HTML', 'CSS', 'JavaScript', 'React', 'Vue.js', 'TypeScript', 'Responsive Design'],
    'backend developer': ['Node.js', 'Python', 'Java', 'SQL', 'MongoDB', 'REST API', 'Docker', 'AWS'],
    'full stack developer': ['React', 'Node.js', 'JavaScript', 'SQL', 'MongoDB', 'Git', 'REST API', 'Docker'],
    'data scientist': ['Python', 'Machine Learning', 'Data Analysis', 'SQL', 'Statistics', 'AI'],
    'devops engineer': ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Linux', 'Git', 'Monitoring'],
    'product manager': ['Agile', 'Scrum', 'Leadership', 'Communication', 'Project Management', 'Strategy'],
    'mobile developer': ['React Native', 'iOS', 'Android', 'Swift', 'Kotlin', 'Mobile UI'],
  };

  const normalizedRole = jobRole.toLowerCase();
  const requiredSkills = roleSkillsMap[normalizedRole] || roleSkillsMap['software engineer'];

  const text = resumeText.toLowerCase();
  const matchedSkills = requiredSkills.filter(skill => text.includes(skill.toLowerCase()));
  const missingSkills = requiredSkills.filter(skill => !text.includes(skill.toLowerCase()));

  const matchPercentage = Math.round((matchedSkills.length / requiredSkills.length) * 100);

  const recommendations = generateJobRoleRecommendations(matchPercentage, missingSkills);

  return {
    role: jobRole,
    matchPercentage,
    matchedSkills,
    missingSkills,
    recommendations
  };
}

export function matchJobDescription(resumeText: string, jobDescription: string): JobDescriptionMatch {
  const resumeLower = resumeText.toLowerCase();
  const jdLower = jobDescription.toLowerCase();

  // Extract meaningful keywords from job description
  const stopWords = new Set([
    'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of',
    'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'be', 'been', 'being',
    'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should',
    'may', 'might', 'shall', 'can', 'need', 'must', 'it', 'its', 'this', 'that',
    'these', 'those', 'we', 'you', 'they', 'he', 'she', 'who', 'which', 'what',
    'our', 'your', 'their', 'not', 'no', 'if', 'then', 'than', 'so', 'up', 'out',
    'about', 'into', 'over', 'after', 'all', 'also', 'new', 'one', 'two', 'more',
    'other', 'such', 'only', 'very', 'just', 'any', 'each', 'much', 'own', 'work',
    'working', 'role', 'position', 'job', 'team', 'company', 'looking', 'ability',
    'able', 'experience', 'strong', 'good', 'well', 'etc', 'including', 'required',
    'preferred', 'minimum', 'plus', 'years', 'year'
  ]);

  // Extract multi-word tech terms first
  const techTermPatterns = [
    /react\.?js/gi, /node\.?js/gi, /vue\.?js/gi, /next\.?js/gi, /express\.?js/gi,
    /rest\s*api/gi, /graphql/gi, /machine\s*learning/gi, /deep\s*learning/gi,
    /data\s*analysis/gi, /project\s*management/gi, /ci\s*\/?\s*cd/gi,
    /spring\s*boot/gi, /tailwind\s*css/gi, /problem\s*solving/gi,
    /team\s*collaboration/gi, /version\s*control/gi, /unit\s*test/gi,
    /agile/gi, /scrum/gi, /kanban/gi,
  ];

  const matchedMultiWord: string[] = [];
  const missingMultiWord: string[] = [];

  techTermPatterns.forEach(pattern => {
    const match = jdLower.match(pattern);
    if (match) {
      const term = match[0].trim();
      if (resumeLower.match(pattern)) {
        matchedMultiWord.push(term);
      } else {
        missingMultiWord.push(term);
      }
    }
  });

  // Extract single-word keywords
  const jdWords = jdLower
    .replace(/[^a-z0-9+#.\s-]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 2 && !stopWords.has(w));

  // Count frequency, keep top keywords
  const wordFreq: Record<string, number> = {};
  jdWords.forEach(w => { wordFreq[w] = (wordFreq[w] || 0) + 1; });

  const topKeywords = Object.entries(wordFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 30)
    .map(([word]) => word);

  const matchedSingle = topKeywords.filter(kw => resumeLower.includes(kw));
  const missingSingle = topKeywords.filter(kw => !resumeLower.includes(kw));

  // Combine and deduplicate
  const allMatched = [...new Set([...matchedMultiWord, ...matchedSingle])];
  const allMissing = [...new Set([...missingMultiWord, ...missingSingle])].slice(0, 15);

  const total = allMatched.length + allMissing.length;
  const matchPercentage = total > 0 ? Math.round((allMatched.length / total) * 100) : 0;

  const recommendations = generateJDRecommendations(matchPercentage, allMissing);

  return {
    matchPercentage,
    matchedKeywords: allMatched,
    missingKeywords: allMissing,
    recommendations,
    jobDescriptionSnippet: jobDescription.slice(0, 200) + (jobDescription.length > 200 ? '...' : '')
  };
}

function generateCandidateSummary(
  skills: string[],
  years: number,
  positions: string[],
  education: string[],
  projects: number,
  score: number
): string {
  const parts: string[] = [];

  // Opening with experience level
  if (years >= 7) {
    parts.push(`Highly experienced professional with ${years}+ years of industry experience`);
  } else if (years >= 3) {
    parts.push(`Mid-level professional with ${years} years of hands-on experience`);
  } else if (years >= 1) {
    parts.push(`Early-career professional with ${years} year${years > 1 ? 's' : ''} of experience`);
  } else {
    parts.push('Emerging talent entering the professional workforce');
  }

  // Technical focus
  const techSkills = skills.filter(s =>
    !['Leadership', 'Communication', 'Problem Solving', 'Team Collaboration', 'Project Management', 'Agile', 'Scrum'].includes(s)
  );
  const softSkills = skills.filter(s =>
    ['Leadership', 'Communication', 'Problem Solving', 'Team Collaboration', 'Project Management'].includes(s)
  );

  if (techSkills.length > 0) {
    const topTech = techSkills.slice(0, 5).join(', ');
    parts.push(`with technical proficiency in ${topTech}`);
    if (techSkills.length > 5) {
      parts.push(`and ${techSkills.length - 5} additional technologies`);
    }
  }

  // Positions
  if (positions.length > 0) {
    const cleanPositions = positions.slice(0, 2).map(p => p.replace(/[|•·]/g, '').trim());
    if (cleanPositions[0] && cleanPositions[0].length < 80) {
      parts.push(`. Career highlights include roles such as ${cleanPositions[0]}`);
    }
  }

  // Education
  if (education.length > 0) {
    const hasAdvanced = education.some(e => ['Master', 'PhD', 'MBA'].includes(e));
    if (hasAdvanced) {
      parts.push('. Holds an advanced degree');
    } else if (education.includes('Bachelor') || education.includes('Degree')) {
      parts.push('. Holds a bachelor\'s degree');
    }
    if (education.includes('Computer Science') || education.includes('Engineering')) {
      parts.push('in a technical discipline');
    }
  }

  // Projects
  if (projects >= 3) {
    parts.push(`. Demonstrates strong initiative with ${projects}+ projects showcasing practical application of skills`);
  } else if (projects >= 1) {
    parts.push(`. Has ${projects} documented project${projects > 1 ? 's' : ''} demonstrating hands-on capabilities`);
  }

  // Soft skills
  if (softSkills.length > 0) {
    parts.push(`. Also brings ${softSkills.join(' and ').toLowerCase()} abilities`);
  }

  // Overall assessment
  if (score >= 80) {
    parts.push('. Overall, this is a strong, well-rounded resume that should perform well with recruiters and ATS systems.');
  } else if (score >= 60) {
    parts.push('. The resume demonstrates solid foundations with room for targeted improvements to maximize impact.');
  } else if (score >= 40) {
    parts.push('. The resume covers the basics but would benefit significantly from additional detail, quantified achievements, and keyword optimization.');
  } else {
    parts.push('. The resume needs substantial enhancement — focus on adding relevant skills, quantifying experience, and including projects to strengthen the profile.');
  }

  return parts.join('');
}

function generateJDRecommendations(matchPercentage: number, missingKeywords: string[]): string[] {
  const recs: string[] = [];

  if (matchPercentage >= 80) {
    recs.push('Excellent alignment! Your resume closely matches this job description.');
    recs.push('Fine-tune your summary to mirror the exact language used in the posting.');
  } else if (matchPercentage >= 60) {
    recs.push('Good match overall. Focus on bridging the remaining keyword gaps.');
    if (missingKeywords.length > 0) {
      recs.push(`Consider adding these terms naturally: ${missingKeywords.slice(0, 5).join(', ')}`);
    }
  } else if (matchPercentage >= 40) {
    recs.push('Moderate alignment. Significant keyword gaps exist between your resume and this JD.');
    recs.push('Rewrite your experience bullets to incorporate the job description\'s key terms.');
    if (missingKeywords.length > 0) {
      recs.push(`Priority keywords to add: ${missingKeywords.slice(0, 5).join(', ')}`);
    }
  } else {
    recs.push('Low alignment — this role may require skills not reflected in your current resume.');
    recs.push('Consider whether this role is a good fit, or significantly tailor your resume.');
    if (missingKeywords.length > 0) {
      recs.push(`Critical missing terms: ${missingKeywords.slice(0, 5).join(', ')}`);
    }
  }

  recs.push('Mirror the exact phrasing from the job description rather than using synonyms.');

  return recs;
}

function extractExperienceYears(text: string): number {
  const patterns = [
    /(\d+)\+?\s*years?\s*(of\s*)?experience/i,
    /experience.*?(\d+)\+?\s*years?/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      return parseInt(match[1]);
    }
  }

  const yearRanges = text.match(/\d{4}\s*-\s*(\d{4}|present|current)/gi);
  if (yearRanges && yearRanges.length > 0) {
    let totalYears = 0;
    yearRanges.forEach(range => {
      const years = range.match(/\d{4}/g);
      if (years && years.length >= 1) {
        const start = parseInt(years[0]);
        const end = years.length > 1 ? parseInt(years[1]) : new Date().getFullYear();
        totalYears += (end - start);
      }
    });
    return Math.min(totalYears, 20);
  }

  return 0;
}

function extractPositions(text: string): string[] {
  const lines = text.split('\n');
  const positions: string[] = [];

  const jobTitleKeywords = [
    'engineer', 'developer', 'manager', 'analyst', 'designer', 'architect',
    'consultant', 'specialist', 'coordinator', 'lead', 'director', 'scientist'
  ];

  lines.forEach(line => {
    const lowerLine = line.toLowerCase();
    if (jobTitleKeywords.some(keyword => lowerLine.includes(keyword)) && line.length < 100) {
      positions.push(line.trim());
    }
  });

  return positions.slice(0, 5);
}

function countProjects(text: string): number {
  const projectIndicators = [
    /project[s]?\s*:/gi,
    /portfolio/gi,
    /built\s+(?:a|an)/gi,
    /developed\s+(?:a|an)/gi,
    /created\s+(?:a|an)/gi
  ];

  let count = 0;
  projectIndicators.forEach(pattern => {
    const matches = text.match(pattern);
    if (matches) count += matches.length;
  });

  return Math.min(Math.floor(count / 2), 10);
}

function calculateATSScore(text: string, originalText: string): number {
  let score = 100;

  if (originalText.includes('|') || originalText.includes('│')) score -= 10;
  if (originalText.includes('☎') || originalText.includes('✉')) score -= 10;

  const hasKeywords = ATS_KEYWORDS.filter(keyword => text.includes(keyword)).length;
  score -= (ATS_KEYWORDS.length - hasKeywords) * 5;

  if (text.length < 500) score -= 20;

  return Math.max(0, score);
}

function identifyATSIssues(text: string, originalText: string): string[] {
  const issues: string[] = [];

  if (originalText.includes('|') || originalText.includes('│')) {
    issues.push('Avoid using special characters like pipes (|) - use simple formatting');
  }

  if (originalText.includes('☎') || originalText.includes('✉')) {
    issues.push('Remove icons and special symbols - ATS systems cannot read them');
  }

  if (!text.includes('experience')) {
    issues.push('Add an "Experience" section with clear job titles and dates');
  }

  if (!text.includes('skills')) {
    issues.push('Include a dedicated "Skills" section with relevant keywords');
  }

  if (text.length < 500) {
    issues.push('Resume is too short - aim for at least 1 page of content');
  }

  if (!text.match(/\d{4}/)) {
    issues.push('Include dates in your experience and education sections');
  }

  return issues;
}

function identifyStrengths(skillCount: number, experience: number, projects: number, text: string): string[] {
  const strengths: string[] = [];

  if (skillCount >= 10) strengths.push('Impressive technical breadth with diverse technology expertise');
  else if (skillCount >= 5) strengths.push('Solid technical skill set covering key technologies');

  if (experience >= 5) strengths.push('Extensive professional experience demonstrating career growth');
  else if (experience >= 3) strengths.push('Solid professional experience with meaningful tenure');

  if (projects >= 3) strengths.push('Strong project portfolio showcasing practical skills and initiative');
  else if (projects >= 2) strengths.push('Good project portfolio demonstrating practical skills');

  if (skillCount >= 5 && experience >= 2) strengths.push('Well-balanced combination of technical and practical experience');

  if (text.includes('led') || text.includes('managed') || text.includes('mentored')) {
    strengths.push('Demonstrates leadership and mentoring capabilities');
  }

  if (text.includes('improved') || text.includes('increased') || text.includes('reduced') || text.includes('optimized')) {
    strengths.push('Uses quantified achievements to demonstrate impact');
  }

  if (strengths.length === 0) {
    strengths.push('Resume has basic structure in place — a good starting point');
  }

  return strengths;
}

function identifyWeaknesses(skillCount: number, experience: number, projects: number, text: string): string[] {
  const weaknesses: string[] = [];

  if (skillCount < 5) weaknesses.push('Limited technical skills mentioned — expand your skills section with relevant technologies');
  if (experience < 2) weaknesses.push('Consider highlighting more work experience, internships, or freelance projects');
  if (projects < 2) weaknesses.push('Add more projects to demonstrate hands-on experience and initiative');

  if (!text.includes('http') && !text.includes('github') && !text.includes('linkedin')) {
    weaknesses.push('No online presence links detected — add GitHub, LinkedIn, or portfolio URL');
  }

  if (!text.match(/\d+%/) && !text.match(/\d+x/) && !text.match(/\$\d+/)) {
    weaknesses.push('No quantified metrics found — add numbers to demonstrate measurable impact');
  }

  return weaknesses;
}

function generateSuggestions(skillCount: number, experience: number, projects: number, text: string): string[] {
  const suggestions: string[] = [];

  if (skillCount < 10) {
    suggestions.push('Add more relevant technical skills to increase visibility in job searches');
  }

  if (!text.includes('achievement') && !text.includes('improved') && !text.includes('increased')) {
    suggestions.push('Quantify your achievements with metrics (e.g., "Improved performance by 40%")');
  }

  if (projects < 3) {
    suggestions.push('Include 2-3 significant projects with technologies used and outcomes');
  }

  if (!text.includes('led') && !text.includes('managed') && experience >= 2) {
    suggestions.push('Highlight leadership experience and team collaboration');
  }

  if (!text.includes('certification')) {
    suggestions.push('Add relevant certifications to strengthen your credentials');
  }

  if (!text.includes('summary') && !text.includes('objective') && !text.includes('about')) {
    suggestions.push('Add a professional summary at the top of your resume');
  }

  suggestions.push('Use action verbs: "Developed", "Implemented", "Optimized", "Led"');
  suggestions.push('Keep formatting simple and ATS-friendly (avoid tables, columns, images)');
  suggestions.push('Tailor your resume for each job application with role-specific keywords');

  return suggestions;
}

function generateJobRoleRecommendations(matchPercentage: number, missingSkills: string[]): string[] {
  const recommendations: string[] = [];

  if (matchPercentage >= 80) {
    recommendations.push('Excellent match! Your profile aligns well with this role');
    recommendations.push('Highlight your relevant skills prominently in your resume');
  } else if (matchPercentage >= 60) {
    recommendations.push('Good match! Consider emphasizing relevant experience');
    recommendations.push(`Learn or highlight: ${missingSkills.slice(0, 3).join(', ')}`);
  } else if (matchPercentage >= 40) {
    recommendations.push('Moderate match - consider upskilling in key areas');
    recommendations.push(`Focus on developing: ${missingSkills.slice(0, 3).join(', ')}`);
  } else {
    recommendations.push('Significant skill gap - consider training or alternative roles');
    recommendations.push(`Key skills needed: ${missingSkills.slice(0, 5).join(', ')}`);
  }

  if (missingSkills.length > 0) {
    recommendations.push('Take online courses or work on projects to build missing skills');
  }

  return recommendations;
}

function performBasicGrammarCheck(text: string): string[] {
  const issues: string[] = [];

  if (text.match(/\si\s/)) {
    issues.push('Use "I" (capital) instead of "i" when referring to yourself');
  }

  if (text.match(/\s{2,}/)) {
    issues.push('Remove extra spaces between words');
  }

  if (text.match(/[.!?]{2,}/)) {
    issues.push('Remove multiple punctuation marks');
  }

  const sentences = text.split(/[.!?]+/);
  sentences.forEach((sentence, index) => {
    if (sentence.trim() && !/^[A-Z]/.test(sentence.trim())) {
      if (issues.length < 5) {
        issues.push(`Sentence ${index + 1}: Start with a capital letter`);
      }
    }
  });

  return issues.slice(0, 5);
}
