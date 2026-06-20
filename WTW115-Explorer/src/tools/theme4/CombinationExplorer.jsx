import { useState, useMemo } from 'react';
import { KaTeXInline } from '../../components/shared/KaTeX';
import styles from './CombinationExplorer.module.css';

function factorial(n) {
  if (n < 0) return NaN;
  if (n <= 1) return 1;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function C(n, r) {
  if (r < 0 || r > n) return 0;
  return factorial(n) / (factorial(r) * factorial(n - r));
}

function pascalRow(n) {
  const row = [];
  for (let k = 0; k <= n; k++) row.push(C(n, k));
  return row;
}

function pascalTriangle(upTo) {
  const rows = [];
  for (let i = 0; i <= upTo; i++) rows.push(pascalRow(i));
  return rows;
}

const PRESETS = [
  {
    id: 'exactly2w',
    label: 'Committee: 8M 5W, exactly 2 women',
    men: 8, women: 5, size: 4, restriction: 'exactly', womenReq: 2,
  },
  {
    id: 'atleast1w',
    label: 'Committee: 8M 5W, at least 1 woman',
    men: 8, women: 5, size: 4, restriction: 'atleast', womenReq: 1,
  },
  {
    id: 'moreMen',
    label: 'Committee: 8M 5W, more men than women',
    men: 8, women: 5, size: 4, restriction: 'moreMen',
  },
  {
    id: 'poker',
    label: 'Poker hands: C(52,5)',
    n: 52, r: 5,
  },
];

export default function CombinationExplorer() {
  const [mode, setMode] = useState('calculator');
  const [n, setN] = useState(8);
  const [r, setR] = useState(3);
  const [pascalN, setPascalN] = useState(6);
  const [highlightK, setHighlightK] = useState(null);
  const [activePreset, setActivePreset] = useState(0);
  const [men, setMen] = useState(8);
  const [women, setWomen] = useState(5);
  const [size, setSize] = useState(4);
  const [womenReq, setWomenReq] = useState(2);
  const [restr, setRestr] = useState('exactly');

  const pascalRows = useMemo(() => pascalTriangle(pascalN), [pascalN]);

  const combinationResult = useMemo(() => {
    if (mode !== 'calculator') return null;
    const val = C(n, r);
    return {
      value: val,
      label: `C(${n},${r})`,
      breakdown: `C(${n},${r}) = ${n}! / (${r}!(${n}-${r})!) = ${factorial(n).toLocaleString()} / (${factorial(r).toLocaleString()} × ${factorial(n - r).toLocaleString()}) = ${val.toLocaleString()}`,
    };
  }, [mode, n, r]);

  const committeeResult = useMemo(() => {
    if (mode !== 'committee') return null;
    const totalPeople = men + women;
    const people = [];
    for (let i = 0; i < men; i++) people.push('M');
    for (let i = 0; i < women; i++) people.push('W');

    if (restr === 'exactly') {
      const waysWomen = C(women, womenReq);
      const waysMen = C(men, size - womenReq);
      return {
        value: waysWomen * waysMen,
        breakdown: `Choose ${womenReq} women from ${women}: C(${women},${womenReq}) = ${waysWomen.toLocaleString()}`,
        breakdown2: `Choose ${size - womenReq} men from ${men}: C(${men},${size - womenReq}) = ${waysMen.toLocaleString()}`,
        total: `${waysWomen.toLocaleString()} × ${waysMen.toLocaleString()} = ${(waysWomen * waysMen).toLocaleString()}`,
      };
    } else if (restr === 'atleast') {
      let totalWays = 0;
      const parts = [];
      for (let w = womenReq; w <= Math.min(size, women); w++) {
        const cw = C(women, w);
        const cm = C(men, size - w);
        totalWays += cw * cm;
        parts.push(`C(${women},${w}) \\cdot C(${men},${size - w}) = ${cw} \\cdot ${cm} = ${(cw * cm).toLocaleString()}`);
      }
      // Complement method
      const totalCommittees = C(totalPeople, size);
      const allMen = C(men, size);
      return {
        value: totalWays,
        complementValue: totalCommittees - allMen,
        breakdown: parts.join('\n'),
        complement: `\\text{Or: Total - all men} = C(${totalPeople},${size}) - C(${men},${size}) = ${totalCommittees.toLocaleString()} - ${allMen.toLocaleString()} = ${(totalCommittees - allMen).toLocaleString()}`,
        total: totalWays.toLocaleString(),
      };
    } else if (restr === 'moreMen') {
      let totalWays = 0;
      const parts = [];
      for (let w = 0; w <= Math.min(size, women); w++) {
        const m = size - w;
        if (m > w) {
          const cw = C(women, w);
          const cm = C(men, m);
          totalWays += cw * cm;
          parts.push(`${m}M${w}W: C(${men},${m}) \\cdot C(${women},${w}) = ${cm} \\cdot ${cw} = ${(cm * cw).toLocaleString()}`);
        }
      }
      return {
        value: totalWays,
        breakdown: parts.join('\n'),
        total: totalWays.toLocaleString(),
      };
    }
    return null;
  }, [mode, men, women, size, womenReq, restr]);

  const handlePreset = (idx) => {
    const p = PRESETS[idx];
    setActivePreset(idx);
    if (p.men !== undefined) {
      setMode('committee');
      setMen(p.men);
      setWomen(p.women);
      setSize(p.size);
      if (p.restriction) setRestr(p.restriction);
      if (p.womenReq !== undefined) setWomenReq(p.womenReq);
    } else {
      setMode('calculator');
      if (p.n !== undefined) setN(p.n);
      if (p.r !== undefined) setR(p.r);
    }
  };

  const row = pascalRow(pascalN);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Combination Explorer</h2>
        <p>
          Calculate combinations C(n,r), explore Pascal's Triangle, and solve committee problems.
        </p>
      </div>

      <div className={styles.modeRow}>
        <button
          className={`${styles.modeBtn} ${mode === 'calculator' ? styles.modeBtnActive : ''}`}
          onClick={() => setMode('calculator')}
        >
          C(n,r) Calculator
        </button>
        <button
          className={`${styles.modeBtn} ${mode === 'committee' ? styles.modeBtnActive : ''}`}
          onClick={() => setMode('committee')}
        >
          Committee Problems
        </button>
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
      </div>

      {mode === 'calculator' && (
        <div className={styles.configCard}>
          <div className={styles.configRow}>
            <label>n =</label>
            <input className={styles.input} type="number" value={n} onChange={(e) => setN(Number(e.target.value))} min="0" max="100" />
            <label>r =</label>
            <input className={styles.input} type="number" value={r} onChange={(e) => setR(Number(e.target.value))} min="0" max={n} />
          </div>
        </div>
      )}

      {mode === 'committee' && (
        <div className={styles.configCard}>
          <div className={styles.configRow}>
            <label>Men:</label>
            <input className={styles.input} type="number" value={men} onChange={(e) => setMen(Number(e.target.value))} min="0" max="50" />
            <label>Women:</label>
            <input className={styles.input} type="number" value={women} onChange={(e) => setWomen(Number(e.target.value))} min="0" max="50" />
            <label>Size:</label>
            <input className={styles.input} type="number" value={size} onChange={(e) => setSize(Number(e.target.value))} min="1" max={men + women} />
          </div>
          <div className={styles.configRow}>
            <label>Restriction:</label>
            <select
              style={{
                padding: '8px 12px',
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-primary)',
                fontSize: '0.85rem',
                cursor: 'pointer',
              }}
              value={restr}
              onChange={(e) => setRestr(e.target.value)}
            >
              <option value="exactly">Exactly</option>
              <option value="atleast">At least</option>
              <option value="moreMen">More men than women</option>
            </select>
            {(restr === 'exactly' || restr === 'atleast') && (
              <>
                <label>women:</label>
                <input className={styles.input} type="number" value={womenReq} onChange={(e) => setWomenReq(Number(e.target.value))} min="0" max={size} />
              </>
            )}
          </div>
        </div>
      )}

      {combinationResult && (
        <div className={styles.resultBox}>
          <div className={styles.resultValue}>{combinationResult.value.toLocaleString()}</div>
          <div className={styles.resultLabel}><KaTeXInline math={combinationResult.label} /></div>
        </div>
      )}

      {committeeResult && (
        <div className={styles.committeeCard}>
          <div className={styles.committeeTitle}>
            Committee: {men} men, {women} women, size {size}
          </div>
          <div className={styles.breakdown}>
            {committeeResult.breakdown.split('\n').map((line, i) => (
              <div key={i}><KaTeXInline math={line} /></div>
            ))}
            {committeeResult.breakdown2 && <div><KaTeXInline math={committeeResult.breakdown2} /></div>}
            {committeeResult.complement && <div style={{ marginTop: 4, color: 'var(--text-muted)' }}><KaTeXInline math={committeeResult.complement} /></div>}
          </div>
          <div className={styles.committeeResult}>
            Total ways: {committeeResult.value.toLocaleString()}
          </div>
        </div>
      )}

      <div className={styles.sectionTitle}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          Pascal's Triangle
        </span>
        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginLeft: 8 }}>
          Row n = {pascalN}
        </span>
      </div>

      <div className={styles.pascalRow}>
        {row.map((val, k) => (
          <div
            key={k}
            className={`${styles.pascalCell} ${highlightK === k ? styles.pascalCellHighlight : ''}`}
            onClick={() => setHighlightK(highlightK === k ? null : k)}
          >
            {val.toLocaleString()}
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>
              <KaTeXInline math={`C(${pascalN},${k})`} />
            </div>
          </div>
        ))}
      </div>

      <div>
        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          Show rows up to:
        </span>{' '}
        <input
          className={styles.input}
          type="number"
          value={pascalN}
          onChange={(e) => setPascalN(Math.min(12, Math.max(0, Number(e.target.value))))}
          min="0"
          max="12"
          style={{ width: 50 }}
        />
      </div>

      <div className={styles.pascalFull}>
        {pascalRows.map((rrow, i) => (
          <div key={i} className={styles.pascalFullRow}>
            {rrow.map((val, k) => (
              <div
                key={k}
                className={`${styles.pascalFullCell} ${i === pascalN && k === highlightK ? styles.pascalFullCellHl : ''}`}
              >
                {val.toLocaleString()}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
