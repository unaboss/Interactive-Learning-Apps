/**
 * explanation.js — Group Explanation Page Controller
 *
 * Loads and displays a textbook-style explanation for a lecture group.
 * Theory-first: definitions, formulas, and brief intuition only.
 * Worked examples and practice questions consolidated at the end.
 *
 * Aligned with The Mathematical Modelling Book (Anguelov & Harding, 2015).
 *
 * Five groups:
 *   difference-equations   — L11, L12  (Sections 1.1.1–1.1.4, 1.6)
 *   logistic-modelling     — L15, L16  (Sections 1.2.1–1.2.3, 1.4)
 *   curve-fitting          — L17–L20  (Chapter 4)
 *   linear-programming     — L21–L23  (Chapter 7)
 *   systems-diff-eq        — L24      (Section 1.3.2)
 */

(function () {
  'use strict';

  const explanationContent = document.getElementById('explanationContent');
  const explanationSubtitle = document.getElementById('explanationSubtitle');

  // ==================== Group Explanation Data ====================
  const GROUP_EXPLANATIONS = {
    /* ================================================================
       GROUP 1: DIFFERENCE EQUATIONS
       ================================================================ */
    'difference-equations': {
      title: 'Difference Equations',
      sections: [
        {
          heading: '1. What Is a Difference Equation?',
          content:
            '<p>A <strong>difference equation</strong> (also called a recurrence relation) describes how a quantity changes from one time step to the next. If $y_n$ is the value at step $n$, then $y_{n+1}$ is expressed in terms of $y_n$ (and possibly earlier terms).</p>' +
            '<p><strong>Notation:</strong> $y_n$ means "the value of $y$ at step $n$" — not $y$ raised to the power $n$. $y_0$ is the starting value, $y_1$ after one step, $y_2$ after two steps, and so on.</p>' +
            '<p><strong>Examples of real-world applications:</strong> savings accounts (interest adds to balance), population growth (births/deaths change population), loans (interest grows debt, payments reduce it), radioactive decay (a fixed fraction decays each period).</p>'
        },
        {
          heading: '2. The General Linear Form',
          content:
            '<p>The most important type in this module is the <strong>linear first-order difference equation</strong>:</p>' +
            '<p>$$y_{n+1} = a \\cdot y_n + b$$</p>' +
            '<table class="param-table">' +
            '<tr><th>Symbol</th><th>Meaning</th></tr>' +
            '<tr><td>$y_n$</td><td>Value at step $n$</td></tr>' +
            '<tr><td>$y_0$</td><td><strong>Initial value</strong> (given)</td></tr>' +
            '<tr><td>$a$</td><td><strong>Multiplier</strong> — how much of the previous value carries forward</td></tr>' +
            '<tr><td>$b$</td><td><strong>Constant</strong> — fixed amount added (or subtracted) each step</td></tr>' +
            '</table>' +
            '<p><strong>"Linear"</strong> because $ay_n + b$ is a linear expression in $y_n$. <strong>"First-order"</strong> because $y_{n+1}$ depends only on the immediately previous term $y_n$.</p>'
        },
        {
          heading: '3. Solving by Iteration',
          content:
            '<p><strong>Iteration</strong> means applying the rule step by step: plug in $y_0$ to get $y_1$, plug in $y_1$ to get $y_2$, and so on. This is easy for the first few terms but impractical for large $n$. For large $n$, we use the general solution formula.</p>'
        },
        {
          heading: '4. The General Solution Formula',
          content:
            '<p>For $y_{n+1} = ay_n + b$ with $a \\neq 1$, the <strong>closed-form formula</strong> that gives $y_n$ directly (without iterating) is:</p>' +
            '<p>$$y_n = a^n \\cdot y_0 + b \\cdot \\frac{1 - a^n}{1 - a}$$</p>' +
            '<p><strong>Derivation outline:</strong> Unroll the recurrence: $y_1 = ay_0 + b$, $y_2 = a^2y_0 + ab + b$, $y_3 = a^3y_0 + a^2b + ab + b$. The pattern is $y_n = a^n y_0 + b(1 + a + a^2 + \\cdots + a^{n-1})$. The bracketed sum is a geometric series, which equals $\\frac{1-a^n}{1-a}$ when $a \\neq 1$.</p>' +
            '<p><strong>When $a = 1$:</strong> The formula above involves division by zero and cannot be used. See the arithmetic case below.</p>'
        },
        {
          heading: '5. Special Cases',
          content:
            '<p><strong>Arithmetic Progression ($a = 1$):</strong> The equation is $y_{n+1} = y_n + b$. Each step adds exactly $b$, so after $n$ steps:</p>' +
            '<p>$$y_n = y_0 + n \\cdot b$$</p>' +
            '<p>The graph is a straight line. There is <strong>no equilibrium</strong> (unless $b = 0$, in which case every value is an equilibrium).</p>' +
            '<hr>' +
            '<p><strong>Geometric Progression ($b = 0$):</strong> The equation is $y_{n+1} = a \\cdot y_n$. Each step multiplies by $a$, so after $n$ steps:</p>' +
            '<p>$$y_n = a^n \\cdot y_0$$</p>' +
            '<p>If $|a| > 1$: exponential growth. If $|a| < 1$: exponential decay toward zero. If $a < 0$: alternating signs.</p>'
        },
        {
          heading: '6. Equilibrium',
          content:
            '<p>An <strong>equilibrium</strong> $y^*$ is a value where the system stays constant: if $y_n = y^*$, then $y_{n+1} = y^*$ as well.</p>' +
            '<p>Set $y_{n+1} = y_n = y^*$ in $y_{n+1} = ay_n + b$:</p>' +
            '<p>$$y^* = a \\cdot y^* + b \\quad\\Rightarrow\\quad y^* - a y^* = b \\quad\\Rightarrow\\quad y^* = \\frac{b}{1 - a} \\quad (a \\neq 1)$$</p>' +
            '<p>The equilibrium is the "balance point" where the two effects — multiplying by $a$ and adding $b$ — exactly cancel. When $a = 1$, there is no equilibrium (the system keeps changing forever).</p>'
        },
        {
          heading: '7. Stability &amp; the Growth Factor',
          content:
            '<p><strong>Growth factor:</strong> For a difference equation $y_{n+1} = f(y_n)$, the growth factor is $g(y) = \\dfrac{f(y)}{y}$ — the ratio of the next value to the current value. For the linear equation $f(y) = ay + b$, we have $g(y) = a + \\frac{b}{y}$.</p>' +
            '<p>At equilibrium, $g(y^*) = 1$ (no growth). For stability, the key insight is that <strong>the behaviour is governed entirely by $a$</strong>:</p>' +
            '<table class="stability-table">' +
            '<tr><th>Condition</th><th>Behaviour</th><th>Equilibrium</th></tr>' +
            '<tr><td>$|a| < 1$</td><td>Converges to $y^*$ from any starting point</td><td><span class="stable">Stable (attracting)</span></td></tr>' +
            '<tr><td>$|a| > 1$</td><td>Diverges away from $y^*$</td><td><span class="unstable">Unstable (repelling)</span></td></tr>' +
            '<tr><td>$|a| = 1, a \\neq 1 \\text{ (not in this module)}$</td><td>Neither converges nor diverges</td><td>Neutrally stable</td></tr>' +
            '<tr><td>$a > 0$</td><td>Monotonic approach (steady, no overshoot)</td><td>—</td></tr>' +
            '<tr><td>$a < 0$</td><td>Oscillating approach (alternates above/below)</td><td>—</td></tr>' +
            '</table>' +
            '<p><strong>Why:</strong> From the general solution, $y_n = a^n y_0 + b\\frac{1-a^n}{1-a}$. As $n \\to \\infty$, if $|a| < 1$, then $a^n \\to 0$ and $y_n \\to \\frac{b}{1-a} = y^*$. If $|a| > 1$, $a^n$ grows without bound and drives $y_n$ away from $y^*$.</p>'
        },
        {
          heading: '8. Annuities (Section 1.6)',
          content:
            '<p>An <strong>annuity</strong> is a financial product with regular payments and interest. It follows the linear difference equation:</p>' +
            '<p>$$A_{n+1} = (1 + i) \\cdot A_n + P$$</p>' +
            '<p>where $A_n$ is the account balance after $n$ periods, $i$ is the interest rate per period, and $P$ is the payment each period ($P > 0$ for deposits, $P < 0$ for withdrawals).</p>' +
            '<p>This is just $y_{n+1} = ay_n + b$ with $a = 1+i$ and $b = P$. The equilibrium is $A^* = \\frac{P}{-i}$. Typically $|a| = 1+i > 1$, so the equilibrium is unstable — the balance grows without bound (for savings) or debt spirals (for loans with insufficient payments).</p>'
        },
        {
          heading: '9. Constructing Models (Section 1.4)',
          content:
            '<p>To translate a word problem into a difference equation:</p>' +
            '<ol>' +
            '<li><strong>Identify</strong> the quantity that changes over time.</li>' +
            '<li><strong>Choose variables:</strong> $P_n$ for population, $A_n$ for balance, etc., with a clear time unit.</li>' +
            '<li><strong>Write the change statement:</strong> "New value = old value + changes."</li>' +
            '<li><strong>Translate changes into mathematical terms</strong> (percentages become multipliers, fixed amounts become $b$).</li>' +
            '<li><strong>Identify</strong> $y_0$, $a$, and $b$.</li>' +
            '</ol>' +
            '<p><strong>Human population (Section 1.4):</strong> A population with growth rate $r$ (as a decimal) and net migration $m$ per period yields $P_{n+1} = P_n + rP_n + m = (1+r)P_n + m$. This is linear with $a = 1+r$, $b = m$. Since typically $a > 1$, the equilibrium is unstable — population grows without bound in the linear model. This only works for short-term predictions; long-term modelling needs the logistic equation.</p>'
        },
        {
          heading: '10. Summary &amp; Key Formulas',
          content:
            '<table class="cheat-table">' +
            '<tr><th>Concept</th><th>Formula</th></tr>' +
            '<tr><td>General linear form</td><td>$y_{n+1} = ay_n + b$</td></tr>' +
            '<tr><td>General solution ($a \\neq 1$)</td><td>$y_n = a^n y_0 + b\\frac{1-a^n}{1-a}$</td></tr>' +
            '<tr><td>Arithmetic ($a=1$)</td><td>$y_n = y_0 + nb$</td></tr>' +
            '<tr><td>Geometric ($b=0$)</td><td>$y_n = a^n y_0$</td></tr>' +
            '<tr><td>Equilibrium $y^*$</td><td>$\\frac{b}{1-a}$ (if $a \\neq 1$)</td></tr>' +
            '<tr><td>Growth factor</td><td>$g(y) = \\frac{ay+b}{y}$</td></tr>' +
            '<tr><td>Stable</td><td>$|a| < 1$</td></tr>' +
            '<tr><td>Unstable</td><td>$|a| > 1$</td></tr>' +
            '<tr><td>Annuities</td><td>$A_{n+1} = (1+i)A_n + P$</td></tr>' +
            '</table>'
        },
        {
          heading: 'Worked Examples',
          content:
            '<details class="worked-example"><summary><strong>Example 1: Finding values &amp; equilibrium</strong></summary>' +
            '<p>Given $y_{n+1} = 0.6y_n + 12$ with $y_0 = 5$:</p>' +
            '<p><strong>(a) Find $y_1$, $y_2$, $y_3$ by iteration.</strong></p>' +
            '<p>$y_1 = 0.6(5) + 12 = 3 + 12 = 15$<br>$y_2 = 0.6(15) + 12 = 9 + 12 = 21$<br>$y_3 = 0.6(21) + 12 = 12.6 + 12 = 24.6$</p>' +
            '<p><strong>(b) Find the equilibrium.</strong></p>' +
            '<p>$y^* = \\frac{12}{1 - 0.6} = \\frac{12}{0.4} = 30$</p>' +
            '<p><strong>(c) Is it stable?</strong> $|a| = 0.6 < 1$ → <strong>stable</strong>. Since $a > 0$, the approach is monotonic.</p>' +
            '<p><strong>(d) Find $y_{10}$ using the general solution formula.</strong></p>' +
            '<p>$y_{10} = 0.6^{10} \\cdot 5 + 12 \\cdot \\frac{1 - 0.6^{10}}{1 - 0.6}$<br>$0.6^{10} \\approx 0.00605$<br>$y_{10} \\approx 5(0.00605) + 12 \\cdot \\frac{0.99395}{0.4} \\approx 0.03 + 29.82 \\approx 29.85$<br>(Already very close to the equilibrium of 30.)</p>' +
            '</details>' +
            '<details class="worked-example"><summary><strong>Example 2: Annuity — saving for retirement</strong></summary>' +
            '<p>You deposit R200 at the end of each month into an account earning 0.5% monthly interest. Starting with R1,000, how much is in the account after 6 months?</p>' +
            '<p>$A_{n+1} = 1.005 A_n + 200$, $A_0 = 1000$</p>' +
            '<table class="iter-table">' +
            '<tr><th>Month</th><th>Calculation</th><th>Balance</th></tr>' +
            '<tr><td>0</td><td>Given</td><td>R1,000.00</td></tr>' +
            '<tr><td>1</td><td>$1.005(1000) + 200$</td><td>R1,205.00</td></tr>' +
            '<tr><td>2</td><td>$1.005(1205) + 200$</td><td>R1,411.03</td></tr>' +
            '<tr><td>3</td><td>$1.005(1411.03) + 200$</td><td>R1,618.08</td></tr>' +
            '<tr><td>4</td><td>$1.005(1618.08) + 200$</td><td>R1,826.17</td></tr>' +
            '<tr><td>5</td><td>$1.005(1826.17) + 200$</td><td>R2,035.30</td></tr>' +
            '<tr><td>6</td><td>$1.005(2035.30) + 200$</td><td>R2,245.48</td></tr>' +
            '</table>' +
            '<p><strong>Equilibrium:</strong> $A^* = \\frac{200}{1 - 1.005} = \\frac{200}{-0.005} = -40,000$ (unstable, $|a| > 1$). The balance grows without bound — exactly what you want for retirement savings.</p>' +
            '</details>' +
            '<details class="worked-example"><summary><strong>Example 3: Loan repayment</strong></summary>' +
            '<p>You borrow R20,000 at 1.5% monthly interest and pay R400 per month. Model the balance and check if the loan will ever be paid off.</p>' +
            '<p>$A_{n+1} = 1.015 A_n - 400$, $A_0 = 20,000$</p>' +
            '<p>$a = 1.015$, $b = -400$. Equilibrium: $A^* = \\frac{-400}{1 - 1.015} = \\frac{-400}{-0.015} = 26,666.67$.</p>' +
            '<p>$|a| = 1.015 > 1$ → unstable equilibrium. Since $A_0 = 20,000 < 26,666.67$, and the system diverges away from equilibrium, the balance will <strong>grow</strong> — the R400 payment is too small to cover the interest (R20,000 × 0.015 = R300 interest in the first month alone, and it only compounds from there). This is a debt trap.</p>' +
            '<p><strong>Lesson:</strong> The minimum payment to reduce debt is when $P$ exceeds the interest: $|P| > i \\cdot A_n$. Otherwise the debt grows forever.</p>' +
            '</details>'
        },
        {
          heading: 'Practice Questions',
          content:
            '<details class="practice-q"><summary><strong>Q1.</strong> For $y_{n+1} = 2y_n - 5$, $y_0 = 4$:</summary>' +
            '<p>(a) Find $y_1$, $y_2$, $y_3$ by iteration.<br>(b) Find the equilibrium.<br>(c) Is it stable? Explain.</p>' +
            '<p><strong>Solution:</strong> (a) $y_1 = 3$, $y_2 = 1$, $y_3 = -3$. (b) $y^* = -5/(1-2) = 5$. (c) $|a|=2 > 1$ → unstable. Values diverge away from 5.</p>' +
            '</details>' +
            '<details class="practice-q"><summary><strong>Q2.</strong> Classify the equilibrium of $y_{n+1} = -0.3y_n + 13$ as stable/unstable and monotonic/oscillating.</summary>' +
            '<p><strong>Solution:</strong> $|a| = 0.3 < 1$ → stable. $a = -0.3 < 0$ → oscillating. The system will oscillate while converging to $y^* = 13/1.3 = 10$.</p>' +
            '</details>' +
            '<details class="practice-q"><summary><strong>Q3.</strong> South Africa\'s population of 63 million grows at 1.3% per year with net migration of 200,000. Write the difference equation and find $P_5$.</summary>' +
            '<p><strong>Solution:</strong> $P_{n+1} = 1.013P_n + 0.2$ (in millions). $P_5 \\approx 1.013^5 \\cdot 63 + 0.2 \\cdot \\frac{1-1.013^5}{1-1.013} \\approx 67.2 + 1.04 \\approx 68.24$ million.</p>' +
            '</details>' +
            '<details class="practice-q"><summary><strong>Q4.</strong> A savings account earns 0.8% monthly interest. You start with R500 and deposit R100 each month. (a) Write the equation. (b) Find the balance after 3 months. (c) Is the equilibrium stable?</summary>' +
            '<p><strong>Solution:</strong> (a) $A_{n+1} = 1.008A_n + 100$, $A_0 = 500$. (b) $A_3 = 1.008^3 \\cdot 500 + 100\\frac{1-1.008^3}{-0.008} \\approx 512.10 + 302.41 = 814.51$. (c) $|a| = 1.008 > 1$ → unstable. Balance grows without bound.</p>' +
            '</details>' +
            '<details class="practice-q"><summary><strong>Q5.</strong> Prove: if $|a| < 1$, then $y^* = b/(1-a)$ is a stable equilibrium of $y_{n+1} = ay_n + b$.</summary>' +
            '<p><strong>Solution:</strong> From the general solution $y_n = a^n y_0 + b\\frac{1-a^n}{1-a}$. As $n \\to \\infty$, if $|a| < 1$, then $a^n \\to 0$, so $y_n \\to b\\frac{1}{1-a} = \\frac{b}{1-a} = y^*$. Since this holds for <em>any</em> $y_0$, the equilibrium is stable.</p>' +
            '</details>'
        }
      ]
    },

    /* ================================================================
       GROUP 2: LOGISTIC & MODELLING
       ================================================================ */
    'logistic-modelling': {
      title: 'Logistic &amp; Modelling',
      sections: [
        {
          heading: '1. Why Linear Models Are Not Enough',
          content:
            '<p>A linear difference equation $P_{n+1} = aP_n + b$ either grows forever ($|a| > 1$) or decays to zero/an equilibrium ($|a| < 1$). Real populations cannot grow forever — resources (food, space, water) are <strong>finite</strong>. Every environment has a <strong>carrying capacity $K$</strong>: the maximum population it can sustain long-term.</p>' +
            '<p>The <strong>logistic equation</strong> builds this limit directly into the model: growth slows as the population approaches $K$.</p>'
        },
        {
          heading: '2. The Logistic Equation',
          content:
            '<p>The logistic difference equation (Textbook Sections 1.2.1–1.2.3) is:</p>' +
            '<p>$$P_{n+1} = P_n + r \\cdot P_n \\cdot \\left(1 - \\frac{P_n}{K}\\right)$$</p>' +
            '<table class="param-table">' +
            '<tr><th>Symbol</th><th>Meaning</th></tr>' +
            '<tr><td>$P_n$</td><td>Population at time $n$</td></tr>' +
            '<tr><td>$r$</td><td><strong>Intrinsic growth rate</strong> — how fast the population grows when small</td></tr>' +
            '<tr><td>$K$</td><td><strong>Carrying capacity</strong> — the maximum sustainable population</td></tr>' +
            '<tr><td>$1 - \\frac{P_n}{K}$</td><td><strong>The limiting factor</strong> — measures how much "room" is left. When $P_n$ is far below $K$, this is close to 1 (fast growth). When $P_n$ nears $K$, this approaches 0 (growth stops).</td></tr>' +
            '</table>' +
            '<p><strong>Key insight:</strong> The term $rP_n$ says "grow in proportion to current population." The term $(1 - P_n/K)$ says "but slow down as you approach the limit."</p>'
        },
        {
          heading: '3. Normalisation',
          content:
            '<p>To simplify analysis, we normalise by setting $x_n = \\dfrac{P_n}{K}$ (the fraction of carrying capacity). Then $x_n$ is always between 0 and 1 (for meaningful populations), and the equation becomes:</p>' +
            '<p>$$x_{n+1} = x_n + r \\cdot x_n \\cdot (1 - x_n)$$</p>' +
            '<p>This removes $K$ from the equation, making it easier to study. Once we understand $x_n$, we recover the actual population as $P_n = K \\cdot x_n$.</p>'
        },
        {
          heading: '4. Behaviour Regimes',
          content:
            '<p>The value of $r$ completely determines the long-run behaviour:</p>' +
            '<table class="stability-table">' +
            '<tr><th>$r$ Range</th><th>Long-Run Behaviour</th></tr>' +
            '<tr><td>$0 < r \\leq 1$</td><td>Monotonic convergence to $x^* = 1$ (population settles at carrying capacity)</td></tr>' +
            '<tr><td>$1 < r \\leq 2$</td><td>Overshoot then settle — population exceeds $K$, then comes back down</td></tr>' +
            '<tr><td>$2 < r \\leq 3$</td><td>Damped oscillations — alternates above and below $K$, settling gradually</td></tr>' +
            '<tr><td>$3 < r \\leq 1+\\sqrt{6} \\approx 3.449$</td><td><strong>2-cycle</strong> — alternates between two values forever</td></tr>' +
            '<tr><td>$3.449 < r \\leq 3.57$</td><td><strong>Period-doubling</strong> — 4-cycle, 8-cycle, 16-cycle, …</td></tr>' +
            '<tr><td>$r > 3.57$</td><td><strong>Chaos</strong> — unpredictable, sensitive to initial conditions</td></tr>' +
            '</table>' +
            '<p>The transition to chaos via period-doubling is called a <strong>bifurcation</strong>. As $r$ increases past 3.57, the behaviour becomes so complex that it appears random — yet it comes from a deterministic equation.</p>'
        },
        {
          heading: '5. Equilibria of the Logistic Equation',
          content:
            '<p>Set $x_{n+1} = x_n = x^*$ in the normalised equation:</p>' +
            '<p>$$x^* = x^* + r x^* (1 - x^*) \\quad\\Rightarrow\\quad r x^* (1 - x^*) = 0$$</p>' +
            '<p>This gives <strong>two equilibria</strong>:</p>' +
            '<ul>' +
            '<li>$x^* = 0$ — extinction (population dies out)</li>' +
            '<li>$x^* = 1$ — at carrying capacity ($P_n = K$)</li>' +
            '</ul>'
        },
        {
          heading: '6. Stability via Growth Factor',
          content:
            '<p>For the normalised logistic $x_{n+1} = f(x_n)$ where $f(x) = x + rx(1-x)$, the growth factor is $g(x) = f(x)/x = 1 + r(1-x)$ (for $x \\neq 0$).</p>' +
            '<ul>' +
            '<li>At $x^* = 0$: $g(0) = 1 + r$. Since $r > 0$, $g(0) > 1$ → <strong>unstable</strong> (population grows away from extinction unless it\'s exactly zero).</li>' +
            '<li>At $x^* = 1$: $g(1) = 1 + r(1-1) = 1$. For finer stability, we look at the effective multiplier: $x^* = 1$ is <strong>stable</strong> when $0 < r \\leq 2$ and <strong>unstable</strong> when $r > 2$ (leading to cycles or chaos).</li>' +
            '</ul>'
        },
        {
          heading: '7. Human Population (Section 1.4)',
          content:
            '<p>The linear human population model $P_{n+1} = (1+r)P_n + m$ works for short-term predictions but fails long-term because it predicts unbounded growth. In reality, resource constraints slow growth — this is captured by the logistic model.</p>' +
            '<p>For world population data, the growth rate $r$ has been declining as population increases — exactly what the logistic model predicts. The carrying capacity $K$ for humans is debated, but estimates range from 10–12 billion.</p>' +
            '<p><strong>Model comparison:</strong> Linear: $P_{n+1} = P_n + rP_n$. Logistic: $P_{n+1} = P_n + rP_n(1-P_n/K)$. The logistic model with a finite $K$ gives more realistic long-term predictions.</p>'
        },
        {
          heading: '8. Summary &amp; Key Formulas',
          content:
            '<table class="cheat-table">' +
            '<tr><th>Concept</th><th>Formula</th></tr>' +
            '<tr><td>Logistic eq (population form)</td><td>$P_{n+1} = P_n + rP_n(1 - P_n/K)$</td></tr>' +
            '<tr><td>Normalised form</td><td>$x_{n+1} = x_n + rx_n(1 - x_n)$, $x_n = P_n/K$</td></tr>' +
            '<tr><td>Equilibria</td><td>$x^* = 0$ (extinction), $x^* = 1$ (carrying capacity)</td></tr>' +
            '<tr><td>Growth factor</td><td>$g(x) = 1 + r(1-x)$</td></tr>' +
            '<tr><td>$x^* = 0$ stability</td><td>Always unstable for $r > 0$</td></tr>' +
            '<tr><td>$x^* = 1$ stability</td><td>Stable for $0 < r \\leq 2$, unstable for $r > 2$</td></tr>' +
            '<tr><td>Chaos onset</td><td>$r > 3.57$</td></tr>' +
            '</table>'
        },
        {
          heading: 'Worked Examples',
          content:
            '<details class="worked-example"><summary><strong>Example 1: Rabbit population with carrying capacity</strong></summary>' +
            '<p>A nature reserve can sustain 500 rabbits ($K = 500$). The population grows at $r = 0.8$ per breeding season. Starting with 100 rabbits, model the first 3 seasons.</p>' +
            '<p>$P_{n+1} = P_n + 0.8 \\cdot P_n \\cdot (1 - P_n/500)$, $P_0 = 100$.</p>' +
            '<table class="iter-table">' +
            '<tr><th>Season</th><th>Growth Term</th><th>New Population</th></tr>' +
            '<tr><td>0</td><td>—</td><td>100</td></tr>' +
            '<tr><td>1</td><td>$0.8(100)(1-0.2) = 64$</td><td>$100+64 = 164$</td></tr>' +
            '<tr><td>2</td><td>$0.8(164)(1-0.328) \\approx 88.2$</td><td>$164+88.2 \\approx 252$</td></tr>' +
            '<tr><td>3</td><td>$0.8(252)(1-0.504) \\approx 100.0$</td><td>$252+100 \\approx 352$</td></tr>' +
            '</table>' +
            '<p>Growth slows as $P_n$ approaches 500. Since $r = 0.8$ is in the stable regime ($0 < r \\leq 2$), the population will settle at $K = 500$.</p>' +
            '</details>' +
            '<details class="worked-example"><summary><strong>Example 2: Finding equilibria and stability</strong></summary>' +
            '<p>For $P_{n+1} = P_n + 1.5P_n(1 - P_n/1000)$:</p>' +
            '<p><strong>Normalise:</strong> $x_n = P_n/1000$, $x_{n+1} = x_n + 1.5x_n(1-x_n)$.</p>' +
            '<p><strong>Equilibria:</strong> $x^* = 0$ and $x^* = 1$.</p>' +
            '<p><strong>Stability:</strong> $r = 1.5$. Since $0 < 1.5 \\leq 2$, $x^* = 1$ is <strong>stable</strong>. $x^* = 0$ is unstable because $g(0) = 1+1.5 = 2.5 > 1$.</p>' +
            '<p><strong>Recover population:</strong> $P^* = K \\cdot x^* = 1000 \\times 1 = 1000$. The population settles at 1000.</p>' +
            '</details>' +
            '<details class="worked-example"><summary><strong>Example 3: World population — linear vs logistic</strong></summary>' +
            '<p>In 2020, world population was 7.8 billion with a growth rate of 1.05%. A linear model predicts $P_{100} \\approx 7.8(1.0105)^{100} \\approx 22.2$ billion. The logistic model with $K \\approx 11$ billion and declining growth rate predicts $P_{100} \\approx 10.5$ billion — much more plausible given resource constraints.</p>' +
            '</details>'
        },
        {
          heading: 'Practice Questions',
          content:
            '<details class="practice-q"><summary><strong>Q1.</strong> A fish population has $K = 10,000$, $r = 0.6$, and $P_0 = 2,000$. Write the logistic equation and find $P_1$ and $P_2$.</summary>' +
            '<p><strong>Solution:</strong> $P_{n+1} = P_n + 0.6P_n(1 - P_n/10000)$. $P_1 = 2000 + 0.6(2000)(0.8) = 2000 + 960 = 2960$. $P_2 = 2960 + 0.6(2960)(0.704) = 2960 + 1250.3 = 4210.3$. Growth is rapid because $P_n$ is far from $K$.</p>' +
            '</details>' +
            '<details class="practice-q"><summary><strong>Q2.</strong> For $x_{n+1} = x_n + 2.5x_n(1-x_n)$, find the equilibria and classify their stability.</summary>' +
            '<p><strong>Solution:</strong> $x^* = 0$ and $x^* = 1$. $r = 2.5 > 2$, so $x^* = 1$ is unstable (expect oscillations/cycles). $x^* = 0$ is unstable ($g(0) = 3.5$). Neither equilibrium is stable — the system will oscillate.</p>' +
            '</details>' +
            '<details class="practice-q"><summary><strong>Q3.</strong> Explain why $x^* = 0$ (extinction) is always unstable for any $r > 0$.</summary>' +
            '<p><strong>Solution:</strong> $g(0) = 1 + r$. For any $r > 0$, $g(0) > 1$, meaning any tiny positive population will grow away from zero. Extinction only occurs if the population is exactly zero to begin with.</p>' +
            '</details>' +
            '<details class="practice-q"><summary><strong>Q4.</strong> A population follows the logistic model. $r = 1.8$, $K = 5000$, $P_0 = 4000$. Predict the long-term behaviour.</summary>' +
            '<p><strong>Solution:</strong> $r = 1.8$ is in $(1, 2]$ → stable with overshoot. The population will exceed $K$ temporarily, then come back down and settle at 5000. Since it\'s close to $K$ already, the overshoot will be small.</p>' +
            '</details>'
        }
      ]
    },

    /* ================================================================
       GROUP 3: CURVE FITTING
       ================================================================ */
    'curve-fitting': {
      title: 'Curve Fitting',
      sections: [
        {
          heading: '1. What Is Curve Fitting?',
          content:
            '<p>Given a set of data points $(x_1, y_1), (x_2, y_2), \\ldots, (x_n, y_n)$, we want to find a function $f(x)$ that <strong>best represents</strong> the relationship between $x$ and $y$. This allows us to:</p>' +
            '<ul>' +
            '<li><strong>Understand trends</strong> in the data.</li>' +
            '<li><strong>Make predictions</strong> (interpolation: between known points; extrapolation: beyond known points — use with caution).</li>' +
            '<li><strong>Simplify complex phenomena</strong> into a manageable mathematical form.</li>' +
            '</ul>' +
            '<p>There are three main approaches in this module: <strong>polynomial interpolation</strong> (exact fit through points), <strong>least squares</strong> (best approximate fit), and <strong>linearisation</strong> (transforming data to fit non-polynomial models).</p>'
        },
        {
          heading: '2. Polynomial Interpolation',
          content:
            '<p>Given $n+1$ data points with <em>distinct</em> $x$-values, there exists exactly <strong>one polynomial of degree $n$</strong> that passes through all of them. This is called the <strong>interpolating polynomial</strong>.</p>' +
            '<p><strong>For 2 points:</strong> A straight line (degree 1). <strong>For 3 points:</strong> A parabola (degree 2). <strong>For 4 points:</strong> A cubic (degree 3).</p>' +
            '<p>Interpolation gives an <strong>exact fit</strong> — the curve goes through every data point. However, high-degree polynomials can oscillate wildly between points (Runge\'s phenomenon), so interpolation is best for small datasets or when exactness matters more than smoothness.</p>' +
            '<p>In practice, we use <code>numpy.polyfit</code> (with degree = number of points – 1) or <code>numpy.poly1d</code> to work with interpolating polynomials.</p>'
        },
        {
          heading: '3. Least Squares Method',
          content:
            '<p>When data is noisy or we want a <strong>simple model</strong> (like a straight line) that summarises the trend without passing through every point, we use <strong>least squares</strong>.</p>' +
            '<p><strong>The idea:</strong> Choose model parameters to <strong>minimise the sum of squared errors</strong>:</p>' +
            '<p>$$S = \\sum_{i=1}^{n} (y_i - f(x_i))^2$$</p>' +
            '<p>The error at each point is the vertical distance between the data point and the fitted curve. Squaring makes all errors positive and penalises large errors more heavily.</p>' +
            '<p><strong>For a linear model $y = mx + c$:</strong> The least squares formulas are:</p>' +
            '<p>$$m = \\frac{n\\sum x_i y_i - \\sum x_i \\sum y_i}{n\\sum x_i^2 - (\\sum x_i)^2}, \\qquad c = \\frac{\\sum y_i - m\\sum x_i}{n}$$</p>' +
            '<p>In Python, <code>numpy.polyfit(x, y, 1)</code> returns $[m, c]$ using least squares.</p>'
        },
        {
          heading: '4. Linearisation &amp; Straightening Data',
          content:
            '<p>Many real-world relationships are <strong>not linear</strong> — they follow exponential, power-law, or logarithmic patterns. Linearisation transforms the data so that a <strong>linear least squares fit</strong> can be applied to the transformed data, and then the result is converted back to the original model.</p>' +
            '<p><strong>The three-step process:</strong></p>' +
            '<ol>' +
            '<li><strong>Identify</strong> the model type from the data pattern (or from theory).</li>' +
            '<li><strong>Transform</strong> the data according to the linearisation rules.</li>' +
            '<li><strong>Fit a straight line</strong> to the transformed data using least squares.</li>' +
            '<li><strong>Back-transform</strong> the fitted parameters to the original model.</li>' +
            '</ol>'
        },
        {
          heading: '5. Linearisation Conversion Table',
          content:
            '<table class="cheat-table">' +
            '<tr><th>Model</th><th>Form</th><th>Linearised Form</th><th>Plot Axes</th></tr>' +
            '<tr><td>Linear</td><td>$y = mx + c$</td><td>$y = mx + c$</td><td>$y$ vs $x$</td></tr>' +
            '<tr><td>Exponential</td><td>$y = a e^{bx}$</td><td>$\\ln y = \\ln a + bx$</td><td>$\\ln y$ vs $x$</td></tr>' +
            '<tr><td>Power Law</td><td>$y = a x^b$</td><td>$\\log y = \\log a + b\\log x$</td><td>$\\log y$ vs $\\log x$</td></tr>' +
            '<tr><td>Logarithmic</td><td>$y = a + b\\ln x$</td><td>$y = a + b\\ln x$</td><td>$y$ vs $\\ln x$</td></tr>' +
            '</table>' +
            '<p><strong>Exponential example:</strong> If the model is $y = ae^{bx}$, take natural log of both sides: $\\ln y = \\ln a + bx$. This is now linear in the variables $(x, \\ln y)$ with slope $b$ and intercept $\\ln a$. Fit a straight line to $(x, \\ln y)$ data, then recover $a = e^{\\text{intercept}}$.</p>' +
            '<p><strong>Power law example:</strong> If the model is $y = ax^b$, take log of both sides: $\\log y = \\log a + b\\log x$. Fit a straight line to $(\\log x, \\log y)$ data. Slope = $b$, intercept = $\\log a$, so $a = 10^{\\text{intercept}}$ (or $e^{\\text{intercept}}$ if using natural log consistently).</p>'
        },
        {
          heading: '6. Choosing the Right Model',
          content:
            '<p>How do you decide which model fits best? Three criteria:</p>' +
            '<ol>' +
            '<li><strong>Visual inspection:</strong> Plot the data. Does it look linear, exponential, or power-law? Linearised plots help — data that forms a straight line on a semi-log plot suggests an exponential model; data that straightens on a log-log plot suggests a power law.</li>' +
            '<li><strong>$R^2$ (coefficient of determination):</strong> Measures how much of the variation in $y$ is explained by the model. $R^2$ close to 1 means a good fit. Compare $R^2$ values between models — higher is better.</li>' +
            '<li><strong>Residual analysis:</strong> Plot the residuals (differences $y_i - f(x_i)$) against $x$. A good model has residuals randomly scattered around zero with no pattern. Systematic patterns (curves, trends in residuals) suggest the wrong model type.</li>' +
            '</ol>' +
            '<p><strong>Context matters:</strong> If you\'re modelling population, an exponential model might make theoretical sense even if a quadratic fits the data slightly better — choose the model that makes physical sense.</p>'
        },
        {
          heading: '7. Summary &amp; Key Formulas',
          content:
            '<table class="cheat-table">' +
            '<tr><th>Method</th><th>What It Does</th><th>Key Formula/Tool</th></tr>' +
            '<tr><td>Polynomial interpolation</td><td>Exact fit through all points</td><td><code>polyfit(x, y, n-1)</code> for $n$ points</td></tr>' +
            '<tr><td>Least squares (linear)</td><td>Best-fit line minimising squared errors</td><td>$m = \\frac{n\\sum x_iy_i - \\sum x_i\\sum y_i}{n\\sum x_i^2 - (\\sum x_i)^2}$</td></tr>' +
            '<tr><td>Linearisation</td><td>Transform → fit line → back-transform</td><td>Exponential: $\\ln y$ vs $x$; Power: $\\log y$ vs $\\log x$</td></tr>' +
            '<tr><td>Model selection</td><td>Compare $R^2$, residuals, context</td><td>Higher $R^2$, random residuals, physical sense</td></tr>' +
            '</table>'
        },
        {
          heading: 'Worked Examples',
          content:
            '<details class="worked-example"><summary><strong>Example 1: Fitting an exponential model</strong></summary>' +
            '<p>A bacteria culture grows over 5 hours. The data is: $(0, 100), (1, 150), (2, 230), (3, 340), (4, 510)$. Fit an exponential model $y = ae^{bx}$.</p>' +
            '<p><strong>Step 1 — Linearise:</strong> Take $\\ln$ of the $y$-values: $\\ln(100) = 4.605$, $\\ln(150) = 5.011$, $\\ln(230) = 5.438$, $\\ln(340) = 5.829$, $\\ln(510) = 6.234$.</p>' +
            '<p><strong>Step 2 — Fit line to $(x, \\ln y)$:</strong> Using <code>polyfit</code> with degree 1: slope $b \\approx 0.407$, intercept $\\ln a \\approx 4.606$.</p>' +
            '<p><strong>Step 3 — Back-transform:</strong> $a = e^{4.606} \\approx 100$, $b = 0.407$. Model: $y = 100e^{0.407x}$.</p>' +
            '<p>This gives $R^2 \\approx 0.9999$ — an excellent fit, consistent with exponential bacterial growth.</p>' +
            '</details>' +
            '<details class="worked-example"><summary><strong>Example 2: Fitting a power-law model</strong></summary>' +
            '<p>A physics experiment measures distance $d$ fallen over time $t$: $(1, 4.9), (2, 19.6), (3, 44.1), (4, 78.5)$. Theory suggests $d = \\frac{1}{2}gt^2$ (power law with $b=2$). Fit $d = at^b$.</p>' +
            '<p><strong>Step 1 — Linearise:</strong> Take $\\log_{10}$ of both variables. $\\log t$: 0, 0.301, 0.477, 0.602. $\\log d$: 0.690, 1.292, 1.644, 1.895.</p>' +
            '<p><strong>Step 2 — Fit line:</strong> Slope $b \\approx 2.00$, intercept $\\log a \\approx 0.690$.</p>' +
            '<p><strong>Step 3 — Back-transform:</strong> $a = 10^{0.690} \\approx 4.90$, $b = 2$. Model: $d = 4.90t^2$, which matches $\\frac{1}{2}g$ with $g \\approx 9.8$ m/s².</p>' +
            '</details>'
        },
        {
          heading: 'Practice Questions',
          content:
            '<details class="practice-q"><summary><strong>Q1.</strong> Data: $(1, 2.1), (2, 4.0), (3, 6.1), (4, 7.9)$. Fit a linear model $y = mx + c$ using least squares formulas.</summary>' +
            '<p><strong>Solution:</strong> $\\sum x = 10$, $\\sum y = 20.1$, $\\sum xy = 61.4$, $\\sum x^2 = 30$, $n=4$. $m = \\frac{4(61.4)-10(20.1)}{4(30)-100} = \\frac{245.6-201}{120-100} = \\frac{44.6}{20} = 2.23$. $c = \\frac{20.1-2.23(10)}{4} = \\frac{-2.2}{4} = -0.55$. Model: $y = 2.23x - 0.55$.</p>' +
            '</details>' +
            '<details class="practice-q"><summary><strong>Q2.</strong> Data triples every period. Which model type and linearisation should you use?</summary>' +
            '<p><strong>Solution:</strong> Tripling suggests exponential growth: $y = ae^{bx}$. Linearisation: $\\ln y = \\ln a + bx$. Plot $\\ln y$ vs $x$ — if the data forms a straight line, the exponential model is appropriate.</p>' +
            '</details>' +
            '<details class="practice-q"><summary><strong>Q3.</strong> You fit both a quadratic and an exponential model to the same data. The quadratic has $R^2 = 0.98$, the exponential has $R^2 = 0.95$. Which do you choose and why?</summary>' +
            '<p><strong>Solution:</strong> The quadratic has a higher $R^2$, but check the context. If the data represents population growth, exponential makes more sense theoretically. Also check residuals — if the quadratic\'s residuals show a pattern, it may be overfitting. When both fit well and context doesn\'t dictate the model, prefer the simpler model (fewer parameters). Here, both have 2 parameters, so the quadratic wins on $R^2$ unless context says otherwise.</p>' +
            '</details>' +
            '<details class="practice-q"><summary><strong>Q4.</strong> Convert $y = 3 \\cdot 5^x$ to linear form and identify the slope and intercept.</summary>' +
            '<p><strong>Solution:</strong> $\\ln y = \\ln(3 \\cdot 5^x) = \\ln 3 + x\\ln 5$. This is $Y = c + mx$ where $Y = \\ln y$, $c = \\ln 3 \\approx 1.099$, $m = \\ln 5 \\approx 1.609$. Plot $\\ln y$ vs $x$ gives a straight line with slope $\\ln 5$ and intercept $\\ln 3$.</p>' +
            '</details>'
        }
      ]
    },

    /* ================================================================
       GROUP 4: LINEAR PROGRAMMING
       ================================================================ */
    'linear-programming': {
      title: 'Linear Programming',
      sections: [
        {
          heading: '1. What Is Linear Programming?',
          content:
            '<p><strong>Linear programming (LP)</strong> is a method for finding the <strong>best outcome</strong> (maximum profit, minimum cost, etc.) in a situation where resources are <strong>limited</strong> and the relationships are <strong>linear</strong>.</p>' +
            '<p>Every LP problem has:</p>' +
            '<ul>' +
            '<li><strong>Decision variables</strong> — the quantities we control (e.g., how many of each product to make).</li>' +
            '<li><strong>An objective function</strong> — what we want to maximise or minimise (e.g., profit, cost).</li>' +
            '<li><strong>Constraints</strong> — limitations on resources (e.g., limited machine hours, raw materials, budget).</li>' +
            '</ul>' +
            '<p>LP is used extensively in business, logistics, manufacturing, and agriculture for resource allocation problems.</p>'
        },
        {
          heading: '2. The Standard Form',
          content:
            '<p>A two-variable LP problem is typically written as:</p>' +
            '<p><strong>Maximise (or Minimise):</strong> $Z = c_1x_1 + c_2x_2$ &nbsp;&nbsp;(objective function)</p>' +
            '<p><strong>Subject to:</strong></p>' +
            '<p>$a_{11}x_1 + a_{12}x_2 \\leq b_1$<br>$a_{21}x_1 + a_{22}x_2 \\leq b_2$<br>$\\vdots$<br>$x_1 \\geq 0,\\; x_2 \\geq 0$ &nbsp;&nbsp;(non-negativity constraints)</p>' +
            '<p>All expressions are <strong>linear</strong> — no $x^2$, $\\sqrt{x}$, $xy$, or $\\sin(x)$ terms. The decision variables appear only to the first power.</p>'
        },
        {
          heading: '3. Translating Word Problems',
          content:
            '<p><strong>Systematic approach:</strong></p>' +
            '<ol>' +
            '<li><strong>Identify the decision variables</strong> — what are we deciding? (e.g., "Let $x$ = number of tables, $y$ = number of chairs")</li>' +
            '<li><strong>Write the objective function</strong> — what are we optimising? (e.g., "Profit = 50x + 30y")</li>' +
            '<li><strong>Write each constraint</strong> — what limits us? Translate words like "at most," "at least," "limited to," "requires" into inequalities.</li>' +
            '<li><strong>Add non-negativity:</strong> $x \\geq 0$, $y \\geq 0$ (can\'t produce negative quantities).</li>' +
            '</ol>'
        },
        {
          heading: '4. The Graphical Method',
          content:
            '<p>For two-variable problems, the optimal solution can be found by drawing:</p>' +
            '<ol>' +
            '<li><strong>Plot each constraint line</strong> (treat inequality as equality).</li>' +
            '<li><strong>Shade the feasible region</strong> — the area satisfying ALL constraints simultaneously. This is always a <strong>convex polygon</strong> (or unbounded).</li>' +
            '<li><strong>Identify the corner points</strong> (vertices) of the feasible region.</li>' +
            '<li><strong>Evaluate the objective function</strong> at each corner point.</li>' +
            '<li><strong>Choose</strong> the corner giving the best objective value (maximum or minimum).</li>' +
            '</ol>'
        },
        {
          heading: '5. The Corner Point Theorem',
          content:
            '<p><strong>Theorem:</strong> If an LP problem has an optimal solution (and the feasible region is bounded), then at least one optimal solution occurs at a <strong>corner point (vertex)</strong> of the feasible region.</p>' +
            '<p><strong>Why this matters:</strong> Instead of testing infinitely many points inside the feasible region, we only need to check the corners. For $n$ constraints, there are at most $n+2$ corner points to test.</p>' +
            '<p><strong>If the feasible region is unbounded:</strong> An optimal solution may or may not exist. If the objective can be improved indefinitely (e.g., maximise with no upper bound on profitable variables), the problem is <strong>unbounded</strong>.</p>'
        },
        {
          heading: '6. Types of Solutions',
          content:
            '<table class="stability-table">' +
            '<tr><th>Type</th><th>Description</th></tr>' +
            '<tr><td><strong>Unique optimal</strong></td><td>One corner point gives the best value</td></tr>' +
            '<tr><td><strong>Multiple optimal</strong></td><td>Objective function is parallel to a constraint — every point on that edge is optimal</td></tr>' +
            '<tr><td><strong>Unbounded</strong></td><td>Feasible region extends infinitely in a profitable direction — objective can be improved without limit</td></tr>' +
            '<tr><td><strong>Infeasible</strong></td><td>No point satisfies all constraints simultaneously (contradictory constraints)</td></tr>' +
            '</table>'
        },
        {
          heading: '7. Summary &amp; Key Concepts',
          content:
            '<table class="cheat-table">' +
            '<tr><th>Concept</th><th>Description</th></tr>' +
            '<tr><td>Decision variables</td><td>The quantities we choose: $x_1, x_2$</td></tr>' +
            '<tr><td>Objective function</td><td>$Z = c_1x_1 + c_2x_2$ — to maximise or minimise</td></tr>' +
            '<tr><td>Constraints</td><td>Linear inequalities + non-negativity</td></tr>' +
            '<tr><td>Feasible region</td><td>Set of all points satisfying all constraints</td></tr>' +
            '<tr><td>Corner Point Theorem</td><td>Optimal solution at a vertex (if one exists)</td></tr>' +
            '<tr><td>Solving</td><td>Graphically (2 variables) or Solver (Excel/LibreOffice) for larger problems</td></tr>' +
            '<tr><td>Sensitivity analysis</td><td>How the optimal solution changes when constraints change</td></tr>' +
            '</table>'
        },
        {
          heading: 'Worked Examples',
          content:
            '<details class="worked-example"><summary><strong>Example 1: Maximising profit — furniture factory</strong></summary>' +
            '<p>A factory makes tables (R700 profit each) and chairs (R300 profit each). Each table needs 4 hours of labour and 2 units of wood. Each chair needs 1 hour of labour and 1 unit of wood. Available: 40 labour hours and 20 wood units.</p>' +
            '<p><strong>Decision variables:</strong> $x$ = number of tables, $y$ = number of chairs.</p>' +
            '<p><strong>Objective:</strong> Maximise $Z = 700x + 300y$.</p>' +
            '<p><strong>Constraints:</strong> $4x + y \\leq 40$ (labour), $2x + y \\leq 20$ (wood), $x \\geq 0$, $y \\geq 0$.</p>' +
            '<p><strong>Corner points:</strong> Solve intersections: (0,0), (0,20), (10,0), and intersection of $4x+y=40$ and $2x+y=20$: subtract gives $2x=20$, so $x=10$, $y=0$. Wait — let\'s recalculate. From $4x+y=40$ and $2x+y=20$: subtract second from first: $2x = 20$, $x = 10$, then $y = 40 - 40 = 0$. So corner (10,0). Also check $x=0$ on each line: (0,40) — but that violates wood constraint since $2(0)+40=40>20$. (0,20) from wood constraint, and $4(0)+20=20<40$ ✓. Similarly (20,0) from labour: $2(20)+0=40>20$ ✗. (10,0) from both: $4(10)+0=40$ ✓, $2(10)+0=20$ ✓.</p>' +
            '<p>Valid corners and $Z$:</p>' +
            '<table class="iter-table"><tr><th>$(x,y)$</th><th>$Z = 700x + 300y$</th></tr>' +
            '<tr><td>(0,0)</td><td>R0</td></tr><tr><td>(0,20)</td><td>R6,000</td></tr><tr><td>(10,0)</td><td>R7,000</td></tr></table>' +
            '<p><strong>Optimal:</strong> 10 tables, 0 chairs, profit = R7,000.</p>' +
            '</details>' +
            '<details class="worked-example"><summary><strong>Example 2: Diet problem — minimising cost</strong></summary>' +
            '<p>Food A costs R2/kg and provides 3 units of protein and 2 units of carbs. Food B costs R3/kg and provides 1 unit of protein and 4 units of carbs. You need at least 12 units of protein and 16 units of carbs per day.</p>' +
            '<p><strong>Variables:</strong> $x$ = kg of Food A, $y$ = kg of Food B.</p>' +
            '<p><strong>Objective:</strong> Minimise $C = 2x + 3y$.</p>' +
            '<p><strong>Constraints:</strong> $3x + y \\geq 12$ (protein), $2x + 4y \\geq 16$ (carbs), $x \\geq 0$, $y \\geq 0$.</p>' +
            '<p><strong>Corner points from intersections:</strong> (0,12): $C=36$. (8,0): $C=16$ but $3(8)+0=24\\geq 12$ ✓, $2(8)+0=16\\geq 16$ ✓. Intersection of $3x+y=12$ and $2x+4y=16$: From first, $y=12-3x$. Substitute: $2x+4(12-3x)=16$ → $2x+48-12x=16$ → $-10x=-32$ → $x=3.2$, $y=12-9.6=2.4$. $C=2(3.2)+3(2.4)=6.4+7.2=13.6$.</p>' +
            '<p>Compare: (8,0) → R16, (0,12) → R36, (3.2,2.4) → R13.60. <strong>Optimal:</strong> 3.2 kg Food A, 2.4 kg Food B, cost = R13.60.</p>' +
            '</details>' +
            '<details class="worked-example"><summary><strong>Example 3: Sensitivity — what if labour hours change?</strong></summary>' +
            '<p>In Example 1, if labour hours increase from 40 to 44, the constraint becomes $4x + y \\leq 44$. The intersection with $2x+y=20$: $4x+y=44$, $2x+y=20$. Subtract: $2x=24$, $x=12$, $y=44-48=-4$ — this is infeasible (negative). So the new intersection with wood is invalid; the binding constraint shifts. The lesson: not all resources are equally valuable — sensitivity analysis tells us which constraints actually limit us.</p>' +
            '</details>'
        },
        {
          heading: 'Practice Questions',
          content:
            '<details class="practice-q"><summary><strong>Q1.</strong> Maximise $Z = 5x + 4y$ subject to $x + y \\leq 6$, $2x + y \\leq 8$, $x, y \\geq 0$.</summary>' +
            '<p><strong>Solution:</strong> Corners: (0,0)→0, (0,6)→24, (4,0)→20, intersection of $x+y=6$ and $2x+y=8$: subtract → $x=2$, $y=4$ → $Z=5(2)+4(4)=26$. <strong>Optimal:</strong> $x=2$, $y=4$, $Z=26$.</p>' +
            '</details>' +
            '<details class="practice-q"><summary><strong>Q2.</strong> A farmer has 100 hectares. Corn yields R5000/ha profit and uses 3 hours/ha of labour. Wheat yields R3000/ha and uses 1 hour/ha. 180 labour hours available. Maximise profit.</summary>' +
            '<p><strong>Solution:</strong> $x$ = ha corn, $y$ = ha wheat. Maximise $Z=5000x+3000y$. Constraints: $x+y\\leq 100$, $3x+y\\leq 180$, $x,y\\geq 0$. Intersection: $x+y=100$, $3x+y=180$ → subtract → $2x=80$, $x=40$, $y=60$. $Z=5000(40)+3000(60)=200,000+180,000=380,000$. Vs corners: (0,100)→300,000, (60,0)→300,000, (0,0)→0. <strong>Optimal:</strong> 40 ha corn, 60 ha wheat, profit R380,000.</p>' +
            '</details>' +
            '<details class="practice-q"><summary><strong>Q3.</strong> Minimise $C = 3x + 2y$ subject to $x + 2y \\geq 8$, $2x + y \\geq 10$, $x, y \\geq 0$.</summary>' +
            '<p><strong>Solution:</strong> Corners: (0,10)→20, (8,0)→24, intersection: $x+2y=8$, $2x+y=10$ → from first $x=8-2y$ → $2(8-2y)+y=10$ → $16-4y+y=10$ → $-3y=-6$ → $y=2$, $x=4$. $C=3(4)+2(2)=16$. <strong>Optimal:</strong> $x=4$, $y=2$, $C=16$.</p>' +
            '</details>' +
            '<details class="practice-q"><summary><strong>Q4.</strong> What does it mean if the feasible region is empty?</summary>' +
            '<p><strong>Solution:</strong> The LP is <strong>infeasible</strong> — no solution satisfies all constraints simultaneously. The constraints contradict each other (e.g., $x \\geq 10$ and $x \\leq 5$). In practice, this means the problem was formulated incorrectly or the requirements cannot be met.</p>' +
            '</details>'
        }
      ]
    },

    /* ================================================================
       GROUP 5: SYSTEMS OF DIFFERENCE EQUATIONS
       ================================================================ */
    'systems-diff-eq': {
      title: 'Systems of Difference Equations',
      sections: [
        {
          heading: '1. What Are Systems of Difference Equations?',
          content:
            '<p>A <strong>system</strong> consists of two or more difference equations that are <strong>coupled</strong> — the values in one equation depend on values from the other(s). Systems model <strong>interacting populations</strong>: predators and prey, competing species, hosts and parasites, or disease spread.</p>' +
            '<p>The classic example is the <strong>predator-prey model</strong> (Textbook Section 1.3.2):</p>' +
            '<p>$$\\begin{aligned} x_{n+1} &= a \\cdot x_n - b \\cdot x_n \\cdot y_n \\\\ y_{n+1} &= c \\cdot y_n + d \\cdot x_n \\cdot y_n \\end{aligned}$$</p>' +
            '<p>where $x_n$ = prey population, $y_n$ = predator population at time $n$.</p>'
        },
        {
          heading: '2. Understanding the Predator-Prey Equations',
          content:
            '<table class="param-table">' +
            '<tr><th>Term</th><th>Meaning</th></tr>' +
            '<tr><td>$a \\cdot x_n$</td><td>In the absence of predators, prey grow exponentially ($a > 1$)</td></tr>' +
            '<tr><td>$-b \\cdot x_n y_n$</td><td>Prey killed by predators — proportional to encounters between predator and prey</td></tr>' +
            '<tr><td>$c \\cdot y_n$</td><td>Without prey, predators die off ($0 < c < 1$ — exponential decay)</td></tr>' +
            '<tr><td>$+d \\cdot x_n y_n$</td><td>Predators reproduce by consuming prey — proportional to successful hunts</td></tr>' +
            '</table>' +
            '<p>The term $x_n y_n$ is the <strong>interaction term</strong> — it makes the equations <strong>nonlinear</strong> (because variables are multiplied together). This nonlinearity gives rise to rich behaviour: cycles, oscillations, and equilibrium analysis.</p>'
        },
        {
          heading: '3. Solving by Iteration',
          content:
            '<p>Since the equations are coupled, both must be computed simultaneously at each step. Given $(x_0, y_0)$, compute $x_1$ using $x_0$ and $y_0$, compute $y_1$ using $x_0$ and $y_0$ (both use the values from the <em>previous</em> step). Then use $(x_1, y_1)$ to get $(x_2, y_2)$, and so on.</p>' +
            '<p>This is straightforward to do on a spreadsheet (columns: $n$, $x_n$, $y_n$) or in Python (a loop updating both variables each iteration).</p>'
        },
        {
          heading: '4. Equilibrium Points',
          content:
            '<p>An equilibrium $(x^*, y^*)$ satisfies $x_{n+1} = x_n = x^*$ and $y_{n+1} = y_n = y^*$ simultaneously. Substituting into the equations:</p>' +
            '<p>$$\\begin{aligned} x^* &= a x^* - b x^* y^* \\\\ y^* &= c y^* + d x^* y^* \\end{aligned}$$</p>' +
            '<p>From the first equation: $x^* = a x^* - b x^* y^*$ → $x^*(1 - a + b y^*) = 0$. So either $x^* = 0$ or $y^* = \\frac{a-1}{b}$.</p>' +
            '<p>From the second equation: $y^* = c y^* + d x^* y^*$ → $y^*(1 - c - d x^*) = 0$. So either $y^* = 0$ or $x^* = \\frac{1-c}{d}$.</p>' +
            '<p><strong>Two non-trivial equilibrium points</strong> (ignoring the trivial $(0,0)$):</p>' +
            '<ul>' +
            '<li><strong>Prey-only:</strong> $(x^*, y^*) = (0, 0)$ — both extinct (always an equilibrium, usually unstable).</li>' +
            '<li><strong>Coexistence:</strong> $x^* = \\frac{1-c}{d}$, $y^* = \\frac{a-1}{b}$. Both populations coexist at these levels — this is the biologically interesting equilibrium.</li>' +
            '</ul>'
        },
        {
          heading: '5. Phase Planes',
          content:
            '<p>A <strong>phase plane</strong> plots $(x_n, y_n)$ as points in the $xy$-plane, with arrows showing how the system moves from one point to the next. This reveals:</p>' +
            '<ul>' +
            '<li><strong>Cycles:</strong> Closed loops in the phase plane indicate periodic behaviour — populations rise and fall in a repeating pattern.</li>' +
            '<li><strong>Spirals:</strong> The system spirals toward or away from an equilibrium — indicating stability or instability.</li>' +
            '<li><strong>Saddle points:</strong> Some equilibria attract along one direction and repel along another.</li>' +
            '</ul>' +
            '<p>The coexistence equilibrium $(x^*, y^*)$ is often a <strong>centre</strong> (neutrally stable cycles) or a <strong>spiral</strong> (stable or unstable, depending on parameter values).</p>'
        },
        {
          heading: '6. Stability of the Coexistence Equilibrium',
          content:
            '<p>The stability of $(x^*, y^*)$ depends on the parameters $a, b, c, d$. For the predator-prey model:</p>' +
            '<ul>' +
            '<li>If the growth of each species after perturbation is <strong>damped</strong>, the equilibrium is <strong>stable</strong> — the system returns to $(x^*, y^*)$.</li>' +
            '<li>If perturbations <strong>amplify</strong>, the equilibrium is <strong>unstable</strong> — the system moves away, possibly into cycles or toward extinction of one species.</li>' +
            '</ul>' +
            '<p>Stability analysis for systems is more involved than for single equations and generally requires linearization (examining the behaviour near the equilibrium using the Jacobian matrix). At this level, the key skill is computing the equilibria and interpreting phase plane behaviour.</p>'
        },
        {
          heading: '7. Summary &amp; Key Formulas',
          content:
            '<table class="cheat-table">' +
            '<tr><th>Concept</th><th>Formula / Description</th></tr>' +
            '<tr><td>Predator-prey system</td><td>$x_{n+1} = ax_n - bx_ny_n$, $y_{n+1} = cy_n + dx_ny_n$</td></tr>' +
            '<tr><td>Coexistence equilibrium</td><td>$x^* = \\frac{1-c}{d}$, $y^* = \\frac{a-1}{b}$</td></tr>' +
            '<tr><td>Trivial equilibrium</td><td>$(x^*, y^*) = (0, 0)$ — both extinct</td></tr>' +
            '<tr><td>Iteration method</td><td>Compute $(x_{n+1}, y_{n+1})$ simultaneously from $(x_n, y_n)$</td></tr>' +
            '<tr><td>Phase plane</td><td>Plot $(x_n, y_n)$ — reveals cycles, spirals, stability</td></tr>' +
            '<tr><td>Stability</td><td>Determined by whether perturbations decay (stable) or grow (unstable)</td></tr>' +
            '</table>'
        },
        {
          heading: 'Worked Examples',
          content:
            '<details class="worked-example"><summary><strong>Example 1: Computing a predator-prey system</strong></summary>' +
            '<p>Let $a = 1.2$, $b = 0.1$, $c = 0.7$, $d = 0.05$, with $x_0 = 10$, $y_0 = 5$. Compute the first 3 steps.</p>' +
            '<table class="iter-table">' +
            '<tr><th>$n$</th><th>$x_n$ (prey)</th><th>$y_n$ (predator)</th></tr>' +
            '<tr><td>0</td><td>10</td><td>5</td></tr>' +
            '<tr><td>1</td><td>$1.2(10)-0.1(10)(5)=12-5=7$</td><td>$0.7(5)+0.05(10)(5)=3.5+2.5=6$</td></tr>' +
            '<tr><td>2</td><td>$1.2(7)-0.1(7)(6)=8.4-4.2=4.2$</td><td>$0.7(6)+0.05(7)(6)=4.2+2.1=6.3$</td></tr>' +
            '<tr><td>3</td><td>$1.2(4.2)-0.1(4.2)(6.3)=5.04-2.65=2.39$</td><td>$0.7(6.3)+0.05(4.2)(6.3)=4.41+1.32=5.73$</td></tr>' +
            '</table>' +
            '<p>Prey is declining (7→4.2→2.39) as predators consume them. Predators initially rise (5→6→6.3) then may start declining as prey becomes scarce.</p>' +
            '</details>' +
            '<details class="worked-example"><summary><strong>Example 2: Finding the coexistence equilibrium</strong></summary>' +
            '<p>For the system above with $a=1.2$, $b=0.1$, $c=0.7$, $d=0.05$:</p>' +
            '<p>$x^* = \\frac{1-c}{d} = \\frac{0.3}{0.05} = 6$</p>' +
            '<p>$y^* = \\frac{a-1}{b} = \\frac{0.2}{0.1} = 2$</p>' +
            '<p>The coexistence equilibrium is $(6, 2)$ — 6 prey and 2 predators can coexist indefinitely in theory.</p>' +
            '</details>'
        },
        {
          heading: 'Practice Questions',
          content:
            '<details class="practice-q"><summary><strong>Q1.</strong> For $a=1.5$, $b=0.2$, $c=0.6$, $d=0.1$, with $x_0=5$, $y_0=3$, compute $(x_1, y_1)$ and $(x_2, y_2)$.</summary>' +
            '<p><strong>Solution:</strong> $x_1 = 1.5(5)-0.2(5)(3)=7.5-3=4.5$, $y_1=0.6(3)+0.1(5)(3)=1.8+1.5=3.3$. $x_2=1.5(4.5)-0.2(4.5)(3.3)=6.75-2.97=3.78$, $y_2=0.6(3.3)+0.1(4.5)(3.3)=1.98+1.485=3.465$.</p>' +
            '</details>' +
            '<details class="practice-q"><summary><strong>Q2.</strong> Find the coexistence equilibrium for the system in Q1.</summary>' +
            '<p><strong>Solution:</strong> $x^* = (1-0.6)/0.1 = 4$, $y^* = (1.5-1)/0.2 = 2.5$. Coexistence at $(4, 2.5)$.</p>' +
            '</details>' +
            '<details class="practice-q"><summary><strong>Q3.</strong> What does $(x^*, y^*) = (0, 0)$ represent and why is it always an equilibrium?</summary>' +
            '<p><strong>Solution:</strong> It represents extinction of both species. It\'s always an equilibrium because if $x_n=0$ and $y_n=0$, then $x_{n+1}=a(0)-b(0)(0)=0$ and $y_{n+1}=c(0)+d(0)(0)=0$ — nothing changes. Both populations stay at zero forever.</p>' +
            '</details>'
        }
      ]
    }
  };

  // ===================== Load Explanation =====================
  function loadExplanation() {
    const params = new URLSearchParams(window.location.search);
    const groupId = params.get('group') || 'difference-equations';
    const groupData = GROUP_EXPLANATIONS[groupId];

    if (!groupData) {
      explanationContent.innerHTML = '<p class="error">Explanation not found for group: ' + groupId + '</p>';
      return;
    }

    document.title = groupData.title + ' — Math Lab Explanation';
    if (explanationSubtitle) {
      explanationSubtitle.textContent = 'A complete textbook-style guide';
    }

    let html = '<h1 class="explanation-main-title">' + groupData.title + '</h1>';
    groupData.sections.forEach(function (section) {
      html += '<div class="explanation-section">';
      html += '<h2 class="explanation-section-title">' + section.heading + '</h2>';
      html += '<div class="explanation-section-content">' + section.content + '</div>';
      html += '</div>';
    });

    explanationContent.innerHTML = html;

    // Re-render KaTeX
    if (window.renderMathInElement) {
      renderMathInElement(explanationContent, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ]
      });
    }
  }

  // ===================== Boot =====================
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadExplanation);
  } else {
    loadExplanation();
  }

})();
