# WTW 152 Interactive Explorer — Notes for the Architect

## Current Status
- Phase 0 (Homepage + blank pages): ✅ Complete
- Phase 1 (Math Lab with collapsible groups, math summaries, FULL explanations): ✅ Complete
- Phase 2-9: Pending

---

## Core Architecture

### Two Labs
| Lab | Content | Purpose |
|-----|---------|---------|
| **Math Lab** 📐 | Math theory side | Definitions, formulas, theorems, mathematical reasoning, Grade 12 readable explanations |
| **Coding Lab** 💻 | Python execution side | Writing code that implements/visualises the math |

### Math Lab Layout
- **Left sidebar**: Collapsible groups (7 groups). Click group header to expand/collapse.
- **Right main area**: Shows selected lecture's **math-side summary** (focused on definitions, formulas, mathematical theory)
- **Two buttons below summary**:
  - **📖 Explanation** → Navigates to `explanation.html?group=<group-id>` (full textbook-style chapter covering the entire group)
  - **▶️ Execute** → Navigates to `coding-lab.html?lecture=<lecture-id>` (pre-loaded with that lecture's Python exercise)

### Explanation Pages
- One page per group (5 groups total)
- Full textbook chapter format: numbered sections, worked examples, practice questions with solutions
- Written for Grade 12 readability — any Grade 12 learner should understand
- Aligned with The Mathematical Modelling Book (Anguelov & Harding, 2015) and 2026 Study Guide
- Growth factor = ratio method: g(y) = f(y)/y
- Logistic equation uses carrying capacity K: P_{n+1} = P_n + rP_n(1-P_n/K)
- Linearization conversion table included
- Annuities (Section 1.6) and Human Population (Section 1.4) included
- Total: ~45 theory sections, 13 worked examples (consolidated at end), 21 practice questions (in collapsible details)
- Theory-first approach: definitions, formulas, and brief intuition only — worked examples consolidated at the bottom of each group
- Assessment folder noted: C:\Users\USER\Documents\AA-study\WTW 152\Assessment Examples (worksheets 1-11, semester tests, hand-written test) — will inform Coding Lab content

---

## 5 Lecture Groups (Final)

| Group | Lectures | Explanation Page | Textbook Sections |
|-------|----------|-----------------|-------------------|
| Difference Equations | L11, L12 | `explanation.html?group=difference-equations` | 1.1.1, 1.1.2, 1.1.3, 1.1.4, 1.6 |
| Logistic & Modelling | L15, L16 | `explanation.html?group=logistic-modelling` | 1.2.1, 1.2.2, 1.2.3, 1.4 |
| Curve Fitting | L17, L18, L19, L20 | `explanation.html?group=curve-fitting` | Chapter 4 |
| Linear Programming | L21, L22, L23 | `explanation.html?group=linear-programming` | Chapter 7 |
| Systems of Diff Eqs | L24 | `explanation.html?group=systems-diff-eq` | 1.3.2 |

Note: Python Basics (L07-L10) and Plotting & Data (L13-L14) are Coding Lab only — not in Math Lab.

---

## Key Decisions Made

1. **Chart library**: Plotly.js (future phases)
2. **Page structure**: Separate HTML pages (not SPA)
3. **Color scheme**: Black (#000), white (#FFF), gold (#D4AF37)
4. **Coding exercises**: Start with fill-in-the-blank (Phase 4+), expand later
5. **Debugger**: Open WebUI — receives bug reports via pasteable messages
6. **Communication**: Consensus before any code is written
7. **Python Basics group**: Contains small math/logic notes (Pythagoras, Fibonacci, etc.) that test Python coding logic — not heavy theory
8. **Build order**: Structure first (done), then fill in real content (done — all explanations written)

## Current Active Phase

**Phase 1 (Complete)**: Math Lab built with:
- ✅ Collapsible sidebar groups (5 groups — Python Basics and Plotting removed)
- ✅ Math-focused lecture summaries with KaTeX formulas
- ✅ 📖 Explanation button → full textbook chapters (48 sections, 14 worked examples, 20 practice questions)
- ✅ ▶️ Execute button → placeholder coding-lab page (to be built in Phase 4+)
- ✅ All explanations aligned with textbook and study guide

## Known Issues
- None — Phase 1 is complete

## Next Phase
- Phase 4: Build Coding Lab with Python exercises that execute the math from the Math Lab
- Past papers and exercises will be provided for Coding Lab content planning

<!-- Last updated: Phase 1 restructure -->
