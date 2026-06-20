import { useState, useMemo } from 'react';
import { KaTeXInline, KaTeXBlock } from '../../components/shared/KaTeX';
import styles from './BiconditionalExplorer.module.css';

const FORMS = [
  { key: 'original', label: 'Original', expr: 'p \\to q', equivGroup: 'orig-contra' },
  { key: 'contrapositive', label: 'Contrapositive', expr: '\\sim q \\to \\sim p', equivGroup: 'orig-contra' },
  { key: 'converse', label: 'Converse', expr: 'q \\to p', equivGroup: 'conv-inv' },
  { key: 'inverse', label: 'Inverse', expr: '\\sim p \\to \\sim q', equivGroup: 'conv-inv' },
];

function evalImpl(a, b) {
  return !a || b;
}

function generateTable(exprKey) {
  const rows = [];
  for (let mask = 0; mask < 4; mask++) {
    const p = !!(mask & 2);
    const q = !!(mask & 1);
    let result;
    switch (exprKey) {
      case 'original': result = evalImpl(p, q); break;
      case 'contrapositive': result = evalImpl(!q, !p); break;
      case 'converse': result = evalImpl(q, p); break;
      case 'inverse': result = evalImpl(!p, !q); break;
      default: result = false;
    }
    rows.push({ p, q, result });
  }
  return rows;
}

const QUIZ_QUESTIONS = [
  {
    given: 'p \\to q',
    options: [
      { label: 'Contrapositive', expr: '\\sim q \\to \\sim p', correct: true },
      { label: 'Converse', expr: 'q \\to p', correct: false },
      { label: 'Inverse', expr: '\\sim p \\to \\sim q', correct: false },
    ],
    question: '\\sim q \\to \\sim p',
  },
  {
    given: 'p \\to q',
    options: [
      { label: 'Contrapositive', expr: '\\sim q \\to \\sim p', correct: false },
      { label: 'Converse', expr: 'q \\to p', correct: true },
      { label: 'Inverse', expr: '\\sim p \\to \\sim q', correct: false },
    ],
    question: 'q \\to p',
  },
  {
    given: 'p \\to q',
    options: [
      { label: 'Contrapositive', expr: '\\sim q \\to \\sim p', correct: false },
      { label: 'Converse', expr: 'q \\to p', correct: false },
      { label: 'Inverse', expr: '\\sim p \\to \\sim q', correct: true },
    ],
    question: '\\sim p \\to \\sim q',
  },
  {
    given: 'p \\to q',
    options: [
      { label: 'Contrapositive', expr: '\\sim q \\to \\sim p', correct: true },
      { label: 'Converse', expr: 'q \\to p', correct: false },
      { label: 'Inverse', expr: '\\sim p \\to \\sim q', correct: false },
    ],
    question: '\\sim q \\to \\sim p',
  },
];

const truthLabel = (v) => (v ? 'T' : 'F');

export default function BiconditionalExplorer() {
  const [showTables, setShowTables] = useState(false);
  const [tablePair, setTablePair] = useState('orig-contra');
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState(null);

  const forms = useMemo(() => FORMS.map((f) => ({ ...f, table: generateTable(f.key) })), []);

  const t1 = useMemo(() => {
    if (tablePair === 'orig-contra') return { a: forms[0], b: forms[1] };
    return { a: forms[2], b: forms[3] };
  }, [tablePair, forms]);

  const isTableMatch = useMemo(() => {
    return t1.a.table.every((r, i) => r.result === t1.b.table[i].result);
  }, [t1]);

  const quiz = QUIZ_QUESTIONS[quizIdx];

  const handleQuizAnswer = (option) => {
    setQuizFeedback(option.correct ? 'correct' : 'wrong');
  };

  const nextQuiz = () => {
    setQuizIdx((quizIdx + 1) % QUIZ_QUESTIONS.length);
    setQuizFeedback(null);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Biconditional Explorer</h2>
        <p>
          Explore the relationships between an implication and its contrapositive,
          converse, and inverse.
        </p>
      </div>

      <div className={styles.forms}>
        {forms.map((f) => (
          <div key={f.key} className={styles.formCard}>
            <h4>{f.label}</h4>
            <KaTeXBlock math={f.expr} />
            <div className={styles.formLabel}>
              {f.key === 'original' && 'Given statement'}
              {f.key === 'contrapositive' && 'Negate both, swap'}
              {f.key === 'converse' && 'Swap antecedent and consequent'}
              {f.key === 'inverse' && 'Negate both'}
            </div>
            {(f.equivGroup === 'orig-contra') && (
              <span className={styles.equivalentTag}>
                Equivalent to Original
              </span>
            )}
            {(f.equivGroup === 'conv-inv') && (
              <span className={styles.notTag}>
                NOT equivalent to Original
              </span>
            )}
          </div>
        ))}
      </div>

      <div className={styles.toggleRow}>
        <button
          className={`${styles.toggleBtn} ${showTables ? styles.toggleBtnActive : ''}`}
          onClick={() => setShowTables(!showTables)}
        >
          {showTables ? 'Hide Truth Tables' : 'Show Truth Tables'}
        </button>
        {showTables && (
          <>
            <button
              className={`${styles.toggleBtn} ${tablePair === 'orig-contra' ? styles.toggleBtnActive : ''}`}
              onClick={() => setTablePair('orig-contra')}
            >
              Original vs Contrapositive
            </button>
            <button
              className={`${styles.toggleBtn} ${tablePair === 'conv-inv' ? styles.toggleBtnActive : ''}`}
              onClick={() => setTablePair('conv-inv')}
            >
              Converse vs Inverse
            </button>
          </>
        )}
      </div>

      {showTables && (
        <div className={styles.tablesGrid}>
          <div className={styles.tableCol}>
            <h4><KaTeXInline math={t1.a.expr} /></h4>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr><th>p</th><th>q</th><th>Result</th></tr>
                </thead>
                <tbody>
                  {t1.a.table.map((r, i) => (
                    <tr key={i}>
                      <td>{truthLabel(r.p)}</td>
                      <td>{truthLabel(r.q)}</td>
                      <td className={`${styles.match} ${r.result === t1.b.table[i].result ? styles.matchYes : styles.matchNo}`}>
                        {truthLabel(r.result)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.tableCol}>
            <h4><KaTeXInline math={t1.b.expr} /></h4>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr><th>p</th><th>q</th><th>Result</th></tr>
                </thead>
                <tbody>
                  {t1.b.table.map((r, i) => (
                    <tr key={i}>
                      <td>{truthLabel(r.p)}</td>
                      <td>{truthLabel(r.q)}</td>
                      <td className={`${styles.match} ${r.result === t1.a.table[i].result ? styles.matchYes : styles.matchNo}`}>
                        {truthLabel(r.result)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {showTables && (
        <div style={{
          padding: '10px 16px',
          borderRadius: 'var(--radius-sm)',
          background: isTableMatch ? 'rgba(76,175,80,0.1)' : 'rgba(229,57,53,0.1)',
          color: isTableMatch ? 'var(--success)' : 'var(--error)',
          fontSize: '0.85rem',
          fontWeight: 600,
          textAlign: 'center',
        }}>
          {isTableMatch
            ? '≡ These two forms are logically EQUIVALENT.'
            : '≢ These two forms are NOT logically equivalent.'}
        </div>
      )}

      <div className={styles.quizCard}>
        <div className={styles.quizQ}>
          Given <KaTeXInline math={quiz.given} />, what is <KaTeXInline math={quiz.question} />?
        </div>
        <div className={styles.quizOptions}>
          {quiz.options.map((opt, i) => (
            <button
              key={i}
              className={styles.quizBtn}
              onClick={() => handleQuizAnswer(opt)}
            >
              {opt.label}: <KaTeXInline math={opt.expr} />
            </button>
          ))}
        </div>
        {quizFeedback && (
          <div className={`${styles.quizFeedback} ${quizFeedback === 'correct' ? styles.quizCorrect : styles.quizWrong}`}>
            {quizFeedback === 'correct' ? '✓ Correct!' : '✗ Incorrect. Try again.'}
          </div>
        )}
        <button className={styles.nextBtn} onClick={nextQuiz}>Next Question →</button>
      </div>
    </div>
  );
}
