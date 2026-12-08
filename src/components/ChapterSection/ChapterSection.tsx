import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Layers } from 'lucide-react';
import { ChapterMeta } from '../../data/chapters';

interface ChapterSectionProps {
  meta: ChapterMeta;
  alternateBg?: boolean;
  children: React.ReactNode;
}

export const ChapterSection: React.FC<ChapterSectionProps> = ({
  meta,
  alternateBg = false,
  children
}) => {
  return (
    <section
      id={meta.id}
      className={`relative py-20 lg:py-24 scroll-mt-16 border-t border-[#0B1D3F]/8 ${
        alternateBg ? 'bg-[#F4F8FD]/70' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid lg:grid-cols-12 gap-8 items-end mb-12"
        >
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0066FF] mb-3">
              <span className="font-mono px-2 py-0.5 rounded bg-[#0066FF]/10 text-[#0066FF]">
                Chapitre {meta.number}
              </span>
              <span className="text-[#5B7093]">•</span>
              <span className="inline-flex items-center gap-1.5 text-[#334E7B]">
                <Layers className="w-3.5 h-3.5 text-[#06B6D4]" />
                {meta.osiFocus}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1D3F] leading-tight">
              {meta.title}
            </h2>
            <p className="mt-2.5 text-base sm:text-lg text-[#334E7B] font-medium">
              {meta.subtitle}
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="p-4 rounded-xl bg-white/90 border border-[#0B1D3F]/10 shadow-card-subtle">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5B7093] mb-1">
                Synthèse du module
              </div>
              <p className="text-xs sm:text-sm text-[#334E7B] leading-relaxed">
                {meta.summary}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Chapter Main Interactive Body */}
        <div>{children}</div>

        {/* Technical Vocabulary + Key Takeaways */}
        <div className="mt-14 grid lg:grid-cols-12 gap-6 pt-10 border-t border-[#0B1D3F]/8">
          <div className="lg:col-span-7">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0B1D3F] mb-4">
              Vocabulaire Technique Essentiel
            </h3>
            <div className="grid sm:grid-cols-2 gap-3.5">
              {meta.vocabulary.map((item) => (
                <div
                  key={item.term}
                  className="p-4 rounded-lg bg-white border border-[#0B1D3F]/9 shadow-2xs"
                >
                  <div className="font-display font-semibold text-sm text-[#0066FF]">
                    {item.term}
                  </div>
                  <p className="mt-1 text-xs text-[#334E7B] leading-relaxed">
                    {item.definition}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full p-5 rounded-xl bg-gradient-to-br from-[#F1F6FC] to-white border border-[#0066FF]/15">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0B1D3F] mb-3.5">
                Points Clés à Retenir
              </h3>
              <ul className="space-y-2.5">
                {meta.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1E3F7D]">
                    <CheckCircle2 className="w-4 h-4 text-[#0066FF] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
