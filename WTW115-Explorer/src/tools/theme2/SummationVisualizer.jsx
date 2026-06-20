import { useState, useMemo } from 'react';
import { KaTeXInline, KaTeXBlock } from '../../components/shared/KaTeX';
import styles from './SummationVisualizer.module.css';

const PRESETS = [
  {
    label: 'Σ(i=1 to 5) i',
    mode: 'sum',
    m: 1, n: 5,
    formula: 'i',
    fn: (i) => i,
    closedForm: '\\frac{5(6)}{2}',
    formulaNote: 'n(n+1)/2 = 15',
  },
  {
    label: 'Σ(i=1 to 4) i²',
    mode: 'sum',
    m: 1, n: 4,
    formula: 'i^2',
    fn: (i) => i * i,
    closedForm: '30',
    formulaNote: '1+4+9+16 = 30',
  },
  {
    label: 'Σ(i=1 to 5) (2i−1)',
    mode: 'sum',
    m: 1, n: 5,
    formula: '2i - 1',
    fn: (i) => 2 * i - 1,
    closedForm: '25',
    formulaNote: 'Sum of first 5 odd numbers: 1+3+5+7+9 = 25 = 5²',
  },
  {
    label: 'Telescoping: Σ(i=1 to 4) [1/i − 1/(i+1)]',
    mode: 'sum',
    m: 1, n: 4,
    formula: '\\frac{1}{i} - \\frac{1}{i+1}',
    fn: (i) => ({ left: 1 / i, right: 1 / (i + 1) }),
    telescoping: true,
    closedForm: '\\frac{4}{5}',
    formulaNote: 'Terms cancel: only 1/1 − 1/5 = 4/5 remain',
  },
  {
    label: 'Π(i=1 to 4) i',
    mode: 'prod',
    m: 1, n: 4,
    formula: 'i',
    fn: (i) => i,
    closedForm: '24',
    formulaNote: '1·2·3·4 = 24 = 4!',
  },
];

export default function SummationVisualizer() {
  const [mode, setMode] = useState('sum');
  const [m, setM] = useState(1);
  const [n, setN] = useState(5);
  const [formula, setFormula] = useState('i');
  const [activePresetId, setActivePresetId] = useState(0);
  const [usePreset, setUsePreset] = useState(true);

  const getFn = (formulaStr) => {
    return (i) => i; // default
  };

  const preset = usePreset ? PRESETS[activePresetId] : null;

  const config = useMemo(() => {
    if (usePreset && preset) {
      return { mode: preset.mode, m: preset.m, n: preset.n, formula: preset.formula, fn: preset.fn, telescoping: preset.telescoping || false };
    }
    // Custom mode - use simple evaluation
    const fnMap = {
      'i': (i) => i,
      'i^2': (i) => i * i,
      '2i-1': (i) => 2 * i - 1,
      '2i': (i) => 2 * i,
      'i+1': (i) => i + 1,
    };
    return {
      mode,
      m,
      n,
      formula,
      fn: fnMap[formula] || ((i) => i),
      telescoping: false,
    };
  }, [usePreset, preset, mode, m, n, formula]);

  const expansion = useMemo(() => {
    const { m: cm, n: cn, fn: cfn, telescoping } = config;
    const terms = [];
    const values = [];
    const pairings = [];

    for (let i = cm; i <= cn; i++) {
      const val = cfn(i);
      if (telescoping && val && typeof val === 'object' && 'left' in val) {
        terms.push({ i, display: `(${val.left.toFixed(3)} − ${val.right.toFixed(3)})` });
        values.push(val.left - val.right);
        if (i > cm) {
          pairings.push({ a: i - 1, aVal: cfn(i - 1).right, b: i, bVal: val.left });
        }
      } else {
        terms.push({ i, display: String(Number.isInteger(val) ? val : val.toFixed(3)) });
        values.push(val);
      }
    }

    const total = config.mode === 'prod'
      ? values.reduce((a, b) => a * b, 1)
      : values.reduce((a, b) => a + b, 0);

    return { terms, values, total, pairings };
  }, [config]);

  const handlePreset = (idx) => {
    setActivePresetId(idx);
    setUsePreset(true);
    const p = PRESETS[idx];
    setMode(p.mode);
    setM(p.m);
    setN(p.n);
    setFormula(p.formula);
  };

  const sigmaNotation = useMemo(() => {
    if (config.mode === 'prod') {
      return `\\prod_{i=${config.m}}^{${config.n}} ${config.formula}`;
    }
    return `\\sum_{i=${config.m}}^{${config.n}} ${config.formula}`;
  }, [config]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Summation & Product Visualizer</h2>
        <p>Expand and evaluate sigma (Σ) and product (Π) notation term by term.</p>
      </div>

      <div className={styles.presets}>
        {PRESETS.map((p, i) => (
          <button
            key={i}
            className={`${styles.presetBtn} ${usePreset && i === activePresetId ? styles.presetBtnActive : ''}`}
            onClick={() => handlePreset(i)}
          >
            {p.label}
          </button>
        ))}
        <button
          className={`${styles.presetBtn} ${!usePreset ? styles.presetBtnActive : ''}`}
          onClick={() => setUsePreset(false)}
        >
          Custom
        </button>
      </div>

      {!usePreset && (
        <div className={styles.configCard}>
          <div className={styles.modeToggle}>
            <button
              className={`${styles.modeBtn} ${mode === 'sum' ? styles.modeBtnActive : ''}`}
              onClick={() => setMode('sum')}
            >
              Σ Summation
            </button>
            <button
              className={`${styles.modeBtn} ${mode === 'prod' ? styles.modeBtnActive : ''}`}
              onClick={() => setMode('prod')}
            >
              Π Product
            </button>
          </div>
          <div className={styles.configRow}>
            <label>i from</label>
            <input className={styles.input} type="number" value={m} onChange={(e) => setM(Number(e.target.value))} />
            <label>to</label>
            <input className={styles.input} type="number" value={n} onChange={(e) => setN(Number(e.target.value))} />
            <label>f(i) =</label>
            <select className={styles.select} value={formula} onChange={(e) => setFormula(e.target.value)}>
              <option value="i">i</option>
              <option value="i^2">i²</option>
              <option value="2i-1">2i−1</option>
              <option value="2i">2i</option>
              <option value="i+1">i+1</option>
            </select>
          </div>
        </div>
      )}

      <div className={styles.resultCard}>
        <KaTeXBlock math={sigmaNotation} />

        <div className={styles.expansion}>
          ={' '}
          {config.mode === 'prod' ? (
            expansion.terms.map((t, idx) => (
              <span key={idx}>
                {idx > 0 && ' · '}
                <span className={styles.termHighlight}>{t.display}</span>
              </span>
            ))
          ) : (
            expansion.terms.map((t, idx) => (
              <span key={idx}>
                {idx > 0 && ' + '}
                <span className={styles.termHighlight}>{t.display}</span>
              </span>
            ))
          )}
        </div>

        {config.telescoping && expansion.pairings.length > 0 && (
          <div className={styles.formula}>
            <strong>Cancellations:</strong>
            <div className={styles.cancelRow} style={{ marginTop: 6 }}>
              {expansion.pairings.map((pair, idx) => (
                <span key={idx} className={styles.cancelPair}>
                  +{pair.aVal.toFixed(3)} − {pair.bVal.toFixed(3)} = 0
                </span>
              ))}
            </div>
            <div style={{ marginTop: 4 }}>
              Only remaining: 1st term's positive and last term's negative.
            </div>
          </div>
        )}

        <div className={styles.totalRow}>
          <span className={styles.total}>
            = {Number.isInteger(expansion.total) ? expansion.total : expansion.total.toFixed(4)}
          </span>
          {preset?.formulaNote && (
            <span className={styles.formula}>{preset.formulaNote}</span>
          )}
          {preset?.closedForm && (
            <span className={styles.formula}>
              Formula: <KaTeXInline math={preset.closedForm} />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
