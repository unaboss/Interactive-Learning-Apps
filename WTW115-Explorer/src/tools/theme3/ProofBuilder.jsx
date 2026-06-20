import { useState, useMemo } from 'react';
import { KaTeXInline, KaTeXBlock } from '../../components/shared/KaTeX';
import styles from './ProofBuilder.module.css';

const IDENTITIES = [
  {
    id: 'demorgan',
    title: "De Morgan's Law",
    statement: "(A \\cup B)' = A' \\cap B'",
    steps: [
      {
        id: 'ltr1',
        label: '⊆ : Take arbitrary x, assume x ∈ (A ∪ B)′',
        question: 'What does x ∈ (A ∪ B)′ mean?',
        choices: [
          { text: 'x ∉ (A ∪ B)', correct: true, justification: 'Definition of complement' },
          { text: 'x ∈ (A ∪ B)', correct: false },
          { text: 'x ∉ A and x ∉ B', correct: false },
        ],
        result: 'x ∉ (A ∪ B)',
      },
      {
        id: 'ltr2',
        label: '⊆ : What follows from x ∉ (A ∪ B)?',
        question: 'If x is not in the union, then:',
        choices: [
          { text: 'x ∉ A and x ∉ B', correct: true, justification: 'Definition of union: x ∈ A∪B iff x∈A or x∈B' },
          { text: 'x ∉ A or x ∉ B', correct: false },
          { text: 'x ∉ A ∩ B', correct: false },
        ],
        result: 'x ∉ A and x ∉ B',
      },
      {
        id: 'ltr3',
        label: '⊆ : What does x ∉ A and x ∉ B mean in terms of complements?',
        question: '',
        choices: [
          { text: 'x ∈ A′ and x ∈ B′', correct: true, justification: 'Definition of complement: x ∉ A ⇔ x ∈ A′' },
          { text: 'x ∈ A′ or x ∈ B′', correct: false },
          { text: 'x ∉ (A′ ∩ B′)', correct: false },
        ],
        result: 'x ∈ A′ and x ∈ B′',
      },
      {
        id: 'ltr4',
        label: '⊆ : Therefore:',
        question: 'x ∈ A′ and x ∈ B′ means:',
        choices: [
          { text: 'x ∈ A′ ∩ B′', correct: true, justification: 'Definition of intersection' },
          { text: 'x ∈ A′ ∪ B′', correct: false },
          { text: 'x ∈ A ∩ B', correct: false },
        ],
        result: 'x ∈ A′ ∩ B′, so (A∪B)′ ⊆ A′∩B′',
        done: true,
      },
    ],
    fullProof:
      `Proof: (A ∪ B)′ = A′ ∩ B′

(⊆) Take any x ∈ (A ∪ B)′.
     ⇒ x ∉ (A ∪ B)                    [definition of complement]
     ⇒ x ∉ A and x ∉ B                [definition of union: not in union means not in either]
     ⇒ x ∈ A′ and x ∈ B′              [definition of complement]
     ⇒ x ∈ A′ ∩ B′                    [definition of intersection]
     ∴ (A ∪ B)′ ⊆ A′ ∩ B′

(⊇) Take any x ∈ A′ ∩ B′.
     ⇒ x ∈ A′ and x ∈ B′              [definition of intersection]
     ⇒ x ∉ A and x ∉ B                [definition of complement]
     ⇒ x ∉ (A ∪ B)                    [definition of union]
     ⇒ x ∈ (A ∪ B)′                   [definition of complement]
     ∴ A′ ∩ B′ ⊆ (A ∪ B)′

Since both subset relations hold, (A ∪ B)′ = A′ ∩ B′. □`,
  },
  {
    id: 'distributive',
    title: 'Distributive Law',
    statement: 'A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)',
    steps: [
      {
        id: 'ltr1',
        label: '⊆ : Take arbitrary x ∈ A ∩ (B ∪ C)',
        question: 'What does this mean?',
        choices: [
          { text: 'x ∈ A and x ∈ (B ∪ C)', correct: true, justification: 'Definition of intersection' },
          { text: 'x ∈ A or x ∈ (B ∪ C)', correct: false },
          { text: 'x ∈ A and x ∉ (B ∪ C)', correct: false },
        ],
        result: 'x ∈ A and x ∈ (B ∪ C)',
      },
      {
        id: 'ltr2',
        label: '⊆ : From x ∈ (B ∪ C):',
        question: '',
        choices: [
          { text: 'x ∈ B or x ∈ C', correct: true, justification: 'Definition of union' },
          { text: 'x ∈ B and x ∈ C', correct: false },
        ],
        result: 'x ∈ B or x ∈ C',
      },
      {
        id: 'ltr3',
        label: '⊆ : Combining: x ∈ A and (x ∈ B or x ∈ C)',
        question: 'Which follows?',
        choices: [
          { text: '(x ∈ A and x ∈ B) or (x ∈ A and x ∈ C)', correct: true, justification: 'Distributive law of ∧ over ∨ (logic)' },
          { text: '(x ∈ A or x ∈ B) and (x ∈ A or x ∈ C)', correct: false },
        ],
        result: '(x ∈ A ∩ B) or (x ∈ A ∩ C)',
      },
      {
        id: 'ltr4',
        label: '⊆ : Therefore:',
        question: '',
        choices: [
          { text: 'x ∈ (A ∩ B) ∪ (A ∩ C)', correct: true, justification: 'Definition of union' },
          { text: 'x ∈ (A ∪ B) ∩ (A ∪ C)', correct: false },
        ],
        result: 'x ∈ (A∩B)∪(A∩C), so A∩(B∪C) ⊆ (A∩B)∪(A∩C)',
        done: true,
      },
    ],
    fullProof:
      `Proof: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)

(⊆) Let x ∈ A ∩ (B ∪ C).
     ⇒ x ∈ A and x ∈ (B ∪ C)             [def of ∩]
     ⇒ x ∈ A and (x ∈ B or x ∈ C)         [def of ∪]
     ⇒ (x ∈ A and x ∈ B) or (x ∈ A and x ∈ C)  [distributive law of logic]
     ⇒ x ∈ (A ∩ B) or x ∈ (A ∩ C)        [def of ∩]
     ⇒ x ∈ (A ∩ B) ∪ (A ∩ C)             [def of ∪]
     ∴ A ∩ (B ∪ C) ⊆ (A ∩ B) ∪ (A ∩ C)

(⊇) Similar reasoning for reverse inclusion. □`,
  },
  {
    id: 'difference',
    title: 'Difference Expansion',
    statement: 'A - (B \\cup C) = (A - B) \\cap (A - C)',
    steps: [
      {
        id: 'ltr1',
        label: '⊆ : Take x ∈ A − (B ∪ C)',
        question: 'What does x ∈ A − (B ∪ C) mean?',
        choices: [
          { text: 'x ∈ A and x ∉ (B ∪ C)', correct: true, justification: 'Definition of set difference' },
          { text: 'x ∈ A and x ∈ (B ∪ C)', correct: false },
          { text: 'x ∉ A or x ∈ (B ∪ C)', correct: false },
        ],
        result: 'x ∈ A and x ∉ (B ∪ C)',
      },
      {
        id: 'ltr2',
        label: '⊆ : From x ∉ (B ∪ C):',
        question: '',
        choices: [
          { text: 'x ∉ B and x ∉ C', correct: true, justification: 'x is not in the union, so not in either' },
          { text: 'x ∉ B or x ∉ C', correct: false },
        ],
        result: 'x ∉ B and x ∉ C',
      },
      {
        id: 'ltr3',
        label: '⊆ : Combining: x ∈ A, x ∉ B, x ∉ C',
        question: 'This means:',
        choices: [
          { text: 'x ∈ (A − B) and x ∈ (A − C)', correct: true, justification: 'Definition of set difference' },
          { text: 'x ∈ (A − B) or x ∈ (A − C)', correct: false },
        ],
        result: 'x ∈ (A−B) ∩ (A−C)',
        done: true,
      },
    ],
    fullProof:
      `Proof: A − (B ∪ C) = (A − B) ∩ (A − C)

(⊆) Let x ∈ A − (B ∪ C).
     ⇒ x ∈ A and x ∉ (B ∪ C)          [def of −]
     ⇒ x ∈ A and (x ∉ B and x ∉ C)    [def of ∪]
     ⇒ (x ∈ A and x ∉ B) and (x ∈ A and x ∉ C)  [by logic]
     ⇒ x ∈ (A − B) and x ∈ (A − C)    [def of −]
     ⇒ x ∈ (A − B) ∩ (A − C)          [def of ∩]
     ∴ A − (B ∪ C) ⊆ (A − B) ∩ (A − C)

(⊇) Let x ∈ (A − B) ∩ (A − C).
     ⇒ x ∈ (A − B) and x ∈ (A − C)    [def of ∩]
     ⇒ (x ∈ A and x ∉ B) and (x ∈ A and x ∉ C)  [def of −]
     ⇒ x ∈ A and (x ∉ B and x ∉ C)    [by logic]
     ⇒ x ∈ A and x ∉ (B ∪ C)          [def of ∪]
     ⇒ x ∈ A − (B ∪ C)                [def of −]
     ∴ (A − B) ∩ (A − C) ⊆ A − (B ∪ C)

Thus equality holds. □`,
  },
];

export default function ProofBuilder() {
  const [identityIdx, setIdentityIdx] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [showFull, setShowFull] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const identity = IDENTITIES[identityIdx];
  const step = identity.steps[currentStep];

  const handleChoice = (idx) => {
    if (submitted) return;
    setSelectedChoice(idx);
  };

  const handleSubmit = () => {
    if (selectedChoice === null) return;
    setSubmitted(true);
    if (step.choices[selectedChoice].correct) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (currentStep < identity.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
    setSelectedChoice(null);
    setSubmitted(false);
  };

  const handleIdentityChange = (idx) => {
    setIdentityIdx(idx);
    setCurrentStep(0);
    setSelectedChoice(null);
    setSubmitted(false);
    setShowFull(false);
  };

  const stepComplete = submitted && selectedChoice !== null && step.choices[selectedChoice]?.correct;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Set Identity Proof Builder</h2>
        <p>
          Build element-method proofs for set identities. Select the correct next step
          at each stage.
        </p>
      </div>

      <div className={styles.identitySelect}>
        {IDENTITIES.map((id, i) => (
          <button
            key={id.id}
            className={`${styles.identityBtn} ${i === identityIdx ? styles.identityBtnActive : ''}`}
            onClick={() => handleIdentityChange(i)}
          >
            {id.title}: <KaTeXInline math={id.statement} />
          </button>
        ))}
      </div>

      <div className={styles.stepArea}>
        <div style={{ color: 'var(--accent)', fontSize: '1rem', marginBottom: 4 }}>
          <KaTeXBlock math={identity.statement} />
        </div>

        <div className={styles.stepCard}>
          <div className={styles.stepHeader}>
            <span className={styles.stepNum}>Step {currentStep + 1}/{identity.steps.length}</span>
            <span className={styles.stepLabel}>{step.label}</span>
          </div>
          {step.question && (
            <div className={styles.stepContent}>{step.question}</div>
          )}
          <div className={styles.choiceRow}>
            {step.choices.map((choice, ci) => {
              let cls = styles.choiceBtn;
              if (submitted) {
                if (choice.correct) cls += ` ${styles.choiceCorrect}`;
                else if (ci === selectedChoice) cls += ` ${styles.choiceWrong}`;
              } else if (ci === selectedChoice) {
                cls += ` ${styles.choiceSelected}`;
              }
              return (
                <button key={ci} className={cls} onClick={() => handleChoice(ci)} disabled={submitted}>
                  {choice.text}
                </button>
              );
            })}
          </div>

          {!submitted && selectedChoice !== null && (
            <button className={styles.btn} onClick={handleSubmit}>Check Answer</button>
          )}

          {submitted && step.choices[selectedChoice] && (
            <div className={styles.justification}>
              {step.choices[selectedChoice].correct ? '✓ Correct! ' : '✗ Incorrect. '}
              {step.choices[selectedChoice].correct && step.choices[selectedChoice].justification}
            </div>
          )}

          {stepComplete && (
            <>
              <div style={{ color: 'var(--success)', fontSize: '0.85rem', fontWeight: 600 }}>
                {step.result}
              </div>
              {step.done ? (
                <button className={styles.btn} onClick={() => setShowFull(true)}>
                  View Full Proof
                </button>
              ) : (
                <button className={styles.btn} onClick={handleNext}>
                  Next Step →
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {showFull && (
        <pre className={styles.revealedChain}>
          {identity.fullProof}
        </pre>
      )}

      {(showFull || currentStep > 0) && (
        <button className={`${styles.btn} ${styles.btnReset}`} onClick={() => handleIdentityChange(identityIdx)}>
          Reset Proof
        </button>
      )}
    </div>
  );
}
