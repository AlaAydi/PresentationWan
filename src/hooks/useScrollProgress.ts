import { useEffect, useState } from 'react';

export function useScrollProgress(chapterIds: string[]) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>(chapterIds[0] ?? 'hero');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);
      setShowBackToTop(scrollTop > 520);

      let current = chapterIds[0] ?? 'hero';
      const offset = 180;
      for (const id of chapterIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            current = id;
          }
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [chapterIds]);

  return { progress, activeId, showBackToTop };
}
