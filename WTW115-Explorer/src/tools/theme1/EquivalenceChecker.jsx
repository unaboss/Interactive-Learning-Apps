import { useState, useMemo } from 'react';
import { KaTeXInline, KaTeXBlock } from '../../components/shared/KaTeX';
import styles from './EquivalenceChecker.module.css';

const PRESETS = [
  {
    label: 'p → q  vs  ∼p ∨ q (equivalent)',
    a: 'p \\to q',
    b: '\\sim p \\lor q',
    explanation: 'These are equivalent by the Implication Law: p → q ≡ ∼p ∨ q',
  },
  {
    label: '∼(p ∧ q)  vs  ∼p ∨ ∼q (De Morgan)',
    a: '\\sim (p \\land q)',
    b: '\\sim p \\lor \\sim q',
    explanation: "These are equivalent by De Morgan's Law: ∼(p ∧ q) ≡ ∼p ∨ ∼q",
  },
  {
    label: 'p → q  vs  q → p (not equivalent)',
    a: 'p \\to q',
    b: 'q \\to p',
    explanation:
      'These are NOT equivalent. The second is the CONVERSE of the first. Counterexample: p=T, q=F gives T→F=F vs F→T=T.',
  },
];

function tokenize(expr) {
  const tokens = [];
  let i = 0;
  while (i < expr.length) {
    if (expr[i] === ' ') { i++; continue; }
    if (expr[i] === '(') { tokens.push('('); i++; continue; }
    if (expr[i] === ')') { tokens.push(')'); i++; continue; }
    if (expr[i] === 'p' || expr[i] === 'q' || expr[i] === 'r') { tokens.push(expr[i]); i++; continue; }
    if (expr.startsWith('\\sim', i)) { tokens.push('\\sim'); i += 4; continue; }
    if (expr.startsWith('\\land', i)) { tokens.push('\\land'); i += 5; continue; }
    if (expr.startsWith('\\lor', i)) { tokens.push('\\lor'); i += 4; continue; }
    if (expr.startsWith('\\to', i)) { tokens.push('\\to'); i += 3; continue; }
    if (expr.startsWith('\\leftrightarrow', i)) { tokens.push('\\leftrightarrow'); i += 15; continue; }
    if (expr[i] === '∧') { tokens.push('\\land'); i++; continue; }
    if (expr[i] === '∨') { tokens.push('\\lor'); i++; continue; }
    if (expr[i] === '→') { tokens.push('\\to'); i++; continue; }
    if (expr[i] === '↔') { tokens.push('\\leftrightarrow'); i++; continue; }
    if (expr[i] === '∼' || expr[i] === '¬') { tokens.push('\\sim'); i++; continue; }
    i++;
  }
  return tokens;
}

function parseExpr(tokens, pos, minPrec) {
  if (pos >= tokens.length) return null;
  let left;
  const t = tokens[pos];
  if (t === '(') {
    const inner = parseExpr(tokens, pos + 1, 0);
    if (!inner) return null;
    left = inner;
    pos = inner.end;
    if (pos >= tokens.length || tokens[pos] !== ')') return null;
    pos++;
  } else if (t === '\\sim') {
    const inner = parseExpr(tokens, pos + 1, 4);
    if (!inner) return null;
    left = { op: '\\sim', arity: 1, args: [inner], end: inner.end };
    pos = inner.end;
  } else if (t === 'p' || t === 'q' || t === 'r') {
    left = { var: t, end: pos + 1 };
    pos++;
  } else return null;

  while (pos < tokens.length) {
    const tok = tokens[pos];
    if (tok === ')') break;
    const precMap = { '\\leftrightarrow': 0, '\\to': 1, '\\lor': 2, '\\land': 3 };
    const prec = precMap[tok];
    if (prec === undefined || prec < minPrec) break;
    const right = parseExpr(tokens, pos + 1, prec + 1);
    if (!right) break;
    left = { op: tok, arity: 2, args: [left, right], end: right.end };
    pos = right.end;
  }
  return { ...left, end: pos };
}

function evalAST(ast, vars) {
  if (ast.var) return vars[ast.var];
  if (ast.op === '\\sim') return !evalAST(ast.args[0], vars);
  const fnMap = {
    '\\land': (a, b) => a && b,
    '\\lor': (a, b) => a || b,
    '\\to': (a, b) => !a || b,
    '\\leftrightarrow': (a, b) => a === b,
  };
  return fnMap[ast.op](evalAST(ast.args[0], vars), evalAST(ast.args[1], vars));
}

function generateTable(ast) {
  const rows = [];
  for (let mask = 0; mask < 4; mask++) {
    const p = !!(mask & 2);
    const q = !!(mask & 1);
    const result = ast ? evalAST(ast, { p, q }) : false;
    rows.push({ p, q, result });
  }
  return rows;
}

const truthLabel = (v) => (v ? 'T' : 'F');

export default function EquivalenceChecker() {
  const [exprA, setExprA] = useState('p \\to q');
  const [exprB, setExprB] = useState('\\sim p \\lor q');

  const astA = useMemo(() => {
    const tokens = tokenize(exprA);
    const parsed = parseExpr(tokens, 0, 0);
    return parsed && parsed.end === tokens.length ? parsed : null;
  }, [exprA]);

  const astB = useMemo(() => {
    const tokens = tokenize(exprB);
    const parsed = parseExpr(tokens, 0, 0);
    return parsed && parsed.end === tokens.length ? parsed : null;
  }, [exprB]);

  const tableA = useMemo(() => generateTable(astA), [astA]);
  const tableB = useMemo(() => generateTable(astB), [astB]);

  const isEquivalent = useMemo(() => {
    if (!astA || !astB) return null;
    return tableA.every((ra, i) => ra.result === tableB[i].result);
  }, [astA, astB, tableA, tableB]);

  const handlePreset = (e) => {
    const preset = PRESETS.find((p) => p.label === e.target.value);
    if (preset) {
      setExprA(preset.a);
      setExprB(preset.b);
    }
  };

  const explanationText = useMemo(() => {
    const preset = PRESETS.find((p) => p.a === exprA && p.b === exprB);
    return preset ? preset.explanation : null;
  }, [exprA, exprB]);

  const diffRowIndex = useMemo(() => {
    if (isEquivalent === false) {
      for (let i = 0; i < tableA.length; i++) {
        if (tableA[i].result !== tableB[i].result) return i;
      }
    }
    return -1;
  }, [isEquivalent, tableA, tableB]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Logical Equivalence Checker</h2>
        <div className={styles.inputRow}>
          <div className={styles.inputGroup}>
            <label>Expression A</label>
            <input
              className={styles.input}
              value={exprA}
              onChange={(e) => setExprA(e.target.value)}
              placeholder="p \to q"
            />
          </div>
          <div className={styles.inputGroup}>
            <label>Expression B</label>
            <input
              className={styles.input}
              value={exprB}
              onChange={(e) => setExprB(e.target.value)}
              placeholder="\sim p \lor q"
            />
          </div>
        </div>
        <select className={styles.select} onChange={handlePreset} value="">
          <option value="" disabled>Preset comparisons</option>
          {PRESETS.map((pr) => (
            <option key={pr.label} value={pr.label}>{pr.label}</option>
          ))}
        </select>
      </div>

      {isEquivalent !== null && (
        <div className={`${styles.verdict} ${isEquivalent ? styles.equivalent : styles.notEquivalent}`}>
          {isEquivalent
            ? '≡ EQUIVALENT ✓ — The truth tables match for all rows.'
            : '≢ NOT EQUIVALENT ✗ — The truth tables differ in at least one row.'}
        </div>
      )}

      {explanationText && <div className={styles.explanation}>{explanationText}</div>}

      {astA && astB && (
        <div className={styles.tablesGrid}>
          <div className={styles.tableCol}>
            <h4>Expression A</h4>
            <KaTeXBlock math={exprA} />
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr><th>p</th><th>q</th><th>Result</th></tr>
                </thead>
                <tbody>
                  {tableA.map((row, i) => (
                    <tr key={i} className={i === diffRowIndex ? styles.diffRow : ''}>
                      <td>{truthLabel(row.p)}</td>
                      <td>{truthLabel(row.q)}</td>
                      <td className={isEquivalent ? styles.match : row.result !== tableB[i].result ? styles.noMatch : styles.match}>
                        {truthLabel(row.result)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.tableCol}>
            <h4>Expression B</h4>
            <KaTeXBlock math={exprB} />
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr><th>p</th><th>q</th><th>Result</th></tr>
                </thead>
                <tbody>
                  {tableB.map((row, i) => (
                    <tr key={i} className={i === diffRowIndex ? styles.diffRow : ''}>
                      <td>{truthLabel(row.p)}</td>
                      <td>{truthLabel(row.q)}</td>
                      <td className={isEquivalent ? styles.match : row.result !== tableA[i].result ? styles.noMatch : styles.match}>
                        {truthLabel(row.result)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
