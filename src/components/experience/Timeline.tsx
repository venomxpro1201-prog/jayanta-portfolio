import React, { useEffect, useRef } from 'react';
import { SectionWrapper } from '@/src/components/shared/SectionWrapper';
import { PORTFOLIO_DATA } from '@/src/data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { EXPO_OUT_EASE } from '@/src/lib/motionVariants';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Timeline: React.FC = () => {
  const { experiences } = PORTFOLIO_DATA;
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineProgressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!timelineRef.current || !lineProgressRef.current) return;

    // Check reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (lineProgressRef.current) lineProgressRef.current.style.height = '100%';
      return;
    }

    // GSAP ScrollTrigger to draw timeline downward
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineProgressRef.current,
        { height: '0%' },
        {
          height: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 70%',
            end: 'bottom 50%',
            scrub: 0.5,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <SectionWrapper
      id="experience"
      badge="Career Progression"
      sectionNumber="03"
      title="Professional Experience"
      subtitle="Hands-on internship history building high-impact frontend and full-stack software applications."
    >
      <div ref={timelineRef} className="relative pl-6 sm:pl-10 md:pl-12 max-w-4xl mx-auto">
        {/* Background Vertical Line */}
        <div className="absolute left-2 sm:left-4 md:left-5 top-2 bottom-2 w-0.5 bg-[#1F1F2B]" />

        {/* Animated Drawing Downward Line */}
        <div
          ref={lineProgressRef}
          className="absolute left-2 sm:left-4 md:left-5 top-2 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 shadow-[0_0_8px_rgba(168,85,247,0.8)] z-10"
        />

        {/* Timeline Items */}
        <div className="space-y-12 sm:space-y-16 relative z-20">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: EXPO_OUT_EASE, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Glowing Node Marker */}
              <div className="absolute -left-[30px] sm:-left-[42px] md:-left-[46px] top-1.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#0A0A0F] border-2 border-purple-500 group-hover:border-pink-500 flex items-center justify-center transition-all duration-300 shadow-md group-hover:scale-125 z-20">
                <span className="w-2 h-2 rounded-full bg-purple-400 group-hover:bg-pink-400 transition-colors animate-pulse" />
              </div>

              {/* Experience Card */}
              <div className="glass-card rounded-2xl p-6 sm:p-8 border border-[#1F1F2B] hover:border-purple-500/40 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-purple-500/10">
                {/* Header info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-4 border-b border-[#1F1F2B]">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-heading font-bold text-[#F5F5F7]">
                        {exp.role}
                      </h3>
                      {exp.isRecent && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 uppercase tracking-wide font-semibold">
                          Recent
                        </span>
                      )}
                    </div>
                    <div className="text-purple-400 font-heading font-medium text-base mt-0.5 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 shrink-0" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs text-[#8B8B96] font-mono">
                    <div className="flex items-center gap-1.5 bg-[#1A1A26] px-3 py-1 rounded-lg border border-[#1F1F2B]">
                      <Calendar className="w-3.5 h-3.5 text-purple-400" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#8B8B96]" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Highlights bullet list */}
                <ul className="space-y-3">
                  {exp.highlights.map((item, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-3 text-sm text-[#8B8B96] leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
