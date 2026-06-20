import { useLocation } from 'react-router-dom';
import styles from './Sidebar.module.css';

const SIDEBAR_TOPICS = {
  1: [
    { id: '1.1', label: 'Statements & Connectives' },
    { id: '1.2', label: 'Logical Equivalences' },
    { id: '1.3', label: 'Conditional Statements' },
    { id: '1.4', label: 'Biconditional & Related' },
    { id: '1.5', label: 'Arguments & Validity' },
    { id: '1.6', label: 'Quantified Predicates' },
  ],
  2: [
    { id: '2.1', label: 'Proof Methods' },
    { id: '2.2', label: 'Sum & Product Notation' },
    { id: '2.3', label: 'Mathematical Induction' },
  ],
  3: [
    { id: '3.1', label: 'Set Operations' },
    { id: '3.2', label: 'Subsets & Power Sets' },
    { id: '3.3', label: 'Set Identities & Proofs' },
    { id: '3.4', label: 'Well-Ordering Principle' },
  ],
  4: [
    { id: '4.1', label: 'Sample Space & Probability' },
    { id: '4.2', label: 'Multiplication Rule & Permutations' },
    { id: '4.3', label: 'Addition Rule & Inclusion-Exclusion' },
    { id: '4.4', label: 'Combinations' },
    { id: '4.5', label: 'Binomial Theorem' },
  ],
};

export default function Sidebar() {
  const loc = useLocation();
  const match = loc.pathname.match(/\/theme\/(\d+)/);
  const themeId = match ? parseInt(match[1]) : null;
  const topics = themeId ? SIDEBAR_TOPICS[themeId] : null;
  const currentTopic = loc.pathname.match(/\/topic\/(.+)/)?.[1];

  if (!topics) return null;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.heading}>Topics</div>
      <nav className={styles.list}>
        {topics.map(t => {
          const isActive = currentTopic === t.id || (!currentTopic && topics.indexOf(t) === 0);
          return (
            <a
              key={t.id}
              href={`#/theme/${themeId}/topic/${t.id}`}
              className={`${styles.item} ${isActive ? styles.active : ''}`}
            >
              <span className={styles.dot}>{t.id}</span>
              <span className={styles.label}>{t.label}</span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
