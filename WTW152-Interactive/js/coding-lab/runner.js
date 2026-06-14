/* ================================================================
   WTW 152 Coding Lab — Python Runner (Pyodide)
   ================================================================ */

let pyodide = null;
let pyReady = false;

async function initPyodide() {
  const statusEl = document.getElementById('pyStatus');
  const runBtn = document.getElementById('runBtn');
  const checkBtn = document.getElementById('checkBtn');
  if (statusEl) statusEl.textContent = '⏳ Loading Python...';
  if (runBtn) runBtn.disabled = true;
  if (checkBtn) checkBtn.disabled = true;

  try {
    pyodide = await loadPyodide();

    // Load NumPy and Matplotlib so user code can import them
    if (statusEl) statusEl.textContent = '📦 Loading NumPy...';
    await pyodide.loadPackage(['numpy', 'matplotlib']);

    pyReady = true;
    if (statusEl) statusEl.textContent = '✅ Ready';
    if (runBtn) runBtn.disabled = false;
    if (checkBtn) checkBtn.disabled = false;
  } catch (e) {
    if (statusEl) statusEl.textContent = '❌ Failed to load';
    console.error('Pyodide failed to load:', e);
  }
}

/**
 * Run user code and return captured output as string.
 * @param {string} code
 * @returns {Promise<{output: string, error: string|null}>}
 */
async function runPython(code) {
  if (!pyReady) {
    return { output: '', error: 'Pyodide is not ready yet. Please refresh the page.' };
  }

  // Always reset any stale stdout handler first
  pyodide.setStdout({ batched: () => {} });

  let output = '';
  try {
    // Use Pyodide's native stdout capture (reliable, official API)
    pyodide.setStdout({
      batched: (msg) => { output += msg + '\n'; }
    });
    await pyodide.runPythonAsync(code);
    return { output, error: null };
  } catch (e) {
    return { output, error: e.toString() };
  } finally {
    // Always reset stdout handler so future runs aren't corrupted
    pyodide.setStdout({ batched: () => {} });
  }
}

// Expose to global scope
window.runPython = runPython;
window.initPyodide = initPyodide;
