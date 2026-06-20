import { useState, useMemo } from 'react';
import { KaTeXInline } from '../../components/shared/KaTeX';
import styles from './SampleSpace.module.css';

const EXPERIMENTS = [
  {
    id: 'die1',
    label: 'Roll 1 Die',
    sampleSpace: () => {
      const ss = [];
      for (let i = 1; i <= 6; i++) ss.push({ label: String(i), value: i });
      return { outcomes: ss, total: 6 };
    },
    events: [
      { name: 'Even number', test: (v) => v.value % 2 === 0 },
      { name: 'Number > 4', test: (v) => v.value > 4 },
      { name: 'Prime number', test: (v) => [2, 3, 5].includes(v.value) },
    ],
  },
  {
    id: 'dice2',
    label: 'Roll 2 Dice',
    sampleSpace: () => {
      const outcomes = [];
      for (let d1 = 1; d1 <= 6; d1++)
        for (let d2 = 1; d2 <= 6; d2++)
          outcomes.push({ label: `(${d1},${d2})`, value: { d1, d2, sum: d1 + d2 } });
      return { outcomes, total: 36 };
    },
    events: [
      { name: 'Sum = 7', test: (v) => v.value.sum === 7 },
      { name: 'Doubles', test: (v) => v.value.d1 === v.value.d2 },
      { name: 'Sum ≥ 10', test: (v) => v.value.sum >= 10 },
    ],
  },
  {
    id: 'coins2',
    label: 'Flip 2 Coins',
    sampleSpace: () => ({
      outcomes: [
        { label: 'HH', value: 'HH' },
        { label: 'HT', value: 'HT' },
        { label: 'TH', value: 'TH' },
        { label: 'TT', value: 'TT' },
      ],
      total: 4,
    }),
    events: [
      { name: 'At least one head', test: (v) => v.value.includes('H') },
      { name: 'Exactly one tail', test: (v) => (v.value.match(/T/g) || []).length === 1 },
      { name: 'No tails', test: (v) => v.value === 'HH' },
    ],
  },
  {
    id: 'coins3',
    label: 'Flip 3 Coins',
    sampleSpace: () => {
      const outcomes = [];
      for (let mask = 0; mask < 8; mask++) {
        const s = ((mask & 4) ? 'H' : 'T') + ((mask & 2) ? 'H' : 'T') + ((mask & 1) ? 'H' : 'T');
        outcomes.push({ label: s, value: s });
      }
      return { outcomes, total: 8 };
    },
    events: [
      { name: 'All heads', test: (v) => v.value === 'HHH' },
      { name: 'Exactly 2 heads', test: (v) => (v.value.match(/H/g) || []).length === 2 },
      { name: 'At most 1 head', test: (v) => (v.value.match(/H/g) || []).length <= 1 },
    ],
  },
  {
    id: 'card1',
    label: 'Draw 1 Card',
    sampleSpace: () => {
      const suits = ['♥', '♦', '♣', '♠'];
      const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
      const outcomes = [];
      for (const s of suits)
        for (const r of ranks)
          outcomes.push({ label: `${r}${s}`, value: { rank: r, suit: s } });
      return { outcomes, total: 52 };
    },
    events: [
      { name: 'Heart', test: (v) => v.value.suit === '♥' },
      { name: 'Face card', test: (v) => ['J', 'Q', 'K'].includes(v.value.rank) },
      { name: 'Ace', test: (v) => v.value.rank === 'A' },
    ],
  },
];

export default function SampleSpace() {
  const [expIdx, setExpIdx] = useState(0);
  const [activeEvents, setActiveEvents] = useState([]);

  const experiment = EXPERIMENTS[expIdx];
  const { outcomes, total } = useMemo(() => experiment.sampleSpace(), [experiment]);

  const toggleEvent = (ei) => {
    setActiveEvents((prev) =>
      prev.includes(ei) ? prev.filter((e) => e !== ei) : [...prev, ei]
    );
  };

  const eventResults = useMemo(() => {
    return activeEvents.map((ei) => {
      const event = experiment.events[ei];
      const matching = outcomes.filter(event.test);
      const prob = total > 0 ? matching.length / total : 0;
      return { event, matching, count: matching.length, prob };
    });
  }, [activeEvents, outcomes, total, experiment]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Sample Space Explorer</h2>
        <p>Explore sample spaces, define events, and compute probabilities.</p>
      </div>

      <div className={styles.experimentSelect}>
        {EXPERIMENTS.map((ex, i) => (
          <button
            key={ex.id}
            className={`${styles.expBtn} ${i === expIdx ? styles.expBtnActive : ''}`}
            onClick={() => { setExpIdx(i); setActiveEvents([]); }}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div className={styles.eventSection}>
        {experiment.events.map((ev, ei) => {
          const isActive = activeEvents.includes(ei);
          const count = outcomes.filter(ev.test).length;
          const prob = total > 0 ? count / total : 0;
          return (
            <div key={ei} className={styles.eventCard}>
              <div className={styles.eventHeader}>
                <span className={styles.eventName}>
                  <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={() => toggleEvent(ei)}
                      style={{ accentColor: 'var(--accent)' }}
                    />
                    Event: {ev.name}
                  </label>
                </span>
                {isActive && (
                  <span className={styles.eventProb}>
                    P(E) = {count}/{total}
                    <span className={styles.eventFrac} style={{ marginLeft: 6 }}>
                      ≈ {prob.toFixed(3)}
                    </span>
                  </span>
                )}
              </div>
              {isActive && (
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  |E| = {count} outcomes
                  {count > 0 && count <= 20 && (
                    <span> — {outcomes.filter(ev.test).map(o => o.label).join(', ')}</span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className={styles.sectionHeader}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          Sample Space S — |S| = {total}
        </span>
      </div>

      {experiment.id === 'dice2' ? (
        <div className={styles.diceGrid}>
          {outcomes.map((o, i) => {
            const highlighted = activeEvents.some((ei) => experiment.events[ei].test(o));
            return (
              <div
                key={i}
                className={`${styles.diceCell} ${highlighted ? styles.diceCellActive : ''}`}
              >
                {o.label}
              </div>
            );
          })}
        </div>
      ) : (
        <div className={experiment.id === 'card1' ? styles.cardDisplay : styles.sampleSpace}>
          {outcomes.map((o, i) => {
            const highlighted = activeEvents.some((ei) => experiment.events[ei].test(o));
            return (
              <span
                key={i}
                className={`${experiment.id === 'card1' ? styles.cardOutcome : styles.outcome} ${highlighted ? (experiment.id === 'card1' ? styles.cardOutcomeActive : styles.outcomeHighlight) : ''}`}
              >
                {o.label}
              </span>
            );
          })}
        </div>
      )}

      {activeEvents.length > 0 && (
        <div className={styles.compProb}>
          <strong>Complement:</strong>{' '}
          {activeEvents.map((ei) => {
            const ev = experiment.events[ei];
            const count = outcomes.filter(ev.test).length;
            const compCount = total - count;
            return (
              <span key={ei} style={{ marginRight: 16 }}>
                P(not "{ev.name}") = {compCount}/{total} ≈ {(compCount / total).toFixed(3)}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}
