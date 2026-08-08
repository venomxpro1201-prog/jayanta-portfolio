import React, { ReactNode } from 'react';
import { motion } from 'motion/react';
import { fadeInUp, EXPO_OUT_EASE } from '@/src/lib/motionVariants';

interface SectionWrapperProps {
  children: ReactNode;
  id: string;
  className?: string;
  sectionNumber?: string;
  title?: string;
  subtitle?: string;
  badge?: string;
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({
  children,
  id,
  className = '',
  sectionNumber,
  title,
  subtitle,
  badge,
}) => {
  return (
    <section
      id={id}
      className={`relative py-20 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto ${className}`}
    >
      {(title || badge) && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EXPO_OUT_EASE }}
          className="mb-12 lg:mb-20 text-left"
        >
          {badge && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono font-medium tracking-wide uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
              {sectionNumber ? `${sectionNumber} // ${badge}` : badge}
            </div>
          )}

          {title && (
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-[#F5F5F7] tracking-tight">
              {title}
            </h2>
          )}

          {subtitle && (
            <p className="mt-4 text-base sm:text-lg text-[#8B8B96] max-w-2xl font-normal leading-relaxed">
              {subtitle}
            </p>
          )}
        </motion.div>
      )}

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeInUp}
      >
        {children}
      </motion.div>
    </section>
  );
};
