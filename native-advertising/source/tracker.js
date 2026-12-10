// Hand-drawn "bookshelf" reading tracker: one book spine per day of January,
// coloured in with pencil on the days you read. Used by the TikTok slide and the printable.
// drawShelf(svg, { filled: 6, seed: 11, days: 31 })
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const COLORS = ['#a3b18a', '#e6b4a6', '#ebcf86', '#c9ae8f', '#bfb3d6', '#8fa287', '#e9c3b8', '#d8c08f'];
  let uid = 0;

  window.drawShelf = function (svg, opt) {
    opt = Object.assign({ filled: 0, seed: 11, days: 31, ink: '#3a322c' }, opt);
    const id = 'sh' + (uid++);
    let seed = opt.seed;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const W = 780, SHELF = [212, 452];
    svg.setAttribute('viewBox', '0 0 ' + W + ' 470');

    let defs = `<filter id="${id}r" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter>`;
    defs += `<filter id="${id}p" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2"/></filter>`;
    COLORS.forEach((c, i) => {
      defs += `<pattern id="${id}h${i}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(${32 + i * 7})">` +
        `<rect width="5" height="5" fill="${c}" opacity=".38"/><line x1="0" y1="2.5" x2="5" y2="2.5" stroke="${c}" stroke-width="2.6" opacity=".95"/></pattern>`;
    });

    const j = a => (rnd() - .5) * a;
    const wob = (x, y, w, h) => {   // a slightly uneven rectangle, like a hand-drawn spine
      const p = [[x + j(1.5), y + j(1.5)], [x + w / 2 + j(1.5), y + j(2)], [x + w + j(1.5), y + j(1.5)], [x + w + j(1.5), y + h / 2 + j(2)],
                 [x + w + j(1), y + h], [x + w / 2 + j(1.5), y + h], [x + j(1), y + h], [x + j(1.8), y + h / 2 + j(2)]];
      return 'M' + p.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L') + ' Z';
    };

    let fills = '', lines = '', nums = '';
    const book = (day, x, base, w, h, tilt) => {
      const y = base - h;
      const tf = tilt ? ` transform="rotate(${tilt} ${x} ${base})"` : '';
      if (day <= opt.filled) {
        const ci = Math.floor(rnd() * COLORS.length);
        fills += `<path${tf} d="${wob(x + 1 + j(3), y + 2 + j(3), w - 1 + j(3), h - 3)}" fill="url(#${id}h${ci})"/>`;
      }
      let g = `<path d="${wob(x, y, w, h)}"/>`;
      const d = Math.floor(rnd() * 5);      // a little decoration on the spine
      if (d === 0) g += `<path d="M${x + 4} ${y + 18} L${x + w - 4} ${y + 18} M${x + 4} ${y + 24} L${x + w - 4} ${y + 24}"/>`;
      if (d === 1) g += `<path d="M${x + 4} ${y + h - 46} L${x + w - 4} ${y + h - 46}"/><circle cx="${x + w / 2}" cy="${y + 26}" r="5"/>`;
      if (d === 2) g += `<path d="M${x + w / 2} ${y + 22} L${x + w / 2} ${y + h - 58}"/>`;
      if (d === 3) g += `<path d="M${x + 4} ${y + 14} L${x + w - 4} ${y + 14} M${x + 4} ${y + h - 40} L${x + w - 4} ${y + h - 40}"/>`;
      lines += `<g${tf}>${g}</g>`;
      nums += `<text${tf} x="${x + w / 2}" y="${base - 13}" text-anchor="middle">${day}</text>`;
    };

    // shelf 1: days 1–16, last one leaning; shelf 2: days 17–31 + a little plant
    let day = 1;
    [16, opt.days - 16].forEach((n, s) => {
      let x = 14 + rnd() * 6;
      for (let k = 0; k < n; k++, day++) {
        const w = 37 + rnd() * 12, h = 138 + rnd() * 58;
        const lean = s === 0 && k === n - 1;
        book(day, x + (lean ? 4 : 0), SHELF[s], w, lean ? 170 : h, lean ? 11 : 0);
        x += w + 1.5;
      }
    });

    const shelf = SHELF.map(b => `<path d="M2 ${b + 1} C200 ${b + 2.5} 560 ${b - .5} 778 ${b + 1.5}"/><path d="M8 ${b + 12} C260 ${b + 13} 520 ${b + 11} 772 ${b + 12.5}" stroke-width="1.6"/>` +
      `<path d="M60 ${b + 12} L68 ${b + 30} M716 ${b + 12} L708 ${b + 30}" stroke-width="1.8"/>`).join('');
    // little potted plant at the end of the second shelf
    const px = 712, pb = SHELF[1];
    const plant = `<path d="M${px - 26} ${pb - 52} L${px + 26} ${pb - 52} L${px + 19} ${pb} L${px - 19} ${pb} Z"/>` +
      `<path d="M${px} ${pb - 52} C${px - 4} ${pb - 80} ${px - 10} ${pb - 98} ${px - 24} ${pb - 116}"/><path d="M${px} ${pb - 52} C${px + 6} ${pb - 84} ${px + 16} ${pb - 100} ${px + 30} ${pb - 108}"/>`;
    const leaves = [[px - 24, pb - 118, -40], [px - 14, pb - 92, -60], [px + 30, pb - 110, 30], [px + 18, pb - 84, 55], [px - 2, pb - 128, -5]]
      .map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="7.5" transform="rotate(${r} ${x} ${y})"/>`).join('');

    svg.innerHTML = `<defs>${defs}</defs>` +
      `<g filter="url(#${id}p)">${fills}<g fill="url(#${id}h0)">${opt.filled ? leaves : ''}</g></g>` +
      `<g filter="url(#${id}r)" fill="none" stroke="${opt.ink}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${lines}${shelf}${plant}${leaves}</g>` +
      `<g font-family="JetBrains Mono, monospace" font-size="15" font-weight="500" fill="${opt.ink}" opacity=".8">${nums}</g>`;
  };
})();
