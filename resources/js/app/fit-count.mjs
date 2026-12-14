// Collection header counters (Daily / Earned ĐUST, Current balance): always ONE line. The CSS keeps the text on one line
// (white-space: nowrap; overflow: hidden); this shrinks the font size step by step until the number fits its box, and
// grows it back to the stylesheet size when the number or the box changes (Luca, 14 Dec 2026: 10,913,789.83 wrapped).

/** Largest font size in [min, max] (step 1px) for which fits(size) is true; min when nothing fits. */
export function fitSize(max, fits, min = 12) {
    let size = Math.floor(max);
    while (size > min && !fits(size)) {
        size -= 1;
    }
    return Math.max(min, size);
}

/** Fit one element: reset to the stylesheet size, then shrink while its text overflows. */
export function fitElement(el, min = 12) {
    el.style.fontSize = '';
    const max = parseFloat(getComputedStyle(el).fontSize) || 30;
    if (el.scrollWidth <= el.clientWidth + 0.5) {
        return max;
    }
    const size = fitSize(max, (s) => {
        el.style.fontSize = s + 'px';
        return el.scrollWidth <= el.clientWidth + 0.5;
    }, min);
    el.style.fontSize = size + 'px';
    return size;
}

/** Keep every element matching `selector` inside `root` fitted (text changes, resizes, late web fonts). */
export function fitCounts(root, selector = '.count') {
    if (!root || typeof window === 'undefined') {
        return () => {};
    }
    let queued = false;
    const run = () => {
        queued = false;
        root.querySelectorAll(selector).forEach((el) => {
            if (el.offsetParent !== null) {
                fitElement(el);
            }
        });
    };
    const schedule = () => {
        if (!queued) {
            queued = true;
            requestAnimationFrame(run);
        }
    };
    const mo = new MutationObserver(schedule);
    mo.observe(root, {subtree: true, childList: true, characterData: true});
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    if (ro) {
        ro.observe(root);
    }
    window.addEventListener('resize', schedule);
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(schedule);
    }
    schedule();
    return () => {
        mo.disconnect();
        if (ro) {
            ro.disconnect();
        }
        window.removeEventListener('resize', schedule);
    };
}
