import { useState } from 'react';
import { KaTeXInline } from '../../components/shared/KaTeX';
import styles from './WOPExplainer.module.css';

const TEST_SETS = [
  {
    name: '{3, 5, 7, 9}',
    desc: 'Finite set of positive integers',
    wellOrdered: true,
    explanation: 'Yes — every non-empty subset has a least element. The set itself has least element 3.',
  },
  {
    name: '{1, 1/2, 1/3, 1/4, …}',
    desc: 'Infinite set of rationals approaching 0',
    wellOrdered: false,
    explanation: 'No — this is NOT a set of non-negative integers (it contains non-integer rationals). Also, while 0 is a lower bound, 0 is not in the set, so there is no least element.',
  },
  {
    name: 'ℤ (all integers)',
    desc: 'The set of all integers',
    wellOrdered: false,
    explanation: 'No — ℤ contains negative integers with no lower bound. For example, the subset {…, −3, −2, −1} has no least element.',
  },
  {
    name: 'ℕ₀ (non-negative integers)',
    desc: 'Natural numbers including 0',
    wellOrdered: true,
    explanation: 'Yes — every non-empty set of non-negative integers has a least element. This IS the Well-Ordering Principle.',
  },
  {
    name: '∅ (empty set)',
    desc: 'The empty set',
    wellOrdered: true,
    explanation: 'Yes (vacuously) — the condition "every non-empty subset has a least element" is vacuously true since ∅ has no non-empty subsets.',
  },
];

const QR_PRESETS = [
  { a: 17, b: 5 },
  { a: 100, b: 7 },
  { a: 256, b: 13 },
  { a: 45, b: 6 },
  { a: 1, b: 10 },
];

export default function WOPExplainer() {
  const [selectedSet, setSelectedSet] = useState(null);
  const [a, setA] = useState(17);
  const [b, setB] = useState(5);
  const [qrResult, setQrResult] = useState(null);
  const [activePreset, setActivePreset] = useState(0);

  const handleSetClick = (idx) => {
    setSelectedSet(selectedSet === idx ? null : idx);
  };

  const computeQR = () => {
    if (b <= 0) return;
    const q = Math.floor(a / b);
    const r = a % b;
    setQrResult({ q, r, equation: `${a} = ${q}·${b} + ${r}` });
  };

  const handlePreset = (idx) => {
    setActivePreset(idx);
    setA(QR_PRESETS[idx].a);
    setB(QR_PRESETS[idx].b);
    setQrResult(null);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Well-Ordering Principle Explorer</h2>
        <p>
          Understand the Well-Ordering Principle (WOP) and its application in the
          Quotient-Remainder Theorem.
        </p>
      </div>

      <div className={styles.definition}>
        <strong>Well-Ordering Principle:</strong> Every non-empty set of non-negative
        integers has a least element. That is, for any S ⊆ ℕ₀ with S ≠ ∅, there exists
        m ∈ S such that m ≤ x for all x ∈ S.
      </div>

      <hr className={styles.divider} />

      <div className={styles.sectionTitle}>Test These Sets</div>
      <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
        Click each set to see if it is well-ordered and why.
      </p>

      <div className={styles.setList}>
        {TEST_SETS.map((s, i) => (
          <div key={i}>
            <div className={styles.setCard} onClick={() => handleSetClick(i)}>
              <span className={styles.setName}>
                {s.name}
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: 8 }}>
                  {s.desc}
                </span>
              </span>
              <span className={`${styles.verdict} ${s.wellOrdered ? styles.verdictYes : styles.verdictNo}`}>
                {s.wellOrdered ? 'WELL-ORDERED' : 'NOT WELL-ORDERED'}
              </span>
            </div>
            {selectedSet === i && (
              <div className={styles.explanation} style={{ marginTop: 4 }}>
                {s.explanation}
              </div>
            )}
          </div>
        ))}
      </div>

      <hr className={styles.divider} />

      <div className={styles.sectionTitle}>
        Quotient-Remainder Theorem
      </div>
      <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 8 }}>
        For integers a (dividend) and b {'>'} 0 (divisor), there exist unique integers q
        (quotient) and r (remainder) such that a = q·b + r with 0 ≤ r {'<'} b.
      </p>

      <div className={styles.presets}>
        {QR_PRESETS.map((pr, i) => (
          <button
            key={i}
            className={`${styles.presetBtn} ${i === activePreset ? styles.presetBtnActive : ''}`}
            onClick={() => handlePreset(i)}
          >
            a={pr.a}, b={pr.b}
          </button>
        ))}
      </div>

      <div className={styles.qrSetup}>
        <div className={styles.qrRow}>
          <label>a =</label>
          <input
            className={styles.input}
            type="number"
            value={a}
            onChange={(e) => { setA(Number(e.target.value)); setQrResult(null); }}
          />
          <label>b =</label>
          <input
            className={styles.input}
            type="number"
            value={b}
            onChange={(e) => { setB(Number(e.target.value)); setQrResult(null); }}
          />
          <button className={styles.btn} onClick={computeQR}>Compute q and r</button>
        </div>

        {qrResult && (
          <div className={styles.qrResult}>
            q = <strong>{qrResult.q}</strong>, r = <strong>{qrResult.r}</strong>
            <br />
            {qrResult.equation} (0 ≤ {qrResult.r} {'<'} {b})
          </div>
        )}
      </div>

      <div className={styles.proofIdea}>
        <strong>Proof idea using WOP:</strong> Consider the set{' '}
        <KaTeXInline math="S = \{ a - kb : k \in \mathbb{Z}, a - kb \ge 0 \}" />.
        <br />
        S is non-empty (e.g., let k = −|a|). By WOP, S has a least element r = a − qb.
        <br />
        Then r ≥ 0 by definition of S. If r ≥ b, then r − b = a − (q+1)b ≥ 0 and is
        smaller than r in S — contradiction. So 0 ≤ r {'<'} b.
      </div>
    </div>
  );
}
