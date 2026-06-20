import { useLocation, Link } from 'react-router-dom';
import styles from './Sidebar.module.css';

const THEME_TESTS = {
  1: [
    { id: 'conditional-statements', label: 'Conditional Statements' },
  ],
  2: [],
  3: [],
  4: [],
};

export default function Sidebar() {
  const loc = useLocation();
  const match = loc.pathname.match(/\/theme\/(\d+)/);
  const themeId = match ? parseInt(match[1]) : null;
  const tests = themeId ? THEME_TESTS[themeId] : null;

  if (!tests || tests.length === 0) return null;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.heading}>Tests</div>
      <nav className={styles.list}>
        {tests.map(t => {
          const isActive = loc.pathname.includes(t.id);
          return (
            <Link
              key={t.id}
              to={`/theme/${themeId}/test/${t.id}`}
              className={`${styles.item} ${isActive ? styles.active : ''}`}
            >
              <span className={styles.label}>{t.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
