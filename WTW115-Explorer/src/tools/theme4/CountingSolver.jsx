import { useState } from 'react';
import { KaTeXInline } from '../../components/shared/KaTeX';
import styles from './CountingSolver.module.css';

const PROBLEMS = [
  {
    id: 1,
    title: 'Student Enrollment',
    text: '100 students: 60 take math, 40 take stats, 20 take both. How many students take neither math nor stats?',
    rule: 'inclusion-exclusion',
    sets: { A: 'Math', B: 'Stats' },
    given: { total: 100, A: 60, B: 40, AB: 20 },
    solution: [
      '|M \\cup S| = |M| + |S| - |M \\cap S| = 60 + 40 - 20 = 80',
      '\\text{Neither} = \\text{Total} - |M \\cup S| = 100 - 80 = 20',
    ],
    answer: 20,
    venn: { Aonly: 40, Bonly: 20, AB: 20, outside: 20 },
  },
  {
    id: 2,
    title: 'Divisibility (2 or 3)',
    text: 'How many integers from 1 to 100 are divisible by 2 or 3?',
    rule: 'inclusion-exclusion',
    sets: { A: 'Div by 2', B: 'Div by 3' },
    given: { total: 100, A: 50, B: 33, AB: 16 },
    solution: [
      '|A| = floor(100/2) = 50',
      '|B| = floor(100/3) = 33',
      '|A \\cap B| = floor(100/6) = 16 \\text{ (divisible by 6)}',
      '|A \\cup B| = 50 + 33 - 16 = 67',
    ],
    answer: 67,
    venn: { Aonly: 34, Bonly: 17, AB: 16, outside: 33 },
  },
  {
    id: 3,
    title: 'Three-Set Inclusion-Exclusion',
    text: '|A|=40, |B|=30, |C|=20, |A∩B|=10, |A∩C|=8, |B∩C|=5, |A∩B∩C|=3. Find |A∪B∪C|.',
    rule: 'inclusion-exclusion-3',
    sets: { A: 'Set A', B: 'Set B', C: 'Set C' },
    given: { A: 40, B: 30, C: 20, AB: 10, AC: 8, BC: 5, ABC: 3 },
    solution: [
      '|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|',
      '= 40 + 30 + 20 - 10 - 8 - 5 + 3',
      '= 93 - 23 + 3 = 70',
    ],
    answer: 70,
    venn: null,
  },
  {
    id: 4,
    title: 'Addition Rule',
    text: 'A student can choose 1 elective: 5 CS courses, 3 Math courses, or 2 Stats courses. How many choices? (Courses are disjoint.)',
    rule: 'addition',
    sets: null,
    given: { CS: 5, Math: 3, Stats: 2 },
    solution: [
      '\\text{Since courses are disjoint (no overlap), use addition rule:}',
      '|CS \\cup \\text{Math} \\cup \\text{Stats}| = 5 + 3 + 2 = 10',
    ],
    answer: 10,
    venn: null,
  },
];

const RULES = [
  { key: 'addition', label: 'Addition Rule' },
  { key: 'inclusion-exclusion', label: 'Inclusion-Exclusion (2 sets)' },
  { key: 'inclusion-exclusion-3', label: 'Inclusion-Exclusion (3 sets)' },
  { key: 'complement', label: 'Complement Rule' },
];

export default function CountingSolver() {
  const [activeProblem, setActiveProblem] = useState(0);
  const [selectedRule, setSelectedRule] = useState(null);
  const [showSolution, setShowSolution] = useState(false);

  const problem = PROBLEMS[activeProblem];

  const handleRule = (rule) => {
    setSelectedRule(rule);
  };

  const handleCheck = () => {
    if (selectedRule === problem.rule) {
      setShowSolution(true);
    }
  };

  const handlePreset = (idx) => {
    setActiveProblem(idx);
    setSelectedRule(null);
    setShowSolution(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Counting Problem Solver</h2>
        <p>
          Select the correct counting rule for each problem and study how
          inclusion-exclusion and the addition rule work.
        </p>
      </div>

      <div className={styles.presets}>
        {PROBLEMS.map((p, i) => (
          <button
            key={p.id}
            className={`${styles.presetBtn} ${i === activeProblem ? styles.presetBtnActive : ''}`}
            onClick={() => handlePreset(i)}
          >
            Problem {p.id}: {p.title}
          </button>
        ))}
      </div>

      <div className={styles.problemCard}>
        <div className={styles.problemTitle}>Problem</div>
        <div className={styles.problemText}>{problem.text}</div>

        <div className={styles.formulaBox}>
          <strong>Given:</strong>{' '}
          {problem.given && Object.entries(problem.given).map(([k, v]) => (
            <span key={k} style={{ marginRight: 12 }}>
              {k}: {v}
            </span>
          ))}
        </div>

        {!showSolution && (
          <>
            <div className={styles.ruleSelect}>
              {RULES.map((r) => (
                <button
                  key={r.key}
                  className={`${styles.ruleBtn} ${selectedRule === r.key ? (r.key === problem.rule ? styles.ruleBtnCorrect : '') : ''}`}
                  onClick={() => handleRule(r.key)}
                  style={selectedRule === r.key && r.key !== problem.rule ? { borderColor: 'var(--error)', color: 'var(--error)' } : {}}
                >
                  {r.label}
                </button>
              ))}
            </div>
            {selectedRule && (
              <button className={styles.btn} onClick={handleCheck}>
                Submit
              </button>
            )}
            {selectedRule && selectedRule !== problem.rule && (
              <div style={{ color: 'var(--error)', fontSize: '0.82rem', fontWeight: 600 }}>
                That rule doesn't apply best here. Try another.
              </div>
            )}
          </>
        )}

        {showSolution && (
          <>
            <div style={{ color: 'var(--success)', fontWeight: 600, fontSize: '0.88rem' }}>
              ✓ {RULES.find((r) => r.key === problem.rule)?.label} is the correct approach.
            </div>

            <div className={styles.solutionSteps}>
              {problem.solution.map((step, i) => (
                <div key={i} className={styles.step}>
                  <span className={styles.stepNum}>{i + 1}.</span>
                  <KaTeXInline math={step} />
                </div>
              ))}
            </div>

            <div className={styles.answer}>
              <div className={styles.answerLabel}>Answer</div>
              <div className={styles.answerValue}>{problem.answer}</div>
            </div>

            {problem.venn && (
              <div className={styles.vennMini}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', width: '100%', marginBottom: 4 }}>
                  Venn region counts:
                </div>
                <div className={styles.vennRegion}>
                  <span className={styles.vennVal}>{problem.venn.Aonly}</span>
                  <span className={styles.vennLabel}>A only</span>
                </div>
                <div className={styles.vennRegion}>
                  <span className={styles.vennVal}>{problem.venn.Bonly}</span>
                  <span className={styles.vennLabel}>B only</span>
                </div>
                <div className={styles.vennRegion}>
                  <span className={styles.vennVal}>{problem.venn.AB}</span>
                  <span className={styles.vennLabel}>A ∩ B</span>
                </div>
                <div className={styles.vennRegion}>
                  <span className={styles.vennVal}>{problem.venn.outside}</span>
                  <span className={styles.vennLabel}>Outside</span>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
