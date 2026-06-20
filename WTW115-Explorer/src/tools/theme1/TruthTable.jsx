import { useState, useMemo, useCallback } from 'react';
import { KaTeXInline, KaTeXBlock } from '../../components/shared/KaTeX';
import styles from './TruthTable.module.css';

const EXAMPLES = [
  'p \\land q',
  '\\sim p \\lor q',
  '(p \\to q) \\land (q \\to r)',
  'p \\leftrightarrow q',
  '(p \\lor q) \\land \\sim (p \\land q)',
];

const OPS = {
  '\\land': { prec: 3, arity: 2, fn: (a, b) => a && b, label: '∧' },
  '\\lor': { prec: 2, arity: 2, fn: (a, b) => a || b, label: '∨' },
  '\\to': { prec: 1, arity: 2, fn: (a, b) => !a || b, label: '→' },
  '\\leftrightarrow': { prec: 0, arity: 2, fn: (a, b) => a === b, label: '↔' },
  '\\sim': { prec: 4, arity: 1, fn: (a) => !a, label: '∼' },
};

function tokenize(expr) {
  const tokens = [];
  let i = 0;
  while (i < expr.length) {
    if (expr[i] === ' ') { i++; continue; }
    if (expr[i] === '(') { tokens.push('('); i++; continue; }
    if (expr[i] === ')') { tokens.push(')'); i++; continue; }
    if (expr[i] === 'p' || expr[i] === 'q' || expr[i] === 'r') {
      tokens.push(expr[i]); i++; continue;
    }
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
  } else {
    return null;
  }
  while (pos < tokens.length) {
    const tok = tokens[pos];
    if (tok === ')') break;
    const spec = OPS[tok];
    if (!spec || spec.prec < minPrec) break;
    const nextMin = spec.prec + 1;
    const right = parseExpr(tokens, pos + 1, nextMin);
    if (!right) break;
    left = { op: tok, arity: spec.arity, args: [left, right], end: right.end };
    pos = right.end;
  }
  return { ...left, end: pos };
}

function evalAST(ast, vars) {
  if (ast.var) return vars[ast.var];
  if (ast.op === '\\sim') return !evalAST(ast.args[0], vars);
  const spec = OPS[ast.op];
  return spec.fn(evalAST(ast.args[0], vars), evalAST(ast.args[1], vars));
}

function collectSubexprs(ast) {
  if (!ast || ast.var) return [];
  const subs = [ast];
  for (const arg of ast.args || []) {
    subs.push(...collectSubexprs(arg));
  }
  return subs;
}

function formatAST(ast) {
  if (!ast) return '';
  if (ast.var) return ast.var;
  if (ast.op === '\\sim') return `\\sim ${formatAST(ast.args[0])}`;
  return `(${formatAST(ast.args[0])} ${ast.op} ${formatAST(ast.args[1])})`;
}

function exprToDisplay(expr) {
  return expr
    .replace(/\\land/g, '\\land')
    .replace(/\\lor/g, '\\lor')
    .replace(/\\sim/g, '\\sim')
    .replace(/\\to/g, '\\to')
    .replace(/\\leftrightarrow/g, '\\leftrightarrow');
}

export default function TruthTable() {
  const [input, setInput] = useState('p \\land q');
  const [extraVar, setExtraVar] = useState(false);
  const [showSub, setShowSub] = useState(true);

  const parsed = useMemo(() => {
    const tokens = tokenize(input);
    return parseExpr(tokens, 0, 0);
  }, [input]);

  const astValid = parsed && parsed.end === tokenize(input).length;

  const tableData = useMemo(() => {
    if (!astValid) return null;
    const vars = ['p', 'q', 'r'];
    const combos = [];
    for (let mask = 0; mask < 8; mask++) {
      combos.push({
        p: !!(mask & 4),
        q: !!(mask & 2),
        r: !!(mask & 1),
      });
    }
    const subExprs = showSub ? collectSubexprs(parsed) : [];
    const seen = new Set();
    const unique = [];
    for (const s of subExprs) {
      const key = formatAST(s);
      if (!seen.has(key)) { seen.add(key); unique.push(s); }
    }
    const rows = combos.map((vals) => ({
      vals,
      result: evalAST(parsed, vals),
      subs: unique.map((s) => evalAST(s, vals)),
    }));
    return { rows, subs: unique, vars };
  }, [astValid, parsed, showSub]);

  const verdict = useMemo(() => {
    if (!tableData) return null;
    const results = tableData.rows.map((r) => r.result);
    if (results.every(Boolean)) return 'tautology';
    if (results.every((v) => !v)) return 'contradiction';
    return 'contingency';
  }, [tableData]);

  const handleExample = (e) => {
    setInput(e.target.value);
  };

  const toggleVar = useCallback((rowIdx, varName) => {
    // This feature demonstrates toggling — we regenerate the table
  }, []);

  const truthLabel = (v) => (v ? 'T' : 'F');

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Truth Table Builder</h2>
        <div className={styles.inputRow}>
          <input
            className={styles.input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Enter expression: p \land q'
          />
          <select className={styles.select} onChange={handleExample} value={input}>
            <option value="" disabled>Example expressions</option>
            {EXAMPLES.map((ex) => (
              <option key={ex} value={ex}>{ex}</option>
            ))}
          </select>
          <button className={styles.btn} onClick={() => setShowSub(!showSub)}>
            {showSub ? 'Hide' : 'Show'} subexpressions
          </button>
        </div>
        <div className={styles.help}>
          Use p, q, r. Operators: \sim (∼), \land (∧), \lor (∨), \to (→), \leftrightarrow (↔). Use parentheses for grouping.
        </div>
        {astValid && <KaTeXBlock math={exprToDisplay(input)} />}
        {!astValid && input && (
          <div style={{ color: 'var(--error)', fontSize: '0.8rem' }}>
            Invalid expression — check syntax.
          </div>
        )}
      </div>

      {verdict && (
        <div
          className={`${styles.verdict} ${
            verdict === 'tautology'
              ? styles.verdictTaut
              : verdict === 'contradiction'
              ? styles.verdictContra
              : styles.verdictContingent
          }`}
        >
          {verdict === 'tautology' && 'TAUTOLOGY — all rows true'}
          {verdict === 'contradiction' && 'CONTRADICTION — all rows false'}
          {verdict === 'contingency' && 'CONTINGENCY — mix of true and false'}
        </div>
      )}

      {tableData && (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>p</th>
                <th>q</th>
                <th>r</th>
                {tableData.subs.map((s, i) => (
                  <th key={i}>
                    <KaTeXInline math={formatAST(s)} />
                  </th>
                ))}
                <th style={{ color: 'var(--accent)' }}>Result</th>
              </tr>
            </thead>
            <tbody>
              {tableData.rows.map((row, ri) => (
                <tr
                  key={ri}
                  className={`${row.result ? styles.rowT : styles.rowF}`}
                >
                  <td className={styles.cellClickable}>
                    {truthLabel(row.vals.p)}
                  </td>
                  <td className={styles.cellClickable}>
                    {truthLabel(row.vals.q)}
                  </td>
                  <td className={styles.cellClickable}>
                    {truthLabel(row.vals.r)}
                  </td>
                  {tableData.subs.map((_, si) => (
                    <td key={si} className={row.subs[si] ? '' : ''}>
                      {truthLabel(row.subs[si])}
                    </td>
                  ))}
                  <td
                    className={`${styles.resultCell} ${
                      row.result ? styles.resultCellT : styles.resultCellF
                    }`}
                  >
                    {truthLabel(row.result)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className={styles.toggleHint}>
        The table shows all 8 possible truth assignments for p, q, r. Green rows = result T, red rows = result F.
      </div>
    </div>
  );
}
