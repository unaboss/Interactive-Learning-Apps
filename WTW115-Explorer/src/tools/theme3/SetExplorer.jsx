import { useState, useMemo } from 'react';
import { KaTeXInline, KaTeXBlock } from '../../components/shared/KaTeX';
import styles from './SetExplorer.module.css';

const PRESETS = [
  { label: '{a, b}', values: ['a', 'b'] },
  { label: '{1, 2, 3}', values: ['1', '2', '3'] },
  { label: '{x, y, z}', values: ['x', 'y', 'z'] },
];

function getSubsets(arr) {
  const subsets = [];
  const n = arr.length;
  for (let mask = 0; mask < 1 << n; mask++) {
    const subset = [];
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) subset.push(arr[i]);
    }
    subsets.push(subset);
  }
  return subsets;
}

export default function SetExplorer() {
  const [input, setInput] = useState('1,2,3');
  const [setB, setSetB] = useState('a,b');
  const [activePreset, setActivePreset] = useState(1);
  const [usePreset, setUsePreset] = useState(true);

  const setA = useMemo(() => {
    if (usePreset) return PRESETS[activePreset].values;
    return input.split(',').map(s => s.trim()).filter(Boolean);
  }, [usePreset, activePreset, input]);

  const setBvals = useMemo(() => {
    return setB.split(',').map(s => s.trim()).filter(Boolean);
  }, [setB]);

  const powerSet = useMemo(() => getSubsets(setA), [setA]);
  const cardinality = setA.length;
  const powerSize = 1 << cardinality;

  const cartesian = useMemo(() => {
    const result = [];
    for (const a of setA) {
      for (const b of setBvals) {
        result.push({ a, b });
      }
    }
    return result;
  }, [setA, setBvals]);

  const formatSet = (arr) => {
    if (arr.length === 0) return '∅';
    return `{${arr.join(', ')}}`;
  };

  const handlePreset = (idx) => {
    setActivePreset(idx);
    setUsePreset(true);
    setInput(PRESETS[idx].values.join(', '));
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Set Explorer</h2>
        <p>
          Explore power sets, subsets, cardinality, and Cartesian products.
        </p>
      </div>

      <div className={styles.presets}>
        {PRESETS.map((p, i) => (
          <button
            key={i}
            className={`${styles.presetBtn} ${usePreset && i === activePreset ? styles.presetBtnActive : ''}`}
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
        <div className={styles.inputRow}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Set A:</span>
          <input
            className={styles.input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="a,b,c"
          />
        </div>
      )}

      <div className={styles.section}>
        <div className={styles.sectionTitle}>Roster Notation</div>
        <div className={styles.card}>
          <span className={styles.rosterNotation}>{formatSet(setA)}</span>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>Cardinality</div>
        <div className={styles.card}>
          <span className={styles.cardinality}>
            |A| = {cardinality}
          </span>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>
          Power Set P(A) — {powerSize} subset{powerSize !== 1 ? 's' : ''} (<KaTeXInline math={`2^{${cardinality}}`} /> = {powerSize})
        </div>
        <div className={styles.card}>
          <div className={styles.powerSet}>
            {powerSet.length === 0 ? (
              <span className={`${styles.subsetTag} ${styles.subsetEmpty}`}>∅</span>
            ) : (
              powerSet.map((subset, i) => (
                <span
                  key={i}
                  className={`${styles.subsetTag} ${subset.length === 0 ? styles.subsetEmpty : ''}`}
                >
                  {formatSet(subset)}
                </span>
              ))
            )}
          </div>
          <div className={styles.powerSetSize}>
            |P(A)| = 2<sup>{cardinality}</sup> = {powerSize}
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>Cartesian Product A × B</div>
        <div className={styles.inputRow}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Set B:</span>
          <input
            className={styles.input}
            value={setB}
            onChange={(e) => setSetB(e.target.value)}
            placeholder="a,b"
            style={{ maxWidth: 200 }}
          />
        </div>
        <div className={styles.card}>
          <div className={styles.rosterNotation}>
            A × B = {`{${cartesian.map(p => `(${p.a}, ${p.b})`).join(', ')}}`}
          </div>
          <div className={styles.cardinality} style={{ marginTop: 6 }}>
            |A × B| = |A| · |B| = {cardinality} · {setBvals.length} = {cardinality * setBvals.length}
          </div>
          {cartesian.length > 0 && cartesian.length <= 30 && (
            <table className={styles.cartesianTable}>
              <thead>
                <tr>
                  <th></th>
                  {setBvals.map((b) => (
                    <th key={b}>{b}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {setA.map((a) => (
                  <tr key={a}>
                    <th>{a}</th>
                    {setBvals.map((b) => (
                      <td key={b}>({a}, {b})</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
