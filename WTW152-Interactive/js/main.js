/* ===== WTW 152 Interactive Explorer — Main JS ===== */
/* Navigation & Shared Utilities                        */

/**
 * Navigate to a page within the app.
 * @param {string} page - 'math-lab' or 'coding-lab'
 */
function goToPage(page) {
  var basePath = getBasePath();
  switch (page) {
    case 'math-lab':
      window.location.href = basePath + 'pages/math-lab.html';
      break;
    case 'coding-lab':
      window.location.href = basePath + 'pages/coding-lab.html';
      break;
    default:
      console.warn('Unknown page:', page);
  }
}

/**
 * Navigate back to the home page.
 */
function goHome() {
  window.location.href = getBasePath() + 'index.html';
}

/**
 * Compute the base path relative to the current page.
 * If the current page is in a subfolder (e.g. /pages/), we need "../".
 */
function getBasePath() {
  var path = window.location.pathname;
  if (path.indexOf('/pages/') !== -1) {
    return '../';
  }
  return './';
}

/**
 * Load a CSS file dynamically.
 * @param {string} href - path to the CSS file
 */
function loadCSS(href) {
  var link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  document.head.appendChild(link);
}

/**
 * Load a JS file dynamically and call a callback when loaded.
 * @param {string} src - path to the JS file
 * @param {function} callback - optional callback
 */
function loadScript(src, callback) {
  var script = document.createElement('script');
  script.src = src;
  script.onload = callback || function(){};
  script.onerror = function() {
    console.error('Failed to load script:', src);
  };
  document.body.appendChild(script);
}

/**
 * Display a placeholder message in a container.
 * @param {string} containerId - the id of the container element
 * @param {string} icon - emoji or text icon
 * @param {string} message - placeholder text
 */
function showPlaceholder(containerId, icon, message) {
  var container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML =
    '<div class="placeholder-content">' +
      '<div class="placeholder-icon">' + (icon || '🔜') + '</div>' +
      '<p>' + (message || 'Coming soon...') + '</p>' +
    '</div>';
}

/* ===== Initialize on page load ===== */
document.addEventListener('DOMContentLoaded', function() {
  // Any global init can go here
  console.log('WTW 152 Interactive Explorer loaded.');
});
