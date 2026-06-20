import { useState, useMemo } from 'react';
import { KaTeXInline, KaTeXBlock } from '../../components/shared/KaTeX';
import styles from './ProofStrategy.module.css';

const STATEMENTS = [
  {
    id: 1,
    text: 'If n is even, then n² is even.',
    correct: 'direct',
    explanation:
      'Direct proof is best because we can start with the assumption that n is even (n = 2k), and directly compute n² = 4k² = 2(2k²), which is even. The implication is straightforward to prove by algebraic manipulation.',
    template:
      'Direct Proof:\n1. Assume n is even.\n2. Then n = 2k for some integer k.\n3. Compute n² = (2k)² = 4k² = 2(2k²).\n4. Since 2k² is an integer, n² is even.\n5. Therefore, if n is even then n² is even. □',
  },
  {
    id: 2,
    text: 'If n² is even, then n is even.',
    correct: 'contrapositive',
    explanation:
      "Contrapositive is easier: prove 'if n is odd, then n² is odd' instead. Starting from n = 2k+1 gives n² = (2k+1)² = 4k²+4k+1 = 2(2k²+2k)+1, which is odd. The contrapositive is logically equivalent to the original.",
    template:
      'Proof by Contrapositive:\n1. The contrapositive is: If n is not even (i.e., n is odd), then n² is not even (i.e., n² is odd).\n2. Assume n is odd: n = 2k + 1.\n3. Compute n² = (2k+1)² = 4k² + 4k + 1 = 2(2k²+2k) + 1.\n4. This is odd. Therefore n² is odd.\n5. By contrapositive, if n² is even then n is even. □',
  },
  {
    id: 3,
    text: '√2 is irrational.',
    correct: 'contradiction',
    explanation:
      'Proof by contradiction is the classic approach: assume √2 = p/q in lowest terms, then derive that both p and q must be even, contradicting the assumption that p/q is in lowest terms.',
    template:
      'Proof by Contradiction:\n1. Assume, for contradiction, that √2 is rational.\n2. Then √2 = p/q where p,q are integers with no common factors and q ≠ 0.\n3. Square both sides: 2 = p²/q², so p² = 2q².\n4. Thus p² is even, so p is even (p = 2k).\n5. Then (2k)² = 2q² → 4k² = 2q² → 2k² = q².\n6. So q² is even, so q is even.\n7. Both p and q are even — contradiction (they share factor 2).\n8. Therefore √2 must be irrational. □',
  },
  {
    id: 4,
    text: 'For any integer n, n² + n is even.',
    correct: 'cases',
    explanation:
      'Cases is ideal: consider n even (n = 2k) and n odd (n = 2k+1). For even n: n²+n = 4k²+2k = 2(2k²+k) — even. For odd n: n²+n = 4k²+4k+1+2k+1 = 4k²+6k+2 = 2(2k²+3k+1) — even. Both cases yield an even number.',
    template:
      'Proof by Cases:\n1. Case 1: n is even → n = 2k for some k.\n   n² + n = (2k)² + 2k = 4k² + 2k = 2(2k² + k), which is even.\n2. Case 2: n is odd → n = 2k + 1 for some k.\n   n² + n = (2k+1)² + (2k+1) = 4k²+4k+1+2k+1 = 4k²+6k+2 = 2(2k²+3k+1), which is even.\n3. In both cases, n²+n is even.\n4. Therefore n²+n is even for all integers n. □',
  },
  {
    id: 5,
    text: 'All prime numbers are odd.',
    correct: 'counterexample',
    explanation:
      "This statement is false. A single counterexample disproves it: 2 is prime and 2 is even (not odd). We don't need a formal proof — just find one instance where the statement fails.",
    template:
      'Disproof by Counterexample:\n1. The statement claims: For all primes p, p is odd.\n2. Check p = 2: 2 is prime (only divisors are 1 and 2).\n3. But 2 is even, not odd.\n4. This single counterexample disproves the universal statement.\n5. Therefore, the statement is false. □',
  },
];

const METHODS = [
  { key: 'direct', label: 'Direct Proof' },
  { key: 'contrapositive', label: 'Contrapositive' },
  { key: 'contradiction', label: 'Contradiction' },
  { key: 'cases', label: 'Proof by Cases' },
  { key: 'counterexample', label: 'Counterexample' },
];

export default function ProofStrategy() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);

  const current = STATEMENTS[currentIdx];

  const handleSelect = (method) => {
    if (submitted) return;
    setSelected(method);
  };

  const handleSubmit = () => {
    if (!selected) return;
    setSubmitted(true);
    setTotal((t) => t + 1);
    if (selected === current.correct) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    setCurrentIdx((currentIdx + 1) % STATEMENTS.length);
    setSelected(null);
    setSubmitted(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Proof Strategy Recommender</h2>
        <p>
          For each mathematical statement, select the most appropriate proof method.
          Learn when to use direct proof, contrapositive, contradiction, cases, or counterexample.
        </p>
      </div>

      <div className={styles.progress}>
        Statement {currentIdx + 1} of {STATEMENTS.length}
        {total > 0 && (
          <span className={styles.score} style={{ marginLeft: 12 }}>
            Score: {score}/{total}
          </span>
        )}
      </div>

      <div className={styles.statementCard}>
        <div className={styles.statementText}>
          <KaTeXInline math={current.text.replace(/√/g, '\\sqrt{}')} />
          {current.text === '√2 is irrational.' && (
            <KaTeXInline math="\sqrt{2}" />
          )}{' '}
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {current.text}
          </span>
        </div>

        <div className={styles.options}>
          {METHODS.map((m) => {
            let className = styles.optionBtn;
            if (submitted) {
              className += ` ${styles.optionDisabled}`;
              if (m.key === current.correct) className += ` ${styles.optionCorrect}`;
              if (m.key === selected && m.key !== current.correct) className += ` ${styles.optionWrong}`;
            } else if (m.key === selected) {
              className += ' ';
              // highlight selected
            }
            return (
              <button
                key={m.key}
                className={className}
                onClick={() => handleSelect(m.key)}
                style={!submitted && m.key === selected ? { borderColor: 'var(--accent)', background: 'var(--accent-glow)' } : {}}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        {!submitted && selected && (
          <button className={styles.nextBtn} onClick={handleSubmit}>
            Submit Answer
          </button>
        )}
      </div>

      {submitted && (
        <>
          <div
            className={`${styles.feedback} ${
              selected === current.correct ? styles.feedbackCorrect : styles.feedbackWrong
            }`}
          >
            {selected === current.correct
              ? '✓ Correct! That is the best proof strategy.'
              : `✗ Not the best choice. The recommended method is: ${METHODS.find((m) => m.key === current.correct)?.label}.`}
          </div>

          <div className={styles.explanation}>
            <strong>Why?</strong> {current.explanation}
          </div>

          <div className={styles.template}>
            {current.template}
          </div>

          <button className={styles.nextBtn} onClick={handleNext}>
            Next Statement →
          </button>
        </>
      )}
    </div>
  );
}
