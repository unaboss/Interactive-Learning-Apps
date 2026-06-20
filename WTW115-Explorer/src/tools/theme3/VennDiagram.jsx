import { useState, useMemo } from 'react';
import { KaTeXInline } from '../../components/shared/KaTeX';
import styles from './VennDiagram.module.css';

const OPERATIONS_2 = [
  { key: 'none', label: 'None', desc: 'The universal set with subsets A and B' },
  { key: 'A∩B', label: 'A ∩ B', desc: 'Intersection of A and B' },
  { key: 'A∪B', label: 'A ∪ B', desc: 'Union of A and B' },
  { key: 'A−B', label: 'A − B', desc: 'Elements in A but not in B' },
  { key: 'B−A', label: 'B − A', desc: 'Elements in B but not in A' },
  { key: "A'", label: "A'", desc: 'Complement of A' },
  { key: "B'", label: "B'", desc: 'Complement of B' },
];

const OPERATIONS_3 = [
  { key: 'none', label: 'None', desc: 'The universal set with subsets A, B, C' },
  { key: 'A∩B∩C', label: 'A ∩ B ∩ C', desc: 'Triple intersection' },
  { key: 'A∪B∪C', label: 'A ∪ B ∪ C', desc: 'Triple union' },
  { key: "A∩B'", label: 'A ∩ B', desc: 'Intersection of A and B' },
  { key: 'A∩C', label: 'A ∩ C', desc: 'Intersection of A and C' },
  { key: 'B∩C', label: 'B ∩ C', desc: 'Intersection of B and C' },
  { key: "(A∩B)'", label: "(A ∩ B)'", desc: 'Complement of intersection' },
  { key: 'A∩(B∪C)', label: 'A ∩ (B ∪ C)', desc: 'A intersect B union C' },
  { key: '(A∪B)∩C', label: '(A ∪ B) ∩ C', desc: 'A union B intersect C' },
  { key: 'A−B', label: 'A − B', desc: 'A minus B' },
  { key: 'A−C', label: 'A − C', desc: 'A minus C' },
];

// SVG dimensions
const W = 520;
const H = 400;
const U_PAD = 30;

export default function VennDiagram() {
  const [numCircles, setNumCircles] = useState(2);
  const [operation, setOperation] = useState('none');

  const ops = numCircles === 2 ? OPERATIONS_2 : OPERATIONS_3;

  // Compute shade regions
  const shadeMap = useMemo(() => {
    const map = {};
    // Simple region shading based on operation
    if (numCircles === 2) {
      // 3 regions: A-only, B-only, A∩B
      map.A = false;
      map.B = false;
      map.AB = false;

      if (operation === 'A∩B') map.AB = true;
      else if (operation === 'A∪B') { map.A = true; map.B = true; map.AB = true; }
      else if (operation === 'A−B') map.A = true;
      else if (operation === 'B−A') map.B = true;
      else if (operation === "A'") { map.B = true; } // complement of A = everything except A = B-only + outside
      else if (operation === "B'") { map.A = true; }
    } else {
      // 7 regions for 3 circles: A, B, C, AB, AC, BC, ABC
      map.A = false; map.B = false; map.C = false;
      map.AB = false; map.AC = false; map.BC = false; map.ABC = false;

      if (operation === 'A∩B∩C') map.ABC = true;
      else if (operation === 'A∪B∪C') { map.A = true; map.B = true; map.C = true; map.AB = true; map.AC = true; map.BC = true; map.ABC = true; }
      else if (operation === 'A∩B') { map.AB = true; map.ABC = true; }
      else if (operation === 'A∩C') { map.AC = true; map.ABC = true; }
      else if (operation === 'B∩C') { map.BC = true; map.ABC = true; }
      else if (operation === "(A∩B)'") { map.A = true; map.B = true; map.C = true; map.AC = true; map.BC = true; }
      else if (operation === 'A∩(B∪C)') { map.AB = true; map.AC = true; map.ABC = true; }
      else if (operation === '(A∪B)∩C') { map.AC = true; map.BC = true; map.ABC = true; }
      else if (operation === 'A−B') { map.A = true; map.AC = true; }
      else if (operation === 'A−C') { map.A = true; map.AB = true; }
    }
    return map;
  }, [operation, numCircles]);

  const setBuilderText = useMemo(() => {
    if (operation === 'none') return '';
    const op = ops.find(o => o.key === operation);
    const latexMap = {
      'A∩B': 'A \\cap B',
      'A∪B': 'A \\cup B',
      'A−B': 'A - B',
      'B−A': 'B - A',
      "A'": "A'",
      "B'": "B'",
      'A∩B∩C': 'A \\cap B \\cap C',
      'A∪B∪C': 'A \\cup B \\cup C',
      "A∩B'": 'A \\cap B',
      'A∩C': 'A \\cap C',
      'B∩C': 'B \\cap C',
      "(A∩B)'": "(A \\cap B)'",
      'A∩(B∪C)': 'A \\cap (B \\cup C)',
      '(A∪B)∩C': '(A \\cup B) \\cap C',
    };
    const latex = latexMap[operation] || operation;
    return `\\{ x : x \\in ${latex} \\}`;
  }, [operation, ops]);

  const fillColor = 'var(--accent)';
  const fillOpacity = '0.25';
  const strokeColor = 'var(--accent)';

  // 2-circle layout
  const cxA2 = 180, cy2 = 200, r2 = 110;
  const cxB2 = 320;

  // 3-circle layout
  const cy3 = 200;
  const cxA3 = 210, cyA3 = 155, r3 = 95;
  const cxB3 = 290, cyB3 = 155;
  const cxC3 = 250, cyC3 = 240;

  const anyShade = Object.values(shadeMap).some(Boolean);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Venn Diagram Explorer</h2>
        <p>Select set operations to shade the corresponding regions.</p>
      </div>

      <div className={styles.modeRow}>
        <button
          className={`${styles.modeBtn} ${numCircles === 2 ? styles.modeBtnActive : ''}`}
          onClick={() => { setNumCircles(2); setOperation('none'); }}
        >
          2 Sets (A, B)
        </button>
        <button
          className={`${styles.modeBtn} ${numCircles === 3 ? styles.modeBtnActive : ''}`}
          onClick={() => { setNumCircles(3); setOperation('none'); }}
        >
          3 Sets (A, B, C)
        </button>
      </div>

      <div className={styles.operationButtons}>
        {ops.map((op) => (
          <button
            key={op.key}
            className={`${styles.opBtn} ${operation === op.key ? styles.opBtnActive : ''}`}
            onClick={() => setOperation(op.key)}
          >
            {op.label}
          </button>
        ))}
      </div>

      <div className={styles.svgWrap}>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H}>
          {/* Universe rectangle */}
          <rect
            x={U_PAD} y={U_PAD}
            width={W - 2 * U_PAD} height={H - 2 * U_PAD}
            fill="none"
            stroke="var(--border-light)"
            strokeWidth="2"
            rx="8"
          />
          <text x={U_PAD + 10} y={U_PAD + 20} fill="var(--text-muted)" fontSize="14" fontFamily="var(--font-sans)">U</text>

          {numCircles === 2 ? (
            <>
              {/* A circle */}
              <circle cx={cxA2} cy={cy2} r={r2} fill="none" stroke="var(--text-muted)" strokeWidth="2" />
              <text x={cxA2 - 70} y={cy2 - 90} fill="var(--text-secondary)" fontSize="18" fontWeight="600">A</text>
              {/* B circle */}
              <circle cx={cxB2} cy={cy2} r={r2} fill="none" stroke="var(--text-muted)" strokeWidth="2" />
              <text x={cxB2 + 55} y={cy2 - 90} fill="var(--text-secondary)" fontSize="18" fontWeight="600">B</text>

              {/* Shading */}
              {anyShade && (
                <>
                  {shadeMap.A && <clipPath id="clipA2"><circle cx={cxA2} cy={cy2} r={r2} /></clipPath>}
                  {shadeMap.B && <clipPath id="clipB2"><circle cx={cxB2} cy={cy2} r={r2} /></clipPath>}

                  {/* A-only: A minus B */}
                  {shadeMap.A && (
                    <g clipPath="url(#clipA2)">
                      <circle cx={cxA2} cy={cy2} r={r2} fill={fillColor} opacity={fillOpacity} />
                      {!shadeMap.AB && <circle cx={cxB2} cy={cy2} r={r2 + 1} fill="var(--bg-surface)" />}
                    </g>
                  )}
                  {/* AB intersect */}
                  {shadeMap.AB && (
                    <>
                      <clipPath id="clipAB2a"><circle cx={cxA2} cy={cy2} r={r2} /></clipPath>
                      <g clipPath="url(#clipAB2a)">
                        <circle cx={cxB2} cy={cy2} r={r2} fill={fillColor} opacity={fillOpacity} />
                      </g>
                    </>
                  )}
                  {/* B-only: B minus A */}
                  {shadeMap.B && (
                    <g clipPath="url(#clipB2)">
                      <circle cx={cxB2} cy={cy2} r={r2} fill={fillColor} opacity={fillOpacity} />
                      {!shadeMap.AB && <circle cx={cxA2} cy={cy2} r={r2 + 1} fill="var(--bg-surface)" />}
                    </g>
                  )}
                </>
              )}
              {/* Outline on top */}
              <circle cx={cxA2} cy={cy2} r={r2} fill="none" stroke={anyShade ? strokeColor : 'var(--text-muted)'} strokeWidth="2" />
              <circle cx={cxB2} cy={cy2} r={r2} fill="none" stroke={anyShade ? strokeColor : 'var(--text-muted)'} strokeWidth="2" />
            </>
          ) : (
            <>
              <circle cx={cxA3} cy={cyA3} r={r3} fill="none" stroke="var(--text-muted)" strokeWidth="2" />
              <text x={cxA3 - 75} y={cyA3 - 65} fill="var(--text-secondary)" fontSize="16" fontWeight="600">A</text>
              <circle cx={cxB3} cy={cyB3} r={r3} fill="none" stroke="var(--text-muted)" strokeWidth="2" />
              <text x={cxB3 + 55} y={cyB3 - 65} fill="var(--text-secondary)" fontSize="16" fontWeight="600">B</text>
              <circle cx={cxC3} cy={cyC3} r={r3} fill="none" stroke="var(--text-muted)" strokeWidth="2" />
              <text x={cxC3 + 55} y={cyC3 + 15} fill="var(--text-secondary)" fontSize="16" fontWeight="600">C</text>

              {anyShade && (
                <>
                  {/* Use circle clipping for shading */}
                  <clipPath id="cA3"><circle cx={cxA3} cy={cyA3} r={r3} /></clipPath>
                  <clipPath id="cB3"><circle cx={cxB3} cy={cyB3} r={r3} /></clipPath>
                  <clipPath id="cC3"><circle cx={cxC3} cy={cyC3} r={r3} /></clipPath>

                  {/* ABC */}
                  {shadeMap.ABC && (
                    <>
                      <clipPath id="cAB3"><circle cx={cxA3} cy={cyA3} r={r3} /></clipPath>
                      <clipPath id="cABC3">
                        <g clipPath="url(#cAB3)"><circle cx={cxB3} cy={cyB3} r={r3} /></g>
                      </clipPath>
                      <g clipPath="url(#cABC3)">
                        <circle cx={cxC3} cy={cyC3} r={r3} fill={fillColor} opacity={fillOpacity} />
                      </g>
                    </>
                  )}

                  {/* AB only */}
                  {shadeMap.AB && (
                    <g clipPath="url(#cA3)">
                      <circle cx={cxB3} cy={cyB3} r={r3} fill={fillColor} opacity={fillOpacity} />
                    </g>
                  )}
                  {/* AC only */}
                  {shadeMap.AC && (
                    <g clipPath="url(#cA3)">
                      <circle cx={cxC3} cy={cyC3} r={r3} fill={fillColor} opacity={fillOpacity} />
                    </g>
                  )}
                  {/* BC only */}
                  {shadeMap.BC && (
                    <g clipPath="url(#cB3)">
                      <circle cx={cxC3} cy={cyC3} r={r3} fill={fillColor} opacity={fillOpacity} />
                    </g>
                  )}

                  {/* A-only: A minus B minus C */}
                  {shadeMap.A && (
                    <g clipPath="url(#cA3)">
                      <circle cx={cxA3} cy={cyA3} r={r3} fill={fillColor} opacity={fillOpacity} />
                      <circle cx={cxB3} cy={cyB3} r={r3 + 1} fill="var(--bg-surface)" />
                      <circle cx={cxC3} cy={cyC3} r={r3 + 1} fill="var(--bg-surface)" />
                    </g>
                  )}

                  {/* B-only */}
                  {shadeMap.B && (
                    <g clipPath="url(#cB3)">
                      <circle cx={cxB3} cy={cyB3} r={r3} fill={fillColor} opacity={fillOpacity} />
                      <circle cx={cxA3} cy={cyA3} r={r3 + 1} fill="var(--bg-surface)" />
                      <circle cx={cxC3} cy={cyC3} r={r3 + 1} fill="var(--bg-surface)" />
                    </g>
                  )}

                  {/* C-only */}
                  {shadeMap.C && (
                    <g clipPath="url(#cC3)">
                      <circle cx={cxC3} cy={cyC3} r={r3} fill={fillColor} opacity={fillOpacity} />
                      <circle cx={cxA3} cy={cyA3} r={r3 + 1} fill="var(--bg-surface)" />
                      <circle cx={cxB3} cy={cyB3} r={r3 + 1} fill="var(--bg-surface)" />
                    </g>
                  )}
                </>
              )}
              {/* Outlines on top */}
              <circle cx={cxA3} cy={cyA3} r={r3} fill="none" stroke={anyShade ? strokeColor : 'var(--text-muted)'} strokeWidth="2" />
              <circle cx={cxB3} cy={cyB3} r={r3} fill="none" stroke={anyShade ? strokeColor : 'var(--text-muted)'} strokeWidth="2" />
              <circle cx={cxC3} cy={cyC3} r={r3} fill="none" stroke={anyShade ? strokeColor : 'var(--text-muted)'} strokeWidth="2" />
            </>
          )}
        </svg>
      </div>

      {operation !== 'none' && (
        <div className={styles.description}>
          <strong>{ops.find((o) => o.key === operation)?.desc}:</strong>
          <span className={styles.setBuilder} style={{ marginLeft: 8 }}>
            <KaTeXInline math={setBuilderText} />
          </span>
        </div>
      )}
    </div>
  );
}
