// app.js - WTW 134 Quiz App - v3.4 (fixed: event delegation, source/difficulty, math rendering)
(function() {
    'use strict';

    let mathJaxRendering = false;

    var currentTheme = null;
    var currentUnit = null;
    var currentCards = [];

    var mainContent = document.getElementById('main-content');
    var actionBar = document.getElementById('action-bar');
    var mainNav = document.getElementById('main-nav');
    var randomTestBtn = document.getElementById('random-test-btn');
    var progressBars = document.getElementById('progress-bars');

    // ===== LOCALSTORAGE =====
    function getProgress() {
        try { return JSON.parse(localStorage.getItem('wtw134_progress') || '{}'); }
        catch(e) { return {}; }
    }
    function saveProgress(p) {
        localStorage.setItem('wtw134_progress', JSON.stringify(p));
    }

    function cardId(themeKey, unitName, idx) {
        return themeKey + '|||' + unitName + '|||' + idx;
    }

    function getCardStatus(themeKey, unitName, idx) {
        var p = getProgress();
        var id = cardId(themeKey, unitName, idx);
        return p[id] ? p[id].status : null;
    }

    function markCard(themeKey, unitName, idx, status) {
        var p = getProgress();
        var id = cardId(themeKey, unitName, idx);
        if (!p[id]) p[id] = {};
        p[id].status = status;
        p[id].ts = Date.now();
        saveProgress(p);
        updateAllProgress();
    }

    window.resetAllProgress = function() {
        if (confirm('Reset ALL progress? This cannot be undone.')) {
            localStorage.removeItem('wtw134_progress');
            updateAllProgress();
            if (currentTheme && currentUnit && currentCards.length > 0) {
                renderQuiz(currentTheme, currentUnit, currentCards);
            }
        }
    };

    // ===== COUNT & PROGRESS =====
    function countCardsByTheme() {
        var total = {}, known = {}, unknown = {}, seen = {};
        var allTotal = 0, allKnown = 0, allUnknown = 0, allSeen = 0;
        var p = getProgress();

        for (var tKey in themeData) {
            if (!themeData.hasOwnProperty(tKey)) continue;
            total[tKey] = 0; known[tKey] = 0; unknown[tKey] = 0; seen[tKey] = 0;
            var units = themeData[tKey].units;
            for (var uName in units) {
                if (!units.hasOwnProperty(uName)) continue;
                var arr = units[uName];
                for (var ci = 0; ci < arr.length; ci++) {
                    total[tKey]++; allTotal++;
                    var st = getCardStatus(tKey, uName, ci);
                    if (st === 'known') { known[tKey]++; allKnown++; }
                    else if (st === 'unknown') { unknown[tKey]++; allUnknown++; }
                    if (st) { seen[tKey]++; allSeen++; }
                }
            }
        }
        return { total:total, known:known, unknown:unknown, seen:seen, allTotal:allTotal, allKnown:allKnown, allUnknown:allUnknown, allSeen:allSeen };
    }

    function updateAllProgress() {
        if (!progressBars) return;
        var stats = countCardsByTheme();
        var html = '';

        var overallPct = stats.allTotal > 0 ? Math.round((stats.allKnown / stats.allTotal) * 100) : 0;
        var overallColor = overallPct >= 80 ? '#2e7d32' : overallPct >= 50 ? '#b8860b' : '#c62828';
        html += '<div class="theme-progress">' +
            '<div class="theme-label">📊 Overall</div>' +
            '<div class="bar-bg"><div class="bar-fill" style="width:' + overallPct + '%;background:' + overallColor + ';"></div></div>' +
            '<div class="theme-stats">' +
            '<span class="stat-known">✅ ' + stats.allKnown + '</span>' +
            '<span class="stat-unknown">❌ ' + stats.allUnknown + '</span>' +
            '<span class="stat-total">📝 ' + stats.allTotal + '</span>' +
            '<span class="stat-pct">' + overallPct + '%</span></div></div>';

        var themeKeys = ['theme1','theme2','theme3','theme4','theme5','theme6','theme7','linAlg'];
        var themeNames = { theme1:'Theme 1', theme2:'Theme 2', theme3:'Theme 3', theme4:'Theme 4', theme5:'Theme 5', theme6:'Theme 6', theme7:'Theme 7', linAlg:'Lin Alg' };

        for (var ti = 0; ti < themeKeys.length; ti++) {
            var tk = themeKeys[ti];
            var t = stats.total[tk] || 0;
            if (t === 0) continue;
            var k = stats.known[tk] || 0;
            var u = stats.unknown[tk] || 0;
            var pct = Math.round((k / t) * 100);
            var color = pct >= 80 ? '#2e7d32' : pct >= 50 ? '#b8860b' : '#c62828';
            html += '<div class="theme-progress">' +
                '<div class="theme-label">' + themeNames[tk] + '</div>' +
                '<div class="bar-bg"><div class="bar-fill" style="width:' + pct + '%;background:' + color + ';"></div></div>' +
                '<div class="theme-stats">' +
                '<span class="stat-known">✅ ' + k + '</span>' +
                '<span class="stat-unknown">❌ ' + u + '</span>' +
                '<span class="stat-total">📝 ' + t + '</span>' +
                '<span class="stat-pct">' + pct + '%</span></div></div>';
        }
        progressBars.innerHTML = html;
    }

    // ===== MATH RENDERING (MathJax) =====
    function renderMath() {
        if (typeof MathJax !== 'undefined' && MathJax.typesetPromise) {
            if (mathJaxRendering) return;
            mathJaxRendering = true;
            try {
                MathJax.typesetPromise().then(function() {
                    mathJaxRendering = false;
                }).catch(function() {
                    mathJaxRendering = false;
                });
            } catch(e) {
                mathJaxRendering = false;
            }
        }
    }

    // ===== GRAPH FUNCTIONS =====
    window.showGraph = function(funcStr, xMin, xMax, yMin, yMax) {
        var container = document.getElementById('graph-container');
        if (!container) return;
        container.style.display = 'block';
        var plotDiv = document.getElementById('function-plot');
        if (!plotDiv) return;
        plotDiv.innerHTML = '';
        if (typeof functionPlot !== 'undefined') {
            try {
                functionPlot({
                    target: '#function-plot',
                    width: Math.min(plotDiv.clientWidth || 700, 700),
                    height: 400,
                    xAxis: { domain: [xMin || -5, xMax || 5] },
                    yAxis: { domain: [yMin || -5, yMax || 5] },
                    data: [{ fn: funcStr, color: '#b8860b' }],
                    grid: true
                });
            } catch(e) {
                plotDiv.innerHTML = '<p style="color:red;padding:20px;">Could not plot: ' + e.message + '</p>';
            }
        } else {
            plotDiv.innerHTML = '<p style="color:#888;padding:20px;">Function Plot library not loaded. Check internet connection.</p>';
        }
    };

    window.closeGraph = function() {
        var container = document.getElementById('graph-container');
        if (container) container.style.display = 'none';
    };

    // ===== FORMULA SHEET =====
    function renderFormula(themeKey) {
        var data = formulaData[themeKey];
        if (!data) return '';
        return '<div class="formula-section">' +
            '<h3 onclick="this.nextElementSibling.classList.toggle(\'show\')">📄 ' + data.title + ' <span class="hint">(click to expand)</span></h3>' +
            '<div class="formula-content">' + data.content + '</div></div>';
    }

    // ===== MATH WRAPPING =====
    function wrapMath(str) {
        if (/\$/.test(str) || /\\\(/.test(str)) return str;
        var hasMath = /[∫∛√∞πΔℝ∑±≈≤≥≠→·×÷∂∇°′″↦⇒⇔∈∉∪∩∀∃]/.test(str) ||
                      /\\[a-zA-Z]/.test(str) ||
                      /[a-zA-Z]'\s*\(/.test(str) ||
                      /\^[\d{]/ .test(str) ||
                      /_[\d{a-z}]/.test(str) ||
                      /\[\[.*\]\]/.test(str) ||
                      /\b(lim|ln|log|sin|cos|tan)\b/.test(str) ||
                      /[A-Za-z]\s*\([^)]*\)\s*=\s*/.test(str) ||
                      /[a-z]\s*=\s*[a-z]\(/.test(str) ||
                      /\d\s*[+\-*/^]\s*[a-z(]/.test(str) ||
                      /[a-z]\s*[+\-*/^]\s*\d/.test(str) ||
                      /\^[a-zA-Z]/.test(str);
        if (!hasMath) return str;
        var special = (str.match(/[=+\-*/^_(){}[\]<>~|]/g) || []).length;
        var digits = (str.match(/\d/g) || []).length;
        var ratio = str.length > 0 ? (special + digits) / str.length : 0;
        if (ratio > 0.12) return '$' + str + '$';
        return str;
    }

    // ===== BUILD CARD HTML =====
    function buildCardHTML(themeKey, unitName, idx, card, isRandom, total) {
        var st = getCardStatus(themeKey, unitName, idx);
        var knownClass = st === 'known' ? ' card-known' : (st === 'unknown' ? ' card-unknown' : '');
        
        var graphBtn = '';
        if (card.graph) {
            graphBtn = '<br><button class="graph-btn" data-graph=\'' +
                JSON.stringify({fn: card.graph, xMin: card.xMin||-5, xMax: card.xMax||5, yMin: card.yMin||-5, yMax: card.yMax||5}) +
                '\'>📈 Show Graph</button>';
        }
        
        var sourceHtml = card.source ? '<div class="card-source">📖 ' + card.source + '</div>' : '';
        var diffHtml = card.difficulty ? '<span class="difficulty-badge">' + card.difficulty + '</span>' : '';
        
        var questionText = wrapMath(card.q);
        var answerText = wrapMath(card.a);
        
        var themeLabel = isRandom ? '<small style="color:#666;">' + card.theme + ' – ' + card.unitName + '</small><br>' : '';
        
        var denom = total || '';
        return '<div class="card' + knownClass + '" data-theme="' + themeKey + '" data-unit="' + unitName + '" data-idx="' + idx + '">' +
            '<div class="card-inner">' +
            '<div class="card-front">' +
            themeLabel +
            '<span class="card-num">' + (idx + 1) + '/' + denom + '</span>' +
            diffHtml +
            questionText + graphBtn +
            sourceHtml +
            '</div>' +
            '<div class="card-back">' +
            (card.difficulty ? '<span class="difficulty-badge" style="margin-bottom:8px;">' + card.difficulty + '</span>' : '') +
            '<strong>Answer:</strong><br>' + answerText +
            '<div class="card-actions">' +
            '<button class="known-btn">✅ Got it</button>' +
            '<button class="unknown-btn">❌ Still learning</button>' +
            '</div></div></div></div>';
    }

    // ===== RENDER QUIZ =====
    function renderQuiz(themeKey, unitName, cards) {
        var theme = themeData[themeKey];
        if (!theme || !theme.units[unitName]) return;

        var knownCount = 0, unknownCount = 0;
        for (var ci = 0; ci < cards.length; ci++) {
            var st = getCardStatus(themeKey, unitName, ci);
            if (st === 'known') knownCount++;
            else if (st === 'unknown') unknownCount++;
        }
        var total = cards.length;
        var pct = total > 0 ? Math.round((knownCount / total) * 100) : 0;
        actionBar.innerHTML =
            '<button class="back-btn">← Back to Themes</button>' +
            '<button class="shuffle-btn" data-theme="' + themeKey + '" data-unit="' + unitName.replace(/"/g, '&quot;') + '">🔀 Shuffle Cards</button>' +
            '<span class="quiz-progress">✅ ' + knownCount + ' / ❌ ' + unknownCount + ' / 📝 ' + total + ' (' + pct + '%)</span>';

        var html = '<h2>' + theme.name + ' → ' + unitName + '</h2>';

        html += renderFormula(themeKey);
        html += '<div class="quiz-grid">';

        for (var ci = 0; ci < cards.length; ci++) {
            html += buildCardHTML(themeKey, unitName, ci, cards[ci], false, cards.length);
        }
        html += '</div>';
        mainContent.innerHTML = html;

        // Event delegation on quiz-grid (click-to-flip, known/unknown, graph buttons)
        var grid = document.querySelector('.quiz-grid');
        if (grid) {
            if (grid._listener) {
                grid.removeEventListener('click', grid._listener);
            }
            grid._listener = function(e) {
                var cardEl = e.target.closest('.card');
                if (!cardEl) return;
                if (e.target.closest('button')) {
                    var btn = e.target.closest('button');
                    if (btn.classList.contains('known-btn')) {
                        window.markKnown(cardEl.dataset.theme, cardEl.dataset.unit, parseInt(cardEl.dataset.idx));
                    } else if (btn.classList.contains('unknown-btn')) {
                        window.markUnknown(cardEl.dataset.theme, cardEl.dataset.unit, parseInt(cardEl.dataset.idx));
                    } else if (btn.classList.contains('graph-btn')) {
                        try {
                            var g = JSON.parse(btn.dataset.graph);
                            window.showGraph(g.fn, g.xMin, g.xMax, g.yMin, g.yMax);
                        } catch(e) {}
                    }
                    return;
                }
                cardEl.classList.toggle('flipped');
            };
            grid.addEventListener('click', grid._listener);
        }
        renderMath();
        updateAllProgress();
    }

    // ===== NAVIGATION =====
    window.goHome = function() {
        currentTheme = null;
        currentUnit = null;
        currentCards = [];
        actionBar.innerHTML = '';
        mainNav.style.display = 'flex';
        var full = formulaData.full;
        mainContent.innerHTML =
            '<div class="formula-section">' +
            '<h3 onclick="this.nextElementSibling.classList.toggle(\'show\')">📄 ' + full.title + ' <span class="hint">(click to expand)</span></h3>' +
            '<div class="formula-content">' + full.content + '</div></div>' +
            '<p style="text-align:center;margin:30px;font-size:1.2em;">Select a theme above or try the <strong>Random Mix Test</strong>!</p>';
        actionBar.classList.remove('quiz-mode');
        updateAllProgress();
    };

    window.showThemeUnits = function(themeKey) {
        currentTheme = themeKey;
        currentUnit = null;
        currentCards = [];
        mainNav.style.display = 'none';
        var theme = themeData[themeKey];
        if (!theme) { window.goHome(); return; }
        actionBar.innerHTML = '<button class="back-btn">← Back to Themes</button>';
        actionBar.classList.remove('quiz-mode');
        var html = '<h2>' + theme.name + '</h2>';
        html += renderFormula(themeKey);
        html += '<div class="unit-buttons" data-theme="' + themeKey + '">';
        for (var unitName in theme.units) {
            if (!theme.units.hasOwnProperty(unitName)) continue;
            var count = theme.units[unitName].length;
            html += '<button class="unit-btn" data-unit="' + unitName.replace(/"/g, '&quot;') + '">' + unitName + ' (' + count + ')</button>';
        }
        html += '</div>';
        mainContent.innerHTML = html;

        // Event delegation for unit buttons
        var ub = document.querySelector('.unit-buttons');
        if (ub) {
            if (ub._listener) {
                ub.removeEventListener('click', ub._listener);
            }
            ub._listener = function(e) {
                var btn = e.target.closest('.unit-btn');
                if (!btn) return;
                window.showQuiz(ub.dataset.theme, btn.dataset.unit);
            };
            ub.addEventListener('click', ub._listener);
        }
        updateAllProgress();
    };

    window.showQuiz = function(themeKey, unitName) {
        currentTheme = themeKey;
        currentUnit = unitName;
        var theme = themeData[themeKey];
        if (!theme || !theme.units[unitName]) { window.goHome(); return; }
        var srcCards = theme.units[unitName];
        currentCards = [];
        for (var ci = 0; ci < srcCards.length; ci++) {
            currentCards.push(srcCards[ci]);
        }
        mainNav.style.display = 'none';
        renderQuiz(themeKey, unitName, currentCards);
    };

    // ===== SHUFFLE =====
    window.shuffleQuiz = function(themeKey, unitName) {
        var srcCards = themeData[themeKey].units[unitName];
        currentCards = [];
        for (var ci = 0; ci < srcCards.length; ci++) {
            currentCards.push(srcCards[ci]);
        }
        for (var i = currentCards.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var temp = currentCards[i];
            currentCards[i] = currentCards[j];
            currentCards[j] = temp;
        }
        renderQuiz(themeKey, unitName, currentCards);
    };

    // ===== MARK KNOWN/UNKNOWN =====
    function updateQuizProgressDisplay(themeKey, unitName) {
        var cards = currentCards.length ? currentCards : themeData[themeKey].units[unitName];
        var known = 0, unknown = 0;
        for (var ci = 0; ci < cards.length; ci++) {
            var st = getCardStatus(themeKey, unitName, ci);
            if (st === 'known') known++;
            else if (st === 'unknown') unknown++;
        }
        var total = cards.length;
        var pct = total > 0 ? Math.round((known / total) * 100) : 0;
        var span = document.querySelector('.quiz-progress');
        if (span) { span.textContent = '✅ ' + known + ' / ❌ ' + unknown + ' / 📝 ' + total + ' (' + pct + '%)'; }
    }

    window.markKnown = function(themeKey, unitName, idx) {
        markCard(themeKey, unitName, idx, 'known');
        var cardEl = document.querySelector('.card[data-theme="' + themeKey + '"][data-unit="' + unitName + '"][data-idx="' + idx + '"]');
        if (cardEl) {
            cardEl.classList.remove('card-unknown');
            cardEl.classList.add('card-known');
        }
        updateQuizProgressDisplay(themeKey, unitName);
        updateAllProgress();
    };

    window.markUnknown = function(themeKey, unitName, idx) {
        markCard(themeKey, unitName, idx, 'unknown');
        var cardEl = document.querySelector('.card[data-theme="' + themeKey + '"][data-unit="' + unitName + '"][data-idx="' + idx + '"]');
        if (cardEl) {
            cardEl.classList.remove('card-known');
            cardEl.classList.add('card-unknown');
        }
        updateQuizProgressDisplay(themeKey, unitName);
        updateAllProgress();
    };

    // ===== RANDOM TEST =====
    window.randomTest = function() {
        var allQ = [];
        for (var themeKey in themeData) {
            if (!themeData.hasOwnProperty(themeKey)) continue;
            var units = themeData[themeKey].units;
            for (var unit in units) {
                if (!units.hasOwnProperty(unit)) continue;
                var arr = units[unit];
                for (var ci = 0; ci < arr.length; ci++) {
                    allQ.push({
                        themeKey: themeKey,
                        unit: unit,
                        idx: ci,
                        theme: themeData[themeKey].name,
                        unitName: unit,
                        q: arr[ci].q,
                        a: arr[ci].a,
                        graph: arr[ci].graph,
                        xMin: arr[ci].xMin,
                        xMax: arr[ci].xMax,
                        yMin: arr[ci].yMin,
                        yMax: arr[ci].yMax,
                        source: arr[ci].source,
                        difficulty: arr[ci].difficulty
                    });
                }
            }
        }
        if (allQ.length === 0) return;

        var shuffled = allQ.sort(function() { return Math.random() - 0.5; });
        var selected = shuffled.slice(0, Math.min(20, allQ.length));
        currentTheme = null;
        currentUnit = null;
        currentCards = [];
        mainNav.style.display = 'none';
        actionBar.innerHTML = '<button class="back-btn">← Back to Themes</button>';
        actionBar.classList.remove('quiz-mode');
        var html = '<h2>🎲 Random Mix Test (' + selected.length + ' questions)</h2>';
        var full = formulaData.full;
        html += '<div class="formula-section">' +
            '<h3 onclick="this.nextElementSibling.classList.toggle(\'show\')">📄 ' + full.title + ' <span class="hint">(click to expand)</span></h3>' +
            '<div class="formula-content">' + full.content + '</div></div>';
        html += '<div class="quiz-grid">';

        for (var si = 0; si < selected.length; si++) {
            html += buildCardHTML(selected[si].themeKey, selected[si].unit, selected[si].idx, selected[si], true, selected.length);
        }
        html += '</div>';
        mainContent.innerHTML = html;

        var grid = document.querySelector('.quiz-grid');
        if (grid) {
            if (grid._listener) {
                grid.removeEventListener('click', grid._listener);
            }
            grid._listener = function(e) {
                var cardEl = e.target.closest('.card');
                if (!cardEl) return;
                if (e.target.closest('button')) {
                    var btn = e.target.closest('button');
                    if (btn.classList.contains('known-btn')) {
                        window.markKnown(cardEl.dataset.theme, cardEl.dataset.unit, parseInt(cardEl.dataset.idx));
                    } else if (btn.classList.contains('unknown-btn')) {
                        window.markUnknown(cardEl.dataset.theme, cardEl.dataset.unit, parseInt(cardEl.dataset.idx));
                    } else if (btn.classList.contains('graph-btn')) {
                        try {
                            var g = JSON.parse(btn.dataset.graph);
                            window.showGraph(g.fn, g.xMin, g.xMax, g.yMin, g.yMax);
                        } catch(e) {}
                    }
                    return;
                }
                cardEl.classList.toggle('flipped');
            };
            grid.addEventListener('click', grid._listener);
        }
        renderMath();
        updateAllProgress();
    };

    // ===== EVENT LISTENERS =====
    // Use event delegation on mainNav for all theme buttons
    if (mainNav) {
        mainNav.addEventListener('click', function(e) {
            var btn = e.target.closest('.theme-btn');
            if (!btn) return;
            e.preventDefault();
            
            // Handle random test button separately
            if (btn.id === 'random-test-btn') {
                window.randomTest();
                return;
            }
            
            var theme = btn.getAttribute('data-theme');
            if (theme && themeData[theme]) {
                window.showThemeUnits(theme);
            }
        });
    }

    // Persistent event delegation on action bar (back, shuffle)
    if (actionBar) {
        actionBar.addEventListener('click', function(e) {
            var btn = e.target.closest('button');
            if (!btn) return;
            if (btn.classList.contains('back-btn')) {
                window.goHome();
            } else if (btn.classList.contains('shuffle-btn')) {
                window.shuffleQuiz(btn.dataset.theme, btn.dataset.unit);
            }
        });
    }

    // ===== INIT =====
    updateAllProgress();
    window.goHome();
})();
