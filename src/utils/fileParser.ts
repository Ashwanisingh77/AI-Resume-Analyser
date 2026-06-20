import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import mammoth from 'mammoth';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

export async function parseFile(file: File): Promise<string> {
  const fileType = file.type;

  if (fileType === 'application/pdf') {
    return await parsePDF(file);
  } else if (
    fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    fileType === 'application/msword'
  ) {
    return await parseDOCX(file);
  } else {
    throw new Error('Unsupported file type. Please upload PDF or DOCX.');
  }
}

async function parsePDF(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let text = '';

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items
      .filter((item): item is { str: string } & typeof item => 'str' in item)
      .map((item) => item.str)
      .join(' ');
    text += pageText + '\n';
  }

  return text;
}

async function parseDOCX(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
}

export function getExampleResume(): string {
  return `
JOHN DOE
Software Engineer
Email: john.doe@email.com | Phone: (555) 123-4567
LinkedIn: linkedin.com/in/johndoe | GitHub: github.com/johndoe

SUMMARY
Results-driven Software Engineer with 5 years of experience in full-stack development. Expert in React, Node.js, and cloud technologies. Passionate about building scalable applications and leading development teams.

TECHNICAL SKILLS
Languages: JavaScript, TypeScript, Python, Java
Frontend: React, Vue.js, HTML5, CSS3, Tailwind CSS
Backend: Node.js, Express, Django, REST APIs, GraphQL
Databases: PostgreSQL, MongoDB, Redis
Cloud & DevOps: AWS, Docker, Kubernetes, CI/CD
Tools: Git, Jest, Webpack, Agile/Scrum

PROFESSIONAL EXPERIENCE

Senior Software Engineer | Tech Corp Inc. | Jan 2021 - Present
• Led development of microservices architecture serving 1M+ users
• Improved application performance by 40% through optimization
• Mentored team of 5 junior developers
• Implemented CI/CD pipelines reducing deployment time by 60%

Software Engineer | StartupXYZ | Jun 2019 - Dec 2020
• Built responsive web applications using React and Node.js
• Developed RESTful APIs handling 10K+ requests per day
• Collaborated with cross-functional teams in Agile environment
• Reduced bug count by 35% through comprehensive testing

EDUCATION

Bachelor of Science in Computer Science
University of Technology | 2015 - 2019
GPA: 3.8/4.0

PROJECTS

E-Commerce Platform
• Built full-stack e-commerce application with React and Node.js
• Integrated Stripe payment processing
• Implemented real-time inventory management
• Technologies: React, Node.js, MongoDB, AWS

Task Management App
• Developed collaborative task management tool
• Real-time updates using WebSockets
• Technologies: React, Express, PostgreSQL, Docker

CERTIFICATIONS
• AWS Certified Solutions Architect
• MongoDB Certified Developer
`;
}
