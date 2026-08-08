import React from 'react';
import { SectionWrapper } from '@/src/components/shared/SectionWrapper';
import { PORTFOLIO_DATA } from '@/src/data/portfolioData';
import { Code2, Layers, Database, GitBranch, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { staggerContainer, scaleUp, EXPO_OUT_EASE } from '@/src/lib/motionVariants';

const categoryIconMap: Record<string, React.ReactNode> = {
  Languages: <Code2 className="w-5 h-5 text-indigo-400" />,
  'Frameworks & Libraries': <Layers className="w-5 h-5 text-purple-400" />,
  'Tools & Databases': <Database className="w-5 h-5 text-pink-400" />,
  Practices: <GitBranch className="w-5 h-5 text-emerald-400" />,
};

export const SkillsGrid: React.FC = () => {
  const { skills } = PORTFOLIO_DATA;

  return (
    <SectionWrapper
      id="skills"
      badge="Technical Proficiency"
      sectionNumber="02"
      title="Skills & Toolkit"
      subtitle="Comprehensive breakdown of programming languages, full-stack frameworks, databases, and software engineering tools."
    >
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {skills.map((category) => (
          <motion.div
            key={category.category}
            variants={scaleUp}
            className="glass-card rounded-2xl p-6 border border-[#1F1F2B] hover:border-purple-500/40 transition-all duration-300 group hover:shadow-xl hover:shadow-purple-500/5 relative overflow-hidden"
          >
            {/* Subtle Top Border Gradient Accent */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#1F1F2B]">
              <div className="p-2.5 rounded-xl bg-[#1A1A26] border border-[#1F1F2B] group-hover:scale-105 transition-transform">
                {categoryIconMap[category.category] || <Sparkles className="w-5 h-5 text-purple-400" />}
              </div>
              <h3 className="text-lg font-heading font-bold text-[#F5F5F7]">
                {category.category}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="p-3 rounded-xl bg-[#0A0A0F]/60 border border-[#1F1F2B] hover:border-purple-500/30 hover:bg-[#1A1A26]/80 transition-all group/skill"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-[#F5F5F7] group-hover/skill:text-purple-300 transition-colors">
                      {skill.name}
                    </span>
                    {skill.level && (
                      <span className="text-[11px] font-mono text-[#8B8B96]">
                        {skill.level}%
                      </span>
                    )}
                  </div>

                  {/* Level progress bar */}
                  {skill.level && (
                    <div className="w-full h-1.5 bg-[#1F1F2B] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: EXPO_OUT_EASE, delay: 0.2 }}
                        className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
};
