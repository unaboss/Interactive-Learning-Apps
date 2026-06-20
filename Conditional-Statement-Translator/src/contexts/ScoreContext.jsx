import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const ScoreContext = createContext(null);

const STORAGE_KEY = 'cst-scores';

function loadScores() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveScores(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export function ScoreProvider({ children }) {
  const [scores, setScores] = useState(loadScores);

  useEffect(() => { saveScores(scores); }, [scores]);

  const recordScore = useCallback((testId, score, total) => {
    setScores(s => {
      const prev = s[testId];
      const pct = Math.round((score / total) * 100);
      if (!prev || pct > prev.pct) {
        return { ...s, [testId]: { score, total, pct, timestamp: Date.now() } };
      }
      return s;
    });
  }, []);

  const getBest = useCallback((testId) => {
    return scores[testId] || null;
  }, [scores]);

  return (
    <ScoreContext.Provider value={{ scores, recordScore, getBest }}>
      {children}
    </ScoreContext.Provider>
  );
}

export function useScores() {
  const ctx = useContext(ScoreContext);
  if (!ctx) throw new Error('useScores must be used within a ScoreProvider');
  return ctx;
}
