// formula-sheet.js – Formula content organized by theme
const formulaData = {
    theme1: {
        title: "Theme 1 – Functions & Change",
        content: `<ul>
            <li><strong>Domain & Range:</strong> $\\mathbb{R}$, intervals, set notation</li>
            <li><strong>Linear:</strong> $y = mx + b$, slope $m = \\frac{\\Delta y}{\\Delta x}$</li>
            <li><strong>Exponential:</strong> $y = a^x$, $a>0$; $y = e^{kx}$</li>
            <li><strong>Log:</strong> $y = \\ln x$, domain $(0,\\infty)$</li>
            <li><strong>Power:</strong> $y = x^a$, shapes vary</li>
            <li><strong>Polynomial:</strong> degree $n$, at most $n-1$ turning points</li>
            <li><strong>Trig:</strong> $\\sin x$, $\\cos x$, domain $\\mathbb{R}$, range $[-1,1]$</li>
            <li><strong>Shifts:</strong> $y=f(x-c)$ right, $y=f(x+c)$ left, $y=f(x)+d$ up, $y=f(x)-d$ down</li>
            <li><strong>Reflections:</strong> $y=-f(x)$ over $x$-axis, $y=f(-x)$ over $y$-axis</li>
            <li><strong>Avg ROC:</strong> $\\frac{f(b)-f(a)}{b-a}$</li>
            <li><strong>Relative change:</strong> $\\frac{\\Delta f}{f(a)}$</li>
        </ul>`
    },
    theme2: {
        title: "Theme 2 – Differentiation Rules",
        content: `<ul>
            <li><strong>Constant:</strong> $\\frac{d}{dx}(c) = 0$</li>
            <li><strong>Power:</strong> $\\frac{d}{dx}(x^n) = n x^{n-1}$</li>
            <li><strong>Product:</strong> $(fg)' = f'g + fg'$</li>
            <li><strong>Quotient:</strong> $\\left(\\frac{f}{g}\\right)' = \\frac{f'g - fg'}{g^2}$</li>
            <li><strong>Chain:</strong> $\\frac{d}{dx}[f(g(x))] = f'(g(x))\\cdot g'(x)$</li>
            <li><strong>Exponential:</strong> $\\frac{d}{dx}(e^x)=e^x$; $\\frac{d}{dx}(a^x)=a^x \\ln a$</li>
            <li><strong>Log:</strong> $\\frac{d}{dx}(\\ln x)=\\frac{1}{x}$</li>
            <li><strong>Trig:</strong> $(\\sin x)'=\\cos x$; $(\\cos x)'=-\\sin x$</li>
            <li><strong>Second derivative:</strong> $f''(x) > 0$ → concave up; $f''(x) < 0$ → concave down</li>
        </ul>`
    },
    theme3: {
        title: "Theme 3 – Exponential, Log, Absolute Value, Trig",
        content: `<ul>
            <li><strong>ln properties:</strong> $\\ln(ab)=\\ln a+\\ln b$; $\\ln(a/b)=\\ln a-\\ln b$; $\\ln(a^p)=p\\ln a$</li>
            <li><strong>Inverse:</strong> $\\ln(e^x)=x$, $e^{\\ln x}=x$ (for $x>0$)</li>
            <li><strong>Absolute value:</strong> $|x| = \\begin{cases} x & x\\ge 0 \\\\ -x & x<0 \\end{cases}$</li>
            <li><strong>Radian measure:</strong> $\\pi$ rad $= 180^\\circ$</li>
            <li><strong>Periodic:</strong> $\\sin(x+2\\pi)=\\sin x$, $\\cos(x+2\\pi)=\\cos x$</li>
        </ul>`
    },
    theme4: {
        title: "Theme 4 – Using Derivatives",
        content: `<ul>
            <li><strong>Critical point:</strong> $f'(c)=0$ or undefined</li>
            <li><strong>First derivative test:</strong> sign change of $f'$ at critical point</li>
            <li><strong>Second derivative test:</strong> $f''(c)<0$ → max, $f''(c)>0$ → min</li>
            <li><strong>Inflection point:</strong> $f''$ changes sign</li>
            <li><strong>Optimization:</strong> check critical points and endpoints on $[a,b]$</li>
        </ul>`
    },
    theme5: {
        title: "Theme 5 – Integration",
        content: `<ul>
            <li><strong>Power rule:</strong> $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ ($n\\neq -1$)</li>
            <li><strong>Exponential:</strong> $\\int e^x\\,dx = e^x + C$</li>
            <li><strong>Trig:</strong> $\\int \\sin x\\,dx = -\\cos x + C$; $\\int \\cos x\\,dx = \\sin x + C$</li>
            <li><strong>FTC:</strong> $\\int_a^b f(x)\\,dx = F(b)-F(a)$ where $F'=f$</li>
            <li><strong>Substitution:</strong> $\\int f(g(x))g'(x)\\,dx = \\int f(u)\\,du$ with $u=g(x)$</li>
        </ul>`
    },
    theme6: {
        title: "Theme 6 – Definite Integral Applications",
        content: `<ul>
            <li><strong>Area:</strong> $\\int_a^b |f(x)|\\,dx$</li>
            <li><strong>Area between curves:</strong> $\\int_a^b (f(x)-g(x))\\,dx$ (where $f\\ge g$)</li>
            <li><strong>Average value:</strong> $\\frac{1}{b-a}\\int_a^b f(x)\\,dx$</li>
            <li><strong>Total change:</strong> $F(b)-F(a) = \\int_a^b F'(x)\\,dx$</li>
        </ul>`
    },
    theme7: {
        title: "Theme 7 – Economics",
        content: `<ul>
            <li><strong>Profit:</strong> $\\pi(q) = R(q) - C(q)$</li>
            <li><strong>Marginal:</strong> $MC = C'(q)$, $MR = R'(q)$</li>
            <li><strong>Max profit:</strong> $MR = MC$ and $\\pi(q) > 0$</li>
            <li><strong>Total cost from marginal:</strong> $C(b) = C(0) + \\int_0^b C'(q)\\,dq$</li>
        </ul>`
    },
    linAlg: {
        title: "Linear Algebra",
        content: `<ul>
            <li><strong>Matrix addition:</strong> same size, add entries</li>
            <li><strong>Scalar multiplication:</strong> multiply every entry</li>
            <li><strong>Multiplication:</strong> $(m\\times n)(n\\times p) = m\\times p$; entry $c_{ij} = \\sum_k a_{ik}b_{kj}$</li>
            <li><strong>Identity:</strong> $I_n$, $AI = IA = A$</li>
            <li><strong>Transpose:</strong> $(A^T)_{ij} = a_{ji}$, $(AB)^T = B^T A^T$</li>
            <li><strong>Solving systems:</strong> augmented matrix $[A|b]$, row operations, echelon form</li>
            <li><em>Example matrix:</em> $\\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{bmatrix}$ is $2\\times3$</li>
            <li><em>Example product:</em> $\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}\\begin{bmatrix}5&6\\\\7&8\\end{bmatrix} = \\begin{bmatrix}19&22\\\\43&50\\end{bmatrix}$</li>
        </ul>`
    },
    full: {
        title: "Full Formula Sheet (all themes – expand for reference)",
        content: `<h4>Theme 1 – Functions & Change</h4>
        <ul>
            <li>Domain & Range: $\\mathbb{R}$, intervals</li>
            <li>Linear $y=mx+b$, Exponential $y=a^x$, Log $y=\\ln x$, Power $y=x^a$, Trig $\\sin x$, $\\cos x$</li>
            <li>Shifts: $f(x\\pm c)$, $f(x)\\pm d$; Reflections: $-f(x)$, $f(-x)$</li>
            <li>Avg ROC: $\\frac{f(b)-f(a)}{b-a}$</li>
        </ul>
        <h4>Theme 2 – Differentiation</h4>
        <ul>
            <li>Power, Product, Quotient, Chain, Exp, Log, Trig rules</li>
        </ul>
        <h4>Theme 3 – Exp, Log, Abs, Trig</h4>
        <ul>
            <li>$\\ln$ properties, $|x|$, radian measure</li>
        </ul>
        <h4>Theme 4 – Using Derivatives</h4>
        <ul>
            <li>Critical points, 1st/2nd derivative tests, optimization</li>
        </ul>
        <h4>Theme 5 – Integration</h4>
        <ul>
            <li>$\\int x^n\\,dx$, $\\int e^x\\,dx$, $\\int \\sin x\\,dx$, $\\int \\cos x\\,dx$, FTC, substitution</li>
        </ul>
        <h4>Theme 6 – Definite Integral Applications</h4>
        <ul>
            <li>Area, average value, total change</li>
        </ul>
        <h4>Theme 7 – Economics</h4>
        <ul>
            <li>Profit $\\pi=R-C$, $MC$, $MR$, max profit $MR=MC$</li>
        </ul>
        <h4>Linear Algebra</h4>
        <ul>
            <li>Matrix ops, transpose, solving systems $[A|b]$</li>
        </ul>`
    }
};
