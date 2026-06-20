import { useState, useMemo } from 'react';
import { KaTeXInline, KaTeXBlock } from '../../components/shared/KaTeX';
import styles from './PredicateExplorer.module.css';

const PRESETS = [
  {
    id: 'prime',
    label: 'Primes in {2,3,4,5}',
    domain: [2, 3, 4, 5],
    predicates: [{ name: 'P', desc: 'n is prime', fn: (n) => [2, 3, 5].includes(n) }],
    queries: [
      { label: '\\forall n \\, P(n)', type: 'forall', pred: 'P' },
      { label: '\\exists n \\, P(n)', type: 'exists', pred: 'P' },
      { label: '\\sim \\forall n \\, P(n)', type: 'negForall', pred: 'P' },
      { label: '\\exists n \\, \\sim P(n)', type: 'existsNot', pred: 'P' },
    ],
  },
  {
    id: 'square',
    label: 'x² > x for {1,2,3}',
    domain: [1, 2, 3],
    predicates: [{ name: 'Q', desc: 'x² > x', fn: (x) => x * x > x }],
    queries: [
      { label: '\\forall x \\, Q(x)', type: 'forall', pred: 'Q' },
      { label: '\\exists x \\, Q(x)', type: 'exists', pred: 'Q' },
    ],
  },
  {
    id: 'nested',
    label: 'Nested: x+y ≥ 3, D={1,2}',
    domain: [1, 2],
    predicates: [{ name: 'R', desc: 'x + y ≥ 3', fn: (x, y) => x + y >= 3 }],
    queries: [
      { label: '\\forall x \\exists y \\, R(x,y)', type: 'forallExists', pred: 'R' },
      { label: '\\exists y \\forall x \\, R(x,y)', type: 'existsForall', pred: 'R' },
    ],
  },
];

const trueFalse = (v) => (v ? 'True' : 'False');

export default function PredicateExplorer() {
  const [activePreset, setActivePreset] = useState(0);
  const [customDomain, setCustomDomain] = useState('1,2,3,4,5');
  const [customPredName, setCustomPredName] = useState('P');
  const [customPredDesc, setCustomPredDesc] = useState('x is even');
  const [useCustom, setUseCustom] = useState(false);
  const [queryResult, setQueryResult] = useState(null);

  const domain = useMemo(() => {
    if (!useCustom) return PRESETS[activePreset].domain;
    return customDomain.split(',').map((s) => {
      const n = Number(s.trim());
      return isNaN(n) ? s.trim() : n;
    });
  }, [useCustom, activePreset, customDomain]);

  const predicates = useMemo(() => {
    if (!useCustom) return PRESETS[activePreset].predicates;
    return [
      {
        name: customPredName,
        desc: customPredDesc,
        fn: (x) => typeof x === 'number' && x % 2 === 0,
      },
    ];
  }, [useCustom, activePreset, customPredName, customPredDesc]);

  const queries = useMemo(() => {
    if (!useCustom) return PRESETS[activePreset].queries;
    return [
      { label: `\\forall x \\, ${customPredName}(x)`, type: 'forall', pred: customPredName },
      { label: `\\exists x \\, ${customPredName}(x)`, type: 'exists', pred: customPredName },
    ];
  }, [useCustom, activePreset, customPredName]);

  const handleQuery = (q) => {
    const pred = predicates.find((p) => p.name === q.pred);
    if (!pred) return;

    if (q.type === 'forall') {
      const results = domain.map((x) => ({ x, val: pred.fn(x) }));
      const overall = results.every((r) => r.val);
      setQueryResult({ type: 'forall', label: q.label, results, overall });
    } else if (q.type === 'exists') {
      const results = domain.map((x) => ({ x, val: pred.fn(x) }));
      const overall = results.some((r) => r.val);
      setQueryResult({ type: 'exists', label: q.label, results, overall });
    } else if (q.type === 'negForall') {
      const results = domain.map((x) => ({ x, val: pred.fn(x) }));
      const overall = results.some((r) => !r.val);
      setQueryResult({ type: 'negForall', label: q.label, results, overall });
    } else if (q.type === 'existsNot') {
      const results = domain.map((x) => ({ x, val: pred.fn(x) }));
      const overall = results.some((r) => !r.val);
      setQueryResult({ type: 'existsNot', label: q.label, results, overall });
    } else if (q.type === 'forallExists') {
      const cells = [];
      let overall = true;
      for (const x of domain) {
        const row = [];
        let rowHas = false;
        for (const y of domain) {
          const val = pred.fn(x, y);
          row.push({ x, y, val });
          if (val) rowHas = true;
        }
        cells.push(row);
        if (!rowHas) overall = false;
      }
      setQueryResult({ type: 'nested', label: q.label, cells, overall });
    } else if (q.type === 'existsForall') {
      const cells = [];
      let overall = false;
      for (const y of domain) {
        const col = [];
        let colAll = true;
        for (const x of domain) {
          const val = pred.fn(x, y);
          col.push({ x, y, val });
          if (!val) colAll = false;
        }
        cells.push(col);
        if (colAll) overall = true;
      }
      setQueryResult({ type: 'nested', label: q.label, cells, overall });
    }
  };

  const preset = PRESETS[activePreset];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Predicate Explorer</h2>
        <p>
          Explore quantified statements with universal (∀) and existential (∃)
          quantifiers over a finite domain.
        </p>
      </div>

      <div className={styles.presets}>
        {PRESETS.map((p, i) => (
          <button
            key={p.id}
            className={`${styles.presetBtn} ${i === activePreset && !useCustom ? styles.presetBtnActive : ''}`}
            onClick={() => { setActivePreset(i); setUseCustom(false); setQueryResult(null); }}
          >
            {p.label}
          </button>
        ))}
        <button
          className={`${styles.presetBtn} ${useCustom ? styles.presetBtnActive : ''}`}
          onClick={() => { setUseCustom(true); setQueryResult(null); }}
        >
          Custom
        </button>
      </div>

      {useCustom && (
        <div className={styles.configCard}>
          <div className={styles.configRow}>
            <label>Domain</label>
            <input
              className={styles.input}
              value={customDomain}
              onChange={(e) => setCustomDomain(e.target.value)}
              placeholder="1,2,3,4,5"
            />
          </div>
          <div className={styles.configRow}>
            <label>Predicate</label>
            <input
              className={styles.input}
              value={customPredName}
              onChange={(e) => setCustomPredName(e.target.value)}
              placeholder="P"
              style={{ maxWidth: 60 }}
            />
            <input
              className={styles.input}
              value={customPredDesc}
              onChange={(e) => setCustomPredDesc(e.target.value)}
              placeholder="x is even"
            />
          </div>
        </div>
      )}

      <div className={styles.queryRow}>
        {queries.map((q, i) => (
          <button key={i} className={styles.queryBtn} onClick={() => handleQuery(q)}>
            <KaTeXInline math={q.label} />
          </button>
        ))}
      </div>

      <div className={styles.results}>
        <div className={styles.resultCard}>
          <h4>Domain: {`{${domain.join(', ')}}`}</h4>
          {predicates.map((p) => (
            <div key={p.name} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 8 }}>
              <KaTeXInline math={`${p.name}(x)`} />: {p.desc}
            </div>
          ))}

          {queryResult && (queryResult.type === 'forall' || queryResult.type === 'exists' ||
            queryResult.type === 'negForall' || queryResult.type === 'existsNot') && (
            <>
              <div className={styles.elementList}>
                {queryResult.results.map((r, i) => (
                  <span
                    key={i}
                    className={`${styles.element} ${r.val ? styles.elementTrue : styles.elementFalse}`}
                  >
                    {r.x}: {trueFalse(r.val)}
                  </span>
                ))}
              </div>
              <div className={`${styles.overall} ${queryResult.overall ? styles.overallTrue : styles.overallFalse}`}>
                <KaTeXInline math={queryResult.label} /> = {trueFalse(queryResult.overall)}
              </div>
            </>
          )}

          {queryResult && queryResult.type === 'nested' && (
            <>
              <div style={{ overflowX: 'auto', marginTop: 8 }}>
                <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.82rem' }}>
                  <thead>
                    <tr>
                      <th style={{ padding: '4px 10px', color: 'var(--text-muted)' }}>x \ y</th>
                      {domain.map((y) => (
                        <th key={y} style={{ padding: '4px 10px', color: 'var(--text-muted)' }}>{y}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {queryResult.cells.map((row, ri) => (
                      <tr key={ri}>
                        <td style={{ padding: '4px 10px', color: 'var(--text-muted)', fontWeight: 600 }}>{domain[ri]}</td>
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            style={{
                              padding: '4px 10px',
                              textAlign: 'center',
                              color: cell.val ? 'var(--success)' : 'var(--error)',
                              fontFamily: 'var(--font-mono)',
                            }}
                          >
                            {trueFalse(cell.val)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className={`${styles.overall} ${queryResult.overall ? styles.overallTrue : styles.overallFalse}`}>
                <KaTeXInline math={queryResult.label} /> = {trueFalse(queryResult.overall)}
              </div>
            </>
          )}
        </div>

        {/* Negation equivalence demonstration */}
        {queryResult && (queryResult.type === 'negForall' || queryResult.type === 'existsNot') && (
          <div className={styles.negation}>
            <strong>Negation Law:</strong> <KaTeXInline math="\sim \forall x \, P(x) \equiv \exists x \, \sim P(x)" />
            <br />
            The negation of "for all x, P(x)" is "there exists an x such that not P(x)".
          </div>
        )}
      </div>
    </div>
  );
}
