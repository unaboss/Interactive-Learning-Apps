import { useProgress } from '../../contexts/ProgressContext';

export default function ProgressBar({ themeId, compact }) {
  const { getThemeProgress } = useProgress();
  const { known, total, pct } = getThemeProgress(themeId);

  if (total === 0) {
    return compact ? null : (
      <div className="progress-bar progress-bar--empty">
        <span className="progress-bar__label">Not started</span>
      </div>
    );
  }

  const color = pct >= 80 ? 'var(--success)' : pct >= 40 ? 'var(--warning)' : 'var(--error)';

  return (
    <div className={`progress-bar ${compact ? 'progress-bar--compact' : ''}`}>
      <div className="progress-bar__track">
        <div
          className="progress-bar__fill"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      {!compact && (
        <span className="progress-bar__text">{known}/{total} topics ({pct}%)</span>
      )}
    </div>
  );
}
