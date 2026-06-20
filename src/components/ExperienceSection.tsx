import { Briefcase, GraduationCap, FolderGit } from 'lucide-react';
import { ResumeAnalysis } from '../types';
import AnimatedScore from './AnimatedScore';

interface ExperienceSectionProps {
  analysis: ResumeAnalysis;
}

export default function ExperienceSection({ analysis }: ExperienceSectionProps) {
  const cards = [
    {
      icon: <Briefcase className="w-5 h-5" />,
      label: 'Experience',
      value: analysis.experience.years,
      suffix: 'years',
      score: analysis.experience.score,
      gradient: 'from-blue-100 to-brand-100 dark:from-blue-900/50 dark:to-brand-900/50',
      iconColor: 'text-blue-600 dark:text-blue-400',
      barColor: 'from-blue-500 to-brand-500',
      positions: analysis.experience.positions,
    },
    {
      icon: <GraduationCap className="w-5 h-5" />,
      label: 'Education',
      value: analysis.education.found.length,
      suffix: 'items',
      score: analysis.education.score,
      gradient: 'from-emerald-100 to-teal-100 dark:from-emerald-900/50 dark:to-teal-900/50',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      barColor: 'from-emerald-500 to-teal-500',
    },
    {
      icon: <FolderGit className="w-5 h-5" />,
      label: 'Projects',
      value: analysis.projects.found,
      suffix: 'found',
      score: analysis.projects.score,
      gradient: 'from-orange-100 to-amber-100 dark:from-orange-900/50 dark:to-amber-900/50',
      iconColor: 'text-orange-600 dark:text-orange-400',
      barColor: 'from-orange-500 to-amber-500',
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="glass-card rounded-2xl p-5 sm:p-6 hover-lift"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center ${card.iconColor}`}>
              {card.icon}
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{card.label}</h3>
          </div>

          <div className="flex items-baseline gap-2 mb-3">
            <AnimatedScore
              target={card.value}
              className={`text-3xl font-extrabold ${card.iconColor}`}
              duration={1200}
            />
            <span className="text-sm text-gray-400 dark:text-gray-500 font-medium">{card.suffix}</span>
          </div>

          <div className="mb-3">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${card.barColor} animate-progress`}
                style={{ width: `${card.score}%` }}
              />
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-xs text-gray-400 dark:text-gray-500">Score</span>
              <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">{card.score}%</span>
            </div>
          </div>

          {card.positions && card.positions.length > 0 && (
            <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700/50 space-y-1.5">
              {card.positions.slice(0, 2).map((position, i) => (
                <div key={i} className="text-xs text-gray-500 dark:text-gray-400 truncate flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-brand-400 flex-shrink-0" />
                  {position}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
