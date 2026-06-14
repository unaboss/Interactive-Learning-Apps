/* ================================================================
   WTW 152 Coding Lab — Controller
   Handles both coding-lab.html (hub) and
   coding-lab-exercise.html?group=… (per-group exercise page)
   ================================================================ */

let currentExercise = null;
let currentGroup = null;

const GROUP_NAMES = {
  'diff-eq':       'Difference Equations',
  'logistic':      'Logistic & Modelling',
  'curve-fitting': 'Curve Fitting',
  'lin-prog':      'Linear Programming',
  'systems':       'Systems of Diff Eqs'
};

/* ---------- Detect which page we're on ---------- */
function isExercisePage() {
  return window.location.pathname.includes('coding-lab-exercise');
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initPyodide();

  if (isExercisePage()) {
    initExercisePage();
  } else {
    initHubPage();
  }

  buildDictionary();
});

/* ================================================================
   HUB PAGE — coding-lab.html
   ================================================================ */
function initHubPage() {
  buildHubSidebar();
  setupHubListeners();
}

function buildHubSidebar() {
  const groupList = document.getElementById('groupList');
  if (!groupList) return;

  for (let groupKey in GROUP_NAMES) {
    const groupTitle = GROUP_NAMES[groupKey];

    const groupDiv = document.createElement('div');
    groupDiv.className = 'sidebar-group';
    groupDiv.dataset.group = groupKey;

    const header = document.createElement('div');
    header.className = 'sidebar-group-header';
    header.innerHTML = `<span class="group-arrow">▶</span> ${groupTitle}`;
    // On hub: clicking the group header loads a default example for that group
    header.addEventListener('click', () => {
      toggleGroup(groupKey);
      loadDefaultForGroup(groupKey);
    });
    groupDiv.appendChild(header);

    const itemsDiv = document.createElement('div');
    itemsDiv.className = 'sidebar-group-items';

    const exercises = EXERCISES.filter(ex => ex.group === groupKey);
    exercises.forEach(ex => {
      const item = document.createElement('div');
      item.className = 'sidebar-item';
      item.textContent = ex.title;
      item.dataset.exerciseId = ex.id;
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        loadExercise(ex.id);
      });
      itemsDiv.appendChild(item);
    });

    groupDiv.appendChild(itemsDiv);
    groupList.appendChild(groupDiv);
  }
}

function loadDefaultForGroup(groupKey) {
  const exercises = EXERCISES.filter(ex => ex.group === groupKey);
  if (exercises.length > 0) {
    loadExercise(exercises[0].id, true);  // show solution as working example
  }
}

/* ---------- HUB Listeners ---------- */
function setupHubListeners() {
  setupCommonListeners();

  // Override "Try It Yourself" to navigate to the exercise page
  const tryBtn = document.getElementById('tryItBtn');
  if (tryBtn) {
    tryBtn.addEventListener('click', () => {
      if (currentGroup) {
        window.location.href = `coding-lab-exercise.html?group=${currentGroup}`;
      } else {
        // Default
        window.location.href = `coding-lab-exercise.html?group=diff-eq`;
      }
    });
  }
}

/* ================================================================
   EXERCISE PAGE — coding-lab-exercise.html?group=…
   ================================================================ */
function initExercisePage() {
  // Read ?group= from URL
  const params = new URLSearchParams(window.location.search);
  currentGroup = params.get('group') || 'diff-eq';

  // Set title
  const titleEl = document.getElementById('exerciseTitle');
  const sidebarTitle = document.getElementById('sidebarGroupTitle');
  if (titleEl && GROUP_NAMES[currentGroup]) {
    titleEl.innerHTML = `💻 <span class="gold">${GROUP_NAMES[currentGroup]}</span>`;
  }
  if (sidebarTitle && GROUP_NAMES[currentGroup]) {
    sidebarTitle.textContent = '📚 ' + GROUP_NAMES[currentGroup];
  }

  buildExerciseSidebar();
  setupExerciseListeners();

  // Auto-load first question for this group
  const exercises = EXERCISES.filter(ex => ex.group === currentGroup);
  if (exercises.length > 0) {
    loadExercise(exercises[0].id);
  }
}

function buildExerciseSidebar() {
  const groupList = document.getElementById('groupList');
  if (!groupList) return;

  const exercises = EXERCISES.filter(ex => ex.group === currentGroup);

  const groupDiv = document.createElement('div');
  groupDiv.className = 'sidebar-group open';
  groupDiv.dataset.group = currentGroup;

  const header = document.createElement('div');
  header.className = 'sidebar-group-header';
  header.innerHTML = `<span class="group-arrow">▼</span> Questions`;
  groupDiv.appendChild(header);

  const itemsDiv = document.createElement('div');
  itemsDiv.className = 'sidebar-group-items open';

  exercises.forEach(ex => {
    const item = document.createElement('div');
    item.className = 'sidebar-item';
    item.textContent = ex.title;
    item.dataset.exerciseId = ex.id;
    item.addEventListener('click', () => loadExercise(ex.id));
    itemsDiv.appendChild(item);
  });

  groupDiv.appendChild(itemsDiv);
  groupList.appendChild(groupDiv);
}

/* ---------- EXERCISE PAGE Listeners ---------- */
function setupExerciseListeners() {
  setupCommonListeners();

  // "Try It Yourself" opens the popup dictionary
  const tryBtn = document.getElementById('tryItBtn');
  const dictPopup = document.getElementById('dictPopup');
  if (tryBtn && dictPopup) {
    tryBtn.addEventListener('click', () => {
      dictPopup.style.display = 'flex';
    });
  }
}

/* ================================================================
   SHARED — used by both pages
   ================================================================ */

function toggleGroup(groupKey) {
  const items = document.querySelector(
    `.sidebar-group[data-group="${groupKey}"] .sidebar-group-items`
  );
  const header = document.querySelector(
    `.sidebar-group[data-group="${groupKey}"] .sidebar-group-header`
  );
  if (!items || !header) return;
  if (items.classList.contains('open')) {
    items.classList.remove('open');
    header.querySelector('.group-arrow').textContent = '▶';
  } else {
    items.classList.add('open');
    header.querySelector('.group-arrow').textContent = '▼';
  }
}

/* ---------- Load Exercise ---------- */
function loadExercise(exerciseId, showSolution) {
  const exercise = EXERCISES.find(ex => ex.id === exerciseId);
  if (!exercise) return;
  currentExercise = exercise;
  currentGroup = exercise.group;

  // Question panel
  const questionBody = document.getElementById('questionBody');
  const questionPlaceholder = document.getElementById('questionPlaceholder');
  if (questionBody && questionPlaceholder) {
    questionPlaceholder.style.display = 'none';
    questionBody.innerHTML = exercise.question;
  }
  if (questionBody && !questionPlaceholder) {
    questionBody.innerHTML = exercise.question;
  }

  // Code editor — show solution if it's a working example, else template
  const codeEditor = document.getElementById('codeEditor');
  if (codeEditor) {
    codeEditor.value = showSolution ? (exercise.solution || exercise.template) : exercise.template;
  }

  // Clear output
  clearOutput(true);

  // Highlight active sidebar item
  document.querySelectorAll('.sidebar-item').forEach(el => el.classList.remove('active'));
  const activeItem = document.querySelector(`.sidebar-item[data-exercise-id="${exerciseId}"]`);
  if (activeItem) activeItem.classList.add('active');

  // On hub page: ensure the correct group is expanded
  if (!isExercisePage()) {
    const itemsDiv = document.querySelector(
      `.sidebar-group[data-group="${currentGroup}"] .sidebar-group-items`
    );
    const header = document.querySelector(
      `.sidebar-group[data-group="${currentGroup}"] .sidebar-group-header`
    );
    if (itemsDiv && header && !itemsDiv.classList.contains('open')) {
      itemsDiv.classList.add('open');
      header.querySelector('.group-arrow').textContent = '▼';
    }
  }
}

/* ---------- Output & Running ---------- */
function clearOutput(keepPlaceholder) {
  const outputBody = document.getElementById('outputBody');
  const placeholder = document.getElementById('outputPlaceholder');
  if (outputBody) outputBody.innerHTML = '';
  if (placeholder) {
    placeholder.style.display = keepPlaceholder ? 'flex' : 'none';
  }
}

function appendOutput(text, className) {
  const outputBody = document.getElementById('outputBody');
  const placeholder = document.getElementById('outputPlaceholder');
  if (placeholder) placeholder.style.display = 'none';
  if (!outputBody) return;
  const line = document.createElement('div');
  line.className = className || 'output-line';
  line.textContent = text;
  outputBody.appendChild(line);
  outputBody.scrollTop = outputBody.scrollHeight;
}

async function runUserCode() {
  const codeEditor = document.getElementById('codeEditor');
  if (!codeEditor) return;
  const code = codeEditor.value;
  clearOutput(false);
  appendOutput('▶ Running…', 'output-line output-info');
  const result = await runPython(code);
  clearOutput(false);
  if (result.error) {
    appendOutput('❌ Error:', 'output-line output-error');
    appendOutput(result.error, 'output-line output-error');
  }
  if (result.output) {
    const lines = result.output.split('\n');
    if (lines.length && lines[lines.length - 1] === '') lines.pop();
    lines.forEach(l => appendOutput(l));
  } else if (!result.error) {
    appendOutput('(No output — add print statements to see results)', 'output-line output-info');
  }
}

async function checkSolution() {
  if (!currentExercise) return;
  const codeEditor = document.getElementById('codeEditor');
  if (!codeEditor) return;
  const userCode = codeEditor.value;

  clearOutput(false);
  appendOutput('🔍 Checking…', 'output-line output-info');
  const result = await runPython(userCode);
  clearOutput(false);

  if (result.error) {
    appendOutput('❌ Your code has an error. Fix it and try again.', 'output-line output-error');
    appendOutput(result.error, 'output-line output-error');
    return;
  }

  const expected = currentExercise.expectedOutput.trim();
  const got = result.output.trim();

  if (got === expected) {
    appendOutput('✅ Correct! Well done — your solution matches the expected output.', 'output-line');
  } else {
    appendOutput('❌ Not quite. Here is a comparison:', 'output-line output-error');
    appendOutput('── Expected output ──', 'output-line');
    appendOutput(expected, 'output-line');
    appendOutput('── Your output ──', 'output-line');
    appendOutput(got || '(empty)', 'output-line');
  }
}

function resetEditor() {
  if (!currentExercise) return;
  const codeEditor = document.getElementById('codeEditor');
  if (codeEditor) {
    codeEditor.value = currentExercise.template;
  }
  clearOutput(true);
}

/* ---------- Event Listeners (shared) ---------- */
function setupCommonListeners() {
  const runBtn   = document.getElementById('runBtn');
  const checkBtn = document.getElementById('checkBtn');
  const resetBtn = document.getElementById('resetBtn');
  const clearBtn = document.getElementById('clearOutputBtn');
  const dictPopup    = document.getElementById('dictPopup');
  const dictCloseBtn = document.getElementById('dictCloseBtn');

  if (runBtn)   runBtn.addEventListener('click', runUserCode);
  if (checkBtn) checkBtn.addEventListener('click', checkSolution);
  if (resetBtn) resetBtn.addEventListener('click', resetEditor);
  if (clearBtn) clearBtn.addEventListener('click', () => clearOutput(true));

  if (dictCloseBtn && dictPopup) {
    dictCloseBtn.addEventListener('click', () => {
      dictPopup.style.display = 'none';
    });
  }
  if (dictPopup) {
    dictPopup.addEventListener('click', (e) => {
      if (e.target === dictPopup) dictPopup.style.display = 'none';
    });
  }

  // Keyboard shortcut: Ctrl+Enter to run
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      const codeEditor = document.getElementById('codeEditor');
      if (codeEditor && document.activeElement === codeEditor) {
        e.preventDefault();
        runUserCode();
      }
    }
  });
}

/* ---------- Build Dictionary Content ---------- */
function buildDictionary() {
  const dictBody = document.getElementById('dictBody');
  if (!dictBody) return;
  dictBody.innerHTML = `
    <h4>📦 Importing Modules</h4>
    <pre>import matplotlib.pyplot as plt
import numpy as np
import sympy as sp</pre>

    <h4>🔢 NumPy Basics</h4>
    <table>
      <tr><th>Code</th><th>Description</th></tr>
      <tr><td><code>np.array([1, 2, 3])</code></td><td>Create an array</td></tr>
      <tr><td><code>np.linspace(0, 1, 10)</code></td><td>10 evenly spaced points from 0 to 1</td></tr>
      <tr><td><code>np.polyfit(x, y, deg)</code></td><td>Fit a polynomial of given degree</td></tr>
      <tr><td><code>np.polyval(coeffs, x)</code></td><td>Evaluate a polynomial at x</td></tr>
      <tr><td><code>np.log(y)</code></td><td>Natural logarithm (ln)</td></tr>
      <tr><td><code>np.exp(x)</code></td><td>Exponential (e<sup>x</sup>)</td></tr>
      <tr><td><code>np.sum(arr)</code></td><td>Sum of array elements</td></tr>
      <tr><td><code>np.mean(arr)</code></td><td>Mean of array elements</td></tr>
    </table>

    <h4>📈 Matplotlib — Basic Plotting</h4>
    <pre>plt.plot(x, y, 'ro-', label='Data')   # red circles + line
plt.scatter(x, y, s=50, color='blue')  # scatter plot
plt.xlabel('x label')
plt.ylabel('y label')
plt.title('Graph title')
plt.legend()
plt.grid(True)
plt.show()</pre>
    <table>
      <tr><th>Format string</th><th>Description</th></tr>
      <tr><td><code>'r-'</code></td><td>Red solid line</td></tr>
      <tr><td><code>'bo'</code></td><td>Blue circles (no line)</td></tr>
      <tr><td><code>'g^'</code></td><td>Green triangles</td></tr>
      <tr><td><code>'k--'</code></td><td>Black dashed line</td></tr>
      <tr><td><code>'m:'</code></td><td>Magenta dotted line</td></tr>
    </table>

    <h4>🧮 SymPy — Symbolic Math</h4>
    <pre>import sympy as sp
x = sp.Symbol('x')
expr = x**2 + 3*x + 2
sp.solve(expr, x)         # solve expr = 0
sp.diff(x**3, x)          # derivative</pre>

    <h4>🔄 Loops &amp; Logic</h4>
    <pre>for i in range(5, 10):      # i = 5,6,7,8,9
    if i % 2 == 0:
        print(i, "is even")

while x < 100:
    x = 2*x + 1</pre>

    <h4>📋 Functions</h4>
    <pre>def f(n):
    """Return n-th term."""
    if n == 0:
        return 1
    return 0.5 * f(n-1) + 4</pre>

    <h4>🔤 Strings &amp; Printing</h4>
    <pre>print("x =", x)                    # print with variable
print(f"x = {x:.2f}")             # f-string with 2 decimals
print(round(3.14159, 2))          # → 3.14</pre>
  `;
}
