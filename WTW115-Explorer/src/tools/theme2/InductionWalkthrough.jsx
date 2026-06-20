import { useState } from 'react';
import { KaTeXInline, KaTeXBlock } from '../../components/shared/KaTeX';
import styles from './InductionWalkthrough.module.css';

const PROBLEMS = [
  {
    id: 1,
    title: 'Summation Formula',
    statement: 'Prove that \\sum_{i=1}^{n} i = \\frac{n(n+1)}{2} for all n \\ge 1.',
    steps: [
      {
        id: 'base',
        title: 'Step 1: Base Case (n = 1)',
        content: 'Verify that the formula holds for the smallest value n = 1.',
        check: {
          question: 'LHS = ?',
          answer: '1',
          hint: 'The sum from i=1 to 1 of i is just 1.',
        },
        check2: {
          question: 'RHS = 1(1+1)/2 = ?',
          answer: '1',
          hint: '1(2)/2 = 1',
        },
        revealed: (
          <div>
            <p><strong>LHS:</strong> <KaTeXInline math="\sum_{i=1}^{1} i = 1" /></p>
            <p><strong>RHS:</strong> <KaTeXInline math="\frac{1(1+1)}{2} = \frac{2}{2} = 1" /></p>
            <p><span className={styles.highlight}>LHS = RHS ✓</span> — Base case holds.</p>
          </div>
        ),
      },
      {
        id: 'hypothesis',
        title: 'Step 2: Inductive Hypothesis',
        content: 'Assume the formula holds for some arbitrary n = k.',
        check: {
          question: 'Write: Σ(i=1 to k) i = ?',
          answer: 'k(k+1)/2',
          hint: 'Replace n with k in the original formula.',
        },
        revealed: (
          <div>
            <p>Assume: <KaTeXInline math="\sum_{i=1}^{k} i = \frac{k(k+1)}{2}" /></p>
            <p>This is our <span className={styles.highlight}>inductive hypothesis</span>.</p>
          </div>
        ),
      },
      {
        id: 'step',
        title: 'Step 3: Inductive Step (Prove for n = k+1)',
        content: 'Using the inductive hypothesis, prove the formula for n = k+1.',
        check: {
          question: 'Σ(i=1 to k+1) i = [Σ(i=1 to k) i] + ?',
          answer: 'k+1',
          hint: 'The last term of the sum is (k+1).',
        },
        check2: {
          question: 'Using the hypothesis, this = k(k+1)/2 + (k+1). Simplify to: ?',
          answer: '(k+1)(k+2)/2',
          hint: 'Factor: (k+1)(k/2 + 1) = (k+1)(k+2)/2',
        },
        revealed: (
          <div>
            <div className={styles.algebraBox}>
              <KaTeXBlock math="\begin{aligned} \sum_{i=1}^{k+1} i &= \left[\sum_{i=1}^{k} i\right] + (k+1) \\ &= \frac{k(k+1)}{2} + (k+1) && \text{[by inductive hypothesis]} \\ &= (k+1)\left(\frac{k}{2} + 1\right) \\ &= \frac{(k+1)(k+2)}{2} \end{aligned}" />
            </div>
            <p style={{ marginTop: 8 }}>
              This matches the formula with n = k+1. <span className={styles.highlight}>Step proven ✓</span>
            </p>
            <p style={{ marginTop: 4 }}>
              <span className={styles.usageGlow}>↑ Inductive hypothesis used here</span>
            </p>
          </div>
        ),
      },
      {
        id: 'conclusion',
        title: 'Step 4: Conclusion',
        content: 'By mathematical induction, the formula holds for all n ≥ 1.',
        revealed: (
          <div>
            <p>Since:</p>
            <ol style={{ paddingLeft: 20, lineHeight: 2 }}>
              <li>P(1) is true (base case), and</li>
              <li>P(k) → P(k+1) for all k ≥ 1 (inductive step),</li>
            </ol>
            <p>By the <strong>Principle of Mathematical Induction</strong>, P(n) holds for all integers n ≥ 1. □</p>
          </div>
        ),
      },
    ],
  },
  {
    id: 2,
    title: 'Inequality Proof',
    statement: 'Prove that 2^n > n for all integers n ≥ 1.',
    steps: [
      {
        id: 'base',
        title: 'Step 1: Base Case (n = 1)',
        content: 'Verify: 2¹ > 1 ?',
        check: {
          question: '2¹ = ? Is 2 > 1?',
          answer: 'yes',
          hint: '2¹ = 2, and 2 > 1 is true.',
        },
        revealed: (
          <div>
            <p>2¹ = 2, and 2 {'>'} 1, so base case holds ✓</p>
          </div>
        ),
      },
      {
        id: 'hypothesis',
        title: 'Step 2: Inductive Hypothesis',
        content: 'Assume 2ᵏ > k for some arbitrary k ≥ 1.',
        revealed: (
          <div>
            <p>Assume: <KaTeXInline math="2^k > k" /> for some k ≥ 1.</p>
          </div>
        ),
      },
      {
        id: 'step',
        title: 'Step 3: Inductive Step',
        content: 'Prove 2ᵏ⁺¹ > k+1.',
        check: {
          question: '2ᵏ⁺¹ = 2 · 2ᵏ > 2 · k (by hypothesis). What does 2k need to be compared to?',
          answer: '≥ k+1',
          hint: 'Since k ≥ 1, we have 2k = k + k ≥ k + 1.',
        },
        revealed: (
          <div>
            <div className={styles.algebraBox}>
              <KaTeXBlock math="\begin{aligned} 2^{k+1} &= 2 \cdot 2^k \\ &> 2 \cdot k && \text{[by inductive hypothesis]} \\ &= k + k \\ &\ge k + 1 && \text{[since } k \ge 1\text{]} \end{aligned}" />
            </div>
            <p style={{ marginTop: 8 }}>
              Thus 2ᵏ⁺¹ {'>'} k+1 ✓
            </p>
            <p style={{ marginTop: 4 }}>
              <span className={styles.usageGlow}>↑ Inductive hypothesis used here</span>
            </p>
          </div>
        ),
      },
      {
        id: 'conclusion',
        title: 'Step 4: Conclusion',
        content: 'By induction, 2ⁿ > n for all n ≥ 1.',
        revealed: (
          <div>
            <p>Base case true (n=1), and the inductive step proves P(k) → P(k+1). Therefore 2ⁿ {'>'} n for all n ≥ 1. □</p>
          </div>
        ),
      },
    ],
  },
  {
    id: 3,
    title: 'Divisibility Proof',
    statement: 'Prove that 6 divides n³ − n for all integers n ≥ 1.',
    steps: [
      {
        id: 'base',
        title: 'Step 1: Base Case (n = 1)',
        content: 'Check: Does 6 divide 1³ − 1?',
        check: {
          question: '1³ − 1 = ? Does 6 divide this?',
          answer: '0',
          hint: '1³ − 1 = 0, and 6 divides 0 (0 = 6·0).',
        },
        revealed: (
          <div>
            <p>1³ − 1 = 0, and 6 | 0 (since 0 = 6·0). Base case holds ✓</p>
          </div>
        ),
      },
      {
        id: 'hypothesis',
        title: 'Step 2: Inductive Hypothesis',
        content: 'Assume 6 divides k³ − k, i.e., k³ − k = 6m.',
        revealed: (
          <div>
            <p>Assume: <KaTeXInline math="k^3 - k = 6m" /> for some integer m.</p>
          </div>
        ),
      },
      {
        id: 'step',
        title: 'Step 3: Inductive Step',
        content: 'Show 6 divides (k+1)³ − (k+1).',
        check: {
          question: '(k+1)³ − (k+1) expands to k³ + 3k² + 3k + 1 − k − 1 = ?',
          answer: 'k³ − k + 3k(k+1)',
          hint: 'Simplify and factor: k³ + 3k² + 2k = (k³ − k) + 3k(k+1).',
        },
        revealed: (
          <div>
            <div className={styles.algebraBox}>
              <KaTeXBlock math="\begin{aligned} (k+1)^3 - (k+1) &= k^3 + 3k^2 + 3k + 1 - k - 1 \\ &= k^3 + 3k^2 + 2k \\ &= (k^3 - k) + 3k^2 + 3k \\ &= (k^3 - k) + 3k(k+1) \end{aligned}" />
            </div>
            <p style={{ marginTop: 8 }}>
              <span className={styles.usageGlow}>↑ Inductive hypothesis: k³ − k = 6m</span>
            </p>
            <p>So: <KaTeXInline math="(k+1)^3 - (k+1) = 6m + 3k(k+1)" /></p>
            <p>Since k(k+1) is always even (product of consecutive integers), 3k(k+1) = 3·2·t = 6t.</p>
            <p>Thus the result = 6(m + t), which is divisible by 6. ✓</p>
          </div>
        ),
      },
      {
        id: 'conclusion',
        title: 'Step 4: Conclusion',
        content: 'By induction, 6 divides n³ − n for all n ≥ 1.',
        revealed: (
          <div>
            <p>By the Principle of Mathematical Induction, 6 | (n³ − n) for all n ≥ 1. □</p>
          </div>
        ),
      },
    ],
  },
];

export default function InductionWalkthrough() {
  const [problemIdx, setProblemIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [inputs, setInputs] = useState({});
  const [feedbacks, setFeedbacks] = useState({});
  const [revealed, setRevealed] = useState({});

  const problem = PROBLEMS[problemIdx];
  const step = problem.steps[stepIdx];

  const handleProblemChange = (idx) => {
    setProblemIdx(idx);
    setStepIdx(0);
    setInputs({});
    setFeedbacks({});
    setRevealed({});
  };

  const handleInputChange = (key, value) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const handleCheck = (key, answer) => {
    const userAns = (inputs[key] || '').trim().toLowerCase();
    const correctAns = String(answer).trim().toLowerCase();
    if (userAns === correctAns) {
      setFeedbacks((prev) => ({ ...prev, [key]: 'correct' }));
    } else {
      setFeedbacks((prev) => ({ ...prev, [key]: 'wrong' }));
    }
  };

  const handleReveal = (key) => {
    setRevealed((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Induction Walkthrough</h2>
        <p>
          Walk through mathematical induction proofs step by step. Fill in the missing
          parts to practice the technique.
        </p>
      </div>

      <div className={styles.problemNav}>
        {PROBLEMS.map((p, i) => (
          <button
            key={p.id}
            className={`${styles.problemBtn} ${i === problemIdx ? styles.problemBtnActive : ''}`}
            onClick={() => handleProblemChange(i)}
          >
            Problem {p.id}: {p.title}
          </button>
        ))}
      </div>

      <div className={styles.stepNav}>
        {problem.steps.map((s, i) => (
          <button
            key={s.id}
            className={`${styles.stepBtn} ${i === stepIdx ? styles.stepBtnCurrent : ''} ${revealed[`${problemIdx}-${s.id}`] ? styles.stepBtnDone : ''}`}
            onClick={() => setStepIdx(i)}
          >
            {s.title}
          </button>
        ))}
      </div>

      <div className={styles.stepCard}>
        <div className={styles.stepTitle}>{step.title}</div>
        <div className={styles.stepContent}>{step.content}</div>

        {step.check && (
          <div className={styles.fillInRow}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {step.check.question}
            </span>
            <input
              className={styles.fillInput}
              value={inputs[`q1-${problemIdx}-${step.id}`] || ''}
              onChange={(e) => handleInputChange(`q1-${problemIdx}-${step.id}`, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCheck(`q1-${problemIdx}-${step.id}`, step.check.answer);
              }}
              placeholder="Your answer"
            />
            <button
              className={styles.btn}
              onClick={() => handleCheck(`q1-${problemIdx}-${step.id}`, step.check.answer)}
            >
              Check
            </button>
            <button
              className={`${styles.btn} ${styles.btnReveal}`}
              onClick={() => handleReveal(`${problemIdx}-${step.id}`)}
            >
              Reveal
            </button>
          </div>
        )}
        {feedbacks[`q1-${problemIdx}-${step.id}`] === 'correct' && (
          <div className={`${styles.feedbackBox} ${styles.feedbackCorrect}`}>✓ Correct!</div>
        )}
        {feedbacks[`q1-${problemIdx}-${step.id}`] === 'wrong' && (
          <div className={`${styles.feedbackBox} ${styles.feedbackWrong}`}>
            ✗ Not quite. Hint: {step.check?.hint}
          </div>
        )}

        {step.check2 && (
          <div className={styles.fillInRow}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {step.check2.question}
            </span>
            <input
              className={styles.fillInput}
              value={inputs[`q2-${problemIdx}-${step.id}`] || ''}
              onChange={(e) => handleInputChange(`q2-${problemIdx}-${step.id}`, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCheck(`q2-${problemIdx}-${step.id}`, step.check2.answer);
              }}
              placeholder="Your answer"
            />
            <button
              className={styles.btn}
              onClick={() => handleCheck(`q2-${problemIdx}-${step.id}`, step.check2.answer)}
            >
              Check
            </button>
          </div>
        )}
        {feedbacks[`q2-${problemIdx}-${step.id}`] === 'correct' && (
          <div className={`${styles.feedbackBox} ${styles.feedbackCorrect}`}>✓ Correct!</div>
        )}
        {feedbacks[`q2-${problemIdx}-${step.id}`] === 'wrong' && (
          <div className={`${styles.feedbackBox} ${styles.feedbackWrong}`}>
            ✗ Not quite. Hint: {step.check2?.hint}
          </div>
        )}

        {revealed[`${problemIdx}-${step.id}`] && step.revealed && (
          <div style={{ marginTop: 12, padding: 12, background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>
            {step.revealed}
          </div>
        )}

        {!step.check && step.revealed && (
          <div style={{ marginTop: 12, padding: 12, background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>
            {step.revealed}
          </div>
        )}

        {step.id === 'conclusion' && (
          <div className={styles.structureList}>
            <div className={styles.structureItem}>
              <span className={styles.structureNum}>[1]</span>
              <span className={styles.structureText}>State P(n) — the proposition to prove</span>
            </div>
            <div className={styles.structureItem}>
              <span className={styles.structureNum}>[2]</span>
              <span className={styles.structureText}>Base case — P(1) or P(smallest value)</span>
            </div>
            <div className={styles.structureItem}>
              <span className={styles.structureNum}>[3]</span>
              <span className={styles.structureText}>Inductive hypothesis — assume P(k) for arbitrary k</span>
            </div>
            <div className={styles.structureItem}>
              <span className={styles.structureNum}>[4]</span>
              <span className={styles.structureText}>Inductive step — prove P(k+1) using P(k)</span>
            </div>
            <div className={styles.structureItem}>
              <span className={styles.structureNum}>[5]</span>
              <span className={styles.structureText}>Conclusion — by PMI, P(n) holds for all n</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
