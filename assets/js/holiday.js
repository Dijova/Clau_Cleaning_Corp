/* Holiday theme (temporary). Edit HOLIDAY below; outside the dates nothing loads.
   Preview a look with ?holiday=garland,bow,ornaments,sprig,sparkles,greeting,bokeh,tree,swag (or ?holiday=off). */
(function () {
    'use strict';
    var HOLIDAY = { from: '2026-12-01', until: '2027-01-07', garland: false, bow: true, ornaments: false, sprig: false, sparkles: false, greeting: true, bokeh: true, tree: false, swag: true };
    var KEYS = ['garland', 'bow', 'ornaments', 'sprig', 'sparkles', 'greeting', 'bokeh', 'tree', 'swag'];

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

    function hero() { return document.querySelector('.hero, .page-hero, .svc-hero'); }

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


    // Warm golden bokeh: soft out-of-focus lights drifting slowly upward behind the hero text.
    function bokeh() {
        var h = hero();
        if (!h) return;
        var c = document.createElement('canvas');
        c.className = 'hol-sparkles hol-bokeh';
        h.insertBefore(c, h.firstChild);
        var ctx = c.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2), W, H, dots = [], last = 0;
        var cols = [[255, 222, 140], [255, 242, 205], [246, 198, 92], [255, 232, 170]];
        function size() {
            W = h.clientWidth; H = h.clientHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            var small = W < 700, n = small ? 16 : 30; dots = [];
            for (var i = 0; i < n; i++) dots.push({ x: Math.random() * W, y: Math.random() * H, r: (small ? 10 : 14) + Math.random() * (small ? 26 : 46),
                v: 6 + Math.random() * 12, a: (small ? .32 : .26) + Math.random() * .34, p: Math.random() * 6.28, c: cols[i % cols.length] });
        }
        function frame(t) {
            var dt = last ? Math.min((t - last) / 1000, .05) : 0; last = t;
            ctx.clearRect(0, 0, W, H);
            ctx.globalCompositeOperation = 'screen';
            dots.forEach(function (d) {
                if (!reduce) { d.y -= d.v * dt; d.x += Math.sin(t / 3000 + d.p) * 4 * dt; if (d.y < -d.r) { d.y = H + d.r; d.x = Math.random() * W; } }
                var a = d.a * (.75 + .25 * Math.sin(t / 1400 + d.p));
                var g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r);
                var rgb = d.c[0] + ',' + d.c[1] + ',' + d.c[2];
                g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); g.addColorStop(.35, 'rgba(' + rgb + ',' + (a * .55) + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)');
                ctx.fillStyle = g; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill();
            });
            ctx.globalCompositeOperation = 'source-over';
            if (!reduce && !document.hidden) requestAnimationFrame(frame);
        }
        size(); requestAnimationFrame(frame);
        document.addEventListener('visibilitychange', function () { if (!document.hidden && !reduce) { last = 0; requestAnimationFrame(frame); } });
        var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(size, 200); });
    }

    // Gold line-art Christmas tree that draws itself, then its lights twinkle and the star glows.
    function tree() {
        var h = hero();
        if (!h) return;
        var box = document.createElement('div');
        box.className = 'hol-tree';
        var m = '<defs><radialGradient id="holStar"><stop offset="0" stop-color="#FFF3C4"/><stop offset=".45" stop-color="rgba(243,210,122,.55)"/><stop offset="1" stop-color="rgba(243,210,122,0)"/></radialGradient></defs>';
        // Spiral garland: a zig-zag of curves narrowing to the top.
        // Garland zig-zags between the two edges of the tree, narrowing to the top.
        var half = function (y) { return (y - 30) / 222 * 72; };
        var d = '', pts = [], ys = [62, 96, 132, 170, 210, 246];
        for (var i = 0; i < ys.length - 1; i++) {
            var ya = ys[i], yb = ys[i + 1], sd = i % 2 ? -1 : 1;
            var xa = 100 - sd * half(ya) * .92, xb = 100 + sd * half(yb) * .92;
            d += (i ? ' L' : 'M') + xa.toFixed(1) + ' ' + ya + ' Q100 ' + ((ya + yb) / 2 + 10) + ' ' + xb.toFixed(1) + ' ' + yb;
            for (var k = 1; k <= 3 + i; k++) {
                var t = k / (4 + i);
                var qx = (1 - t) * (1 - t) * xa + 2 * (1 - t) * t * 100 + t * t * xb, qy = (1 - t) * (1 - t) * ya + 2 * (1 - t) * t * ((ya + yb) / 2 + 10) + t * t * yb;
                pts.push([qx, qy]);
            }
        }
        m += '<path class="hol-tree-line" d="M100 30 L28 252 L172 252 Z" fill="none" stroke="#E2B53F" stroke-width="1.6" stroke-linejoin="round"/>';
        m += '<path class="hol-tree-line l2" d="' + d + '" fill="none" stroke="#F3D27A" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>';
        m += '<path class="hol-tree-line l3" d="M92 252 V272 H108 V252" fill="none" stroke="#E2B53F" stroke-width="1.6"/>';
        pts.forEach(function (p, i) {
            m += '<circle class="hol-light d' + (i % 3) + '" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (i % 4 ? 2 : 2.8) + '" fill="' + (i % 3 ? '#FFF3C4' : '#F3D27A') + '"/>';
        });
        m += '<circle class="hol-star-glow" cx="100" cy="26" r="26" fill="url(#holStar)"/>';
        m += '<path class="hol-star" d="M100 12 L104 22 L115 22 L106 29 L109 40 L100 33 L91 40 L94 29 L85 22 L96 22 Z" fill="#F3D27A"/>';
        box.appendChild(svgEl(m, '0 0 200 280'));
        h.insertBefore(box, h.firstChild);
    }

    // Swags of warm fairy lights draped across the top of the hero.
    function swag() {
        var h = hero();
        if (!h) return;
        var box = document.createElement('div');
        box.className = 'hol-swag';
        h.insertBefore(box, h.firstChild);
        function build() {
            box.innerHTML = '';
            var W = h.clientWidth, small = W < 700, span = small ? 130 : 240, drop = small ? 26 : 44, n = Math.max(2, Math.round(W / span)), sw = W / n, m = '';
            for (var i = 0; i < n; i++) {
                var x0 = i * sw, x1 = x0 + sw, dp = drop * (i % 2 ? .8 : 1);
                m += '<path d="M' + x0 + ' 2 Q' + (x0 + sw / 2) + ' ' + (dp * 2) + ' ' + x1 + ' 2" fill="none" stroke="rgba(243,210,122,.55)" stroke-width="1.1"/>';
                var bulbs = small ? 5 : 8;
                for (var k = 1; k < bulbs; k++) {
                    var t = k / bulbs, x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * (x0 + sw / 2) + t * t * x1, y = 2 + 2 * (1 - t) * t * (dp * 2 - 2);
                    var cls = 'hol-fairy d' + ((i + k) % 3);
                    m += '<circle class="' + cls + ' glow" cx="' + x.toFixed(1) + '" cy="' + (y + 4).toFixed(1) + '" r="' + (small ? 6 : 8) + '" fill="rgba(255,226,150,.28)"/>';
                    m += '<circle class="' + cls + '" cx="' + x.toFixed(1) + '" cy="' + (y + 4).toFixed(1) + '" r="' + (small ? 2.4 : 3) + '" fill="#FFE9A8"/>';
                }
            }
            var s = svgEl(m, '0 0 ' + W + ' ' + (drop * 2 + 20));
            s.setAttribute('width', W); s.setAttribute('height', drop * 2 + 20);
            box.appendChild(s);
        }
        build();
        var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(build, 200); });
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
            var narrow = window.innerWidth < 700;
            span.textContent = es() ? (narrow ? 'Felices fiestas · Clau Cleaning Corp' : 'Felices fiestas de parte del equipo de Clau Cleaning Corp')
                : (narrow ? 'Happy Holidays · Clau Cleaning Corp' : 'Happy Holidays from the Clau Cleaning Corp team');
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
        if (HOLIDAY.bokeh) bokeh();
        if (HOLIDAY.tree) tree();
        if (HOLIDAY.swag) swag();
        if (HOLIDAY.sparkles) sparkles();
        if (HOLIDAY.greeting) greeting();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
