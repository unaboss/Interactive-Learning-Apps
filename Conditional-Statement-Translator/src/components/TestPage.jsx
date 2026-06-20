import { useParams, Link } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { KaTeXInline } from './shared/KaTeX';
import { useScores } from '../contexts/ScoreContext';
import testData from '../tests/theme1/conditional-statements';
import styles from './TestPage.module.css';

const REF_RULES = [
  { english: 'If A then B / A implies B', symbolic: 'A \\to B' },
  { english: 'B if A', symbolic: 'A \\to B' },
  { english: 'A only if B', symbolic: 'A \\to B' },
  { english: 'B whenever A', symbolic: 'A \\to B' },
  { english: 'B is implied by A', symbolic: 'A \\to B' },
  { english: 'A is sufficient for B', symbolic: 'A \\to B' },
  { english: 'B is necessary for A', symbolic: 'A \\to B' },
  { english: 'A if and only if B', symbolic: 'A \\leftrightarrow B' },
  { english: 'Neither A nor B', symbolic: '\\sim A \\land \\sim B' },
  { english: 'A unless B', symbolic: '\\sim B \\to A' },
  { english: 'Negation of A \\to B', symbolic: 'A \\land \\sim B' },
  { english: 'Contrapositive of A \\to B', symbolic: '\\sim B \\to \\sim A' },
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function processSet(rawSet) {
  return {
    ...rawSet,
    items: rawSet.items.map((item, i) => {
      const allOptions = [item.correct, ...item.distractors];
      const shuffled = shuffle(allOptions);
      const correctIdx = shuffled.indexOf(item.correct);
      return {
        ...item,
        id: i,
        options: shuffled,
        correctIdx,
      };
    }),
  };
}

function getRandomSet(bank) {
  const idx = Math.floor(Math.random() * bank.sets.length);
  return { idx };
}

export default function TestPage() {
  const { testId, themeId } = useParams();
  const { recordScore } = useScores();

  const testModule = useMemo(() => testData, [testId]);
  const banks = testModule?.banks || [];

  const [bankIdx, setBankIdx] = useState(0);
  const [setIdx, setSetIdx] = useState(() =>
    banks.length > 0 ? getRandomSet(banks[0]).idx : 0
  );
  const [expanded, setExpanded] = useState({});
  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showRef, setShowRef] = useState(false);

  const bank = banks[bankIdx];
  const rawSet = bank?.sets[setIdx];

  const currentSet = useMemo(
    () => (rawSet ? processSet(rawSet) : null),
    [rawSet]
  );

  const allExpanded =
    currentSet?.items.every((item) => expanded[item.id]) ?? false;
  const allSelected =
    currentSet?.items.every((item) => selected[item.id] !== undefined) ?? false;
  const canSubmit = allExpanded && allSelected && !submitted;

  const score = useMemo(() => {
    if (!submitted || !currentSet) return 0;
    return currentSet.items.filter(
      (item) => selected[item.id] === item.correctIdx
    ).length;
  }, [submitted, currentSet, selected]);

  const handleBankChange = (idx) => {
    setBankIdx(idx);
    const { idx: newIdx } = getRandomSet(banks[idx]);
    setSetIdx(newIdx);
    setExpanded({});
    setSelected({});
    setSubmitted(false);
  };

  const handleChoose = (itemId) => {
    if (submitted) return;
    setExpanded((prev) => ({ ...prev, [itemId]: true }));
  };

  const handleSelect = (itemId, optIdx) => {
    if (submitted) return;
    setSelected((prev) => ({ ...prev, [itemId]: optIdx }));
  };

  const handleSubmit = () => {
    if (!canSubmit || !currentSet) return;
    const correct = currentSet.items.filter(
      (item) => selected[item.id] === item.correctIdx
    ).length;
    setSubmitted(true);
    recordScore(testId, correct, currentSet.items.length);
  };

  const handleNext = () => {
    if (!bank) return;
    const { idx: newIdx } = getRandomSet(bank);
    setSetIdx(newIdx);
    setExpanded({});
    setSelected({});
    setSubmitted(false);
  };

  return (
    <div className={styles.container}>
      <Link to={`/theme/${themeId}`} className={styles.back}>
        &larr; Back to Theme {themeId}
      </Link>
      <h1 className={styles.title}>Conditional Statements</h1>

      <div className={styles.banks}>
        {banks.map((b, i) => (
          <button
            key={i}
            className={`${styles.bankBtn} ${i === bankIdx ? styles.bankBtnActive : ''}`}
            onClick={() => handleBankChange(i)}
          >
            {b.name}
          </button>
        ))}
      </div>

      {!banks.length && (
        <p className={styles.empty}>No question banks available.</p>
      )}

      {currentSet && (
        <>
          <div className={styles.questionCard}>
            <div className={styles.progress}>
              Question {setIdx + 1} / {bank.sets.length}
            </div>

            <div className={styles.vars}>
              {Object.entries(currentSet.vars).map(([letter, desc]) => (
                <span key={letter} className={styles.varItem}>
                  <span className={styles.varLetter}>{letter}</span>: {desc}
                </span>
              ))}
            </div>

            <p className={styles.instructions}>
              Translate each into symbolic form:
            </p>

            <div className={styles.items}>
              {currentSet.items.map((item) => {
                const isExpandedState = expanded[item.id];
                const isCorrect =
                  submitted && selected[item.id] === item.correctIdx;
                const isWrong =
                  submitted && selected[item.id] !== item.correctIdx;

                return (
                  <div
                    key={item.id}
                    className={[
                      styles.item,
                      isExpandedState && styles.itemExpanded,
                      isCorrect && styles.itemCorrect,
                      isWrong && styles.itemWrong,
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <div className={styles.itemRow}>
                      <span className={styles.itemLabel}>
                        ({String.fromCharCode(97 + item.id)})
                      </span>
                      <span className={styles.itemEnglish}>
                        {item.english}
                      </span>
                      {!isExpandedState && !submitted && (
                        <button
                          className={styles.chooseBtn}
                          onClick={() => handleChoose(item.id)}
                        >
                          Choose
                        </button>
                      )}
                    </div>

                    {(isExpandedState || submitted) && (
                      <div className={styles.options}>
                        {item.options.map((opt, j) => {
                          const isSelectedOpt = selected[item.id] === j;
                          const isOptCorrect =
                            submitted && j === item.correctIdx;
                          const isOptWrong =
                            submitted && isSelectedOpt && j !== item.correctIdx;

                          return (
                            <button
                              key={j}
                              className={[
                                styles.optBtn,
                                isSelectedOpt && !submitted && styles.optSelected,
                                isOptCorrect && styles.optCorrect,
                                isOptWrong && styles.optWrong,
                              ]
                                .filter(Boolean)
                                .join(' ')}
                              onClick={() => handleSelect(item.id, j)}
                              disabled={submitted}
                            >
                              <span className={styles.optLetter}>
                                {String.fromCharCode(65 + j)}
                              </span>
                              <KaTeXInline math={opt} />
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {submitted && (
                      <div
                        className={[
                          styles.feedback,
                          isCorrect
                            ? styles.feedbackCorrect
                            : styles.feedbackWrong,
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      >
                        <div className={styles.feedbackHeader}>
                          {isCorrect ? (
                            <>
                              <span className={styles.feedbackIcon}>&#10003;</span>
                              {' '}Correct!{' '}
                              <KaTeXInline math={item.options[item.correctIdx]} />
                            </>
                          ) : (
                            <>
                              <span className={styles.feedbackIcon}>&#10007;</span>
                              {' '}You chose{' '}
                              <KaTeXInline math={item.options[selected[item.id]]} />
                              {' '}&mdash; the correct answer is{' '}
                              <KaTeXInline math={item.options[item.correctIdx]} />
                            </>
                          )}
                        </div>
                        <p className={styles.feedbackText}>{item.feedback}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {!submitted && (
            <div className={styles.submitArea}>
              <button
                className={`${styles.submitBtn} ${!canSubmit ? styles.submitBtnDisabled : ''}`}
                onClick={handleSubmit}
                disabled={!canSubmit}
              >
                Submit All Answers
              </button>
              {!allExpanded && (
                <p className={styles.submitHint}>
                  Click &ldquo;Choose&rdquo; on each item to reveal options, then select your answers.
                </p>
              )}
            </div>
          )}

          {submitted && (
            <div className={styles.results}>
              <div className={styles.score}>
                <span className={styles.scoreLabel}>
                  Score: {score} / {currentSet.items.length}
                </span>
                <span
                  className={
                    score / currentSet.items.length >= 0.7
                      ? styles.scoreGood
                      : score / currentSet.items.length >= 0.4
                        ? styles.scoreOk
                        : styles.scoreBad
                  }
                >
                  {score > 0 && '\u2713'.repeat(score)}
                  {currentSet.items.length - score > 0 &&
                    '\u2717'.repeat(currentSet.items.length - score)}
                </span>
              </div>
              <button className={styles.nextBtn} onClick={handleNext}>
                Try Another Question
              </button>
            </div>
          )}
        </>
      )}

      <details
        className={styles.refPanel}
        open={showRef}
        onToggle={(e) => setShowRef(e.target.open)}
      >
        <summary className={styles.refToggle}>
          {showRef ? 'Hide Reference \u25B2' : 'Show Reference \u25BE'}
        </summary>
        <div className={styles.refTable}>
          {REF_RULES.map((rule, i) => (
            <div key={i} className={styles.refRow}>
              <span className={styles.refEnglish}>{rule.english}</span>
              <span className={styles.refSymbolic}>
                <KaTeXInline math={rule.symbolic} />
              </span>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}
