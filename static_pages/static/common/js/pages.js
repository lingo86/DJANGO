/* ═══════════════════════════════════════════════════════════
   PAGES.JS — Global renderer functions & scroll reveal
   Loaded in <head> so page inline scripts can call these.
   Contains NO data — data lives in each page's inline script.
   ═══════════════════════════════════════════════════════════ */


/* ── Scroll Reveal ──
   Call initReveal() AFTER all dynamic content has been rendered.
   Staggers sibling .reveal elements by 100ms for a cascade effect.
   ──────────────────────────────────────────────────────────── */

function initReveal() {
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var siblings = entry.target.parentElement.querySelectorAll('.reveal');
                var idx = Array.from(siblings).indexOf(entry.target);
                setTimeout(function () {
                    entry.target.classList.add('visible');
                }, idx * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(function (el) {
        observer.observe(el);
    });
}


/* ── Feature Cards ──
   Renders cards with numeral, stat, name, description, and tags.
   Data shape: [{numeral, stat, name, desc, tags: [string]}]
   ──────────────────────────────────────────────────────────── */

function renderFeatureCards(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d) {
        return '<div class="feature-card reveal">' +
            '<div class="card-numeral">' + d.numeral + '</div>' +
            '<div class="card-stat">' + d.stat + '</div>' +
            '<div class="card-name">' + d.name + '</div>' +
            '<p class="card-desc">' + d.desc + '</p>' +
            '<div class="tag-list">' +
                d.tags.map(function (t) { return '<span class="skill-tag">' + t + '</span>'; }).join('') +
            '</div>' +
        '</div>';
    }).join('');
}


/* ── Bar Items ──
   Renders horizontal bar rows with percentage, name, and detail.
   Data shape: [{name, pct, detail}]
   maxPct: the highest pct value, used to scale bar widths.
   ──────────────────────────────────────────────────────────── */

function renderBarItems(containerId, data, maxPct) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d) {
        return '<div class="bar-item reveal">' +
            '<div class="bar-pct">~' + d.pct + '%</div>' +
            '<div class="bar-info">' +
                '<div class="bar-name">' + d.name + '</div>' +
                '<div class="bar-detail">' + d.detail + '</div>' +
            '</div>' +
            '<div class="bar-track">' +
                '<div class="bar-fill" style="width: ' + ((d.pct / maxPct) * 100) + '%"></div>' +
            '</div>' +
        '</div>';
    }).join('');
}


/* ── Stat Items ──
   Renders centered stat blocks with value, name, and note.
   Data shape: [{value, name, note}]
   ──────────────────────────────────────────────────────────── */

function renderStatItems(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d) {
        return '<div class="stat-item reveal">' +
            '<div class="stat-value">' + d.value + '</div>' +
            '<div class="stat-name">' + d.name + '</div>' +
            '<div class="stat-note">' + d.note + '</div>' +
        '</div>';
    }).join('');
}


/* ── Info Cards ──
   Renders cards with stat, name, and description.
   Data shape: [{stat, name, desc}]
   ──────────────────────────────────────────────────────────── */

function renderInfoCards(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d) {
        return '<div class="info-card reveal">' +
            '<div class="info-card-stat">' + d.stat + '</div>' +
            '<div class="info-card-name">' + d.name + '</div>' +
            '<p class="info-card-desc">' + d.desc + '</p>' +
        '</div>';
    }).join('');
}


/* ── Mini Cards ──
   Renders compact cards with accent border.
   Data shape: [{stat, name, desc}]
   ──────────────────────────────────────────────────────────── */

function renderMiniCards(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d) {
        return '<div class="mini-card reveal">' +
            '<div class="mini-card-stat">' + d.stat + '</div>' +
            '<div class="mini-card-name">' + d.name + '</div>' +
            '<p class="mini-card-desc">' + d.desc + '</p>' +
        '</div>';
    }).join('');
}


/* ── Metric Cards ──
   Renders centered metric cards with bottom progress bar.
   Data shape: [{label, value, unit, range, barPct, note}]
   ──────────────────────────────────────────────────────────── */

function renderMetricCards(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d) {
        return '<div class="metric-card reveal">' +
            '<div class="metric-label">' + d.label + '</div>' +
            '<div class="metric-value">' + d.value + '</div>' +
            '<div class="metric-unit">' + d.unit + '</div>' +
            '<div class="metric-range">Range: ' + d.range + '</div>' +
            (d.note ? '<div class="metric-note">' + d.note + '</div>' : '') +
            '<div class="metric-bar-track">' +
                '<div class="metric-bar-fill" style="width: ' + d.barPct + '%"></div>' +
            '</div>' +
        '</div>';
    }).join('');
}


/* ── Numbered Cards ──
   Renders numbered strategy/advice cards with circle numeral.
   Data shape: [{title, desc}]
   ──────────────────────────────────────────────────────────── */

function renderNumberedCards(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d, i) {
        return '<div class="numbered-card reveal">' +
            '<div class="numbered-circle">' + (i + 1) + '</div>' +
            '<div class="numbered-content">' +
                '<div class="numbered-title">' + d.title + '</div>' +
                '<p class="numbered-desc">' + d.desc + '</p>' +
            '</div>' +
        '</div>';
    }).join('');
}


/* ── Employer Stack ──
   Renders vertical stack of detailed employer cards with header,
   role tags, signal indicator, and insight text.
   Data shape: [{name, share, examples, signal, signalDir, roles: [{n, p}], insight}]
   ──────────────────────────────────────────────────────────── */

function renderEmployerStack(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d, i) {
        var rolesHTML = d.roles && d.roles.length > 0
            ? '<div class="employer-card-roles">' +
                d.roles.map(function (r) {
                    return '<span class="role-tag"><span>' + r.n + '</span> <span class="role-tag-pct">' + r.p + '</span></span>';
                }).join('') +
              '</div>'
            : '';
        return '<div class="employer-card reveal">' +
            '<div class="employer-card-header">' +
                '<span class="employer-card-name">' + d.name + '</span>' +
                '<span class="employer-card-share">' + d.share + '</span>' +
            '</div>' +
            (d.examples ? '<div class="employer-card-examples">' + d.examples + '</div>' : '') +
            (d.signal ? '<div class="employer-card-signal signal-' + d.signalDir + '">' + d.signal + '</div>' : '') +
            rolesHTML +
            '<div class="employer-card-insight">' + d.insight + '</div>' +
        '</div>';
    }).join('');
}


/* ── Match Cards ──
   Renders grid of matchmaking cards with role, share, descriptive rows, note.
   Data shape: [{role, share, strong, strongHighlight, note}]
   ──────────────────────────────────────────────────────────── */

function renderMatchCards(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d) {
        var rows = '';
        if (d.strong) {
            rows += '<div class="match-row">' +
                '<div class="match-row-label">Strong fit</div>' +
                '<div class="match-row-text">' + d.strong + '</div>' +
                (d.strongHighlight ? '<div class="match-row-text" style="margin-top:0.4rem"><strong>' + d.strongHighlight + '</strong></div>' : '') +
            '</div>';
        }
        if (d.note) {
            rows += '<div class="match-card-note">' + d.note + '</div>';
        }
        return '<div class="match-card reveal">' +
            '<div class="match-card-role">' + d.role + '</div>' +
            '<div class="match-card-share">' + d.share + '</div>' +
            rows +
        '</div>';
    }).join('');
}


/* ── Editorial Cards ──
   Renders cards with rich HTML body and highlight callout.
   Data shape: [{label, title, body (HTML string), highlight}]
   ──────────────────────────────────────────────────────────── */

function renderEditorialCards(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d) {
        return '<div class="editorial-card reveal">' +
            '<div class="editorial-card-label">' + d.label + '</div>' +
            '<div class="editorial-card-title">' + d.title + '</div>' +
            '<div class="editorial-card-body">' + d.body + '</div>' +
            (d.highlight ? '<div class="editorial-highlight">' + d.highlight + '</div>' : '') +
        '</div>';
    }).join('');
}


/* ── List Cards ──
   Renders grid of cards each containing a list of items.
   Data shape: [{label, title, items: [string (can contain HTML)]}]
   ──────────────────────────────────────────────────────────── */

function renderListCards(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d) {
        return '<div class="list-card reveal">' +
            '<div class="list-card-label">' + d.label + '</div>' +
            '<div class="list-card-title">' + d.title + '</div>' +
            d.items.map(function (item) {
                return '<div class="list-card-item">' + item + '</div>';
            }).join('') +
        '</div>';
    }).join('');
}


/* ── Hero Badges ──
   Renders company/entity badges in a flex row.
   Data shape: [string]
   ──────────────────────────────────────────────────────────── */

function renderHeroBadges(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (name) {
        return '<span class="hero-company-badge">' + name + '</span>';
    }).join('');
}


/* ── Hero Stats ──
   Renders centered stat cards in a grid.
   Data shape: [{value, label, description}]
   ──────────────────────────────────────────────────────────── */

function renderHeroStats(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d) {
        return '<div class="hero-stat-card reveal">' +
            '<div class="hero-stat-value">' + d.value + '</div>' +
            '<div class="hero-stat-label">' + d.label + '</div>' +
            '<div class="hero-stat-desc">' + d.description + '</div>' +
        '</div>';
    }).join('');
}


/* ── Role Cards ──
   Renders role profile cards with rank, share percentage, prevalence bar.
   Data shape: [{name, share, rank, description, seniorityNote?}]
   ──────────────────────────────────────────────────────────── */

function renderRoleCards(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d) {
        var seniorityHtml = d.seniorityNote
            ? '<div class="role-card-seniority">' + d.seniorityNote + '</div>'
            : '';
        return '<div class="card-base role-card reveal">' +
            '<div class="role-card-header">' +
                '<span class="role-card-rank">Rank ' + d.rank + '</span>' +
                '<span class="role-card-share">~' + d.share + '%</span>' +
            '</div>' +
            '<div class="role-card-name">' + d.name + '</div>' +
            '<div class="role-card-description">' + d.description + '</div>' +
            seniorityHtml +
            '<div class="role-card-bar" style="width: ' + (d.share * 3) + '%"></div>' +
        '</div>';
    }).join('');
}


/* ── Absence Items ──
   Renders absence items with left border accent.
   Data shape: [{name, share, note}]
   ──────────────────────────────────────────────────────────── */

function renderAbsenceItems(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d) {
        return '<div class="absence-item reveal">' +
            '<div class="absence-name">' + d.name + '</div>' +
            '<div class="absence-share">' + d.share + '</div>' +
            '<div class="absence-note">' + d.note + '</div>' +
        '</div>';
    }).join('');
}


/* ── Diamond Bars ──
   Renders seniority diamond visualization rows.
   Data shape: [{name, share, description, topRoles: [{name, share}]}]
   ──────────────────────────────────────────────────────────── */

function renderDiamondBars(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d) {
        var barWidth = Math.max(d.share * 1.3, 3);
        var isSmall = d.share <= 5;
        var rolesHtml = '';
        if (d.topRoles && d.topRoles.length > 0) {
            rolesHtml = '<div class="diamond-roles">' +
                d.topRoles.map(function (r) {
                    return '<span class="diamond-role-pill">' + r.name + ' ' + r.share + '%</span>';
                }).join('') +
            '</div>';
        }
        return '<div class="diamond-row reveal">' +
            '<div class="diamond-label">' + d.name + '</div>' +
            '<div class="diamond-bar-track">' +
                '<div class="diamond-bar-fill" style="width: ' + barWidth + '%">' +
                    (!isSmall ? '<span class="diamond-percent">' + d.share + '%</span>' : '') +
                '</div>' +
                (isSmall ? '<span class="diamond-percent outside" style="position:absolute;left:' + (barWidth + 2) + '%;top:50%;transform:translateY(-50%)">' + d.share + '%</span>' : '') +
            '</div>' +
            '<div class="diamond-desc">' +
                d.description +
                rolesHtml +
            '</div>' +
        '</div>';
    }).join('');
}


/* ── Trajectory Cards ──
   Renders trajectory path cards with seniority node circles.
   Data shape: [{role, path: [number|null], narrative}]
   ──────────────────────────────────────────────────────────── */

function renderTrajectoryCards(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    var levelLabels = ['Entry', 'Jr', 'Mid', 'Sr', 'Staff'];
    el.innerHTML = data.map(function (d) {
        var labelsHtml = levelLabels.map(function (l, j) {
            var html = '<span class="trajectory-level-label">' + l + '</span>';
            if (j < levelLabels.length - 1) html += '<span class="trajectory-arrow" style="width:auto;flex-shrink:0">&nbsp;</span>';
            return html;
        }).join('');
        var nodesHtml = d.path.map(function (val, j) {
            var node = val !== null
                ? '<span class="trajectory-node">' + val + '%</span>'
                : '<span class="trajectory-node empty">&mdash;</span>';
            var arrow = j < d.path.length - 1 ? '<span class="trajectory-arrow">&rarr;</span>' : '';
            return node + arrow;
        }).join('');
        return '<div class="card-base trajectory-card reveal">' +
            '<div class="trajectory-role-name">' + d.role + '</div>' +
            '<div class="trajectory-levels-key">' + labelsHtml + '</div>' +
            '<div class="trajectory-path">' + nodesHtml + '</div>' +
            '<div class="trajectory-narrative">' + d.narrative + '</div>' +
        '</div>';
    }).join('');
}


/* ── Industry Rows ──
   Renders industry bar rows with name, share percentage, and description.
   Data shape: [{name, share, description}]
   ──────────────────────────────────────────────────────────── */

function renderIndustryRows(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d) {
        return '<div class="industry-row reveal">' +
            '<div class="industry-name-col">' +
                '<span class="industry-name">' + d.name + '</span>' +
                '<span class="industry-share-label">' + d.share + '%</span>' +
            '</div>' +
            '<div class="industry-bar-col">' +
                '<div class="industry-bar-track">' +
                    '<div class="industry-bar-fill" style="width: ' + d.share + '%"></div>' +
                '</div>' +
                '<div class="industry-description">' + d.description + '</div>' +
            '</div>' +
        '</div>';
    }).join('');
}


/* ── Salary Cards ──
   Renders salary city cards with range bar and median marker.
   Data shape: [{name, postingShare, median, min, max, description, isPrimary}]
   maxSalary: scale reference for bar width calculations.
   ──────────────────────────────────────────────────────────── */

function renderSalaryCards(containerId, data, maxSalary) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d) {
        if (d.median === null) {
            return '<div class="card-base salary-card reveal">' +
                '<div class="salary-city-header">' +
                    '<span class="salary-city-name">' + d.name + '</span>' +
                    '<span class="salary-posting-share">' + d.postingShare + '% of postings</span>' +
                '</div>' +
                '<div class="salary-no-data">Negligible presence</div>' +
                '<div class="salary-description">' + d.description + '</div>' +
            '</div>';
        }
        var barStart = (d.min / maxSalary) * 100;
        var barWidth = ((d.max - d.min) / maxSalary) * 100;
        var medianPos = ((d.median - d.min) / (d.max - d.min)) * 100;
        return '<div class="card-base salary-card reveal' + (d.isPrimary ? ' primary-city' : '') + '">' +
            '<div class="salary-city-header">' +
                '<span class="salary-city-name">' + d.name + '</span>' +
                '<span class="salary-posting-share">' + d.postingShare + '% of postings</span>' +
            '</div>' +
            '<div class="salary-median-row">' +
                '<span class="salary-median-value">\u20B9' + d.median + 'L</span>' +
                '<span class="salary-median-unit">median / annum</span>' +
            '</div>' +
            '<div class="salary-range">\u20B9' + d.min + 'L \u2013 \u20B9' + d.max + 'L</div>' +
            '<div class="salary-range-bar">' +
                '<div class="salary-range-fill" style="left: ' + barStart + '%; width: ' + barWidth + '%"></div>' +
                '<div class="salary-range-median-marker" style="left: ' + (barStart + (barWidth * medianPos / 100)) + '%"></div>' +
            '</div>' +
            '<div class="salary-description">' + d.description + '</div>' +
        '</div>';
    }).join('');
}


/* ── Strategy Items ──
   Renders numbered strategy items with emphasis badge.
   Data shape: [{number, title, content, emphasis}]
   ──────────────────────────────────────────────────────────── */

function renderStrategyItems(containerId, data) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(function (d) {
        return '<div class="strategy-item reveal">' +
            '<div class="strategy-numeral">' + d.number + '</div>' +
            '<div class="strategy-body">' +
                '<div class="strategy-title">' + d.title + '</div>' +
                '<div class="strategy-content">' + d.content + '</div>' +
                '<span class="strategy-emphasis">' + d.emphasis + '</span>' +
            '</div>' +
        '</div>';
    }).join('');
}


/* ── TOC Scroll ──
   Attaches click handlers to .toc-item elements for smooth scrolling.
   Call after DOM is ready and TOC elements are present.
   ──────────────────────────────────────────────────────────── */

function initTocScroll() {
    document.querySelectorAll('.toc-item').forEach(function (item) {
        item.addEventListener('click', function () {
            var target = document.getElementById(item.getAttribute('data-target'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}
