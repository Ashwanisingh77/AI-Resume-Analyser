import { Upload, FileText, FileUp } from 'lucide-react';
import { useState, useRef } from 'react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  onExampleResume: () => void;
  isAnalyzing: boolean;
  jobDescription: string;
  onJobDescriptionChange: (jd: string) => void;
}

export default function FileUpload({ onFileSelect, onExampleResume, isAnalyzing, jobDescription, onJobDescriptionChange }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      validateAndSelectFile(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      validateAndSelectFile(file);
    }
  };

  const validateAndSelectFile = (file: File) => {
    const validTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword'
    ];

    if (!validTypes.includes(file.type)) {
      alert('Please upload a PDF or DOCX file');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert('File size should be less than 10MB');
      return;
    }

    setSelectedFileName(file.name);
    onFileSelect(file);
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6" id="upload-section">
      {/* Upload Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`
          relative group rounded-2xl p-10 sm:p-12 text-center cursor-pointer transition-all duration-300
          ${isDragging
            ? 'glass-card-strong border-brand-400 dark:border-brand-500 scale-[1.02] shadow-2xl shadow-brand-500/20'
            : 'glass-card hover:shadow-xl hover:-translate-y-0.5'
          }
          ${isAnalyzing ? 'opacity-50 pointer-events-none' : ''}
        `}
      >
        {/* Animated border gradient on hover */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-brand-500 via-accent-500 to-brand-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm" />
        <div className={`absolute inset-[1px] rounded-2xl transition-colors duration-300 ${isDragging ? 'bg-brand-50/90 dark:bg-brand-950/90' : 'bg-white/90 dark:bg-gray-800/90'}`} />

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleFileInput}
          className="hidden"
          disabled={isAnalyzing}
          id="file-upload-input"
        />

        <div className="relative z-10 flex flex-col items-center gap-5">
          <div className={`
            w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-300
            ${isDragging
              ? 'bg-gradient-to-br from-brand-500 to-accent-500 scale-110 shadow-lg shadow-brand-500/30'
              : 'bg-gradient-to-br from-brand-100 to-accent-100 dark:from-brand-900/50 dark:to-accent-900/50 group-hover:scale-105'
            }
          `}>
            {isDragging ? (
              <FileUp className="w-10 h-10 text-white" />
            ) : (
              <Upload className="w-10 h-10 text-brand-600 dark:text-brand-400" />
            )}
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {isDragging ? 'Drop your resume here' : 'Upload Your Resume'}
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Drag and drop your resume here, or <span className="text-brand-600 dark:text-brand-400 font-medium">click to browse</span>
            </p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
              Supports PDF and DOCX • Max 10MB
            </p>
          </div>

          {selectedFileName && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 text-sm font-medium">
              <FileText className="w-4 h-4" />
              {selectedFileName}
            </div>
          )}
        </div>
      </div>

      {/* Job Description Textarea */}
      <div className="glass-card rounded-2xl p-6">
        <label htmlFor="job-description" className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
          <span className="w-2 h-2 rounded-full bg-gradient-to-r from-brand-500 to-accent-500" />
          Job Description
          <span className="text-xs font-normal text-gray-400 dark:text-gray-500">(Optional — improves analysis accuracy)</span>
        </label>
        <textarea
          id="job-description"
          value={jobDescription}
          onChange={(e) => onJobDescriptionChange(e.target.value)}
          placeholder="Paste the job description here to get tailored keyword matching and recommendations..."
          rows={4}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white/50 dark:bg-gray-700/50 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 dark:focus:border-brand-500 outline-none resize-none transition-all duration-200 text-sm leading-relaxed"
          disabled={isAnalyzing}
        />
        {jobDescription.trim().length > 0 && (
          <p className="mt-2 text-xs text-brand-600 dark:text-brand-400 font-medium">
            ✓ Job description will be used for keyword matching
          </p>
        )}
      </div>

      {/* Demo button */}
      <div className="flex justify-center">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onExampleResume();
          }}
          disabled={isAnalyzing}
          id="try-example-btn"
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-100/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 text-gray-600 dark:text-gray-300 hover:bg-gray-200/80 dark:hover:bg-gray-700/80 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 disabled:opacity-50 font-medium"
        >
          <FileText className="w-5 h-5" />
          Try Example Resume
        </button>
      </div>
    </div>
  );
}
