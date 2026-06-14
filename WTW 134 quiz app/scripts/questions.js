// questions.js – all quiz data organized by theme
// Extracted from lecture notes, study guide, worksheets, and additional testing content
const themeData = {
    theme1: {
        name: "Theme 1 – Functions & Change",
        units: {
            "Unit 1.1 – What is a function": [
                { q: "Write in function notation: The number of species of algae, a, is a function of the number of snails per square meter, s.", a: "a = f(s)" },
                { q: "Population P = 6.5(1.04)^t (t years since 2010). Write down the domain and range in interval notation.", a: "Domain: (-∞, ∞); Range: (0, ∞)" },
                { q: "Define an increasing function and a decreasing function in terms of f(x) and x.", a: "f is increasing if f(x) increases as x increases. f is decreasing if f(x) decreases as x increases." },
                { q: "Define concave up and concave down for a function f on an interval.", a: "Concave up: graph lies above all its tangent lines on that interval. Concave down: graph lies below all its tangent lines. Linear functions are neither." },
                { q: "For P = 6.5(1.04)^t, calculate f(4) and interpret the result.", a: "f(4) = 6.5(1.04)^4 ≈ 7.60 million. In 2014 (t = 4), the population was about 7.60 million." },
                { q: "Sketch a function that is concave up and increasing on [-2,2].", a: "A curve that rises while bending upward (like the right half of a smile, e.g. y = x^2 on [0,2] shows concave up and increasing)." },
                { q: "Sketch a function that is concave down and decreasing on [-1,3].", a: "A downward curve falling from left to right, concave down and decreasing (like y = -(x-1)^2 + 2 on [1,2])." }
            ],
            "Unit 1.2 – Basic functions": [
                { q: "Name the function type for each: (a) f(x) = -4x, (b) g(x) = x^4, (c) h(x) = 4^x.", a: "(a) linear, (b) power function (even positive exponent n = 4), (c) exponential growth function (base 4 > 1)" },
                { q: "Use a graph to solve -x^2 + x + 2 ≤ 0.", a: "Graph y = -x^2 + x + 2 (downward parabola). Roots at x = -1 and x = 2. The inequality ≤ 0 holds where the graph is on or below the x-axis: x ≤ -1 or x ≥ 2. In interval notation: (-∞, -1] ∪ [2, ∞)" },
                { q: "Sketch f(x) = 1.2^x, g(x) = 0.2^x, h(x) = e^{-2x} without calculating values. Describe each.", a: "f: increasing exponential (base 1.2 > 1). g: decreasing exponential (0 < 0.2 < 1). h: decreasing exponential (k = -2 < 0). All have domain (-∞, ∞) and range (0, ∞)." },
                { q: "What is the domain of f(x) = √(x-3)?", a: "Require x-3 ≥ 0 → x ≥ 3. Domain: [3, ∞)" },
                { q: "Find the domain and range of y = ∛x (cube root of x).", a: "Domain: (-∞, ∞) (cube root is defined for all real x). Range: (-∞, ∞)." }
            ],
            "Unit 1.3 – New functions from old": [
                { q: "Given f(x) = x^4 and g(x) = 3^x, write the formulas for f(g(x)) and g(f(x)).", a: "f(g(x)) = (3^x)^4 = 3^(4x); g(f(x)) = 3^(x^4)" },
                { q: "Find the domain of f(g(x)) if f(x) = √x and g(x) = x - 5.", a: "Domain: g(x) ≥ 0 → x - 5 ≥ 0 → x ≥ 5. So domain is [5, ∞)." },
                { q: "If f(x) = 1/x and g(x) = x^2 + 1, find f(g(x)) and its domain.", a: "f(g(x)) = 1/(x^2 + 1). Since x^2 + 1 > 0 for all real x, domain is (-∞, ∞)." },
                { q: "Describe the transformation: y = f(x - 3) + 2 from y = f(x).", a: "Shift right by 3 units and up by 2 units." },
                { q: "Describe the transformation: y = -f(x) from y = f(x).", a: "Reflection over the x-axis." }
            ],
            "Unit 1.4 – Linear functions": [
                { q: "In 2005 pop = 3,490,000; 2010 pop = 3,740,000. Find linear formula P(t) in millions, t years since 2000.", a: "Points (5, 3.49) and (10, 3.74). m = 0.05. P(t) = 0.05t + 3.24." },
                { q: "Interpret the slope 0.05 in the population model.", a: "Population increases by 0.05 million (50,000) per year." },
                { q: "Estimate population in 2020.", a: "t = 20 → P = 0.05(20) + 3.24 = 4.24 million." },
                { q: "Given table (x: 20,40,60,80; y: 90.5, 89.8, 89.1, 88.4) - linear? Find formula.", a: "Yes, slope = -0.035, y = -0.035x + 91.2." },
                { q: "Given tables (r: 2,4,6,8; t: 3,5,8,12) can it be linear?", a: "Δr constant = 2, Δt: 2, 3, 4 not constant. Not linear." }
            ],
            "Unit 1.5 – Rates of change": [
                { q: "f(t) = 2t^2 + 1. Find change over [1,2].", a: "Δf = f(2) - f(1) = (8 + 1) - (2 + 1) = 6 m." },
                { q: "Same function: average rate of change from t = 1 to t = 3.", a: "(f(3)-f(1))/2 = (18+1-3)/2 = 8 m/s." },
                { q: "f(t) = 2t^2 + 1. Find relative change from f(1) to f(3) and interpret.", a: "Δf/f(1) = 16/3 ≈ 5.333 = 533.3% increase." },
                { q: "Q = 50(0.94)^t mg. Average rate of change over [2,6] and interpret.", a: "≈ (50(0.94^6 - 0.94^2))/4 ≈ -2.45 mg/hr. Quinine decreases on average 2.45 mg per hour." },
                { q: "Q = 50(0.94)^t mg. Calculate change in Q between t = 1 and t = 4.", a: "ΔQ = Q(4) - Q(1) = 50(0.94^4 - 0.94^1) ≈ 50(0.779 - 0.94) = -8.05 mg." }
            ],
            "Unit 1.6 – Continuity and derivative": [
                { q: "Find interval(s) where f(x) = ln(x + 3) is continuous.", a: "x + 3 > 0 → x > -3, continuous on (-3, ∞)." },
                { q: "Find interval(s) where g(t) = √(t - 2) is continuous.", a: "t ≥ 2, continuous on [2, ∞)." },
                { q: "Find interval(s) where h(x) = 1/(x + 1) is continuous.", a: "x ≠ -1, continuous on (-∞, -1) and (-1, ∞)." },
                { q: "Where is f(x) = |x| differentiable?", a: "Everywhere except x = 0 (corner point)." }
            ]
        }
    },
    theme2: {
        name: "Theme 2 – Differentiation",
        units: {
            "Derivatives from first principles": [
                { q: "Use the definition of the derivative: f(x) = x^2, find f'(x).", a: "f'(x) = lim_{h→0} [(x+h)^2 - x^2]/h = lim_{h→0} (2xh + h^2)/h = lim_{h→0} (2x + h) = 2x" },
                { q: "Use the definition of the derivative: f(x) = 1/x, find f'(x).", a: "f'(x) = lim_{h→0} [1/(x+h) - 1/x]/h = lim_{h→0} [-h/(h·x(x+h))] = lim_{h→0} -1/[x(x+h)] = -1/x^2" },
                { q: "Use first principles to find f'(x) for f(x) = √x.", a: "f'(x) = lim_{h→0} [√(x+h) - √x]/h = lim_{h→0} 1/[√(x+h) + √x] = 1/(2√x)" },
                { q: "Use first principles to find f'(x) for f(x) = x^3.", a: "f'(x) = lim_{h→0} [(x+h)^3 - x^3]/h = lim_{h→0} (3x^2 + 3xh + h^2) = 3x^2" },
                { q: "Use first principles to find f'(2) for f(x) = x^2 + 3x.", a: "f'(x) = lim_{h→0} [(x+h)^2 + 3(x+h) - (x^2 + 3x)]/h = lim_{h→0} (2x + h + 3) = 2x + 3. So f'(2) = 2(2) + 3 = 7." },
                { q: "Use first principles to find f'(x) for f(x) = 1/(x+2).", a: "f'(x) = lim_{h→0} [1/(x+h+2) - 1/(x+2)]/h = lim_{h→0} [-h/(h(x+h+2)(x+2))] = -1/(x+2)^2" },
                { q: "Use first principles to find f'(x) for f(x) = 2x^2 - 3x + 1.", a: "f'(x) = lim_{h→0} [2(x+h)^2 - 3(x+h) + 1 - (2x^2 - 3x + 1)]/h = lim_{h→0} (4x + 2h - 3) = 4x - 3" },
                { q: "Use first principles to find f'(x) for f(x) = x^4.", a: "f'(x) = lim_{h→0} [(x+h)^4 - x^4]/h = lim_{h→0} (4x^3 + 6x^2h + 4xh^2 + h^3) = 4x^3" },
                { q: "Use first principles to find f'(x) for f(x) = √(2x+1).", a: "f'(x) = lim_{h→0} [√(2x+2h+1) - √(2x+1)]/h = lim_{h→0} 2/[√(2x+2h+1) + √(2x+1)] = 1/√(2x+1)" },
                { q: "Use first principles to find f'(x) for f(x) = 1/(x^2).", a: "f'(x) = lim_{h→0} [1/(x+h)^2 - 1/x^2]/h = lim_{h→0} [-2x - h]/[x^2(x+h)^2] = -2/x^3" },
                { q: "Use first principles to find f'(2) for f(x) = x^3 - 4x.", a: "f'(x) = lim_{h→0} [(x+h)^3 - 4(x+h) - (x^3 - 4x)]/h = lim_{h→0} (3x^2 + 3xh + h^2 - 4) = 3x^2 - 4. So f'(2) = 3(4) - 4 = 8." },
                { q: "Use first principles to find f'(x) for f(x) = (x+1)/(x-1).", a: "f'(x) = lim_{h→0} [(x+h+1)/(x+h-1) - (x+1)/(x-1)]/h = lim_{h→0} [-2]/[(x+h-1)(x-1)] = -2/(x-1)^2" },
                { q: "Use first principles to find f'(x) for f(x) = 3√x (three times the square root of x).", a: "f'(x) = 3 · d/dx(√x) = 3 · lim_{h→0} [√(x+h) - √x]/h = 3 · 1/(2√x) = 3/(2√x)" },
                { q: "Show, using first principles, that the derivative of a constant function f(x) = c is 0.", a: "f'(x) = lim_{h→0} [c - c]/h = lim_{h→0} 0/h = 0. The derivative of any constant is zero." },
                { q: "If f(x) = ax^2 + bx + c (a, b, c constants), use first principles to find f'(x).", a: "f'(x) = lim_{h→0} [a(x+h)^2 + b(x+h) + c - (ax^2 + bx + c)]/h = lim_{h→0} (2ax + ah + b) = 2ax + b" }
            ],
            "Differentiation rules": [
                { q: "Differentiate f(x) = 3x^4 - 2x^3 + 5x - 7.", a: "f'(x) = 12x^3 - 6x^2 + 5" },
                { q: "Differentiate f(x) = x^2 e^(3x) using product rule.", a: "f'(x) = 2x e^(3x) + x^2 · 3e^(3x) = e^(3x)(2x + 3x^2)" },
                { q: "Differentiate g(x) = ln(5x^2 + 1) using chain rule.", a: "g'(x) = 1/(5x^2 + 1) · 10x = 10x/(5x^2 + 1)" },
                { q: "Differentiate h(x) = sin(x^2 + 1).", a: "h'(x) = cos(x^2 + 1) · 2x = 2x cos(x^2 + 1)" },
                { q: "Differentiate f(x) = e^(-3x) cos(2x).", a: "f'(x) = -3e^(-3x) cos(2x) + e^(-3x)(-2 sin(2x)) = -e^(-3x)(3 cos(2x) + 2 sin(2x))" },
                { q: "Differentiate f(x) = (x^2 + 1)/(x - 1) using quotient rule.", a: "f'(x) = [(2x)(x-1) - (x^2+1)(1)]/(x-1)^2 = (2x^2 - 2x - x^2 - 1)/(x-1)^2 = (x^2 - 2x - 1)/(x-1)^2" }
            ],
            "Marginal analysis (applications)": [
                { q: "If C(q) = q^3 - 6q^2 + 15q + 10, find marginal cost at q = 4.", a: "C'(q) = 3q^2 - 12q + 15; C'(4) = 48 - 48 + 15 = 15." },
                { q: "If R(q) = 50q - 0.5q^2, find marginal revenue at q = 10.", a: "R'(q) = 50 - q; R'(10) = 40." }
            ]
        }
    },
    theme3: {
        name: "Theme 3 – Exponential, Log, Absolute, Trig",
        units: {
            "Exponential equations": [
                { q: "Solve e^(-6x) = 12.", a: "-6x = ln 12 → x = -(ln 12)/6 ≈ -0.414" },
                { q: "Solve 2e^(2x) - e^(-4x) = 0.", a: "2e^(2x) = e^(-4x) → 2e^(6x) = 1 → e^(6x) = 1/2 → 6x = ln(1/2) → x = ln(1/2)/6 ≈ -0.1155" },
                { q: "Solve 5e^(-2x) = 3.", a: "e^(-2x) = 3/5 → -2x = ln(0.6) → x = -ln(0.6)/2 ≈ 0.255" }
            ],
            "Logarithmic equations": [
                { q: "Solve ln x = -0.4.", a: "x = e^(-0.4) ≈ 0.670" },
                { q: "Solve ln(x^2) = -ln(x - 2). Check domain.", a: "Domain: x > 2. Then ln(x^2) + ln(x - 2) = 0 → ln(x^2(x - 2)) = 0 → x^2(x - 2) = 1 → x^3 - 2x^2 - 1 = 0. Approx x ≈ 2.246 (valid since > 2)." },
                { q: "Solve 2 ln(2x) - ln x = 1.", a: "ln((2x)^2/x) = 1 → ln(4x) = 1 → 4x = e → x = e/4 ≈ 0.6796" }
            ],
            "Absolute value equations and inequalities": [
                { q: "For which a,b does |ax + b| > 0 have solution for all real x?", a: "If a = 0 and b = 0: |0| > 0 false for all x. If a = 0, b ≠ 0: |b| > 0 true for all x. If a ≠ 0: |ax + b| = 0 at x = -b/a, so not all x. So a = 0, b ≠ 0." },
                { q: "Solve |2x - 3| = 5.", a: "2x - 3 = 5 or 2x - 3 = -5 → 2x = 8 or 2x = -2 → x = 4 or x = -1" },
                { q: "Solve |x + 1| ≤ 3.", a: "-3 ≤ x + 1 ≤ 3 → -4 ≤ x ≤ 2" }
            ]
        }
    },
    theme4: {
        name: "Theme 4 – Using Derivatives",
        units: {
            "Critical points and tests": [
                { q: "Find critical points of f(x) = x^3 - 6x^2 + 9x + 1.", a: "f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3); critical points at x = 1, x = 3." },
                { q: "Classify the critical points from above using first derivative test.", a: "x = 1: f' changes + to - → local max (f(1) = 5). x = 3: f' changes - to + → local min (f(3) = 1)." },
                { q: "Find inflection points of f(x) = x^4 - 6x^2.", a: "f''(x) = 12x^2 - 12 = 12(x - 1)(x + 1) = 0 at x = ±1. f'' changes sign at both → inflection points at x = -1 and x = 1." }
            ],
            "Optimization on closed intervals": [
                { q: "Find global max of f(x) = 2x^3 - 9x^2 + 12x + 5 on [0,3].", a: "f'(x) = 6x^2 - 18x + 12 = 6(x - 1)(x - 2). Critical: x = 1, 2. f(0)=5, f(1)=10, f(2)=9, f(3)=14 → global max = 14 at x = 3." },
                { q: "Find global min of f(x) = x^2 - 4x + 5 on [0,3].", a: "f'(x) = 2x - 4 = 0 → x = 2 (critical). f(0)=5, f(2)=1, f(3)=2 → global min = 1 at x = 2." }
            ]
        }
    },
    theme5: {
        name: "Theme 5 – Integration",
        units: {
            "Indefinite integrals": [
                { q: "Find ∫ (3x^2 + 2x + 1) dx.", a: "x^3 + x^2 + x + C" },
                { q: "Find ∫ (e^(2x) + 1/x) dx.", a: "(1/2)e^(2x) + ln|x| + C" },
                { q: "Find ∫ (2 sin x + 3 cos x) dx.", a: "-2 cos x + 3 sin x + C" },
                { q: "Find ∫ (4x^3 - 6x^2 + 2x - 1) dx.", a: "x^4 - 2x^3 + x^2 - x + C" }
            ],
            "Definite integrals": [
                { q: "Evaluate ∫_1^3 (2x + 1) dx.", a: "[x^2 + x]_1^3 = (9 + 3) - (1 + 1) = 10" },
                { q: "Evaluate ∫_0^π sin x dx.", a: "[-cos x]_0^π = (-(-1) - (-1)) = 2" },
                { q: "Evaluate ∫_0^2 (x^3 - 2x) dx.", a: "[x^4/4 - x^2]_0^2 = (4 - 4) - 0 = 0" },
                { q: "Evaluate ∫_1^2 1/x dx.", a: "[ln|x|]_1^2 = ln 2 - ln 1 = ln 2 ≈ 0.693" }
            ],
            "Integration by substitution": [
                { q: "Evaluate ∫ 2x cos(x^2) dx using substitution.", a: "Let u = x^2, du = 2x dx → ∫ cos u du = sin u + C = sin(x^2) + C" },
                { q: "Evaluate ∫_0^1 x e^(x^2) dx.", a: "Let u = x^2, du = 2x dx → (1/2) ∫_0^1 e^u du = (1/2)(e - 1)" },
                { q: "Evaluate ∫ 3x^2 (x^3 + 1)^4 dx.", a: "Let u = x^3 + 1, du = 3x^2 dx → ∫ u^4 du = u^5/5 + C = (x^3 + 1)^5/5 + C" }
            ]
        }
    },
    theme6: {
        name: "Theme 6 – Using Definite Integral",
        units: {
            "Area between curves": [
                { q: "Find area between y = x^2 and y = x^3 from x = 0 to x = 2.", a: "∫_0^2 (x^2 - x^3) dx = [x^3/3 - x^4/4]_0^2 = (8/3 - 4) - 0 = -4/3, area = 4/3." },
                { q: "Find area under f(x) = -e^(2x) from x = 0 to x = 1.", a: "∫_0^1 (-e^(2x)) dx = [-(1/2)e^(2x)]_0^1 = -(1/2)(e^2 - 1) = (1/2)(1 - e^2). Area = (1/2)(e^2 - 1)." },
                { q: "Find the area bounded by y = x^2 and y = x.", a: "Intersection: x^2 = x → x(x - 1) = 0 → x = 0, 1. ∫_0^1 (x - x^2) dx = [x^2/2 - x^3/3]_0^1 = 1/2 - 1/3 = 1/6." }
            ],
            "Average value of a function": [
                { q: "Find average value of f(x) = x^2 on [1,4].", a: "Average = (1/3) ∫_1^4 x^2 dx = (1/3)[x^3/3]_1^4 = (1/9)(64 - 1) = 7." },
                { q: "Find average value of f(x) = sin x on [0,π].", a: "Average = (1/π) ∫_0^π sin x dx = (1/π)[-cos x]_0^π = (1/π)(1 + 1) = 2/π." }
            ]
        }
    },
    theme7: {
        name: "Theme 7 – Economics",
        units: {
            "Cost and revenue functions": [
                { q: "If C(q) = q^3 - 9q^2 + 27q + 8 and R(q) = 15q (in thousands). Find fixed costs.", a: "Fixed costs = C(0) = 8 (thousand rand)." },
                { q: "Find the cost to increase production from 300 to 500 units (q in hundreds).", a: "Cost increase = ∫_3^5 C'(q) dq = ∫_3^5 (3q^2 - 18q + 27) dq = [q^3 - 9q^2 + 27q]_3^5 = (125 - 225 + 135) - (27 - 81 + 81) = 35 - 27 = 8 (thousand rand)." },
                { q: "If C(q) = 100 + 20q and R(q) = 50q - 2q^2, find profit function π(q).", a: "π(q) = R(q) - C(q) = 50q - 2q^2 - 100 - 20q = -2q^2 + 30q - 100." },
                { q: "For π(q) = -2q^2 + 30q - 100, find q that maximizes profit.", a: "π'(q) = -4q + 30 = 0 → q = 7.5. π''(q) = -4 < 0 → max. Max profit at q = 7.5 units." }
            ],
            "Marginal analysis": [
                { q: "If C(q) = q^3 - 9q^2 + 27q + 8, find the marginal cost function.", a: "MC = C'(q) = 3q^2 - 18q + 27." },
                { q: "If R(q) = 15q, find the marginal revenue function.", a: "MR = R'(q) = 15 (constant marginal revenue)." },
                { q: "For the functions above, find the profit-maximizing quantity.", a: "Set MR = MC: 15 = 3q^2 - 18q + 12 = 0 → q^2 - 6q + 4 = 0 → q = 3 ± √5 ≈ 5.236. π''(q) = -6q + 18, at q = 5.236, π'' ≈ -13.4 < 0 → max. So q ≈ 5.236 (524 units)." }
            ]
        }
    },
    linAlg: {
        name: "Linear Algebra",
        units: {
            "Matrix basics and notation": [
                { q: "What is the size of a matrix with 3 rows and 4 columns?", a: "3 × 4 (read as '3 by 4')" },
                { q: "What does the entry a_ij represent in a matrix A?", a: "The entry in row i and column j of matrix A." },
                { q: "What is a square matrix?", a: "A matrix with the same number of rows and columns (m = n)." },
                { q: "What is the identity matrix I_n?", a: "An n × n square matrix with 1's on the main diagonal and 0's elsewhere. For any matrix A, AI = IA = A." }
            ],
            "Addition and scalar multiplication": [
                { q: "Can you add a 2×3 matrix and a 2×4 matrix? Why or why not?", a: "No. Matrices must have the same dimensions to be added." },
                { q: "Given A = [[1,2],[3,4]] and B = [[5,6],[7,8]], find A + B.", a: "A + B = [[1+5, 2+6], [3+7, 4+8]] = [[6, 8], [10, 12]]" },
                { q: "Given A = [[2, -1], [0, 3]] and B = [[1, 4], [-2, 5]], find A + 2B.", a: "A + 2B = [[2+2, -1+8], [0-4, 3+10]] = [[4, 7], [-4, 13]]" },
                { q: "Given A = [[3, 1], [-2, 0]], find 3A - 2A.", a: "3A - 2A = A = [[3, 1], [-2, 0]]" },
                { q: "What is the zero matrix O? Give an example of a 2×2 zero matrix.", a: "The zero matrix has all entries equal to 0. Example: O = [[0, 0], [0, 0]]." }
            ],
            "Matrix multiplication": [
                { q: "If A is 2×3 and B is 3×4, what is the size of AB?", a: "2 × 4" },
                { q: "If A is 2×2 and B is 2×2, is AB always equal to BA?", a: "No. Matrix multiplication is NOT commutative. In general, AB ≠ BA." },
                { q: "Given A = [[1,2],[3,4]] and B = [[0,1],[1,0]], find AB.", a: "AB = [[1·0+2·1, 1·1+2·0], [3·0+4·1, 3·1+4·0]] = [[2, 1], [4, 3]]" },
                { q: "Given A = [[1,2,3],[4,5,6]] (2×3) and B = [[7,8],[9,10],[11,12]] (3×2), find AB.", a: "AB = [[58, 64], [139, 154]]" },
                { q: "If A is 2×3 and B is 2×3, can AB be computed?", a: "No. For AB, the number of columns of A (3) must equal the number of rows of B (2). Since 3 ≠ 2, AB is undefined." },
                { q: "Given A = [[1,0],[0,1]] (I_2) and B = [[a,b],[c,d]], find AB.", a: "AB = I_2 B = B = [[a, b], [c, d]]. The identity matrix acts like 1 in multiplication." }
            ],
            "Transpose": [
                { q: "Given A = [[1,2,3],[4,5,6]] (size 2×3), find A^T and its size.", a: "A^T = [[1,4],[2,5],[3,6]] (size 3×2)" },
                { q: "What is (A^T)^T equal to?", a: "(A^T)^T = A (transposing twice gives back the original matrix)." },
                { q: "Is (AB)^T = A^T B^T true? If not, what is the correct formula?", a: "No. The correct formula is (AB)^T = B^T A^T (reverse order)." },
                { q: "Verify (A+B)^T = A^T + B^T for A = [[1,2],[3,4]], B = [[5,6],[7,8]].", a: "A+B = [[6,8],[10,12]], (A+B)^T = [[6,10],[8,12]]. A^T+B^T = [[1,3],[2,4]]+[[5,7],[6,8]] = [[6,10],[8,12]]. ✓ Verified." }
            ],
            "Properties of matrix operations": [
                { q: "Is A + B = B + A always true for matrices? Why?", a: "Yes, matrix addition is commutative because addition of real numbers is commutative." },
                { q: "Is A + (B + C) = (A + B) + C always true? What property is this?", a: "Yes, this is the associative property of matrix addition." },
                { q: "Is A(B + C) = AB + AC always true?", a: "Yes, this is the distributive property of matrix multiplication over addition (assuming sizes match)." },
                { q: "What is AI equal to? What is IA equal to? (I is the identity matrix)", a: "AI = A and IA = A, provided the sizes are compatible." }
            ],
            "Solving systems of linear equations": [
                { q: "Write the system as an augmented matrix: x + y = 5, 2x - y = 1.", a: "[[1, 1 | 5], [2, -1 | 1]]" },
                { q: "Solve using Gauss reduction: x + y = 5, 2x - y = 1.", a: "Augmented: [[1,1,5],[2,-1,1]]. R2 - 2R1: [[1,1,5],[0,-3,-9]]. Back: -3y = -9 → y = 3. x + 3 = 5 → x = 2. Solution: (2, 3)." },
                { q: "What are the three elementary row operations?", a: "1. Swap two rows. 2. Multiply a row by a nonzero constant. 3. Add a multiple of one row to another row." },
                { q: "Solve: x - 2y + 3z = 9, -x + 3y = -4, 2x - 5y + 5z = 17.", a: "Solution: (1, -1, 2). See full steps in the notes." },
                { q: "What does it mean for a linear system to be consistent?", a: "A system is consistent if it has at least one solution (i.e., there is no row of the form [0 0 ... 0 | c] with c ≠ 0 in the augmented matrix)." },
                { q: "When does a linear system have infinitely many solutions?", a: "When after row reduction, there is at least one free variable (a column without a leading 1) and the system is consistent." },
                { q: "Solve: x + 2y = 5, 2x + 4y = 10.", a: "Augmented: [[1,2,5],[2,4,10]]. R2 - 2R1: [[1,2,5],[0,0,0]]. Consistent with free variable y. x = 5 - 2y. Infinitely many solutions: (5-2y, y) for any y ∈ ℝ." },
                { q: "Solve: x + 2y = 5, 2x + 4y = 15.", a: "Augmented: [[1,2,5],[2,4,15]]. R2 - 2R1: [[1,2,5],[0,0,5]]. Row 2 gives 0 = 5, which is impossible. No solution (inconsistent system)." }
            ]
        }
    }
};
