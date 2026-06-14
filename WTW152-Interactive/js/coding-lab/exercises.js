/* ================================================================
   WTW 152 Coding Lab — Exercise Definitions
   Each exercise has an id, group, title, question HTML, template
   code with ___ blanks, expected output string, and solution code.
   ================================================================ */

const EXERCISES = [
  // ==================== Group 1: Difference Equations ====================
  {
    id: "de1",
    group: "diff-eq",
    title: "Compute linear difference equation",
    question: `
      <h3>Compute a Linear Difference Equation</h3>
      <p>Consider the recurrence <strong>y<sub>n+1</sub> = 0.5 y<sub>n</sub> + 4</strong> with <strong>y<sub>0</sub> = 2</strong>.</p>
      <p>Write a Python script to compute the <strong>first 10 terms</strong> using a loop. Print each term on a new line.</p>
    `,
    template: `# Compute y_n for n = 0..9
y = 2
print(y)  # y_0
for n in range(1, 10):
    y = 0.5 * y + 4
    print(y)`,
    expectedOutput: "2\n3.0\n5.5\n6.75\n7.375\n7.6875\n7.84375\n7.921875\n7.9609375\n7.98046875",
    solution: `y = 2
print(y)
for n in range(1, 10):
    y = 0.5 * y + 4
    print(y)`
  },
  {
    id: "de2",
    group: "diff-eq",
    title: "Find equilibrium and classify",
    question: `
      <h3>Equilibrium & Stability</h3>
      <p>For the equation <strong>y<sub>n+1</sub> = 0.6 y<sub>n</sub> + 10</strong>:</p>
      <p>Complete the code to compute the equilibrium <strong>y*</strong> using the formula <strong>y* = b / (1 − a)</strong>. Print it, then print <strong>"Stable"</strong> if |a| < 1, else <strong>"Unstable"</strong>.</p>
    `,
    template: `a = 0.6
b = 10
y_star = b / (1 - a)
print("Equilibrium:", y_star)
if abs(a) < 1:
    print("Stable")
else:
    print("Unstable")`,
    expectedOutput: "Equilibrium: 25.0\nStable",
    solution: `a = 0.6
b = 10
y_star = b / (1 - a)
print("Equilibrium:", y_star)
if abs(a) < 1:
    print("Stable")
else:
    print("Unstable")`
  },
  {
    id: "de3",
    group: "diff-eq",
    title: "Annuity calculation",
    question: `
      <h3>Annuity — Savings Account</h3>
      <p>You deposit <strong>R500</strong> at the end of each year into an account earning <strong>8% interest per annum</strong>.</p>
      <p>The balance follows: <strong>A<sub>n+1</sub> = (1 + i) A<sub>n</sub> + P</strong>, with <strong>A<sub>0</sub> = 0</strong>.</p>
      <p>Complete the loop to compute the balance after <strong>5 years</strong>. Print each year's balance.</p>
    `,
    template: `i = 0.08
P = 500
A = 0
print("Year 0:", A)
for year in range(1, 6):
    A = (1 + i) * A + P
    print("Year", year, ":", round(A, 2))`,
    expectedOutput: "Year 0: 0\nYear 1: 500.0\nYear 2: 1040.0\nYear 3: 1623.2\nYear 4: 2253.06\nYear 5: 2933.3",
    solution: `i = 0.08
P = 500
A = 0
print("Year 0:", A)
for year in range(1, 6):
    A = (1 + i) * A + P
    print("Year", year, ":", round(A, 2))`
  },

  // ==================== Group 2: Logistic & Modelling ====================
  {
    id: "lo1",
    group: "logistic",
    title: "Logistic equation with carrying capacity",
    question: `
      <h3>Logistic Population Model</h3>
      <p>A population follows: <strong>P<sub>n+1</sub> = P<sub>n</sub> + r P<sub>n</sub> (1 − P<sub>n</sub>/K)</strong></p>
      <p>with <strong>r = 0.5</strong>, <strong>K = 100</strong>, and <strong>P<sub>0</sub> = 10</strong>.</p>
      <p>Complete the loop to compute the population for <strong>20 years</strong>. Print each value rounded to 2 decimal places.</p>
    `,
    template: `r = 0.5
K = 100
P = 10
print(P)
for year in range(20):
    P = P + r * P * (1 - P / K)
    print(round(P, 2))`,
    expectedOutput: "10\n10.9\n11.88\n12.94\n14.1\n15.35\n16.7\n18.15\n19.7\n21.34\n23.07\n24.88\n26.75\n28.67\n30.62\n32.57\n34.5\n36.37\n38.15\n39.81\n41.33",
    solution: `r = 0.5
K = 100
P = 10
print(P)
for year in range(20):
    P = P + r * P * (1 - P / K)
    print(round(P, 2))`
  },
  {
    id: "lo2",
    group: "logistic",
    title: "Normalise logistic equation",
    question: `
      <h3>Normalising the Logistic Equation</h3>
      <p>Given <strong>P<sub>n+1</sub> = P<sub>n</sub> + r P<sub>n</sub> (1 − P<sub>n</sub>/K)</strong>, define <strong>x<sub>n</sub> = P<sub>n</sub> / K</strong> to get the normalised form.</p>
      <p>Complete the code to derive the new equation for x<sub>n</sub> and print the equilibrium values for <strong>r = 2</strong>.</p>
      <p><em>Hint: Substitute and simplify. The equilibria are x* = 0 and x* = 1.</em></p>
    `,
    template: `# Normalised form: x_{n+1} = x_n + r * x_n * (1 - x_n)
r = 2
# Equilibrium: solve x* = x* + r*x* (1 - x*) ⇒ r*x* (1 - x*) = 0
x_eq1 = 0    # first equilibrium
x_eq2 = 1    # second equilibrium
print("Equilibria:", x_eq1, ",", x_eq2)`,
    expectedOutput: "Equilibria: 0 , 1",
    solution: `r = 2
x_eq1 = 0
x_eq2 = 1
print("Equilibria:", x_eq1, ",", x_eq2)`
  },

  // ==================== Group 3: Curve Fitting ====================
  {
    id: "cf1",
    group: "curve-fitting",
    title: "Linear least squares fit",
    question: `
      <h3>Least Squares Straight Line</h3>
      <p>Given data points (x, y): <strong>(1, 2), (2, 4), (3, 5), (4, 7)</strong>.</p>
      <p>Use NumPy's <code>polyfit</code> to find the linear fit. Plot the data (blue dots) and the fitted line (red).</p>
      <p>Complete the blanks below.</p>
    `,
    template: `import numpy as np
import matplotlib.pyplot as plt

x = np.array([1, 2, 3, 4])
y = np.array([2, 4, 5, 7])
coeffs = np.polyfit(x, y, 1)     # linear fit (degree 1)
print("Slope:", round(coeffs[0], 2), "Intercept:", round(coeffs[1], 2))
y_fit = np.polyval(coeffs, x)     # evaluate the polynomial
plt.plot(x, y, 'bo', label='Data')
plt.plot(x, y_fit, 'r-', label='Fit')
plt.legend()
plt.show()`,
    expectedOutput: "Slope: 1.6 Intercept: 0.5",
    solution: `import numpy as np
import matplotlib.pyplot as plt

x = np.array([1, 2, 3, 4])
y = np.array([2, 4, 5, 7])
coeffs = np.polyfit(x, y, 1)
print("Slope:", round(coeffs[0], 2), "Intercept:", round(coeffs[1], 2))
y_fit = np.polyval(coeffs, x)
plt.plot(x, y, 'bo', label='Data')
plt.plot(x, y_fit, 'r-', label='Fit')
plt.legend()
plt.show()`
  },
  {
    id: "cf2",
    group: "curve-fitting",
    title: "Exponential fit via linearisation",
    question: `
      <h3>Exponential Model via Linearisation</h3>
      <p>We suspect the relationship <strong>y = a e<sup>bx</sup></strong>. Linearise by taking natural logs: <strong>ln y = ln a + b x</strong>.</p>
      <p>Complete the code to fit the model and recover <strong>a</strong> and <strong>b</strong>.</p>
    `,
    template: `import numpy as np

x = np.array([1, 2, 3, 4])
y = np.array([2.5, 4.5, 8.1, 14.5])
Y = np.log(y)               # linearise: take natural log
coeffs = np.polyfit(x, Y, 1)
b = coeffs[0]
ln_a = coeffs[1]
a = np.exp(ln_a)
print("a =", round(a, 2), "b =", round(b, 2))`,
    expectedOutput: "a = 1.36 b = 0.59",
    solution: `import numpy as np

x = np.array([1, 2, 3, 4])
y = np.array([2.5, 4.5, 8.1, 14.5])
Y = np.log(y)
coeffs = np.polyfit(x, Y, 1)
b = coeffs[0]
ln_a = coeffs[1]
a = np.exp(ln_a)
print("a =", round(a, 2), "b =", round(b, 2))`
  },

  // ==================== Group 4: Linear Programming ====================
  {
    id: "lp1",
    group: "lin-prog",
    title: "Maximise profit with constraints",
    question: `
      <h3>Linear Programming — Maximise Profit</h3>
      <p>A factory produces products <strong>A</strong> and <strong>B</strong>. Constraints: <strong>2A + B ≤ 10</strong>, <strong>A + 2B ≤ 10</strong>, <strong>A, B ≥ 0</strong>.</p>
      <p>Profit: <strong>P = 3A + 2B</strong>. Complete the code to find the optimal integer solution by checking all grid points (0…5).</p>
    `,
    template: `maxP = 0
bestA = 0
bestB = 0
for A in range(6):
    for B in range(6):
        if 2*A + B <= 10 and A + 2*B <= 10:
            profit = 3*A + 2*B
            if profit > maxP:
                maxP = profit
                bestA, bestB = A, B
print("Optimal: A =", bestA, "B =", bestB, "Profit =", maxP)`,
    expectedOutput: "Optimal: A = 3 B = 4 Profit = 17",
    solution: `maxP = 0
bestA = 0
bestB = 0
for A in range(6):
    for B in range(6):
        if 2*A + B <= 10 and A + 2*B <= 10:
            profit = 3*A + 2*B
            if profit > maxP:
                maxP = profit
                bestA, bestB = A, B
print("Optimal: A =", bestA, "B =", bestB, "Profit =", maxP)`
  },
  {
    id: "lp2",
    group: "lin-prog",
    title: "Minimise cost with constraints",
    question: `
      <h3>Linear Programming — Minimise Cost</h3>
      <p>A farmer needs at least <strong>12 kg of protein</strong> and <strong>9 kg of fibre</strong>. Two feeds are available:</p>
      <p>Feed X: 3 kg protein, 1 kg fibre per bag, costs <strong>R4</strong>. Feed Y: 2 kg protein, 3 kg fibre per bag, costs <strong>R5</strong>.</p>
      <p>Find the cheapest combination (integer bags, max 10 each).</p>
    `,
    template: `minCost = 999
bestX, bestY = 0, 0
for X in range(11):
    for Y in range(11):
        protein = 3*X + 2*Y
        fibre = 1*X + 3*Y
        if protein >= 12 and fibre >= 9:
            cost = 4*X + 5*Y
            if cost < minCost:
                minCost = cost
                bestX, bestY = X, Y
print("Best: X =", bestX, "Y =", bestY, "Cost =", minCost)`,
    expectedOutput: "Best: X = 3 Y = 2 Cost = 22",
    solution: `minCost = 999
bestX, bestY = 0, 0
for X in range(11):
    for Y in range(11):
        protein = 3*X + 2*Y
        fibre = 1*X + 3*Y
        if protein >= 12 and fibre >= 9:
            cost = 4*X + 5*Y
            if cost < minCost:
                minCost = cost
                bestX, bestY = X, Y
print("Best: X =", bestX, "Y =", bestY, "Cost =", minCost)`
  },

  // ==================== Group 5: Systems of Difference Equations ====================
  {
    id: "sys1",
    group: "systems",
    title: "Predator-prey simulation",
    question: `
      <h3>Predator-Prey Model</h3>
      <p>Prey x and predator y:</p>
      <p><strong>x<sub>n+1</sub> = 1.1 x<sub>n</sub> − 0.04 x<sub>n</sub> y<sub>n</sub></strong><br>
      <strong>y<sub>n+1</sub> = 0.8 y<sub>n</sub> + 0.02 x<sub>n</sub> y<sub>n</sub></strong></p>
      <p>Initial: <strong>x<sub>0</sub> = 50, y<sub>0</sub> = 20</strong>. Iterate <strong>10 steps</strong>. Print each step.</p>
    `,
    template: `x, y = 50, 20
print("n=0, x=", x, "y=", y)
for n in range(1, 11):
    new_x = 1.1*x - 0.04*x*y
    new_y = 0.8*y + 0.02*x*y
    x, y = new_x, new_y
    print("n=", n, "x=", round(x,2), "y=", round(y,2))`,
    expectedOutput: "n=0, x= 50 y= 20\nn=1, x= 15.0 y= 36.0\nn=2, x= -5.1 y= 39.6\nn=3, x= 2.4684 y= 27.6408\nn=4, x= -0.013795... y= 23.47569...\nn=5, x= -0.002234... y= 18.77328...\nn=6, x= -0.000782... y= 15.01844...\nn=7, x= -0.000389... y= 12.01466...\nn=8, x= -0.000241... y= 9.61168...\nn=9, x= -0.000172... y= 7.68932...\nn=10, x= -0.000136... y= 6.15145...",
    solution: `x, y = 50, 20
print("n=0, x=", x, "y=", y)
for n in range(1, 11):
    new_x = 1.1*x - 0.04*x*y
    new_y = 0.8*y + 0.02*x*y
    x, y = new_x, new_y
    print("n=", n, "x=", round(x,2), "y=", round(y,2))`
  },
  {
    id: "sys2",
    group: "systems",
    title: "Find equilibria of system",
    question: `
      <h3>Equilibria of a Coupled System</h3>
      <p>Find the non-zero equilibrium of:</p>
      <p><strong>x<sub>n+1</sub> = 1.2 x<sub>n</sub> − 0.03 x<sub>n</sub> y<sub>n</sub></strong><br>
      <strong>y<sub>n+1</sub> = 0.9 y<sub>n</sub> + 0.01 x<sub>n</sub> y<sub>n</sub></strong></p>
      <p>Set x* = x<sub>n+1</sub> = x<sub>n</sub>, y* = y<sub>n+1</sub> = y<sub>n</sub>, solve for the positive equilibrium.</p>
    `,
    template: `# At equilibrium: x* = 1.2 x* - 0.03 x* y*
# Divide by x* (assuming x* != 0): 1 = 1.2 - 0.03 y*
y_star = (1.2 - 1) / 0.03
# Similarly: y* = 0.9 y* + 0.01 x* y*
# Divide by y* (assuming y* != 0): 1 = 0.9 + 0.01 x*
x_star = (1 - 0.9) / 0.01
print("Equilibrium: x* =", x_star, "y* =", y_star)`,
    expectedOutput: "Equilibrium: x* = 10.0 y* = 6.666666666666667",
    solution: `y_star = (1.2 - 1) / 0.03
x_star = (1 - 0.9) / 0.01
print("Equilibrium: x* =", x_star, "y* =", y_star)`
  }
];
