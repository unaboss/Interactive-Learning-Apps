import { useState } from 'react';
import { KaTeXInline } from '../../components/shared/KaTeX';
import styles from './StatementTranslator.module.css';

const PROBLEMS = [
  {
    id: 1,
    statement: 'John plays cricket but not rugby.',
    variables: { p: 'John plays cricket', q: 'John plays rugby', s: 'John plays soccer' },
    acceptable: ['p \\land \\sim q', 'p \\land \\sim r'],
    displayAnswer: 'p \\land \\sim r',
    hint: '"but" means "and", "not rugby" means ∼r',
  },
  {
    id: 2,
    statement: 'John plays none of the three sports (cricket, rugby, soccer).',
    variables: { p: 'John plays cricket', r: 'John plays rugby', s: 'John plays soccer' },
    acceptable: ['\\sim p \\land \\sim r \\land \\sim s'],
    displayAnswer: '\\sim p \\land \\sim r \\land \\sim s',
    hint: 'He does not play cricket AND does not play rugby AND does not play soccer',
  },
  {
    id: 3,
    statement: 'John plays exactly one of rugby and soccer.',
    variables: { p: 'John plays cricket', r: 'John plays rugby', s: 'John plays soccer' },
    acceptable: [
      '(r \\land \\sim s) \\lor (\\sim r \\land s)',
      '(r \\lor s) \\land \\sim (r \\land s)',
    ],
    displayAnswer: '(r \\land \\sim s) \\lor (\\sim r \\land s)',
    hint: 'Either rugby and not soccer, OR soccer and not rugby (exclusive OR)',
  },
  {
    id: 4,
    statement: 'If John plays cricket then he plays rugby.',
    variables: { p: 'John plays cricket', r: 'John plays rugby', s: 'John plays soccer' },
    acceptable: ['p \\to r'],
    displayAnswer: 'p \\to r',
    hint: 'Straightforward implication',
  },
  {
    id: 5,
    statement: 'John plays cricket if and only if he does not play soccer.',
    variables: { p: 'John plays cricket', s: 'John plays soccer' },
    acceptable: ['p \\leftrightarrow \\sim s', 'p \\leftrightarrow \\sim s'],
    displayAnswer: 'p \\leftrightarrow \\sim s',
    hint: '"iff" means biconditional; "does not play soccer" means ∼s',
  },
];

function normalize(expr) {
  return expr
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/∧/g, '\\land')
    .replace(/∨/g, '\\lor')
    .replace(/→/g, '\\to')
    .replace(/↔/g, '\\leftrightarrow')
    .replace(/∼/g, '\\sim')
    .replace(/¬/g, '\\sim');
}

function checkAnswer(userInput, acceptable) {
  const normalized = normalize(userInput);
  return acceptable.some((a) => normalize(a) === normalized);
}

const REF_MAP = [
  { natural: 'not A', symbolic: '\\sim A' },
  { natural: 'A and B', symbolic: 'A \\land B' },
  { natural: 'A or B', symbolic: 'A \\lor B' },
  { natural: 'If A then B', symbolic: 'A \\to B' },
  { natural: 'A if and only if B', symbolic: 'A \\leftrightarrow B' },
  { natural: 'A but B', symbolic: 'A \\land B' },
  { natural: 'neither A nor B', symbolic: '\\sim A \\land \\sim B' },
  { natural: 'A or B, but not both', symbolic: '(A \\lor B) \\land \\sim (A \\land B)' },
];

export default function StatementTranslator() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const problem = PROBLEMS[activeIdx];

  const handleCheck = () => {
    if (!userInput.trim()) return;
    const correct = checkAnswer(userInput, problem.acceptable);
    setFeedback(correct ? 'correct' : 'wrong');
    if (!correct) setShowAnswer(true);
    else setShowAnswer(false);
  };

  const handleSelect = (idx) => {
    setActiveIdx(idx);
    setUserInput('');
    setFeedback(null);
    setShowAnswer(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Statement Translator</h2>
        <p>
          Translate English statements into symbolic logic using the variables and
          connectives below. Type your answer and check it.
        </p>
      </div>

      <div className={styles.refTable}>
        {REF_MAP.map((entry, i) => (
          <div key={i} style={{ display: 'contents' }}>
            <dt style={{ gridColumn: i % 2 === 0 ? 1 : 3 }}>
              {entry.natural}
            </dt>
            <dd style={{ gridColumn: i % 2 === 0 ? 2 : 4 }}>
              <KaTeXInline math={entry.symbolic} />
            </dd>
          </div>
        ))}
      </div>

      <div className={styles.problemList}>
        {PROBLEMS.map((p, i) => (
          <button
            key={p.id}
            className={`${styles.problemBtn} ${i === activeIdx ? styles.problemBtnActive : ''}`}
            onClick={() => handleSelect(i)}
          >
            <span className={styles.problemNum}>#{p.id}</span>
            {p.statement}
          </button>
        ))}
      </div>

      <div className={styles.card}>
        <div className={styles.statement}>
          <strong>Translate:</strong> "{problem.statement}"
        </div>
        <div className={styles.legend}>
          Variables: {Object.entries(problem.variables).map(([k, v]) => (
            <span key={k} style={{ marginRight: 12 }}>
              <strong>{k}</strong> = "{v}"
            </span>
          ))}
        </div>
        <div className={styles.inputRow}>
          <input
            className={styles.input}
            value={userInput}
            onChange={(e) => { setUserInput(e.target.value); setFeedback(null); setShowAnswer(false); }}
            placeholder='e.g. p \land \sim r'
            onKeyDown={(e) => { if (e.key === 'Enter') handleCheck(); }}
          />
          <button className={styles.btn} onClick={handleCheck}>Check</button>
        </div>

        {feedback === 'correct' && (
          <div className={`${styles.feedback} ${styles.feedbackCorrect}`}>
            ✓ Correct! Well done.
          </div>
        )}
        {feedback === 'wrong' && (
          <div className={`${styles.feedback} ${styles.feedbackWrong}`}>
            ✗ Not quite right.
          </div>
        )}
        {showAnswer && (
          <div className={styles.correctAnswer}>
            Correct answer: <KaTeXInline math={problem.displayAnswer} />
            <div className={styles.acceptedForms}>
              {problem.acceptable.filter(a => a !== problem.displayAnswer).length > 0 && (
                <div style={{ marginTop: 4 }}>
                  Also accepted:{' '}
                  {problem.acceptable.filter(a => a !== problem.displayAnswer).map((a, i) => (
                    <span key={i}>
                      {i > 0 && ' or '}
                      <KaTeXInline math={a} />
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
