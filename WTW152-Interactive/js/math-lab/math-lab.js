/**
 * math-lab.js — Math Lab Controller (Phase 1, Restructured)
 * 
 * Features:
 * - Collapsible sidebar with 5 lecture groups
 * - Math-focused lecture summaries
 * - 📖 Explanation button → explanation.html?group=<id>
 * - ▶️ Execute button → coding-lab.html?lecture=<id>
 * 
 * Data is embedded to avoid CORS issues with file:// protocol.
 */

(function () {
  'use strict';

  // ===================== DOM References =====================
  const lectureListEl = document.getElementById('lectureList');
  const contentAreaEl = document.getElementById('contentArea');

  // ===================== State =====================
  let activeId = null;
  let expandedGroups = {}; // { groupId: true/false }

  // ===================== Lecture Groups =====================
  const LECTURE_GROUPS = [
    {
      id: 'difference-equations',
      title: 'Difference Equations',
      lectures: ['L11', 'L12']
    },
    {
      id: 'logistic-modelling',
      title: 'Logistic & Modelling',
      lectures: ['L15', 'L16']
    },
    {
      id: 'curve-fitting',
      title: 'Curve Fitting',
      lectures: ['L17', 'L18', 'L19', 'L20']
    },
    {
      id: 'linear-programming',
      title: 'Linear Programming',
      lectures: ['L21', 'L22', 'L23']
    },
    {
      id: 'systems-diff-eq',
      title: 'Systems of Diff Eqs',
      lectures: ['L24']
    }
  ];

  // ===================== Math-Focused Lecture Data =====================
  const MATH_LECTURES = {
    L11: {
      id: 'L11',
      title: 'Linear Difference Equations (Part 1)',
      group: 'difference-equations',
      topics: [
        'Definition of a linear first-order difference equation',
        'Initial value problems',
        'Arithmetic progression (when a = 1)',
        'Geometric progression (when b = 0)',
        'Equilibrium / steady-state solution',
        'Iterative solution method'
      ],
      formulas: [
        'y_{n+1} = a y_n + b',
        'y_0 \\text{ given}',
        '\\text{Arithmetic: } y_n = y_0 + n b',
        '\\text{Geometric: } y_n = a^n y_0',
        '\\text{Equilibrium: } y^* = \\frac{b}{1-a} \\ (a \\neq 1)'
      ],
      description: 'A linear difference equation describes how a quantity changes in discrete steps. The general form is y_{n+1} = a y_n + b, where a is the multiplier and b is the constant added each step. When a = 1, the sequence grows arithmetically (constant addition). When b = 0, it grows geometrically (constant multiplication). The equilibrium is the value where y_{n+1} = y_n, meaning the sequence stops changing.'
    },
    L12: {
      id: 'L12',
      title: 'Stability Analysis of Linear Difference Equations',
      group: 'difference-equations',
      topics: [
        'Equilibrium as a constant solution',
        'Stability: attracting vs repelling equilibria',
        'Condition for stability: |a| < 1',
        'Condition for instability: |a| > 1',
        'Oscillation when a < 0',
        'Monotonic behaviour when a > 0',
        'Real-world applications (savings, population)'
      ],
      formulas: [
        'y_{n+1} = a y_n + b',
        '\\text{Stable if } |a| < 1',
        '\\text{Unstable if } |a| > 1',
        '\\text{Oscillates if } a < 0',
        '\\text{Monotonic if } a > 0'
      ],
      description: 'Stability analysis determines whether a system settles toward equilibrium or diverges away. If |a| < 1, small disturbances shrink over time — the equilibrium is stable (attracting). If |a| > 1, disturbances grow — the equilibrium is unstable (repelling). The sign of a determines if the approach is monotonic (a > 0) or oscillating (a < 0). Real-world applications include savings accounts (stable if interest rate is reasonable) and population models.'
    },
    L15: {
      id: 'L15',
      title: 'The Logistic Map (Nonlinear Dynamics)',
      group: 'logistic-modelling',
      topics: [
        'Nonlinear difference equations',
        'Logistic map definition',
        'Carrying capacity concept',
        'Behaviour regimes: extinction, stability, periodicity, chaos',
        'Bifurcation and period-doubling'
      ],
      formulas: [
        'y_{n+1} = r y_n (1 - y_n)',
        '0 \\leq y_n \\leq 1',
        '0 \\leq r \\leq 4'
      ],
      description: 'The logistic map is a nonlinear difference equation that models population growth with limited resources. Despite its simplicity, it exhibits surprisingly complex behaviour. For 0 < r < 1, the population dies out. For 1 < r < 3, it stabilises at a fixed value. For 3 < r < 3.57, the population oscillates between 2, 4, 8... values (period-doubling). For r > 3.57, the behaviour becomes chaotic — sensitive to initial conditions.'
    },
    L16: {
      id: 'L16',
      title: 'Modelling with Difference Equations',
      group: 'logistic-modelling',
      topics: [
        'Constructing models from real data',
        'Growth factor: y_{n+1} / y_n',
        'Estimating model parameters',
        'Comparing model predictions to data'
      ],
      formulas: ['y_{n+1} = f(y_n)', '\\text{Growth factor } g = \\frac{y_{n+1}}{y_n}'],
      description: 'Modelling transforms real-world data into mathematical equations. The growth factor g = y_{n+1}/y_n measures proportional change. If g is constant, the data follows geometric/exponential growth. If g decreases as y increases, a logistic model may be appropriate. Building models requires identifying patterns, estimating parameters, and validating predictions against actual data.'
    },
    L17: {
      id: 'L17',
      title: 'Curve Fitting: Principles',
      group: 'curve-fitting',
      topics: [
        'What is curve fitting?',
        'Model selection (linear, exponential, power)',
        'Least squares principle',
        'Measuring fit quality (residuals)'
      ],
      formulas: [
        'y = mx + b \\text{ (linear)}',
        'y = ae^{bx} \\text{ (exponential)}',
        'y = ax^b \\text{ (power law)}',
        '\\text{Residual } = y_{\\text{actual}} - y_{\\text{predicted}}'
      ],
      description: 'Curve fitting finds the mathematical function that best matches observed data. The least squares method minimises the sum of squared residuals (differences between actual and predicted values). Choosing the right model type is essential: linear for constant-rate change, exponential for proportional growth, power law for scaling relationships.'
    },
    L18: {
      id: 'L18',
      title: 'Linearizing Nonlinear Data',
      group: 'curve-fitting',
      topics: [
        'Transforming variables to linearise relationships',
        'Logarithmic transformation for exponential data',
        'Log-log transformation for power law data',
        'Semi-log and log-log plots',
        'Interpreting transformed vs original parameters'
      ],
      formulas: [
        'y = ae^{bx} \\Rightarrow \\ln y = \\ln a + bx',
        'y = ax^b \\Rightarrow \\log y = \\log a + b \\log x'
      ],
      description: 'Linearization transforms nonlinear relationships into straight lines, making them easier to fit and analyse. For exponential data y = ae^{bx}, taking the natural logarithm of y gives a linear relationship in x. For power law data y = ax^b, taking logs of both variables gives a linear relationship in log-log space. The slope and intercept of the transformed line reveal the original parameters.'
    },
    L19: {
      id: 'L19',
      title: 'Curve Fitting: Practice and Comparison',
      group: 'curve-fitting',
      topics: [
        'Applying fitting techniques to multiple datasets',
        'Comparing linear, exponential, and power models',
        'Evaluating which model fits best',
        'Interpreting fitted parameters in context'
      ],
      formulas: [],
      description: 'Practice applying curve fitting to various datasets. The key skill is choosing the appropriate model type and evaluating fit quality. Visual inspection of residuals helps identify systematic errors. The best model balances accuracy (low residuals) with simplicity (fewer parameters).'
    },
    L20: {
      id: 'L20',
      title: 'Spreadsheet Modelling Concepts',
      group: 'curve-fitting',
      topics: [
        'Tabular data organisation',
        'Formulas and cell references',
        'Trendlines and basic fitting in spreadsheets'
      ],
      formulas: [],
      description: 'Spreadsheets provide a visual, accessible way to work with data and mathematical models. Key concepts include organising data in tables, using formulas with cell references, and adding trendlines to charts. Spreadsheets are useful for quick data exploration before more rigorous analysis.'
    },
    L21: {
      id: 'L21',
      title: 'Linear Programming: Formulation',
      group: 'linear-programming',
      topics: [
        'Linear programming problem structure',
        'Decision variables and objective function',
        'Constraints and feasible region',
        'Graphical solution for 2-variable problems',
        'Corner point theorem'
      ],
      formulas: [
        '\\text{Maximise } Z = c_1 x_1 + c_2 x_2',
        '\\text{Subject to } a_{11}x_1 + a_{12}x_2 \\leq b_1',
        'x_1 \\geq 0, \\ x_2 \\geq 0'
      ],
      description: 'Linear programming (LP) optimises a linear objective function subject to linear constraints. Decision variables represent quantities we can control. The objective function measures what we want to maximise (profit) or minimise (cost). Constraints represent limitations (resources, time, budget). The feasible region contains all solutions satisfying all constraints. The optimal solution always occurs at a corner point of this region.'
    },
    L22: {
      id: 'L22',
      title: 'Linear Programming: Sensitivity Analysis',
      group: 'linear-programming',
      topics: [
        'Binding vs non-binding constraints',
        'Shadow prices (dual values)',
        'Sensitivity to parameter changes',
        'Interpreting LP solutions'
      ],
      formulas: [],
      description: 'Sensitivity analysis examines how the optimal solution changes when problem parameters change. A binding constraint actively restricts the optimal solution; relaxing it would improve the objective. The shadow price measures how much the objective would improve per unit increase in a constraint\'s right-hand side. Understanding sensitivity is crucial for real-world decision-making.'
    },
    L23: {
      id: 'L23',
      title: 'The Transportation Problem',
      group: 'linear-programming',
      topics: [
        'Transportation problem structure',
        'Supply, demand, and cost matrices',
        'Optimal transport as a network flow',
        'Balancing supply and demand'
      ],
      formulas: ['\\text{Minimise } \\sum_i \\sum_j c_{ij} x_{ij}'],
      description: 'The transportation problem is a special type of LP that minimises shipping costs from multiple sources to multiple destinations. Each source has a supply limit, each destination has a demand requirement, and each route has a per-unit cost. The solution finds the cheapest way to satisfy all demands without exceeding any supply. This extends naturally to network flow problems.'
    },
    L24: {
      id: 'L24',
      title: 'Systems of Difference Equations',
      group: 'systems-diff-eq',
      topics: [
        'Coupled difference equations',
        'Predator-prey (Lotka-Volterra) models',
        'Equilibrium points in 2D systems',
        'Phase plane analysis',
        'Cyclic behaviour and stability'
      ],
      formulas: [
        'x_{n+1} = a x_n - b x_n y_n',
        'y_{n+1} = c y_n + d x_n y_n',
        'a, b, c, d > 0'
      ],
      description: 'Systems of difference equations model interacting quantities. The Lotka-Volterra predator-prey model describes how predator and prey populations change together: prey (x) grow naturally but are eaten by predators (y); predators (y) decline without prey but thrive when prey is abundant. The system produces cyclic behaviour where predator and prey populations oscillate. Phase plane plots (x vs y) reveal these cycles as closed loops.'
    }
  };

  // ===================== Group Explanation Titles =====================
  const GROUP_TITLES = {
    'difference-equations': 'Difference Equations',
    'logistic-modelling': 'Logistic Growth and Modelling',
    'curve-fitting': 'Curve Fitting and Linearization',
    'linear-programming': 'Linear Programming',
    'systems-diff-eq': 'Systems of Difference Equations'
  };

  // ===================== Initialisation =====================
  function init() {
    // Start with all groups expanded
    LECTURE_GROUPS.forEach(function (g) {
      expandedGroups[g.id] = true;
    });
    renderSidebar();
  }

  // ===================== Sidebar Rendering =====================
  function renderSidebar() {
    lectureListEl.innerHTML = '';

    LECTURE_GROUPS.forEach(function (group) {
      var groupDiv = document.createElement('div');
      groupDiv.className = 'sidebar-group';

      // Group header (clickable to expand/collapse)
      var header = document.createElement('div');
      header.className = 'group-header';
      header.dataset.group = group.id;
      header.innerHTML = '<span class="group-arrow">' + (expandedGroups[group.id] ? '▼' : '▶') + '</span>' +
                         '<span class="group-title">' + group.title + '</span>' +
                         '<span class="group-count">' + group.lectures.length + '</span>';
      header.addEventListener('click', function (e) {
        e.preventDefault();
        toggleGroup(group.id);
      });
      groupDiv.appendChild(header);

      // Group children (lecture items)
      var children = document.createElement('div');
      children.className = 'group-children';
      if (!expandedGroups[group.id]) {
        children.style.display = 'none';
      }

      group.lectures.forEach(function (lectId) {
        var lect = MATH_LECTURES[lectId];
        if (!lect) return;

        var a = document.createElement('a');
        a.className = 'sidebar-item';
        a.dataset.id = lect.id;
        var shortTitle = lect.title.length > 40 ? lect.title.slice(0, 40) + '…' : lect.title;
        a.innerHTML = '<strong>' + lect.id + '</strong> ' + shortTitle;
        a.addEventListener('click', function (e) {
          e.preventDefault();
          selectLecture(lect.id);
        });
        children.appendChild(a);
      });

      groupDiv.appendChild(children);
      lectureListEl.appendChild(groupDiv);
    });
  }

  // ===================== Toggle Group =====================
  function toggleGroup(groupId) {
    expandedGroups[groupId] = !expandedGroups[groupId];
    renderSidebar();

    // Re-highlight active lecture if one is selected
    if (activeId) {
      var activeEl = document.querySelector('.sidebar-item[data-id="' + activeId + '"]');
      if (activeEl) activeEl.classList.add('active');

      // Ensure the parent group of active lecture is visible (scroll into view)
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }

  // ===================== Select Lecture =====================
  function selectLecture(lectureId) {
    // Update active state in sidebar
    if (activeId) {
      var prev = document.querySelector('.sidebar-item[data-id="' + activeId + '"]');
      if (prev) prev.classList.remove('active');
    }
    var current = document.querySelector('.sidebar-item[data-id="' + lectureId + '"]');
    if (current) {
      current.classList.add('active');
      // Ensure the parent group is expanded and visible
      var parentGroup = current.closest('.sidebar-group');
      if (parentGroup) {
        var header = parentGroup.querySelector('.group-header');
        if (header) {
          var gId = header.dataset.group;
          if (!expandedGroups[gId]) {
            expandedGroups[gId] = true;
            renderSidebar();
            // Re-query current after re-render
            current = document.querySelector('.sidebar-item[data-id="' + lectureId + '"]');
            if (current) current.classList.add('active');
          }
        }
      }
    }
    activeId = lectureId;

    // Find lecture data
    var lect = MATH_LECTURES[lectureId];
    if (!lect) {
      contentAreaEl.innerHTML = '<p class="error">Lecture not found.</p>';
      return;
    }

    // Find which group this lecture belongs to
    var groupId = lect.group || '';
    var groupTitle = GROUP_TITLES[groupId] || '';

    // Build content HTML
    var html = '<div class="lecture-content">';

    // Title
    html += '<h1 class="lecture-main-title">' + lect.id + ': ' + lect.title + '</h1>';

    // Badge showing which group it belongs to
    html += '<div class="lecture-group-badge gold-badge">' + groupTitle + '</div>';

    // Topics
    if (lect.topics && lect.topics.length > 0) {
      html += '<div class="topics-section">' +
                 '<h3>Topics Covered</h3>' +
                 '<ul class="topics-list">';
      lect.topics.forEach(function (topic) {
        html += '<li>' + topic + '</li>';
      });
      html += '</ul></div>';
    }

    // Formulas
    if (lect.formulas && lect.formulas.length > 0) {
      html += '<div class="formulas-section">' +
                 '<h3>Key Formulas</h3>' +
                 '<div class="formulas-list">';
      lect.formulas.forEach(function (formula) {
        html += '<div class="formula">$$' + formula + '$$</div>';
      });
      html += '</div></div>';
    }

    // Description (math-focused summary)
    if (lect.description) {
      html += '<div class="description-section">' +
                 '<h3>Summary</h3>' +
                 '<p>' + lect.description + '</p>' +
               '</div>';
    }

    // Action Buttons
    html += '<div class="action-buttons">' +
              '<a href="explanation.html?group=' + groupId + '" class="btn-gold btn-explanation">' +
                '📖 Explanation' +
              '</a>' +
              '<a href="coding-lab.html?lecture=' + lect.id + '" class="btn-gold btn-execute">' +
                '▶️ Execute' +
              '</a>' +
            '</div>';

    html += '</div>';
    contentAreaEl.innerHTML = html;

    // Re-render KaTeX if available
    if (window.renderMathInElement) {
      renderMathInElement(contentAreaEl, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ]
      });
    }
  }

  // ===================== Boot =====================
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
