import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const THEMES = [
  {
    id: 1,
    title: 'Logic & Propositional Statements',
    icon: '∧∨→',
    tests: 1,
    desc: 'Statement translation, logical equivalences, conditional & biconditional statements, arguments, validity, quantified predicates.',
  },
  {
    id: 2,
    title: 'Proofs, Sequences & Induction',
    icon: '∑⇒',
    tests: 0,
    desc: 'Direct proof, contrapositive, contradiction, summation notation, mathematical induction.',
  },
  {
    id: 3,
    title: 'Set Theory & Well-Ordering',
    icon: '∈⊆∪',
    tests: 0,
    desc: 'Set operations, subsets, power sets, Cartesian products, partitions, set identities, well-ordering principle.',
  },
  {
    id: 4,
    title: 'Combinatorics & Probability',
    icon: '∑∏',
    tests: 0,
    desc: 'Sample spaces, permutations, combinations, inclusion-exclusion, binomial theorem.',
  },
];

export default function Home() {
  return (
    <div className={styles.home}>
      <h1 className={styles.title}>WTW 115 Practice Tests</h1>
      <p className={styles.subtitle}>
        Sharpen your discrete mathematics skills with focused translation and reasoning drills. Select a theme to get started.
      </p>
      <div className={styles.grid}>
        {THEMES.map(t => (
          <Link
            key={t.id}
            to={t.tests > 0 ? `/theme/${t.id}` : '#'}
            className={`${styles.card} ${t.tests === 0 ? styles.cardDisabled : ''}`}
            onClick={e => {
              if (t.tests === 0) e.preventDefault();
            }}
          >
            <div className={styles.cardTop}>
              <span className={styles.cardIcon}>{t.icon}</span>
              <span className={styles.cardBadge}>
                {t.tests > 0 ? `${t.tests} test${t.tests > 1 ? 's' : ''} available` : 'Coming soon'}
              </span>
            </div>
            <h3 className={styles.cardTitle}>{t.title}</h3>
            <p className={styles.cardDesc}>{t.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
