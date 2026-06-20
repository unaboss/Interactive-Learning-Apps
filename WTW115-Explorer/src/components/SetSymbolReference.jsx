import { KaTeXInline } from './shared/KaTeX';
import styles from './SetSymbolReference.module.css';

const SYMBOLS = [
  {
    symbol: 'x \\in A',
    name: 'Element of',
    meaning: "'$x$ is an element of $A$' — $x$ belongs to the set $A$.",
    example: '$2 \\in \\{1, 2, 3\\}$ is true.',
  },
  {
    symbol: 'x \\notin A',
    name: 'Not an element of',
    meaning: "'$x$ is NOT an element of $A$' — $x$ does not belong to $A$.",
    example: '$4 \\notin \\{1, 2, 3\\}$ is true.',
  },
  {
    symbol: 'A \\subseteq B',
    name: 'Subset',
    meaning: "'$A$ is a subset of $B$' — every element of $A$ is also in $B$. $A$ may equal $B$.",
    example: '$\\{1,2\\} \\subseteq \\{1,2,3\\}$ is true. $\\{1,2\\} \\subseteq \\{1,2\\}$ is also true.',
  },
  {
    symbol: 'A \\subset B',
    name: 'Proper subset',
    meaning: "'$A$ is a proper subset of $B$' — $A \\subseteq B$ but $A \\neq B$. $B$ has at least one element not in $A$.",
    example: '$\\{1,2\\} \\subset \\{1,2,3\\}$ is true. $\\{1,2\\} \\subset \\{1,2\\}$ is false.',
  },
  {
    symbol: 'A \\not\\subseteq B',
    name: 'Not a subset',
    meaning: '$A$ is NOT a subset of $B$ — there is at least one element of $A$ not in $B$.',
    example: '$\\{1,4\\} \\not\\subseteq \\{1,2,3\\}$ because $4 \\notin \\{1,2,3\\}$.',
  },
  {
    symbol: 'A \\cup B',
    name: 'Union',
    meaning: "'$A$ union $B$' — the set of all elements in $A$ OR $B$ (or both).",
    example: '$\\{1,2\\} \\cup \\{2,3\\} = \\{1,2,3\\}$',
  },
  {
    symbol: 'A \\cap B',
    name: 'Intersection',
    meaning: "'$A$ intersect $B$' — the set of elements in BOTH $A$ AND $B$.",
    example: '$\\{1,2\\} \\cap \\{2,3\\} = \\{2\\}$',
  },
  {
    symbol: 'A - B \\text{ or } A \\setminus B',
    name: 'Set difference',
    meaning: "'$A$ minus $B$' — elements in $A$ but NOT in $B$.",
    example: '$\\{1,2,3\\} - \\{2,3,4\\} = \\{1\\}$',
  },
  {
    symbol: "A' \\text{ or } A^c",
    name: 'Complement',
    meaning: "'The complement of $A$' — all elements (in the universal set $U$) that are NOT in $A$.",
    example: "If $U = \\{1,2,3,4\\}$ and $A = \\{1,2\\}$, then $A' = \\{3,4\\}$.",
  },
  {
    symbol: '\\emptyset \\text{ or } \\{\\}',
    name: 'Empty set',
    meaning: 'The unique set containing no elements. $|\\emptyset| = 0$.',
    example: '$\\{1,2\\} \\cap \\{3,4\\} = \\emptyset$',
  },
  {
    symbol: '|A|',
    name: 'Cardinality',
    meaning: "'The cardinality of $A$' — the number of elements in $A$ (for finite sets).",
    example: "$|\\{a, b, c, d\\}| = 4$",
  },
  {
    symbol: 'P(A) \\text{ or } 2^A',
    name: 'Power set',
    meaning: "'The power set of $A$' — the set of ALL subsets of $A$, including $\\emptyset$ and $A$ itself.",
    example: "$P(\\{1,2\\}) = \\{\\emptyset, \\{1\\}, \\{2\\}, \\{1,2\\}\\}$. $|P(A)| = 2^{|A|}$.",
  },
  {
    symbol: 'A \\times B',
    name: 'Cartesian product',
    meaning: "'$A$ cross $B$' — the set of all ordered pairs $(a, b)$ where $a \\in A$ and $b \\in B$.",
    example: "$\\{1,2\\} \\times \\{a,b\\} = \\{(1,a), (1,b), (2,a), (2,b)\\}$",
  },
  {
    symbol: '\\bigcup_{i=1}^{n} A_i',
    name: 'Big union',
    meaning: 'The union of all sets $A_1, A_2, \\ldots, A_n$. An element belongs if it is in at least one $A_i$.',
    example: '$\\bigcup_{i=1}^{3} \\{i, i+1\\} = \\{1,2,3,4\\}$',
  },
  {
    symbol: '\\bigcap_{i=1}^{n} A_i',
    name: 'Big intersection',
    meaning: 'The intersection of all sets $A_1, A_2, \\ldots, A_n$. An element belongs only if it is in EVERY $A_i$.',
    example: '$\\bigcap_{i=1}^{3} \\{1,2,\\ldots,i\\} = \\{1\\}$',
  },
  {
    symbol: '\\{x \\mid P(x)\\}',
    name: 'Set-builder notation',
    meaning: "'The set of all $x$ such that $P(x)$ is true' — describes a set by a condition.",
    example: "$\\{x \\in \\mathbb{Z} \\mid x^2 < 10\\} = \\{-3,-2,-1,0,1,2,3\\}$",
  },
  {
    symbol: '\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}',
    name: 'Standard number sets',
    meaning: "$\\mathbb{N}$ = natural numbers ($\\{1,2,3,\\ldots\\}$). $\\mathbb{Z}$ = integers. $\\mathbb{Q}$ = rationals (fractions). $\\mathbb{R}$ = real numbers. $\\mathbb{C}$ = complex numbers.",
    example: "$2 \\in \\mathbb{N}$, $-3 \\in \\mathbb{Z}$, $\\frac{1}{2} \\in \\mathbb{Q}$, $\\sqrt{2} \\in \\mathbb{R}$",
  },
];

export default function SetSymbolReference() {
  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Set Theory Symbol Reference</h2>
      <p className={styles.desc}>
        Quick reference for all the symbols and notation used in set theory. Click any row to see examples.
      </p>
      <div className={styles.table}>
        {SYMBOLS.map((s, i) => (
          <details key={i} className={styles.row}>
            <summary className={styles.summary}>
              <span className={styles.symbol}><KaTeXInline math={s.symbol} /></span>
              <span className={styles.name}>{s.name}</span>
            </summary>
            <div className={styles.detail}>
              <p className={styles.meaning}>{s.meaning}</p>
              <p className={styles.example}><KaTeXInline math={s.example} /></p>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
