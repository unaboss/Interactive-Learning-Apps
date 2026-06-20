import { Link } from 'react-router-dom';
import { useState, useMemo } from 'react';
import styles from './Search.module.css';

const SEARCH_INDEX = [
  { theme: 1, id: '1.1', label: 'Statements & Connectives', kw: 'statement proposition truth value connective negation conjunction disjunction' },
  { theme: 1, id: '1.2', label: 'Logical Equivalences', kw: 'equivalence tautology contradiction de morgan distributive commutative identity' },
  { theme: 1, id: '1.3', label: 'Conditional Statements', kw: 'implication conditional if then antecedent consequent sufficient necessary' },
  { theme: 1, id: '1.4', label: 'Biconditional & Related', kw: 'biconditional iff converse inverse contrapositive' },
  { theme: 1, id: '1.5', label: 'Arguments & Validity', kw: 'argument premise conclusion valid invalid sound unsound critical row syllogism inference modus ponens tollens' },
  { theme: 1, id: '1.6', label: 'Quantified Predicates', kw: 'quantifier universal existential forall exists predicate truth set domain counterexample' },
  { theme: 2, id: '2.1', label: 'Proof Methods', kw: 'proof direct contrapositive contradiction cases counterexample irrational disproof' },
  { theme: 2, id: '2.2', label: 'Sum & Product Notation', kw: 'sigma summation pi product notation telescoping factorial change variable index' },
  { theme: 2, id: '2.3', label: 'Mathematical Induction', kw: 'induction base case hypothesis inductive step sum inequality divisibility recurrence' },
  { theme: 3, id: '3.1', label: 'Set Operations', kw: 'union intersection difference complement disjoint venn diagram' },
  { theme: 3, id: '3.2', label: 'Subsets & Power Sets', kw: 'subset cardinality power set cartesian product partition element' },
  { theme: 3, id: '3.3', label: 'Set Identities & Proofs', kw: 'set identity de morgan element method proof equality subset' },
  { theme: 3, id: '3.4', label: 'Well-Ordering Principle', kw: 'well ordering quotient remainder theorem integer existence least' },
  { theme: 4, id: '4.1', label: 'Sample Space & Probability', kw: 'sample space event probability equally likely experiment outcome' },
  { theme: 4, id: '4.2', label: 'Multiplication Rule & Permutations', kw: 'multiplication rule permutation arrangement factorial linear circular r-permutation' },
  { theme: 4, id: '4.3', label: 'Addition Rule & Inclusion-Exclusion', kw: 'addition rule inclusion exclusion complement difference pairwise disjoint counting' },
  { theme: 4, id: '4.4', label: 'Combinations', kw: 'combination committee poker hand lotto binary string subset binomial coefficient' },
  { theme: 4, id: '4.5', label: 'Binomial Theorem', kw: 'binomial theorem pascal triangle coefficient expansion combination' },
];

export default function Search() {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().split(/\s+/);
    return SEARCH_INDEX.filter(item =>
      q.some(term =>
        item.label.toLowerCase().includes(term) ||
        item.kw.includes(term)
      )
    );
  }, [query]);

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Search</h1>
      <input
        type="text"
        className={styles.input}
        placeholder="Search topics, concepts, terms..."
        value={query}
        onChange={e => setQuery(e.target.value)}
        autoFocus
      />
      {query && (
        <div className={styles.results}>
          {results.length === 0 ? (
            <p className={styles.empty}>No results found for "{query}"</p>
          ) : (
            results.map(r => (
              <Link
                key={r.id}
                to={`/theme/${r.theme}/topic/${r.id}`}
                className={styles.result}
              >
                <span className={styles.resultBadge}>T{r.theme}</span>
                <span className={styles.resultLabel}>{r.label}</span>
                <span className={styles.resultArrow}>→</span>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
