import React from 'react';
import { SectionWrapper } from '@/src/components/shared/SectionWrapper';
import { PORTFOLIO_DATA } from '@/src/data/portfolioData';
import { Award, ShieldCheck, Trophy, Users, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { staggerContainer, scaleUp } from '@/src/lib/motionVariants';

const typeIconMap = {
  certification: <Award className="w-5 h-5 text-purple-400" />,
  simulation: <Terminal className="w-5 h-5 text-indigo-400" />,
  hackathon: <Trophy className="w-5 h-5 text-pink-400" />,
  leadership: <Users className="w-5 h-5 text-emerald-400" />,
};

const typeBadgeMap = {
  certification: 'Certification',
  simulation: 'Job Simulation',
  hackathon: '24-Hour Hackathons',
  leadership: 'Leadership & Event Management',
};

export const Certifications: React.FC = () => {
  const { certifications } = PORTFOLIO_DATA;

  return (
    <SectionWrapper
      id="certifications"
      badge="Credentials & Leadership"
      sectionNumber="05"
      title="Certifications & Extracurriculars"
      subtitle="Verified professional credentials, AI job simulations, hackathon achievements, and event leadership."
    >
      <motion.div
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {certifications.map((item, index) => (
          <motion.div
            key={index}
            variants={scaleUp}
            className="glass-card rounded-2xl p-6 border border-[#1F1F2B] hover:border-purple-500/40 transition-all duration-300 group hover:shadow-xl hover:shadow-purple-500/5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="p-2.5 rounded-xl bg-[#1A1A26] border border-[#1F1F2B] group-hover:scale-105 transition-transform">
                  {typeIconMap[item.type] || <ShieldCheck className="w-5 h-5 text-purple-400" />}
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-medium uppercase tracking-wider bg-purple-500/10 text-purple-300 border border-purple-500/20">
                  {typeBadgeMap[item.type]}
                </span>
              </div>

              <h3 className="text-base font-heading font-bold text-[#F5F5F7] mb-2 leading-snug">
                {item.title}
              </h3>

              {item.organization && (
                <div className="text-xs font-mono text-purple-400 mb-3 font-medium">
                  {item.organization}
                </div>
              )}

              {item.description && (
                <p className="text-xs text-[#8B8B96] leading-relaxed">
                  {item.description}
                </p>
              )}
            </div>

            <div className="mt-5 pt-3 border-t border-[#1F1F2B]/60 flex items-center justify-between text-[11px] text-[#8B8B96] font-mono">
              <span className="flex items-center gap-1 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" /> Verified
              </span>
              <span>Roorkee / Online</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
};
