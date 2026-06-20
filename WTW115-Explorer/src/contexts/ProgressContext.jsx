import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const ProgressContext = createContext(null);

const STORAGE_KEY = 'wtw115-progress';

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => { saveProgress(progress); }, [progress]);

  const markTopic = useCallback((themeId, topicId, status) => {
    setProgress(p => {
      const key = `${themeId}/${topicId}`;
      const next = { ...p, [key]: { status, timestamp: Date.now() } };
      return next;
    });
  }, []);

  const getTopicStatus = useCallback((themeId, topicId) => {
    return progress[`${themeId}/${topicId}`]?.status ?? null;
  }, [progress]);

  const getThemeProgress = useCallback((themeId) => {
    let known = 0, total = 0;
    for (const [key, val] of Object.entries(progress)) {
      if (key.startsWith(`${themeId}/`)) {
        total++;
        if (val.status === 'known') known++;
      }
    }
    return { known, total, pct: total > 0 ? Math.round((known / total) * 100) : 0 };
  }, [progress]);

  const resetAll = useCallback(() => {
    setProgress({});
  }, []);

  return (
    <ProgressContext.Provider value={{ progress, markTopic, getTopicStatus, getThemeProgress, resetAll }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within a ProgressProvider');
  return ctx;
}
