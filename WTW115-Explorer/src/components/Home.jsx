import { Link } from 'react-router-dom';
import ProgressBar from './shared/ProgressBar';
import styles from './Home.module.css';

const THEMES = [
  {
    id: 1,
    title: 'Logic & Propositional Statements',
    subtitle: 'Theme 1',
    description: 'Truth tables, logical connectives, equivalences, conditional & biconditional statements, arguments, validity, inference laws, and quantified predicates.',
    topics: 6,
    icon: '∧∨→',
  },
  {
    id: 2,
    title: 'Proofs, Sequences & Induction',
    subtitle: 'Theme 2',
    description: 'Direct proof, contrapositive, contradiction, proof by cases, summation & product notation, telescoping series, and mathematical induction.',
    topics: 3,
    icon: '∑⇒',
  },
  {
    id: 3,
    title: 'Set Theory & Well-Ordering',
    subtitle: 'Theme 3',
    description: 'Set operations, subsets, power sets, Cartesian products, partitions, set identities, element method proofs, and the well-ordering principle.',
    topics: 4,
    icon: '∈⊆∪',
  },
  {
    id: 4,
    title: 'Combinatorics & Probability',
    subtitle: 'Theme 4',
    description: 'Sample spaces, events, multiplication rule, permutations, addition rule, inclusion-exclusion, combinations, and the binomial theorem.',
    topics: 5,
    icon: '∑∏',
  },
];

export default function Home() {
  return (
    <div className={styles.home}>
      <h1 className={styles.title}>WTW 115 Discrete Structures</h1>
      <p className={styles.subtitle}>
        Explore the four themes of discrete mathematics with in-depth explanations,
        interactive tools, and practice questions.
      </p>
      <div className={styles.grid}>
        {THEMES.map(theme => (
          <Link
            key={theme.id}
            to={`/theme/${theme.id}`}
            className={styles.card}
          >
            <div className={styles.cardTop}>
              <span className={styles.cardIcon}>{theme.icon}</span>
              <span className={styles.cardSubtitle}>{theme.subtitle}</span>
            </div>
            <h3 className={styles.cardTitle}>{theme.title}</h3>
            <p className={styles.cardDesc}>{theme.description}</p>
            <div className={styles.cardFooter}>
              <span className={styles.cardCount}>{theme.topics} topics</span>
              <ProgressBar themeId={theme.id} compact />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
