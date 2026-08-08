import React from 'react';
import { SectionWrapper } from '@/src/components/shared/SectionWrapper';
import { PORTFOLIO_DATA } from '@/src/data/portfolioData';
import { GraduationCap, Award, Zap, Code, Terminal, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { EXPO_OUT_EASE } from '@/src/lib/motionVariants';

export const About: React.FC = () => {
  const { education, personal } = PORTFOLIO_DATA;

  return (
    <SectionWrapper
      id="about"
      badge="About Me"
      sectionNumber="01"
      title="Engineering Scalable Web Solutions"
      subtitle="Full-Stack Developer passionate about clean code architecture, intuitive user interfaces, and performance optimization."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Bio & Value Prop (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4">
            <h3 className="text-xl font-heading font-semibold text-[#F5F5F7] flex items-center gap-2">
              <Terminal className="w-5 h-5 text-purple-400" />
              <span>Background & Mission</span>
            </h3>
            <p className="text-[#8B8B96] leading-relaxed text-sm sm:text-base">
              {personal.about}
            </p>
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono text-purple-300/90">
              <div className="flex items-center gap-2 bg-purple-500/10 px-3 py-2 rounded-lg border border-purple-500/20">
                <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                <span>DSA & Algorithmic Problem Solving</span>
              </div>
              <div className="flex items-center gap-2 bg-purple-500/10 px-3 py-2 rounded-lg border border-purple-500/20">
                <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                <span>25% API Latency Reduction</span>
              </div>
            </div>
          </div>

          {/* Core Focus Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="glass-panel rounded-xl p-5 border border-[#1F1F2B] hover:border-purple-500/30 transition-all">
              <Code className="w-6 h-6 text-indigo-400 mb-3" />
              <h4 className="text-sm font-heading font-semibold text-[#F5F5F7] mb-1">
                Frontend Mastery
              </h4>
              <p className="text-xs text-[#8B8B96]">
                React, Next.js, TypeScript, Tailwind CSS, Framer Motion
              </p>
            </div>

            <div className="glass-panel rounded-xl p-5 border border-[#1F1F2B] hover:border-purple-500/30 transition-all">
              <Zap className="w-6 h-6 text-purple-400 mb-3" />
              <h4 className="text-sm font-heading font-semibold text-[#F5F5F7] mb-1">
                Backend & APIs
              </h4>
              <p className="text-xs text-[#8B8B96]">
                Node.js, Express, REST APIs, Authentication, State Logic
              </p>
            </div>

            <div className="glass-panel rounded-xl p-5 border border-[#1F1F2B] hover:border-purple-500/30 transition-all">
              <Award className="w-6 h-6 text-pink-400 mb-3" />
              <h4 className="text-sm font-heading font-semibold text-[#F5F5F7] mb-1">
                Database & Cloud
              </h4>
              <p className="text-xs text-[#8B8B96]">
                MongoDB, MySQL, Firebase, GCP & Cloud Deployments
              </p>
            </div>
          </div>
        </div>

        {/* Education Card (5 cols) */}
        <div className="lg:col-span-5">
          <div className="glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden border border-[#1F1F2B] hover:border-purple-500/40 transition-all group">
            {/* Ambient Background Gradient Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl group-hover:bg-purple-600/20 transition-all" />

            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase text-purple-400 tracking-wider font-semibold">
                  Education
                </span>
                <h3 className="text-base font-heading font-bold text-[#F5F5F7]">
                  Academic Foundation
                </h3>
              </div>
            </div>

            <div className="space-y-4 relative z-10">
              <div>
                <h4 className="text-base font-heading font-semibold text-[#F5F5F7] leading-tight">
                  {education.degree}
                </h4>
                <p className="text-sm text-purple-300 mt-1 font-medium">
                  {education.institution}
                </p>
                <div className="flex items-center justify-between text-xs text-[#8B8B96] mt-1 font-mono">
                  <span>{education.location}</span>
                  <span className="px-2 py-0.5 rounded bg-[#1A1A26] border border-[#1F1F2B]">
                    {education.period}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#1F1F2B]">
                <h5 className="text-xs font-mono uppercase text-[#8B8B96] mb-3">
                  Key Coursework
                </h5>
                <div className="flex flex-wrap gap-2">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#1A1A26] border border-[#1F1F2B] text-[#F5F5F7]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
