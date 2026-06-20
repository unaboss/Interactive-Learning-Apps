import { useParams, Link, Navigate } from 'react-router-dom';
import { Suspense, lazy, useState, useEffect, useMemo, useRef, memo } from 'react';
import { KaTeXBlock, KaTeXInline } from './shared/KaTeX';
import { useProgress } from '../contexts/ProgressContext';
import styles from './TopicView.module.css';

const dataCache = new Map();

function preloadTool(topicId) {
  const map = {
    '1.1': () => import('../tools/theme1/TruthTable'),
    '1.2': () => import('../tools/theme1/EquivalenceChecker'),
    '1.3': () => import('../tools/theme1/StatementTranslator'),
    '1.4': () => import('../tools/theme1/BiconditionalExplorer'),
    '1.5': () => import('../tools/theme1/ArgumentAnalyzer'),
    '1.6': () => import('../tools/theme1/PredicateExplorer'),
    '2.1': () => import('../tools/theme2/ProofStrategy'),
    '2.2': () => import('../tools/theme2/SummationVisualizer'),
    '2.3': () => import('../tools/theme2/InductionWalkthrough'),
    '3.1': () => import('../tools/theme3/VennDiagram'),
    '3.2': () => import('../tools/theme3/SetExplorer'),
    '3.3': () => import('../tools/theme3/ProofBuilder'),
    '3.4': () => import('../tools/theme3/WOPExplainer'),
    '4.1': () => import('../tools/theme4/SampleSpace'),
    '4.2': () => import('../tools/theme4/PermutationCalc'),
    '4.3': () => import('../tools/theme4/CountingSolver'),
    '4.4': () => import('../tools/theme4/CombinationExplorer'),
    '4.5': () => import('../tools/theme4/BinomialExpander'),
  };
  const loader = map[topicId];
  if (loader) loader();
}

function loadTopicData(themeId, topicId) {
  const key = `theme${themeId}/topic-${topicId}`;
  if (!dataCache.has(key)) {
    dataCache.set(key, import(`../data/theme${themeId}/topic-${topicId}.json`));
  }
  return dataCache.get(key);
}

const TOOL_MAP = {
  '1.1': lazy(() => import('../tools/theme1/TruthTable')),
  '1.2': lazy(() => import('../tools/theme1/EquivalenceChecker')),
  '1.3': lazy(() => import('../tools/theme1/StatementTranslator')),
  '1.4': lazy(() => import('../tools/theme1/BiconditionalExplorer')),
  '1.5': lazy(() => import('../tools/theme1/ArgumentAnalyzer')),
  '1.6': lazy(() => import('../tools/theme1/PredicateExplorer')),
  '2.1': lazy(() => import('../tools/theme2/ProofStrategy')),
  '2.2': lazy(() => import('../tools/theme2/SummationVisualizer')),
  '2.3': lazy(() => import('../tools/theme2/InductionWalkthrough')),
  '3.1': lazy(() => import('../tools/theme3/VennDiagram')),
  '3.2': lazy(() => import('../tools/theme3/SetExplorer')),
  '3.3': lazy(() => import('../tools/theme3/ProofBuilder')),
  '3.4': lazy(() => import('../tools/theme3/WOPExplainer')),
  '4.1': lazy(() => import('../tools/theme4/SampleSpace')),
  '4.2': lazy(() => import('../tools/theme4/PermutationCalc')),
  '4.3': lazy(() => import('../tools/theme4/CountingSolver')),
  '4.4': lazy(() => import('../tools/theme4/CombinationExplorer')),
  '4.5': lazy(() => import('../tools/theme4/BinomialExpander')),
};

const MathText = memo(function MathText({ text }) {
  const parts = useMemo(() => text.split(/(\$\$[\s\S]*?\$\$|\$[^$]*?\$)/g), [text]);
  return parts.map((part, i) => {
    if (part.startsWith('$$') && part.endsWith('$$')) {
      return <KaTeXBlock key={i} math={part.slice(2, -2)} />;
    }
    if (part.startsWith('$') && part.endsWith('$')) {
      return <KaTeXInline key={i} math={part.slice(1, -1)} />;
    }
    return <span key={i}>{part}</span>;
  });
});

function RenderedContent({ content }) {
  if (typeof content === 'string') {
    return <MathText text={content} />;
  }
  if (Array.isArray(content)) {
    return content.map((item, i) => {
      if (typeof item === 'string') return <RenderedContent key={i} content={item} />;
      if (item.type === 'list') {
        return (
          <ul key={i} className={styles.list}>
            {item.items.map((li, j) => <li key={j}><RenderedContent content={li} /></li>)}
          </ul>
        );
      }
      if (item.type === 'table') {
        return <div key={i} className={styles.tableWrap}><MemoTable item={item} /></div>;
      }
      return null;
    });
  }
  return null;
}

const MemoTable = memo(function MemoTable({ item }) {
  return (
    <table className={styles.table}>
      {item.head && (
        <thead><tr>{item.head.map((h, i) => <th key={i}><RenderedContent content={h} /></th>)}</tr></thead>
      )}
      <tbody>
        {item.rows.map((row, i) => (
          <tr key={i}>{row.map((cell, j) => <td key={j}><RenderedContent content={cell} /></td>)}</tr>
        ))}
      </tbody>
    </table>
  );
});

const MemoSection = memo(function MemoSection({ section }) {
  return (
    <section className={styles.section}>
      {section.heading && <h2 className={styles.sectionHeading}>{section.heading}</h2>}
      <div className={styles.sectionContent}><RenderedContent content={section.content} /></div>
      {section.examples && (
        <div className={styles.examples}>
          <h4 className={styles.examplesHeading}>Examples</h4>
          {section.examples.map((ex, j) => (
            <div key={j} className={styles.example}><RenderedContent content={ex} /></div>
          ))}
        </div>
      )}
    </section>
  );
});

const QuestionSet = memo(function QuestionSet({ questions }) {
  const [revealed, setRevealed] = useState({});

  return (
    <div className={styles.qlist}>
      {questions.map((q, i) => (
        <div key={i} className={styles.qitem}>
          <div className={styles.qprompt}>
            <span className={styles.qnum}>{i + 1}.</span>
            <span><RenderedContent content={q.prompt} /></span>
          </div>
          {q.type === 'mcq' && q.options && (
            <div className={styles.qoptions}>
              {q.options.map((opt, j) => (
                <button
                  key={j}
                  className={`${styles.qopt} ${revealed[i] !== undefined ? (j === q.correct ? styles.correct : (revealed[i] === j ? styles.wrong : '')) : ''}`}
                  onClick={() => setRevealed(r => ({ ...r, [i]: j }))}
                  disabled={revealed[i] !== undefined}
                >
                  <span className={styles.qoptLetter}>{String.fromCharCode(65 + j)}</span>
                  <RenderedContent content={opt} />
                </button>
              ))}
            </div>
          )}
          {revealed[i] !== undefined && q.solution && (
            <div className={styles.qsolution}>
              <strong>Solution:</strong> <RenderedContent content={q.solution} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
});

export default function TopicView() {
  const { themeId, topicId } = useParams();
  const tid = parseInt(themeId);
  const [data, setData] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const { markTopic, getTopicStatus } = useProgress();
  const status = getTopicStatus(tid, topicId);
  const loadedRef = useRef(false);

  useEffect(() => {
    loadedRef.current = false;
    setData(null);
    setNotFound(false);

    preloadTool(topicId);

    loadTopicData(tid, topicId)
      .then(m => {
        if (!loadedRef.current) {
          setData(m.default || null);
        }
      })
      .catch(() => {
        if (!loadedRef.current) setNotFound(true);
      });
    return () => { loadedRef.current = true; };
  }, [tid, topicId]);

  if (notFound) return <Navigate to={`/theme/${themeId}`} replace />;
  if (data === null) return <div className={styles.loading}>Loading...</div>;

  const Tool = TOOL_MAP[topicId];

  return (
    <div className={styles.page}>
      <Link to={`/theme/${themeId}`} className={styles.back}>
        ← Back to Theme {themeId}
      </Link>
      <div className={styles.header}>
        <h1 className={styles.title}>{data.title}</h1>
        <div className={styles.statusBtns}>
          <button
            className={`${styles.statusBtn} ${status === 'known' ? styles.known : ''}`}
            onClick={() => markTopic(tid, topicId, 'known')}
          >✓ Got it</button>
          <button
            className={`${styles.statusBtn} ${status === 'review' ? styles.review : ''}`}
            onClick={() => markTopic(tid, topicId, 'review')}
          >↻ Review</button>
        </div>
      </div>

      {data.explanation?.sections?.map((section, i) => (
        <MemoSection key={i} section={section} />
      ))}

      {Tool && (
        <section className={styles.toolSection}>
          <h2 className={styles.toolHeading}>
            <span className={styles.toolIcon}>&lt;/&gt;</span>
            Interactive Tool
          </h2>
          <div className={styles.toolWrap}>
            <Suspense fallback={<div className={styles.loading}>Loading tool...</div>}>
              <Tool />
            </Suspense>
          </div>
        </section>
      )}

      {data.questions && data.questions.length > 0 && (
        <section className={styles.questionsSection}>
          <h2 className={styles.questionsHeading}>Practice Questions</h2>
          <QuestionSet key={topicId} questions={data.questions} />
        </section>
      )}
    </div>
  );
}
