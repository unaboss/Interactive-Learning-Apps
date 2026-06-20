import { useState, useMemo } from 'react';
import { KaTeXInline, KaTeXBlock } from '../../components/shared/KaTeX';
import styles from './ArgumentAnalyzer.module.css';

const PRESETS = [
  {
    name: 'Modus Ponens (valid)',
    premises: ['p \\to q', 'p'],
    conclusion: 'q',
    law: 'Modus Ponens',
  },
  {
    name: 'Converse Error (invalid)',
    premises: ['p \\to q', 'q'],
    conclusion: 'p',
    law: null,
  },
  {
    name: 'Modus Tollens (valid)',
    premises: ['p \\to q', '\\sim q'],
    conclusion: '\\sim p',
    law: 'Modus Tollens',
  },
  {
    name: 'Hypothetical Syllogism',
    premises: ['p \\to q', 'q \\to r'],
    conclusion: 'p \\to r',
    law: 'Hypothetical Syllogism',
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
  if (!ast) return false;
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

function parseSafe(expr) {
  const tokens = tokenize(expr);
  const ast = parseExpr(tokens, 0, 0);
  return ast && ast.end === tokens.length ? ast : null;
}

const truthLabel = (v) => (v ? 'T' : 'F');

export default function ArgumentAnalyzer() {
  const [premises, setPremises] = useState(['p \\to q', 'p']);
  const [conclusion, setConclusion] = useState('q');
  const [activePreset, setActivePreset] = useState(0);

  const astPremises = useMemo(() => premises.map(parseSafe), [premises]);
  const astConc = useMemo(() => parseSafe(conclusion), [conclusion]);
  const allValid = useMemo(
    () => astPremises.every(Boolean) && astConc,
    [astPremises, astConc]
  );

  const tableData = useMemo(() => {
    if (!allValid) return null;
    const rows = [];
    for (let mask = 0; mask < 8; mask++) {
      const p = !!(mask & 4);
      const q = !!(mask & 2);
      const r = !!(mask & 1);
      const vars = { p, q, r };
      const premResults = astPremises.map((ast) => evalAST(ast, vars));
      const concResult = evalAST(astConc, vars);
      const allPremTrue = premResults.every(Boolean);
      rows.push({ vars, premResults, concResult, allPremTrue });
    }
    return rows;
  }, [allValid, astPremises, astConc]);

  const analysis = useMemo(() => {
    if (!tableData) return null;
    const criticalRows = tableData.filter((r) => r.allPremTrue);
    if (criticalRows.length === 0) {
      return { valid: true, type: 'vacuously_valid', criticalRows: [], counterRow: null };
    }
    const allConcTrue = criticalRows.every((r) => r.concResult);
    if (allConcTrue) {
      return { valid: true, type: 'valid', criticalRows, counterRow: null };
    }
    const counterRow = criticalRows.find((r) => !r.concResult);
    return { valid: false, type: 'invalid', criticalRows, counterRow };
  }, [tableData]);

  const handlePreset = (idx) => {
    const p = PRESETS[idx];
    setActivePreset(idx);
    setPremises([...p.premises]);
    setConclusion(p.conclusion);
  };

  const updatePremise = (i, val) => {
    const next = [...premises];
    next[i] = val;
    setPremises(next);
    setActivePreset(-1);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Argument Analyzer</h2>
        <p>
          Enter up to 3 premises and a conclusion. The tool identifies critical rows
          (all premises true) and checks if the conclusion follows.
        </p>
      </div>

      <div className={styles.presets}>
        {PRESETS.map((p, i) => (
          <button
            key={i}
            className={`${styles.presetBtn} ${i === activePreset ? styles.presetBtnActive : ''}`}
            onClick={() => handlePreset(i)}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className={styles.inputSection}>
        {premises.map((prem, i) => (
          <div key={i} className={styles.inputRow}>
            <span className={styles.inputLabel}>Premise {i + 1}</span>
            <input
              className={styles.input}
              value={prem}
              onChange={(e) => updatePremise(i, e.target.value)}
              placeholder="p \to q"
            />
          </div>
        ))}
        <div className={styles.inputRow}>
          <span className={styles.inputLabel}>Conclusion</span>
          <input
            className={styles.input}
            value={conclusion}
            onChange={(e) => { setConclusion(e.target.value); setActivePreset(-1); }}
            placeholder="q"
          />
        </div>
      </div>

      {analysis && (
        <div className={`${styles.verdict} ${analysis.valid ? styles.valid : styles.invalid}`}>
          {analysis.valid
            ? 'VALID ✓ — The conclusion is true in every critical row.'
            : 'INVALID ✗ — There is a counterexample where premises are true but conclusion is false.'}
          {analysis.valid && PRESETS[activePreset]?.law && (
            <span className={styles.lawTag} style={{ marginLeft: 10 }}>
              {PRESETS[activePreset].law}
            </span>
          )}
        </div>
      )}

      {tableData && (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>p</th><th>q</th><th>r</th>
                {premises.map((_, i) => (
                  <th key={i}>P{i + 1}</th>
                ))}
                <th style={{ color: 'var(--accent)' }}>Conc</th>
                <th>Critical?</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, ri) => {
                const isCritical = row.allPremTrue;
                const isCounter = analysis?.counterRow === row;
                return (
                  <tr
                    key={ri}
                    className={`${isCritical ? styles.criticalRow : ''} ${isCounter ? styles.counterRow : ''}`}
                  >
                    <td className={row.vars.p ? styles.cellT : styles.cellF}>
                      {truthLabel(row.vars.p)}
                    </td>
                    <td className={row.vars.q ? styles.cellT : styles.cellF}>
                      {truthLabel(row.vars.q)}
                    </td>
                    <td className={row.vars.r ? styles.cellT : styles.cellF}>
                      {truthLabel(row.vars.r)}
                    </td>
                    {row.premResults.map((pr, pi) => (
                      <td key={pi} className={pr ? styles.cellT : styles.cellF}>
                        {truthLabel(pr)}
                      </td>
                    ))}
                    <td className={row.concResult ? styles.cellT : styles.cellF}>
                      {truthLabel(row.concResult)}
                    </td>
                    <td>
                      {isCritical && (
                        <span className={`${styles.badge} ${isCounter ? styles.badgeCounter : styles.badgeCritical}`}>
                          {isCounter ? 'Counterexample' : 'Critical'}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
