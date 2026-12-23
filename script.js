/* Mahir Tajuar Akash — Portfolio interactivity */

(() => {
    const navbar  = document.getElementById('navbar');
    const navLinks = document.getElementById('navLinks');
    const navMenu = document.getElementById('navMenu');
    const toggle  = document.getElementById('navToggle');
    const backBtn = document.getElementById('backToTop');
    const themeBtn = document.getElementById('themeToggle');
    const toggleIcon = toggle ? toggle.querySelector('i') : null;
    const themeIcon = themeBtn ? themeBtn.querySelector('i') : null;

    /* ---- Theme (dark mode) toggle ---- */
    const THEME_KEY = 'mta-theme';
    const applyTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        if (themeIcon) {
            themeIcon.className = theme === 'dark'
                ? 'fa-solid fa-sun'
                : 'fa-solid fa-moon';
        }
        if (themeBtn) {
            themeBtn.setAttribute('aria-label',
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
        }
    };

    const savedTheme = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme') || 'light';
            const next = current === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            localStorage.setItem(THEME_KEY, next);
        });
    }

    /* ---- Mobile navigation ---- */
    if (toggle && navMenu && navLinks) {
        const setMenu = (open) => {
            navMenu.classList.toggle('open', open);
            toggle.setAttribute('aria-expanded', String(open));
            if (toggleIcon) {
                toggleIcon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
            }
        };

        toggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
        navLinks.addEventListener('click', (event) => {
            if (event.target.closest('a')) setMenu(false);
        });
        navbar.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && navMenu.classList.contains('open')) {
                setMenu(false);
                toggle.focus();
            }
        });
        window.matchMedia('(min-width: 1025px)').addEventListener('change', (event) => {
            if (event.matches) setMenu(false);
        });
    }

    /* ---- GitHub repository catalog ---- */
    const catalog = document.querySelector('[data-repository-catalog]');
    if (catalog) {
        const search = catalog.querySelector('#repository-search');
        const category = catalog.querySelector('#repository-category');
        const status = catalog.querySelector('[data-repository-status]');
        const normalize = (text) => text.toLowerCase().replace(/[^a-z0-9+#.]+/g, ' ').trim();
        const repositories = Array.from(catalog.querySelectorAll('[data-repository]'), (row) => ({
            row,
            searchable: normalize(row.textContent + ' ' + row.dataset.keywords),
        }));

        const filter = () => {
            const query = normalize(search.value);
            const words = query ? query.split(' ') : [];
            let visible = 0;
            for (const { row, searchable } of repositories) {
                const matchesCategory = !category.value || row.dataset.category === category.value;
                row.hidden = !(matchesCategory && words.every((word) => searchable.includes(word)));
                if (!row.hidden) visible += 1;
            }
            status.textContent = visible
                ? `${visible} of ${repositories.length} repositories`
                : 'No repositories match your search.';
        };

        search.addEventListener('input', filter);
        category.addEventListener('change', filter);
        catalog.querySelector('[data-repository-controls]').hidden = false;
        filter();
    }

    /* ---- Back-to-top button ---- */
    if (backBtn) {
        const onScroll = () => {
            if (window.scrollY > 300) {
                backBtn.classList.add('visible');
            } else {
                backBtn.classList.remove('visible');
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        backBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
})();
