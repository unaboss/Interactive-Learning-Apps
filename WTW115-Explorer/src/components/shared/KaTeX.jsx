import { useEffect, useRef } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export default function KaTeX({ math, displayMode = false }) {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current && math) {
      try {
        katex.render(math, ref.current, {
          displayMode,
          throwOnError: false,
          trust: true,
        });
      } catch {}
    }
  }, [math, displayMode]);

  if (!math) return null;
  return <span ref={ref} />;
}

export function KaTeXBlock({ math }) {
  return <KaTeX math={math} displayMode />;
}

export function KaTeXInline({ math }) {
  return <KaTeX math={math} displayMode={false} />;
}
