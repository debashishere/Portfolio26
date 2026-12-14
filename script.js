/* ═══════════════════════════════════════════
   PORTFOLIO — Main Script
   ═══════════════════════════════════════════ */
(function () {
    'use strict';

    /* ── Loader ── */
    window.addEventListener('load', function () {
        setTimeout(function () {
            var l = document.querySelector('.loader');
            var c = document.querySelector('.loader_container');
            if (l) l.style.opacity = '0';
            if (c) c.classList.add('hidden');
        }, 800);
    });

    /* ── Theme (Dark-only) ── */
    document.documentElement.setAttribute('data-theme', 'dark');
    try { localStorage.setItem('dr-portfolio-theme', 'dark'); } catch (e) {}

    /* ── 3D Glass Card Tilt & Hover Glow ── */
    var heroGlassBox = document.getElementById('heroGlassBox');
    var heroGlassCard = document.getElementById('heroGlassCard');
    var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var hasFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (heroGlassBox && heroGlassCard && hasFinePointer && !prefersReducedMotion) {
        heroGlassBox.addEventListener('mousemove', function (e) {
            var rect = heroGlassCard.getBoundingClientRect();
            var x = (e.clientX - rect.left) / rect.width;
            var y = (e.clientY - rect.top) / rect.height;
            var clampedX = Math.max(0, Math.min(1, x));
            var clampedY = Math.max(0, Math.min(1, y));
            var tiltY = (clampedX - 0.5) * 8;
            var tiltX = (0.5 - clampedY) * 8;
            heroGlassCard.style.setProperty('--tilt-x', tiltX.toFixed(2) + 'deg');
            heroGlassCard.style.setProperty('--tilt-y', tiltY.toFixed(2) + 'deg');
            heroGlassCard.style.setProperty('--glow-x', (clampedX * 100).toFixed(1) + '%');
            heroGlassCard.style.setProperty('--glow-y', (clampedY * 100).toFixed(1) + '%');
        });
        heroGlassBox.addEventListener('mouseleave', function () {
            heroGlassCard.style.setProperty('--tilt-x', '0deg');
            heroGlassCard.style.setProperty('--tilt-y', '0deg');
        });
    }

    /* ── Typewriter ── */
    var roles = ['Software Engineer', 'Solution Architect', 'Cloud Infrastructure Specialist', 'Product Builder', 'AI-Enhanced Builder'];
    var ri = 0, ci = 0, del = false, tEl = document.getElementById('typewriter');
    function tw() { var c = roles[ri]; if (del) { tEl.textContent = c.substring(0, ci - 1); ci--; } else { tEl.textContent = c.substring(0, ci + 1); ci++; } var d = del ? 35 : 75; if (!del && ci === c.length) { d = 2000; del = true; } else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; d = 350; } setTimeout(tw, d); }
    setTimeout(tw, 800);

    /* ── Navigation ── */
    var nav = document.getElementById('nav'), sp = document.getElementById('scrollProgress'), stb = document.getElementById('scrollTop');
    window.addEventListener('scroll', function () {
        var sy = window.scrollY, dh = document.documentElement.scrollHeight - window.innerHeight;
        nav.classList.toggle('scrolled', sy > 40); sp.style.width = (sy / dh * 100) + '%'; stb.classList.toggle('visible', sy > 500);
        var secs = document.querySelectorAll('section[id]'), lnks = document.querySelectorAll('#navLinks a'), cur = '';
        secs.forEach(function (s) { if (window.scrollY >= s.offsetTop - 100) cur = s.id; });
        lnks.forEach(function (l) { l.classList.toggle('active', l.getAttribute('data-section') === cur); });
    }, { passive: true });

    var hamb = document.getElementById('hamburger'), ov = document.getElementById('navOverlay');
    hamb.addEventListener('click', function () { hamb.classList.toggle('active'); ov.classList.toggle('active'); document.body.style.overflow = ov.classList.contains('active') ? 'hidden' : ''; });
    document.querySelectorAll('.mobile-nav-link').forEach(function (l) { l.addEventListener('click', function () { hamb.classList.remove('active'); ov.classList.remove('active'); document.body.style.overflow = ''; }); });
    document.querySelectorAll('a[href^="#"]').forEach(function (a) { a.addEventListener('click', function (e) { var t = document.querySelector(this.getAttribute('href')); if (t) { e.preventDefault(); window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 66, behavior: 'smooth' }); } }); });
    stb.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    /* ── Experience Expand/Collapse ── */
    document.querySelectorAll('.exp-header').forEach(function (header) {
        header.addEventListener('click', function () {
            var card = header.closest('.exp-card');
            var wasOpen = card.classList.contains('open');
            document.querySelectorAll('.exp-card.open').forEach(function (c) { c.classList.remove('open'); });
            if (!wasOpen) card.classList.add('open');
        });
    });

    /* ── Project Details Expand/Collapse ── */
    document.querySelectorAll('.project-toggle').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var card = btn.closest('.project-card');
            var details = document.getElementById(btn.getAttribute('aria-controls'));
            var label = btn.querySelector('.project-toggle-label');
            var isOpen = card.classList.toggle('open');
            btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            if (details) details.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
            if (label) label.textContent = isOpen ? 'Hide Architecture & Details' : 'View Architecture & What I Built';
        });
    });

    /* ── Contact Reveal Cards ── */
    var toast = document.getElementById('toast'), toastMsg = document.getElementById('toastMsg'), toastTimer;
    function showToast(msg) { if (toastTimer) clearTimeout(toastTimer); toastMsg.textContent = msg; toast.classList.add('show'); toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2500); }
    document.querySelectorAll('.contact-card').forEach(function (card) {
        card.addEventListener('click', function (e) { if (e.target.closest('.cc-btn')) return; if (card.classList.contains('open')) { card.classList.remove('open'); return; } document.querySelectorAll('.contact-card.open').forEach(function (c) { c.classList.remove('open'); }); card.classList.add('open'); });
    });
    document.querySelectorAll('.cc-copy').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.stopPropagation(); var val = btn.closest('.contact-card').getAttribute('data-value');
            navigator.clipboard.writeText(val).then(function () { btn.classList.add('copied'); btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied'; showToast('Copied to clipboard'); setTimeout(function () { btn.classList.remove('copied'); btn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy'; }, 1800); }).catch(function () { showToast('Copy failed'); });
        });
    });

    /* ── Reveal Observer ── */
    var obs = new IntersectionObserver(function (entries) { entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }); }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { obs.observe(el); });

})();