import { useParams, Link, Navigate } from 'react-router-dom';
import { useScores } from '../contexts/ScoreContext';
import styles from './ThemeOverview.module.css';

const THEME_META = {
  1: {
    title: 'Logic & Propositional Statements',
    tests: [
      {
        id: 'conditional-statements',
        label: 'Conditional Statements',
        desc: 'Translate English to symbolic logic: if, only if, necessary, sufficient, iff, unless, neither/nor.',
      },
    ],
  },
  2: { title: 'Proofs, Sequences & Induction', tests: [] },
  3: { title: 'Set Theory & Well-Ordering', tests: [] },
  4: { title: 'Combinatorics & Probability', tests: [] },
};

export default function ThemeOverview() {
  const { themeId } = useParams();
  const tid = parseInt(themeId);
  const theme = THEME_META[tid];
  const { getBest } = useScores();

  if (!theme) return <Navigate to="/" replace />;

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.back}>← Back to themes</Link>
      <h1 className={styles.title}>{theme.title}</h1>

      {theme.tests.length === 0 && (
        <p className={styles.empty}>No tests available yet for this theme. Check back soon.</p>
      )}

      <div className={styles.list}>
        {theme.tests.map(t => {
          const best = getBest(t.id);
          return (
            <Link
              key={t.id}
              to={`/theme/${tid}/test/${t.id}`}
              className={styles.topic}
            >
              <div className={styles.topicBody}>
                <h3 className={styles.topicLabel}>{t.label}</h3>
                <p className={styles.topicDesc}>{t.desc}</p>
              </div>
              <div className={styles.topicRight}>
                {best && (
                  <span className={styles.bestScore}>Best: {best.score}/{best.total}</span>
                )}
                <span className={styles.topicArrow}>→</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
