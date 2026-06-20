import { useState, useMemo } from 'react';
import { KaTeXInline, KaTeXBlock } from '../../components/shared/KaTeX';
import styles from './PermutationCalc.module.css';

const PRESETS = [
  {
    id: 'line5',
    label: 'Line: 5 people',
    n: 5, r: 5,
    mode: 'perm',
  },
  {
    id: 'rperm53',
    label: 'P(5,3)',
    n: 5, r: 3,
    mode: 'rperm',
  },
  {
    id: 'mississippi',
    label: 'MISSISSIPPI',
    word: 'MISSISSIPPI',
    mode: 'repeated',
  },
  {
    id: 'circle4',
    label: 'Circle: 4 people',
    n: 4,
    mode: 'circle',
  },
  {
    id: 'block_abcdef',
    label: 'ABCDEF with AB adjacent',
    n: 6, blockN: 2, blockLetters: 'AB',
    mode: 'block',
  },
];

function factorial(n) {
  if (n < 0) return NaN;
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function countLetters(word) {
  const map = {};
  for (const ch of word.toUpperCase()) {
    map[ch] = (map[ch] || 0) + 1;
  }
  return map;
}

export default function PermutationCalc() {
  const [mode, setMode] = useState('perm');
  const [n, setN] = useState(5);
  const [r, setR] = useState(5);
  const [word, setWord] = useState('MISSISSIPPI');
  const [activePreset, setActivePreset] = useState(0);

  const handlePreset = (idx) => {
    const p = PRESETS[idx];
    setActivePreset(idx);
    setMode(p.mode);
    if (p.n !== undefined) setN(p.n);
    if (p.r !== undefined) setR(p.r);
    if (p.word) setWord(p.word);
  };

  const result = useMemo(() => {
    switch (mode) {
      case 'perm': {
        const val = factorial(n);
        const breakdown = [];
        for (let i = 1; i <= n; i++) breakdown.push(i);
        return {
          value: val,
          label: `${n}!`,
          breakdown: `${n}! = ${breakdown.join(' \\times ')} = ${val.toLocaleString()}`,
          formula: `n! = ${n}!`,
        };
      }
      case 'rperm': {
        const val = factorial(n) / factorial(n - r);
        return {
          value: val,
          label: `P(${n},${r})`,
          breakdown: `P(${n},${r}) = ${n}! / (${n}-${r})! = ${factorial(n).toLocaleString()} / ${factorial(n - r).toLocaleString()} = ${val.toLocaleString()}`,
          formula: `P(n,r) = \\frac{n!}{(n-r)!}`,
        };
      }
      case 'repeated': {
        const len = word.length;
        const counts = countLetters(word);
        let denom = 1;
        const denomParts = [];
        for (const [ch, cnt] of Object.entries(counts)) {
          if (cnt > 1) {
            denom *= factorial(cnt);
            denomParts.push(`${cnt}!`);
          }
        }
        const val = factorial(len) / denom;
        return {
          value: val,
          label: `${word}`,
          breakdown: `${len}! / (${denomParts.join(' \\times ')}) = ${factorial(len).toLocaleString()} / ${denom.toLocaleString()} = ${val.toLocaleString()}`,
          formula: `\\frac{n!}{n_1! n_2! \\cdots n_k!}`,
          counts,
        };
      }
      case 'circle': {
        const val = factorial(n - 1);
        return {
          value: val,
          label: `Circular (${n} people)`,
          breakdown: `(${n} - 1)! = ${n - 1}! = ${val.toLocaleString()}`,
          formula: `(n-1)!`,
          note: 'Fix one person as reference, arrange remaining n−1.',
        };
      }
      case 'block': {
        const blockN = PRESETS[activePreset]?.blockN || 2;
        const remaining = n - blockN + 1;
        const blockArrangements = factorial(blockN);
        const outerArrangements = factorial(remaining);
        const val = blockArrangements * outerArrangements;
        return {
          value: val,
          label: `${n} items, ${blockN}-block`,
          breakdown: `Treat block as 1 unit \\rightarrow ${remaining} items: ${remaining}! = ${outerArrangements.toLocaleString()}`,
          breakdown2: `Within block: ${blockN}! = ${blockArrangements.toLocaleString()}`,
          breakdown3: `Total: ${outerArrangements.toLocaleString()} \\times ${blockArrangements.toLocaleString()} = ${val.toLocaleString()}`,
          formula: '(n-k+1)! \\times k!',
        };
      }
      default:
        return { value: 0, label: '', breakdown: '' };
    }
  }, [mode, n, r, word, activePreset]);

  const counts = mode === 'repeated' ? countLetters(word) : null;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Permutation Calculator</h2>
        <p>Calculate permutations: full, r-permutations, with repetitions, circular, and block arrangements.</p>
      </div>

      <div className={styles.presets}>
        {PRESETS.map((p, i) => (
          <button
            key={p.id}
            className={`${styles.presetBtn} ${i === activePreset ? styles.presetBtnActive : ''}`}
            onClick={() => handlePreset(i)}
          >
            {p.label}
          </button>
        ))}
        <div className={styles.modeRow} style={{ marginTop: 4 }}>
          {['perm', 'rperm', 'repeated', 'circle', 'block'].map((m) => (
            <button
              key={m}
              className={`${styles.modeBtn} ${mode === m ? styles.modeBtnActive : ''}`}
              onClick={() => setMode(m)}
            >
              {m === 'perm' && 'n!'}
              {m === 'rperm' && 'P(n,r)'}
              {m === 'repeated' && 'Repetitions'}
              {m === 'circle' && 'Circular'}
              {m === 'block' && 'Block'}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.configCard}>
        {mode === 'perm' && (
          <div className={styles.configRow}>
            <label>n =</label>
            <input className={styles.input} type="number" value={n} onChange={(e) => setN(Number(e.target.value))} min="0" max="20" />
          </div>
        )}
        {mode === 'rperm' && (
          <div className={styles.configRow}>
            <label>n =</label>
            <input className={styles.input} type="number" value={n} onChange={(e) => setN(Number(e.target.value))} min="0" max="20" />
            <label>r =</label>
            <input className={styles.input} type="number" value={r} onChange={(e) => setR(Number(e.target.value))} min="0" max="20" />
          </div>
        )}
        {mode === 'repeated' && (
          <div className={styles.configRow}>
            <label>Word:</label>
            <input className={`${styles.input} ${styles.inputWide}`} value={word} onChange={(e) => setWord(e.target.value)} placeholder="MISSISSIPPI" />
          </div>
        )}
        {mode === 'circle' && (
          <div className={styles.configRow}>
            <label>n =</label>
            <input className={styles.input} type="number" value={n} onChange={(e) => setN(Number(e.target.value))} min="1" max="20" />
          </div>
        )}
        {mode === 'block' && (
          <div className={styles.configRow}>
            <label>n =</label>
            <input className={styles.input} type="number" value={n} onChange={(e) => setN(Number(e.target.value))} min="2" max="12" />
            <label>Block size =</label>
            <input className={styles.input} type="number" value={PRESETS[activePreset]?.blockN || 2} onChange={() => {}} min="2" max={n} />
          </div>
        )}
      </div>

      {result.value > 0 && (
        <div className={styles.result}>
          <div className={styles.resultValue}>{result.value.toLocaleString()}</div>
          <div className={styles.resultLabel}><KaTeXInline math={result.label} /></div>
        </div>
      )}

      <div className={styles.breakdown}>
        {result.formula && (
          <div style={{ marginBottom: 8 }}>
            <KaTeXInline math={result.formula} />
          </div>
        )}
        <div><KaTeXInline math={result.breakdown} /></div>
        {result.breakdown2 && <div><KaTeXInline math={result.breakdown2} /></div>}
        {result.breakdown3 && <div style={{ color: 'var(--accent)', fontWeight: 600, marginTop: 4 }}><KaTeXInline math={result.breakdown3} /></div>}
        {result.note && <div style={{ color: 'var(--text-muted)', fontStyle: 'italic', marginTop: 4 }}>{result.note}</div>}

        {counts && (
          <div style={{ marginTop: 8, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <div>Letter counts:</div>
            {Object.entries(counts).map(([ch, cnt]) => (
              <span key={ch} style={{ marginRight: 10 }}>
                {ch}: {cnt}
              </span>
            ))}
          </div>
        )}
      </div>

      {mode === 'block' && (
        <div className={styles.reasoningBox}>
          <div className={styles.reasoningStep}>
            <span className={styles.stepNum}>1.</span>
            <span>Treat the adjacent items as a single "block" → we now have (n − k + 1) items to arrange.</span>
          </div>
          <div className={styles.reasoningStep}>
            <span className={styles.stepNum}>2.</span>
            <span>Arrange the (n−k+1) items in (n−k+1)! ways.</span>
          </div>
          <div className={styles.reasoningStep}>
            <span className={styles.stepNum}>3.</span>
            <span>Within the block, arrange the k items in k! ways.</span>
          </div>
          <div className={styles.reasoningStep}>
            <span className={styles.stepNum}>4.</span>
            <span>Multiply: (n−k+1)! × k!.</span>
          </div>
        </div>
      )}
    </div>
  );
}
