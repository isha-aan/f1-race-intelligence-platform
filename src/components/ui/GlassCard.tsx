import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function GlassCard({ title, children, className = '' }: GlassCardProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-glass ${className}`}
    >
      {title ? (
        <div className="border-b border-white/10 px-6 py-4 text-sm uppercase tracking-[0.25em] text-white/60">
          {title}
        </div>
      ) : null}
      <div className="px-6 py-5">{children}</div>
    </motion.section>
  );
}
