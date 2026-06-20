import { useParams, Link, Navigate } from 'react-router-dom';
import ProgressBar from './shared/ProgressBar';
import SetSymbolReference from './SetSymbolReference';
import styles from './ThemeOverview.module.css';

const THEMES = {
  1: {
    title: 'Logic & Propositional Statements',
    topics: [
      { id: '1.1', label: 'Statements & Connectives', desc: 'Truth values, statement variables, logical connectives (∼, ∧, ∨), truth tables' },
      { id: '1.2', label: 'Logical Equivalences', desc: 'Tautologies, contradictions, equivalence laws, proving equivalences' },
      { id: '1.3', label: 'Conditional Statements', desc: 'Implication (→), antecedent/consequent, implication law, translation' },
      { id: '1.4', label: 'Biconditional & Related', desc: 'Biconditional (↔), converse, inverse, contrapositive laws' },
      { id: '1.5', label: 'Arguments & Validity', desc: 'Premises, conclusion, critical rows, valid/invalid, sound/unsound arguments' },
      { id: '1.6', label: 'Quantified Predicates', desc: '∀, ∃, truth sets, nested quantifiers, negations of quantifiers' },
    ],
  },
  2: {
    title: 'Proofs, Sequences & Induction',
    topics: [
      { id: '2.1', label: 'Proof Methods', desc: 'Direct proof, contrapositive, contradiction, cases, disproving statements' },
      { id: '2.2', label: 'Sum & Product Notation', desc: 'Sigma notation, change of variable, telescoping series, product notation' },
      { id: '2.3', label: 'Mathematical Induction', desc: 'Base case, inductive hypothesis, inductive step, induction on sums, inequalities, divisibility' },
    ],
  },
  3: {
    title: 'Set Theory & Well-Ordering',
    topics: [
      { id: '3.1', label: 'Set Operations', desc: 'Union, intersection, difference, complement, infinite unions/intersections' },
      { id: '3.2', label: 'Subsets & Power Sets', desc: 'Elements vs subsets, cardinality, power sets, Cartesian products, partitions' },
      { id: '3.3', label: 'Set Identities & Proofs', desc: 'Element method, set identity laws, proving set equalities' },
      { id: '3.4', label: 'Well-Ordering Principle', desc: 'Well-ordered sets, Quotient-Remainder Theorem, existence proofs' },
    ],
  },
  4: {
    title: 'Combinatorics & Probability',
    topics: [
      { id: '4.1', label: 'Sample Space & Probability', desc: 'Sample spaces, events, equally likely probability formula' },
      { id: '4.2', label: 'Multiplication Rule & Permutations', desc: 'Multiplication rule, linear permutations, r-permutations, circular permutations' },
      { id: '4.3', label: 'Addition Rule & Inclusion-Exclusion', desc: 'Addition rule, difference rule, inclusion-exclusion (2 & 3 sets)' },
      { id: '4.4', label: 'Combinations', desc: 'Combinations vs permutations, committees, poker hands, binary strings' },
      { id: '4.5', label: 'Binomial Theorem', desc: "Pascal's formula & triangle, binomial theorem, finding coefficients" },
    ],
  },
};

export default function ThemeOverview() {
  const { themeId } = useParams();
  const tid = parseInt(themeId);
  const theme = THEMES[tid];

  if (!theme) return <Navigate to="/" replace />;

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.back}>← Back to themes</Link>
      <h1 className={styles.title}>{theme.title}</h1>
      <ProgressBar themeId={tid} />
      <div className={styles.list}>
        {theme.topics.map((t, i) => (
          <Link
            key={t.id}
            to={`/theme/${tid}/topic/${t.id}`}
            className={styles.topic}
          >
            <span className={styles.topicNum}>{t.id}</span>
            <div className={styles.topicBody}>
              <h3 className={styles.topicLabel}>{t.label}</h3>
              <p className={styles.topicDesc}>{t.desc}</p>
            </div>
            <span className={styles.topicArrow}>→</span>
          </Link>
        ))}
      </div>
      {tid === 3 && <SetSymbolReference />}
    </div>
  );
}
