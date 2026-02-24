(function () {
    'use strict';

    var header = document.getElementById('siteHeader');
    if (!header) return;

    // ═══════════════════════════════════════
    // Scroll-shrink
    // ═══════════════════════════════════════
    var SCROLL_THRESHOLD = 50;

    function onScroll() {
        if (window.scrollY > SCROLL_THRESHOLD) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ═══════════════════════════════════════
    // Desktop hover dropdowns
    // ═══════════════════════════════════════
    var navItems = document.querySelectorAll('.nav-item');
    var closeTimers = {};

    navItems.forEach(function (item) {
        var key = item.getAttribute('data-nav-key');

        item.addEventListener('mouseenter', function () {
            if (closeTimers[key]) {
                clearTimeout(closeTimers[key]);
                closeTimers[key] = null;
            }
            // Close other nav dropdowns
            navItems.forEach(function (other) {
                if (other !== item) other.classList.remove('dropdown-open');
            });
            // Close avatar dropdown
            closeAvatarDropdown();
            item.classList.add('dropdown-open');
            var btn = item.querySelector('.nav-label');
            if (btn) btn.setAttribute('aria-expanded', 'true');
        });

        item.addEventListener('mouseleave', function () {
            closeTimers[key] = setTimeout(function () {
                item.classList.remove('dropdown-open');
                var btn = item.querySelector('.nav-label');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            }, 200);
        });
    });

    // ═══════════════════════════════════════
    // Avatar dropdown (desktop)
    // ═══════════════════════════════════════
    var avatarWrapper = document.getElementById('avatarWrapper');
    var avatarBtn = document.getElementById('avatarBtn');

    function closeAvatarDropdown() {
        if (avatarWrapper) {
            avatarWrapper.classList.remove('dropdown-open');
            if (avatarBtn) avatarBtn.setAttribute('aria-expanded', 'false');
        }
    }

    if (avatarBtn && avatarWrapper) {
        avatarBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            var isOpen = avatarWrapper.classList.contains('dropdown-open');
            // Close nav dropdowns
            navItems.forEach(function (item) {
                item.classList.remove('dropdown-open');
            });
            if (isOpen) {
                closeAvatarDropdown();
            } else {
                avatarWrapper.classList.add('dropdown-open');
                avatarBtn.setAttribute('aria-expanded', 'true');
            }
        });

        // Close avatar when hovering into a nav item
        avatarWrapper.addEventListener('mouseleave', function () {
            setTimeout(closeAvatarDropdown, 200);
        });
    }

    // Close dropdowns when cursor leaves header nav area entirely
    document.addEventListener('click', function (e) {
        if (!e.target.closest('.nav-item') && !e.target.closest('.avatar-wrapper')) {
            navItems.forEach(function (item) {
                item.classList.remove('dropdown-open');
            });
            closeAvatarDropdown();
        }
    });

    // ═══════════════════════════════════════
    // Mobile navigation
    // ═══════════════════════════════════════
    var hamburger = document.getElementById('hamburger');
    var overlay = document.getElementById('mobileNavOverlay');
    var closeBtn = document.getElementById('mobileNavClose');
    var mobileContent = document.getElementById('mobileNavContent');

    if (!hamburger || !overlay || !mobileContent) return;

    function openMobileNav() {
        // Close avatar if open
        closeAvatarDropdown();
        buildMobileRoot();
        overlay.classList.add('open');
        overlay.setAttribute('aria-hidden', 'false');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileNav() {
        overlay.classList.remove('open');
        overlay.setAttribute('aria-hidden', 'true');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', function () {
        if (overlay.classList.contains('open')) {
            closeMobileNav();
        } else {
            openMobileNav();
        }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeMobileNav);

    // Close on overlay background click
    overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeMobileNav();
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay.classList.contains('open')) {
            closeMobileNav();
        }
    });

    // ── Build mobile nav from desktop dropdown DOM ──

    // Parse the desktop dropdown DOM into a data tree
    function parsePanelToTree(panelEl) {
        var items = [];
        if (!panelEl) return items;

        var children = panelEl.children;
        for (var i = 0; i < children.length; i++) {
            var child = children[i];

            if (child.classList.contains('dropdown-panel')) {
                // Recurse into panel
                items = items.concat(parsePanelToTree(child));
            } else if (child.classList.contains('dropdown-group')) {
                var parentEl = child.querySelector(':scope > .dropdown-parent');
                var flyoutEl = child.querySelector(':scope > .dropdown-flyout');
                var label = parentEl ? parentEl.textContent.replace(/\s*[▸►]\s*/g, '').trim() : '';
                var url = parentEl && parentEl.tagName === 'A' ? parentEl.getAttribute('href') : null;
                var subItems = [];
                if (flyoutEl) {
                    var innerPanel = flyoutEl.querySelector('.dropdown-panel');
                    subItems = parsePanelToTree(innerPanel || flyoutEl);
                }
                items.push({ label: label, url: url, children: subItems });
            } else if (child.classList.contains('dropdown-link')) {
                items.push({ label: child.textContent.trim(), url: child.getAttribute('href'), children: [] });
            }
        }
        return items;
    }

    function buildMobileRoot() {
        mobileContent.innerHTML = '';

        navItems.forEach(function (item) {
            var dropdown = item.querySelector('.nav-dropdown');
            var labelEl = item.querySelector('.nav-label');
            if (!labelEl) return;

            var topLabel = labelEl.textContent.replace(/\s*[▾▼]\s*/g, '').trim();
            var tree = dropdown ? parsePanelToTree(dropdown) : [];

            if (tree.length === 0) return;

            var sectionBtn = document.createElement('button');
            sectionBtn.className = 'mobile-nav-section-label';
            sectionBtn.innerHTML = topLabel + ' <span class="mobile-caret">&#9662;</span>';

            sectionBtn.addEventListener('click', function () {
                // Drill into this section
                renderMobileLevel(topLabel, tree);
            });

            mobileContent.appendChild(sectionBtn);
        });
    }

    function renderMobileLevel(title, items) {
        mobileContent.innerHTML = '';

        // Back button
        var backBtn = document.createElement('button');
        backBtn.className = 'mobile-nav-back';
        backBtn.innerHTML = '&#9666; ' + title;
        backBtn.addEventListener('click', function () {
            // Go back — rebuild root level
            buildMobileRoot();
        });

        // Store the parent render function for nested back navigation
        var currentBackFn = function () { buildMobileRoot(); };

        renderMobileLevelInner(title, items, currentBackFn);
    }

    function renderMobileLevelInner(title, items, backFn) {
        mobileContent.innerHTML = '';

        // Back button
        var backBtn = document.createElement('button');
        backBtn.className = 'mobile-nav-back';
        backBtn.innerHTML = '&#9666; ' + title;
        backBtn.addEventListener('click', backFn);
        mobileContent.appendChild(backBtn);

        items.forEach(function (item) {
            if (item.children && item.children.length > 0) {
                // Parent with children — drill deeper
                var btn = document.createElement('button');
                btn.className = 'mobile-nav-section-label';
                btn.innerHTML = item.label + ' <span class="mobile-caret">&#9656;</span>';
                btn.addEventListener('click', function () {
                    var goBack = function () {
                        renderMobileLevelInner(title, items, backFn);
                    };
                    renderMobileLevelInner(item.label, item.children, goBack);
                });
                mobileContent.appendChild(btn);

                // If this parent also has its own URL, add a direct link
                if (item.url) {
                    var selfLink = document.createElement('a');
                    selfLink.className = 'mobile-nav-link';
                    selfLink.style.paddingLeft = '2.4rem';
                    selfLink.style.fontSize = '0.85rem';
                    selfLink.style.color = '#666';
                    selfLink.href = item.url;
                    selfLink.textContent = 'Overview';
                    selfLink.addEventListener('click', closeMobileNav);
                    mobileContent.appendChild(selfLink);
                }
            } else {
                // Leaf — navigate
                var link = document.createElement('a');
                link.className = 'mobile-nav-link';
                link.href = item.url || '#';
                link.textContent = item.label;
                link.addEventListener('click', closeMobileNav);
                mobileContent.appendChild(link);
            }
        });
    }

})();
