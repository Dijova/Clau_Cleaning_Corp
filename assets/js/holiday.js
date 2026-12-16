/* Holiday theme (temporary). Edit HOLIDAY below; outside the dates nothing loads.
   Preview a look with ?holiday=garland,bow,ornaments,sprig,sparkles,greeting (or ?holiday=off). */
(function () {
    'use strict';
    var HOLIDAY = { from: '2026-12-01', until: '2027-01-07', garland: false, bow: true, ornaments: false, sprig: true, sparkles: true, greeting: false };
    var KEYS = ['garland', 'bow', 'ornaments', 'sprig', 'sparkles', 'greeting'];

    var q = new URLSearchParams(location.search).get('holiday');
    if (q) {
        var on = q.split(',');
        KEYS.forEach(function (k) { HOLIDAY[k] = on.indexOf(k) !== -1; });
        HOLIDAY.from = '2000-01-01'; HOLIDAY.until = '2100-01-01';
    }
    var today = new Date().toISOString().slice(0, 10);
    if (today < HOLIDAY.from || today > HOLIDAY.until) return;

    var me = document.currentScript && document.currentScript.src;
    var ROOT = me ? me.replace(/assets\/js\/holiday\.js(\?.*)?$/, '') : '/';
    var css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = ROOT + 'assets/css/holiday.css?v=20261216';
    document.head.appendChild(css);

    var NS = 'http://www.w3.org/2000/svg';
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var es = function () { return (document.documentElement.lang || '').slice(0, 2) === 'es'; };
    function svgEl(markup, vb) {
        var s = document.createElementNS(NS, 'svg');
        s.setAttribute('viewBox', vb); s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false');
        s.innerHTML = markup;
        return s;
    }

    function garland() {
        var header = document.querySelector('.site-header');
        if (!header) return;
        var w = 96, bulbs = ['#E2B53F', '#B3262E', '#FFF6D6'], tile = '';
        // One tile: a swag of pine needles; repeated with an SVG pattern.
        tile += '<path d="M0 8 Q24 22 48 8 Q72 22 96 8" fill="none" stroke="#0F3D25" stroke-width="2.5"/>';
        for (var k = 0; k <= 16; k++) {
            var x = k * 6, y = 8 + 7 * Math.sin(Math.PI * ((x % 48) / 48));
            var col = ['#0F3D25', '#1F7F45', '#2E6B3F'][k % 3];
            tile += '<g transform="translate(' + x + ' ' + y.toFixed(1) + ') rotate(' + (k % 2 ? 35 : -35) + ')">' +
                '<path d="M0 -7 V8 M0 -4 L-6 -8 M0 -4 L6 -8 M0 1 L-7 -2 M0 1 L7 -2 M0 6 L-5 4 M0 6 L5 4" stroke="' + col + '" stroke-width="2.2" stroke-linecap="round"/></g>';
        }
        var html = '<defs><pattern id="holG" width="' + w + '" height="34" patternUnits="userSpaceOnUse">' + tile + '</pattern></defs>' +
            '<rect width="100%" height="34" fill="url(#holG)"/>';
        var g = document.createElement('div');
        g.className = 'hol-garland';
        var s = svgEl(html, '0 0 1 34');
        s.removeAttribute('viewBox'); s.setAttribute('preserveAspectRatio', 'none');
        g.appendChild(s);
        // Bulbs as separate circles so they can twinkle; laid out to the header width.
        function bulbsLayout() {
            Array.prototype.slice.call(s.querySelectorAll('.hol-bulb')).forEach(function (b) { b.remove(); });
            var n = Math.floor(header.clientWidth / 48);
            for (var i = 0; i < n; i++) {
                var c = document.createElementNS(NS, 'circle');
                c.setAttribute('cx', 24 + i * 48); c.setAttribute('cy', 20);
                c.setAttribute('r', 4.5); c.setAttribute('fill', bulbs[i % 3]);
                c.setAttribute('class', 'hol-bulb d' + (i % 3));
                s.appendChild(c);
            }
        }
        bulbsLayout();
        var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(bulbsLayout, 200); });
        header.appendChild(g);
    }

    function bow() {
        var b = document.querySelector('.nav-cta-item .btn');
        if (!b) return;
        b.classList.add('hol-bow-host');
        var s = svgEl('<path d="M15 11 C8 2 1 3 2 8 C3 13 10 13 15 11Z" fill="#E2B53F" stroke="#B88A1C" stroke-width="1"/>' +
            '<path d="M15 11 C22 2 29 3 28 8 C27 13 20 13 15 11Z" fill="#E2B53F" stroke="#B88A1C" stroke-width="1"/>' +
            '<path d="M14 12 L9 21 M16 12 L21 21" stroke="#E2B53F" stroke-width="3" stroke-linecap="round"/>' +
            '<circle cx="15" cy="11" r="3.2" fill="#C99A2A"/>', '0 0 30 22');
        s.setAttribute('class', 'hol-bow');
        b.appendChild(s);
    }

    function hero() { return document.querySelector('.hero, .page-hero'); }

    function ornaments() {
        var h = hero();
        if (!h) return;
        var box = document.createElement('div');
        box.className = 'hol-ornaments';
        var set = [
            { x: 64, len: 90, c: '#86BC42', d: 0, sm: true }, { x: 72, len: 170, c: '#E2B53F', d: .6 },
            { x: 80, len: 60, c: '#FFFFFF', d: 1.2 }, { x: 87, len: 130, c: '#B3262E', d: .3 }, { x: 94, len: 80, c: '#E2B53F', d: .9, sm: true }
        ];
        set.forEach(function (o) {
            var el = document.createElement('div');
            el.className = 'hol-orn' + (o.sm ? ' hide-sm' : '');
            el.style.left = o.x + '%';
            el.style.animationDelay = (-o.d * 3) + 's';
            var L = o.len;
            el.appendChild(svgEl(
                '<line x1="22" y1="0" x2="22" y2="' + L + '" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/>' +
                '<rect x="17" y="' + L + '" width="10" height="7" rx="1.5" fill="#C9A646"/>' +
                '<circle cx="22" cy="' + (L + 26) + '" r="20" fill="' + o.c + '"/>' +
                '<path d="M4 ' + (L + 22) + ' Q22 ' + (L + 30) + ' 40 ' + (L + 22) + '" stroke="rgba(15,61,37,.35)" stroke-width="3" fill="none"/>' +
                '<ellipse cx="15" cy="' + (L + 18) + '" rx="5" ry="3.2" fill="rgba(255,255,255,.55)" transform="rotate(-30 15 ' + (L + 18) + ')"/>',
                '0 0 44 ' + (L + 48)));
            box.appendChild(el);
        });
        h.insertBefore(box, h.firstChild);
    }


    // Pine and holly branch in the top-right corner of the hero.
    function sprig() {
        var h = hero();
        if (!h) return;
        var box = document.createElement('div');
        box.className = 'hol-sprig';
        var m = '';
        // Pine branches: a stem with needles on both sides.
        function branch(x1, y1, x2, y2, col) {
            var out = '<path d="M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + '" stroke="#5B4326" stroke-width="3" stroke-linecap="round"/>';
            var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy), ux = dx / len, uy = dy / len;
            var seed = Math.round(x1 * 7 + y2 * 13);
            function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
            var shades = [col, '#5DAA66', '#86BC42'];
            for (var t = 6; t < len; t += 4.2) {
                var px = x1 + ux * t, py = y1 + uy * t, base = 25 - 15 * (t / len);
                [1, -1].forEach(function (sd) {
                    var nl = base * (.75 + rnd() * .45), fw = .35 + rnd() * .35, sp = .85 + rnd() * .25;
                    var ax = px + (-uy * sd * sp + ux * fw) * nl, ay = py + (ux * sd * sp + uy * fw) * nl;
                    var mx = px + (-uy * sd * sp * .5 + ux * fw * .3) * nl + (rnd() - .5) * 3, my = py + (ux * sd * sp * .5 + uy * fw * .3) * nl + (rnd() - .5) * 3;
                    out += '<path d="M' + px.toFixed(1) + ' ' + py.toFixed(1) + ' Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + ax.toFixed(1) + ' ' + ay.toFixed(1) + '" fill="none" stroke="' + shades[Math.floor(rnd() * 3)] + '" stroke-width="' + (1.6 + rnd()).toFixed(1) + '" stroke-linecap="round"/>';
                });
            }
            return out;
        }
        m += branch(345, -5, 120, 55, '#3E9A58') + branch(345, 0, 175, 150, '#4CA562') + branch(345, -5, 235, 25, '#3E9A58') + branch(340, 20, 290, 195, '#4CA562') + branch(250, 30, 200, 105, '#3E9A58');
        // Holly leaves and berries.
        function leaf(x, y, r) {
            return '<path transform="translate(' + x + ' ' + y + ') rotate(' + r + ')" d="M0 0 C6 -6 10 -4 14 -9 C15 -3 20 -2 24 -6 C25 0 30 1 34 0 C30 1 25 2 24 6 C20 2 15 3 14 9 C10 4 6 6 0 0Z" fill="#2F8F4E" stroke="#0F3D25" stroke-width="1"/>';
        }
        m += leaf(258, 92, 150) + leaf(262, 96, 200) + leaf(258, 92, 95);
        [[255, 86, 7], [266, 92, 6.5], [252, 99, 6]].forEach(function (b) {
            m += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#B3262E"/><circle cx="' + (b[0] - 2) + '" cy="' + (b[1] - 2) + '" r="1.8" fill="rgba(255,255,255,.6)"/>';
        });
        // Two small gold baubles tucked in the branch.
        [[200, 112, 11], [300, 150, 9]].forEach(function (b) {
            m += '<rect x="' + (b[0] - 3) + '" y="' + (b[1] - b[2] - 4) + '" width="6" height="5" rx="1" fill="#C9A646"/>' +
                '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#E2B53F"/>' +
                '<circle cx="' + (b[0] - b[2] / 3) + '" cy="' + (b[1] - b[2] / 3) + '" r="' + (b[2] / 3.5) + '" fill="rgba(255,255,255,.55)"/>';
        });
        box.appendChild(svgEl(m, '0 0 340 200'));
        h.insertBefore(box, h.firstChild);
    }

    function sparkles() {
        var h = hero();
        if (!h) return;
        var c = document.createElement('canvas');
        c.className = 'hol-sparkles';
        h.insertBefore(c, h.firstChild);
        var ctx = c.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2), W, H, stars = [];
        function size() {
            W = h.clientWidth; H = h.clientHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            var n = W < 700 ? 7 : 34; stars = [];
            for (var i = 0; i < n; i++) stars.push({ x: (W < 700 ? W * .84 : W * .6) + Math.random() * (W < 700 ? W * .16 : W * .4), y: Math.random() * H, r: 1.5 + Math.random() * 3.5,
                p: Math.random() * 6.28, s: .6 + Math.random() * 1.2, gold: Math.random() < .7 });
        }
        function star(x, y, r, a, gold) {
            ctx.globalAlpha = a; ctx.fillStyle = gold ? '#F3D27A' : '#FFFFFF';
            ctx.beginPath();
            ctx.moveTo(x, y - r * 2.2); ctx.quadraticCurveTo(x, y, x + r * 2.2, y); ctx.quadraticCurveTo(x, y, x, y + r * 2.2);
            ctx.quadraticCurveTo(x, y, x - r * 2.2, y); ctx.quadraticCurveTo(x, y, x, y - r * 2.2); ctx.fill();
        }
        function frame(t) {
            ctx.clearRect(0, 0, W, H);
            stars.forEach(function (s) { star(s.x, s.y, s.r, reduce ? .7 : .25 + .75 * Math.abs(Math.sin(s.p + t / 1000 * s.s)), s.gold); });
            if (!reduce && !document.hidden) requestAnimationFrame(frame);
        }
        size(); requestAnimationFrame(frame);
        document.addEventListener('visibilitychange', function () { if (!document.hidden && !reduce) requestAnimationFrame(frame); });
        var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(size, 200); });
    }

    function greeting() {
        var h = hero();
        var target = h && h.querySelector('.eyebrow, h1');
        if (!target) return;
        var p = document.createElement('p');
        p.className = 'hol-greeting';
        p.appendChild(svgEl('<path d="M12 2 L6 10 H9 L5 16 H10 V20 H14 V16 H19 L15 10 H18 Z" fill="#86BC42"/><circle cx="12" cy="3" r="1.8" fill="#E2B53F"/>' +
            '<circle cx="10" cy="11" r="1" fill="#E2B53F"/><circle cx="14" cy="14" r="1" fill="#FFF6D6"/>', '0 0 24 22'));
        var span = document.createElement('span');
        function fill() {
            span.textContent = es() ? 'Felices fiestas de parte del equipo de Clau Cleaning Corp' : 'Happy Holidays from the Clau Cleaning Corp team';
        }
        fill(); p.appendChild(span);
        target.parentNode.insertBefore(p, target);
        new MutationObserver(fill).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }

    function run() {
        if (HOLIDAY.garland) garland();
        if (HOLIDAY.bow) bow();
        if (HOLIDAY.ornaments) ornaments();
        if (HOLIDAY.sprig) sprig();
        if (HOLIDAY.sparkles) sparkles();
        if (HOLIDAY.greeting) greeting();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
