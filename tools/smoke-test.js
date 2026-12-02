/* Smoke test for the theme. Paste the whole file into the browser console (F12) on any
 * page of the site and press Enter; it prints what it found and returns it as an object.
 * It only reads the page: it clicks nothing and changes nothing.
 *
 * What it checks:
 *   sideways     the page is wider than the window (sideways scrolling)
 *   spill        visible elements that stick out past the right edge
 *   contrast     text below 4.5:1 against its background (3:1 for large text);
 *                switched-off controls are skipped, and flair colours chosen by communities will show up here
 *   smallTargets buttons and controls smaller than 24 x 24 pixels
 *   brokenImages pictures that failed to load
 *   unstyled     cards, fields and buttons still showing a plain white background on a dark theme
 */
window.__smoke = async function () {
    const de = document.documentElement;
    const freeze = document.createElement('style');
    freeze.textContent = '*,*::before,*::after{transition:none!important;animation:none!important}';
    document.head.append(freeze);
    await new Promise((r) => setTimeout(r, 150));

    const ctx = Object.assign(document.createElement('canvas'), { width: 1, height: 1 })
        .getContext('2d', { willReadFrequently: true });
    const cache = new Map();
    const rgba = (c) => {
        if (cache.has(c)) return cache.get(c);
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = '#000';
        ctx.fillStyle = c;
        ctx.fillRect(0, 0, 1, 1);
        const d = ctx.getImageData(0, 0, 1, 1).data;
        const v = [d[0], d[1], d[2], d[3] / 255];
        cache.set(c, v);
        return v;
    };
    const over = (top, under) => {
        const a = top[3];
        return [0, 1, 2].map((i) => top[i] * a + under[i] * (1 - a)).concat(1);
    };
    const lum = (c) => {
        const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
        return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
    };
    const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const name = (e) => {
        const one = (x) => x.tagName.toLowerCase() + (x.id ? '#' + x.id : '') +
            (typeof x.className === 'string' && x.className.trim() ? '.' + x.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
        return (e.parentElement ? one(e.parentElement) + ' > ' : '') + one(e);
    };
    const shown = (e) => {
        if (!e.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true })) return false;
        const r = e.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
    };
    /* background under an element; null when a picture or gradient is involved */
    const backdrop = (e) => {
        const layers = [];
        for (let n = e; n; n = n.parentElement) {
            const s = getComputedStyle(n);
            if (s.backgroundImage !== 'none') return null;
            const c = rgba(s.backgroundColor);
            if (c[3] > 0) layers.push(c);
            if (c[3] === 1) break;
        }
        let base = [255, 255, 255, 1];
        for (const c of layers.reverse()) base = over(c, base);
        return base;
    };

    const out = { page: location.pathname.replace(/\d{3,}/g, 'N'), sideways: de.scrollWidth - de.clientWidth };
    const tally = (map, key, extra) => {
        const item = map.get(key) || { count: 0 };
        item.count++;
        if (extra) Object.assign(item, extra(item));
        map.set(key, item);
    };

    const spill = new Map();
    const small = new Map();
    const unstyled = new Map();
    const dark = lum(backdrop(document.body) || [255, 255, 255, 1]) < 0.3;
    for (const e of document.querySelectorAll('body *')) {
        if (!shown(e)) continue;
        const r = e.getBoundingClientRect();
        if (r.right > de.clientWidth + 1 && r.left < de.clientWidth &&
            !e.closest('.dropdown-menu, .offcanvas, .modal, .visually-hidden, .skip-link')) {
            let clipped = false;
            for (let n = e.parentElement; n && n !== document.body; n = n.parentElement) {
                const s = getComputedStyle(n);
                if (s.overflowX !== 'visible' && n.getBoundingClientRect().right <= de.clientWidth + 1) { clipped = true; break; }
            }
            if (!clipped) tally(spill, name(e));
        }
        if (e.matches('button, .btn, input:not([type=hidden], [type=checkbox], [type=radio]), select, textarea, [role=button], summary')) {
            if (Math.min(r.width, r.height) < 24) tally(small, name(e), () => ({ size: Math.round(r.width) + 'x' + Math.round(r.height) }));
        }
        if (dark && e.matches('.card, .list-group-item, .form-control, .form-select, .dropdown-menu, .modal-content, .btn, table, td, th, .alert, .popover, .toast, .accordion-item, .page-link, .nav-link, textarea, input, select')) {
            const c = rgba(getComputedStyle(e).backgroundColor);
            if (c[3] > 0.5 && lum(c) > 0.7) tally(unstyled, name(e));
        }
    }

    const contrast = new Map();
    let texts = 0;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let t = walker.nextNode(); t; t = walker.nextNode()) {
        if (!t.nodeValue.trim()) continue;
        const e = t.parentElement;
        if (!e || e.closest('script, style, noscript, .visually-hidden, option, :disabled, :disabled ~ label') || !shown(e)) continue;
        const bg = backdrop(e);
        if (!bg) continue;
        const s = getComputedStyle(e);
        let effective = 1;
        for (let n = e; n; n = n.parentElement) effective *= +getComputedStyle(n).opacity;
        const fg = rgba(s.color);
        const ink = over([fg[0], fg[1], fg[2], fg[3] * effective], bg);
        const size = parseFloat(s.fontSize);
        const large = size >= 24 || (size >= 18.66 && +s.fontWeight >= 700);
        const value = ratio(ink, bg);
        texts++;
        if (value < (large ? 3 : 4.5) - 0.05) {
            tally(contrast, name(e), (item) => ({ worst: Math.min(item.worst ?? 99, Math.round(value * 100) / 100) }));
        }
    }

    const list = (map) => [...map].sort((a, b) => b[1].count - a[1].count).slice(0, 12)
        .map(([key, v]) => key + ' x' + v.count + (v.worst ? ' (' + v.worst + ':1)' : '') + (v.size ? ' (' + v.size + ')' : ''));
    out.textsChecked = texts;
    out.contrast = list(contrast);
    out.spill = list(spill);
    out.smallTargets = list(small);
    out.unstyled = list(unstyled);
    out.brokenImages = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute('src') && shown(i)).length;
    freeze.remove();
    console.log(out);
    return out;
};
window.__smoke();
