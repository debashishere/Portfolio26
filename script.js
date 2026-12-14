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

    /* ── Theme ── */
    var html = document.documentElement;
    var themeToggle = document.getElementById('themeToggle');
    var TK = 'dr-portfolio-theme';
    function initTheme() { var s = localStorage.getItem(TK); if (s === 'dark' || s === 'light') return s; return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
    function setTheme(t) { html.setAttribute('data-theme', t); localStorage.setItem(TK, t); }
    setTheme(initTheme());
    themeToggle.addEventListener('click', function () { setTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); });
    if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) { if (!localStorage.getItem(TK)) setTheme(e.matches ? 'dark' : 'light'); });

    /* ═══════════════════════════════════════════
       GIFT BOX CANVAS
       ═══════════════════════════════════════════ */
    var canvas = document.getElementById('heroCanvas');
    var ctx = canvas.getContext('2d');
    var W, H, mouse = { x: -9999, y: -9999 }, boxes = [], dots = [], running = false;

    function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', function (e) { var r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    canvas.addEventListener('mouseleave', function () { mouse.x = mouse.y = -9999; });

    var pal = [
        { box: '#1ec8b4', lid: '#16a393', ribbon: '#ffffff', bow: '#ffffff' },
        { box: '#2d7ea3', lid: '#20617f', ribbon: '#ffd166', bow: '#ffd166' },
        { box: '#f7c948', lid: '#dfa91e', ribbon: '#1d3557', bow: '#1d3557' },
        { box: '#ff9233', lid: '#e07418', ribbon: '#ffffff', bow: '#ffffff' },
        { box: '#ff5e47', lid: '#df412b', ribbon: '#ffffff', bow: '#ffffff' },
        { box: '#1ec8b4', lid: '#16a393', ribbon: '#ffd166', bow: '#ffd166' },
        { box: '#2d7ea3', lid: '#20617f', ribbon: '#ffffff', bow: '#ffffff' },
        { box: '#f7c948', lid: '#dfa91e', ribbon: '#ffffff', bow: '#ffffff' },
        { box: '#ff9233', lid: '#e07418', ribbon: '#1d3557', bow: '#1d3557' },
        { box: '#ff5e47', lid: '#df412b', ribbon: '#ffd166', bow: '#ffd166' }
    ];
    var skills = [
        'Python', 'TypeScript', 'JavaScript', 'SQL', 'React.js', 'HTML5', 'CSS3', 'C / C++',
        'FastAPI', 'Node.js', 'NestJS', 'Express.js', 'Kafka', 'REST APIs', 'Microservices', 'ETL',
        'MongoDB', 'PostgreSQL', 'Redis (Lua)', 'Elasticsearch', 'SQLite',
        'AWS ECS', 'AWS Lambda', 'AWS SQS', 'AWS S3', 'API Gateway', 'Docker', 'CI/CD', 'Jest', 'Git', 'Jira',
        'Agentic AI', 'MCP', 'RAG', 'FAISS', 'CLIP', 'SigLIP', 'DINOv2', 'Docling', 'SciPy'
    ];

    function rr(x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r); ctx.lineTo(x + w, y + h - r); ctx.arcTo(x + w, y + h, x + w - r, y + h, r); ctx.lineTo(x + r, y + h); ctx.arcTo(x, y + h, x, y + h - r, r); ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r); ctx.closePath(); }

    function drawBox(b) {
        var s = b.size, bw = s, bh = s * 0.82, lH = s * 0.16, lO = s * 0.05;
        var rW = Math.max(2, s * 0.07), cr = s * 0.06, p = b.pal, dk = html.getAttribute('data-theme') === 'dark';
        ctx.save(); ctx.globalAlpha = b.alpha; ctx.translate(b.x, b.y); ctx.rotate(b.rotation);
        ctx.fillStyle = dk ? 'rgba(0,0,0,0.1)' : 'rgba(0,0,0,0.04)';
        ctx.beginPath(); ctx.ellipse(0, bh / 2 + s * 0.06, bw / 2 + lO, s * 0.035, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = p.box; rr(-bw / 2, -bh / 2, bw, bh, cr); ctx.fill();
        ctx.fillStyle = 'rgba(0,0,0,0.06)'; rr(-bw / 2, bh * 0.05, bw, bh / 2 - bh * 0.05, cr); ctx.fill();
        ctx.save(); ctx.globalAlpha = b.alpha * 0.45; ctx.fillStyle = p.ribbon; rr(-rW / 2, -bh / 2, rW, bh, 0); ctx.fill(); ctx.restore();
        ctx.save(); ctx.globalAlpha = b.alpha * 0.3; ctx.fillStyle = p.ribbon; rr(-bw / 2, -Math.max(2, rW * 0.7) / 2 + bh * 0.05, bw, Math.max(2, rW * 0.7), 0); ctx.fill(); ctx.restore();
        if (b.skill) { ctx.save(); ctx.font = '600 ' + b.fs + 'px "Roboto Slab",serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 2; ctx.shadowOffsetY = 1; ctx.fillStyle = '#ffffff'; ctx.fillText(b.skill, 0, bh * 0.06); ctx.restore(); }
        ctx.fillStyle = p.lid; rr(-bw / 2 - lO, -bh / 2 - lH, bw + lO * 2, lH, cr); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.16)'; rr(-bw / 2 - lO, -bh / 2 - lH, bw + lO * 2, lH * 0.4, cr); ctx.fill();
        ctx.save(); ctx.globalAlpha = b.alpha * 0.5; ctx.fillStyle = p.ribbon; rr(-rW / 2, -bh / 2 - lH, rW, lH, 0); ctx.fill(); ctx.restore();
        var by = -bh / 2 - lH, lw = s * 0.12, lh = s * 0.08, kr = Math.max(1, s * 0.035);
        ctx.fillStyle = p.bow;
        ctx.beginPath(); ctx.ellipse(-lw * 0.5, by - lh * 0.4, lw, lh, -0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(lw * 0.5, by - lh * 0.4, lw, lh, 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.18)';
        ctx.beginPath(); ctx.ellipse(-lw * 0.4, by - lh * 0.5, lw * 0.45, lh * 0.35, -0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(lw * 0.4, by - lh * 0.5, lw * 0.45, lh * 0.35, 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = p.bow; ctx.beginPath(); ctx.arc(0, by - lh * 0.12, kr, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = p.bow; ctx.lineWidth = Math.max(1, s * 0.02); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-kr * 0.5, by - lh * 0.12 + kr); ctx.quadraticCurveTo(-s * 0.07, by + s * 0.04, -s * 0.05, by + s * 0.08); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(kr * 0.5, by - lh * 0.12 + kr); ctx.quadraticCurveTo(s * 0.07, by + s * 0.04, s * 0.05, by + s * 0.08); ctx.stroke();
        ctx.restore();
    }

    function mkBox(skill, init) {
        ctx.font = '600 9px "Roboto Slab",serif';
        var tw = ctx.measureText(skill).width;
        var bw = Math.max(32, Math.min(64, tw + 12));
        var fs = Math.max(6.2, Math.min(9, bw * 0.145));
        ctx.font = '600 ' + fs + 'px "Roboto Slab",serif';
        var actualTw = ctx.measureText(skill).width;
        if (actualTw > bw - 8) {
            fs = Math.max(5.5, fs * ((bw - 8) / actualTw));
        }
        return { skill: skill, size: bw, fs: fs, x: Math.random() * W, y: init ? Math.random() * H : H + bw * 2, vy: -(Math.random() * 0.3 + 0.1), vx: (Math.random() - 0.5) * 0.15, rotation: (Math.random() - 0.5) * 0.2, rotSpeed: (Math.random() - 0.5) * 0.0015, wP: Math.random() * Math.PI * 2, wS: Math.random() * 0.01 + 0.003, wA: Math.random() * 0.35 + 0.12, alpha: Math.random() * 0.25 + 0.58, aP: Math.random() * Math.PI * 2, pal: pal[Math.floor(Math.random() * pal.length)] };
    }
    function mkDot(init) { return { x: Math.random() * W, y: init ? Math.random() * H : H + 8, r: Math.random() * 1.2 + 0.3, vy: -(Math.random() * 0.12 + 0.03), vx: (Math.random() - 0.5) * 0.06, alpha: Math.random() * 0.12 + 0.03, ph: Math.random() * Math.PI * 2 }; }

    function initCanvas() { boxes = []; dots = []; for (var i = 0; i < skills.length; i++) boxes.push(mkBox(skills[i], true)); for (var d = 0; d < 30; d++) dots.push(mkDot(true)); if (!running) { running = true; loop(); } }
    function loop() {
        ctx.clearRect(0, 0, W, H); var dk = html.getAttribute('data-theme') === 'dark';
        for (var d = 0; d < dots.length; d++) { var dot = dots[d]; dot.y += dot.vy; dot.x += dot.vx; dot.ph += 0.007; if (dot.y < -8) { dot.x = Math.random() * W; dot.y = H + 8; } var a = dot.alpha * (0.6 + Math.sin(dot.ph) * 0.4); ctx.fillStyle = dk ? 'rgba(143,179,190,' + a + ')' : 'rgba(120,150,155,' + a + ')'; ctx.beginPath(); ctx.arc(dot.x, dot.y, Math.max(0.3, dot.r), 0, Math.PI * 2); ctx.fill(); }
        for (var b = 0; b < boxes.length; b++) { var bx = boxes[b]; bx.y += bx.vy; bx.wP += bx.wS; bx.x += bx.vx + Math.sin(bx.wP) * bx.wA; bx.rotation += bx.rotSpeed; bx.aP += 0.006; var dx = bx.x - mouse.x, dy = bx.y - mouse.y, dist = Math.sqrt(dx * dx + dy * dy); if (dist < 100 && dist > 0) { var f = (100 - dist) / 100 * 0.8; bx.x += (dx / dist) * f; bx.y += (dy / dist) * f; bx.rotation += (Math.random() - 0.5) * 0.01; } if (bx.y < -bx.size * 3) { var nb = mkBox(bx.skill, false); Object.assign(bx, nb); } if (bx.x < -bx.size * 2) bx.x = W + bx.size; if (bx.x > W + bx.size * 2) bx.x = -bx.size; drawBox(bx); }
        requestAnimationFrame(loop);
    }
    window.addEventListener('load', initCanvas);
    window.addEventListener('resize', function () { boxes.forEach(function (b) { b.x = Math.random() * W; b.y = Math.random() * H; }); dots.forEach(function (d) { d.x = Math.random() * W; d.y = Math.random() * H; }); });

    /* ── Typewriter ── */
    var roles = ['Software Engineer', 'Backend Architect', 'Cloud Infrastructure Specialist', 'Node.js & NestJS Developer', 'AI-Enhanced Builder'];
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