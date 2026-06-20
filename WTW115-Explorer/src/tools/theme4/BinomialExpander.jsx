import { useState, useMemo } from 'react';
import { KaTeXInline, KaTeXBlock } from '../../components/shared/KaTeX';
import styles from './BinomialExpander.module.css';

function factorial(n) {
  if (n < 0) return NaN;
  if (n <= 1) return 1;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function C(n, k) {
  if (k < 0 || k > n) return 0;
  return factorial(n) / (factorial(k) * factorial(n - k));
}

function pascalRow(n) {
  const row = [];
  for (let k = 0; k <= n; k++) row.push(C(n, k));
  return row;
}

function buildExpansion(n, a, b) {
  const terms = [];
  for (let k = 0; k <= n; k++) {
    const coeff = C(n, k);
    const aExp = n - k;
    const bExp = k;
    terms.push({ coeff, aExp, bExp, k });
  }
  return terms;
}

function termToLaTeX(term, a, b) {
  const { coeff, aExp, bExp } = term;
  let s = '';
  if (coeff !== 1 || (aExp === 0 && bExp === 0)) s += coeff;
  if (aExp > 0) {
    if (s) s += ' ';
    s += a;
    if (aExp > 1) s += `^{${aExp}}`;
  }
  if (bExp > 0) {
    if (s) s += ' ';
    s += b;
    if (bExp > 1) s += `^{${bExp}}`;
  }
  return s;
}

export default function BinomialExpander() {
  const [n, setN] = useState(4);
  const [a, setA] = useState('x');
  const [b, setB] = useState('y');
  const [highlightIdx, setHighlightIdx] = useState(null);
  const [coeffFindDeg, setCoeffFindDeg] = useState(8);
  const [coeffFindExp, setCoeffFindExp] = useState(5);
  const [coeffFindVar, setCoeffFindVar] = useState('y');

  const expansion = useMemo(() => buildExpansion(n, a, b), [n, a, b]);
  const row = useMemo(() => pascalRow(n), [n]);

  const coeffResult = useMemo(() => {
    const val = C(coeffFindDeg, coeffFindExp);
    const otherExp = coeffFindDeg - coeffFindExp;
    return {
      val,
      term: `C(${coeffFindDeg},${coeffFindExp}) × x^${otherExp}${coeffFindVar}^${coeffFindExp}`,
      expression: `${val} × x^${otherExp}${coeffFindVar}^${coeffFindExp}`,
    };
  }, [coeffFindDeg, coeffFindExp, coeffFindVar]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Binomial Theorem Visualizer</h2>
        <p>
          Expand (a + b)^n, explore Pascal's triangle, and find specific coefficients.
        </p>
      </div>

      <div className={styles.presets}>
        {[2, 3, 4, 5, 6].map((v) => (
          <button
            key={v}
            className={`${styles.presetBtn} ${n === v ? styles.presetBtnActive : ''}`}
            onClick={() => setN(v)}
          >
            n = {v}
          </button>
        ))}
      </div>

      <div className={styles.configRow}>
        <label>n =</label>
        <input className={styles.input} type="number" value={n} onChange={(e) => setN(Number(e.target.value))} min="0" max="12" />
        <label>a =</label>
        <input className={`${styles.input} ${styles.inputText}`} value={a} onChange={(e) => setA(e.target.value)} placeholder="x" />
        <label>b =</label>
        <input className={`${styles.input} ${styles.inputText}`} value={b} onChange={(e) => setB(e.target.value)} placeholder="y" />
      </div>

      <div className={styles.expansionCard}>
        <div className={styles.expansionTitle}>
          <KaTeXInline math={`(${a} + ${b})^{${n}}`} />
        </div>

        <div className={styles.terms}>
          {expansion.map((term, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center' }}>
              {i > 0 && <span className={styles.plus}>+</span>}
              <span
                className={`${styles.term} ${highlightIdx === i ? styles.termHighlight : ''}`}
                onClick={() => setHighlightIdx(highlightIdx === i ? null : i)}
              >
                <KaTeXInline math={termToLaTeX(term, a, b)} />
              </span>
            </span>
          ))}
        </div>

        <div className={styles.coefficientRow}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginRight: 8 }}>
            Coefficients:
          </span>
          {row.map((val, k) => (
            <span
              key={k}
              className={`${styles.coeff} ${highlightIdx === k ? styles.coeffActive : ''}`}
              onClick={() => setHighlightIdx(highlightIdx === k ? null : k)}
            >
              {val.toLocaleString()}
            </span>
          ))}
        </div>

        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
          <span>General term: <KaTeXInline math="C(n,k) \cdot a^{n-k} \cdot b^{k}" /> where k goes from 0 to n.</span>
        </div>
      </div>

      <div>
        <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          Pascal's Triangle — Row {n}
        </span>
        <div className={styles.pascalRow} style={{ marginTop: 6 }}>
          {row.map((val, k) => (
            <div
              key={k}
              className={`${styles.pascalCell} ${highlightIdx === k ? styles.pascalCellHl : ''}`}
              onClick={() => setHighlightIdx(highlightIdx === k ? null : k)}
            >
              {val.toLocaleString()}
            </div>
          ))}
        </div>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 2, textAlign: 'center' }}>
          Click a cell or term to highlight; each coefficient <KaTeXInline math="C(n,k)" /> pairs with <KaTeXInline math={`a^{${n}-k}b^{k}`} />
        </div>
      </div>

      {highlightIdx !== null && (
        <div className={styles.fullExpansion}>
          <strong>Term k = {highlightIdx}:</strong><br />
          <KaTeXInline math={`C(${n},${highlightIdx}) \\cdot ${a}^{${highlightIdx === n ? 0 : n - highlightIdx}} \\cdot ${b}^{${highlightIdx}} = ${row[highlightIdx].toLocaleString()} \\cdot ${a}${highlightIdx < n ? `^{${n - highlightIdx}}` : ''} ${b}${highlightIdx > 0 ? `^{${highlightIdx}}` : ''}`} />
          <br /><br />
          <strong>Full expansion:</strong><br />
          <KaTeXInline math={`(${a} + ${b})^{${n}} =`} />{' '}
          {expansion.map((t, i) => (
            <span key={i}>
              {i > 0 && ' + '}
              <KaTeXInline math={`C(${n},${i})${a}${t.aExp > 0 ? `^{${t.aExp}}` : ''}${b}${t.bExp > 0 ? `^{${t.bExp}}` : ''}`} />
            </span>
          ))}
          <br />
          ={' '}{expansion.map((t, i) => (
            <span key={i}>
              {i > 0 && ' + '}
              <KaTeXInline math={`${t.coeff.toLocaleString()}${a}${t.aExp > 0 ? `^{${t.aExp}}` : ''}${b}${t.bExp > 0 ? `^{${t.bExp}}` : ''}`} />
            </span>
          ))}
        </div>
      )}

      <hr style={{ border: 'none', borderTop: '1px solid var(--border)' }} />

      <div className={styles.coeffFinder}>
        <div className={styles.coeffFinderTitle}>Find a Specific Coefficient</div>
        <div className={styles.configRow}>
          <label>(x + {coeffFindVar})</label>
          <sup>{coeffFindDeg}</sup>
          <input className={styles.input} type="number" value={coeffFindDeg} onChange={(e) => setCoeffFindDeg(Number(e.target.value))} min="0" max="20" />
          <label>— coefficient of x</label>
          <sup>{coeffFindDeg - coeffFindExp}</sup>
          <label>{coeffFindVar}</label>
          <sup>{coeffFindExp}</sup>
        </div>
        <div className={styles.configRow}>
          <label>Exponent of {coeffFindVar}:</label>
          <input className={styles.input} type="number" value={coeffFindExp} onChange={(e) => setCoeffFindExp(Math.min(coeffFindDeg, Math.max(0, Number(e.target.value))))} min="0" max={coeffFindDeg} />
          <label>Variable:</label>
          <input className={`${styles.input} ${styles.inputText}`} value={coeffFindVar} onChange={(e) => setCoeffFindVar(e.target.value)} />
        </div>
        <div className={styles.coeffResult}>
          <span>Coefficient = <KaTeXInline math={`C(${coeffFindDeg},${coeffFindExp})`} /> = {coeffResult.val.toLocaleString()}</span>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 4 }}>
            <span>Term: <KaTeXInline math={`${coeffResult.val.toLocaleString()} ${a}^{${coeffFindDeg - coeffFindExp}} ${coeffFindVar}^{${coeffFindExp}}`} /></span>
          </div>
        </div>
      </div>
    </div>
  );
}
