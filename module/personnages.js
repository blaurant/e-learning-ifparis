/* Personnages du module : les cinq galets (un par geste mental) et l’explorateur. Source : scorm/personnages.js */
(function () {
  var INK = "#071d24";
  /* ---------- Fabrique de personnages (ceux de la planche) ----------
     Cinq galets, un par geste mental, et l'explorateur pour « Vous ».
     G(qui, { x, y, s, flip, ex, fx }) : ex = nom d'une expression, fx = afficher ce qui flotte autour de la tête. */
  var CREAM = "#ffd9a0", uid = 0;
  var COL = { att: ["#5fc2d6", "#1d5566"], mem: ["#ffa536", "#a9541a"], com: ["#b9a7ff", "#4a3a9c"], ref: ["#d8f26a", "#5d7a16"], ima: ["#ff8fa3", "#a8324b"], you: ["#ffd9a0", "#a9661a"] };
  var r1 = function (n) { return Math.round(n * 10) / 10; };
  function star(cx, cy, R, r, n) { var p = []; for (var i = 0; i < n * 2; i++) { var a = Math.PI * i / n - Math.PI / 2, q = i % 2 ? r : R; p.push(r1(cx + q * Math.cos(a)) + "," + r1(cy + q * Math.sin(a))); } return p.join(" "); }
  function spark(x, y, s) { return `<path class="twinkle" d="M${x},${y - s} l${s * .3},${s * .7} ${s * .7},${s * .3} -${s * .7},${s * .3} -${s * .3},${s * .7} -${s * .3},-${s * .7} -${s * .7},-${s * .3} ${s * .7},-${s * .3}z" fill="#fff3d6"/>`; }

  var EX = {
    neutre: { L: "open", R: "open", p: [.15, 0], mouth: "smile" },
    attention: { L: "wide", R: "wide", p: [0, 0], brow: { a: 0, dy: -5 }, mouth: "small", fx: "alert" },
    concentration: { L: "squint", R: "squint", p: [0, .1], brow: { a: 15, dy: 3 }, mouth: "tongue", fx: "focus" },
    reflexion: { L: "open", R: "open", p: [.8, -.8], brow: { a: 6, dy: 1, aR: -12, dyR: -5 }, mouth: "skew", fx: "dots", arms: "chin" },
    evocation: { L: "closed", R: "closed", p: [0, 0], brow: { a: -5, dy: -2 }, mouth: "soft", fx: "cloud" },
    imagination: { L: "dream", R: "dream", p: [-.3, -.6], brow: { a: -10, dy: -5 }, mouth: "smile", fx: "sparkles", arms: "open" },
    declic: { L: "wide", R: "wide", p: [0, -.4], brow: { a: -12, dy: -7 }, mouth: "oh", fx: "bulb", arms: "point" },
    rememoration: { L: "squint", R: "squint", p: [-.9, -.3], brow: { a: -6, dy: -3 }, mouth: "flat", fx: "rewind" },
    doute: { L: "open", R: "open", p: [-.6, .1], brow: { a: 10, dy: 0, aR: -14, dyR: -6 }, mouth: "wavy", fx: "q" },
    curiosite: { L: "wide", R: "open", p: [.7, .2], brow: { a: -6, dy: -4 }, mouth: "small", tilt: 8 },
    reussite: { L: "happy", R: "happy", p: [0, 0], brow: { a: -8, dy: -4 }, mouth: "grin", fx: "confetti", arms: "up" },
    emerveillement: { L: "star", R: "star", p: [0, -.2], brow: { a: -12, dy: -7 }, mouth: "oh", fx: "sparkles", arms: "open" },
    enroute: { L: "open", R: "open", p: [.8, 0], brow: { a: 10, dy: 1 }, mouth: "grin", arms: "point" },
    ecoute: { L: "open", R: "open", p: [.9, -.1], brow: { a: -7, dy: -4 }, mouth: "soft", tilt: -7 }
  };

  function eye(cx, cy, r, type, p) {
    var px = r1(cx + p[0] * r * .38), py = r1(cy + p[1] * r * .38), ln = `fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"`;
    if (type === "closed") return `<path d="M${cx - r * .85},${cy - 1} q${r * .85},${r * .75} ${r * 1.7},0" ${ln}/>`;
    if (type === "happy") return `<path d="M${cx - r * .85},${cy + r * .3} q${r * .85},${-r} ${r * 1.7},0" ${ln}/>`;
    if (type === "squint") return `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * .52}" fill="#fff"/><circle cx="${px}" cy="${cy}" r="${r * .42}" fill="${INK}"/><path d="M${cx - r},${cy - r * .42} q${r},${-r * .25} ${r * 2},0" ${ln}/>`;
    if (type === "wide") return `<circle cx="${cx}" cy="${cy}" r="${r * 1.12}" fill="#fff"/><g class="pupil"><circle cx="${px}" cy="${py}" r="${r * .36}" fill="${INK}"/><circle cx="${px - r * .12}" cy="${py - r * .14}" r="${r * .1}" fill="#fff"/></g>`;
    if (type === "star") return `<circle cx="${cx}" cy="${cy}" r="${r * 1.08}" fill="#fff"/><polygon points="${star(px, py, r * .72, r * .3, 5)}" fill="#ffb020" stroke="#ffb020" stroke-width="1.5" stroke-linejoin="round"/>`;
    if (type === "dream") return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/><circle cx="${px}" cy="${py}" r="${r * .62}" fill="${INK}"/><circle cx="${px - r * .2}" cy="${py - r * .22}" r="${r * .2}" fill="#fff"/><circle cx="${px + r * .22}" cy="${py + r * .2}" r="${r * .1}" fill="#fff"/>`;
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/><g class="pupil"><circle cx="${px}" cy="${py}" r="${r * .48}" fill="${INK}"/><circle cx="${px - r * .15}" cy="${py - r * .17}" r="${r * .13}" fill="#fff"/></g>`;
  }
  function brow(cx, cy, r, a, dy) { return `<path d="M${-r * .75},0 H${r * .75}" transform="translate(${cx},${r1(cy - r - 6 + dy)}) rotate(${a})" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`; }
  function mouth(t, y) {
    var ln = `fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"`;
    switch (t) {
      case "soft": return `<path d="M-5,${y + 1} Q2,${y + 6} 9,${y + 1}" ${ln}/>`;
      case "grin": return `<path d="M-11,${y - 2} Q2,${y + 17} 15,${y - 2}Z" fill="${INK}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-3,${y + 6} Q2,${y + 2} 8,${y + 6} Q2,${y + 11} -3,${y + 6}Z" fill="#ff8fa3"/>`;
      case "small": return `<ellipse cx="2" cy="${y + 3}" rx="4" ry="4.6" fill="${INK}"/>`;
      case "oh": return `<ellipse cx="2" cy="${y + 4}" rx="6.5" ry="8.5" fill="${INK}"/>`;
      case "flat": return `<path d="M-6,${y + 3} H10" ${ln}/>`;
      case "skew": return `<path d="M-4,${y + 5} Q5,${y + 4} 12,${y - 1}" ${ln}/>`;
      case "wavy": return `<path d="M-8,${y + 3} q4.5,-6 9,0 t9,0" ${ln}/>`;
      case "tongue": return `<path d="M-7,${y + 2} Q2,${y + 7} 11,${y + 2}" ${ln}/><ellipse cx="9" cy="${y + 7}" rx="4.2" ry="5" fill="#ff8fa3" stroke="${INK}" stroke-width="2"/>`;
      default: return `<path d="M-8,${y} Q2,${y + 10} 12,${y}" ${ln}/>`;
    }
  }
  function face(f, e, glasses, goggle) {
    var one = f.eyes === 1, p = e.p || [0, 0], b = e.brow, s = `<g transform="translate(${f.x},${f.y}) scale(${f.s})">`;
    var bR = b && [b.aR !== undefined ? b.aR : -b.a, b.dyR !== undefined ? b.dyR : b.dy];
    if (one) {
      if (goggle) {  // lunette à un verre : sangle autour de la tête, verre cerclé de métal
        var w = r1(goggle / f.s);
        s += `<path d="M${-w},0 H${w}" stroke="#0c2c36" stroke-width="14"/><path d="M${-w},-4 H${w}" stroke="#2f7286" stroke-width="2.5"/><circle cx="1" cy="0" r="22" fill="#eafaff" opacity=".3"/>`;
      }
      s += `<g class="lids">${eye(1, 0, 19, e.L, p)}</g>`;
      if (goggle) s += `<circle cx="1" cy="0" r="24.5" fill="none" stroke="#6f858b" stroke-width="9"/><circle cx="1" cy="0" r="24.5" fill="none" stroke="#e6eef0" stroke-width="4"/><path d="M-14,-12 a20,20 0 0 1 10,-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/><circle cx="-27.5" cy="0" r="3" fill="#e6eef0"/><circle cx="29.5" cy="0" r="3" fill="#e6eef0"/>`;
      if (b) s += brow(1, 0, goggle ? 27 : 19, bR[0], bR[1]);
      s += mouth(e.mouth, goggle ? 37 : 30);
    } else {
      s += `<g class="lids">${eye(-13, 0, 11.5, e.L, p)}${eye(15, 0, 11.5, e.R, p)}</g>`;
      if (glasses) s += `<g fill="none" stroke="${INK}" stroke-width="4"><circle cx="-13" cy="0" r="15.5"/><circle cx="15" cy="0" r="15.5"/><path d="M-28.5,-2 l-11,-4 M30.5,-2 l10,-4"/></g>`;
      if (b) s += brow(-13, 0, glasses ? 15.5 : 11.5, b.a, b.dy) + brow(15, 0, glasses ? 15.5 : 11.5, bR[0], bR[1]);
      s += mouth(e.mouth, 24);
    }
    return s + "</g>";
  }
  function halo(name, top, f) {
    var ln = `fill="none" stroke="${CREAM}" stroke-width="4" stroke-linecap="round"`;
    switch (name) {
      case "alert": return `<path d="M-16,${top - 8} l-7,-13 M0,${top - 11} v-15 M16,${top - 8} l7,-13" ${ln}/>`;
      case "focus": return `<path d="M-66,${f.y - 12} l13,5 M-68,${f.y + 2} h14 M-66,${f.y + 16} l13,-5 M66,${f.y - 12} l-13,5 M68,${f.y + 2} h-14 M66,${f.y + 16} l-13,-5" ${ln}/>`;
      case "dots": return `<g fill="${CREAM}"><circle cx="30" cy="${top - 6}" r="4"/><circle cx="41" cy="${top - 20}" r="6.5"/><circle cx="56" cy="${top - 40}" r="10"/></g>`;
      case "cloud": return `<g fill="${CREAM}"><circle cx="24" cy="${top - 4}" r="3.5"/><circle cx="31" cy="${top - 14}" r="5"/><ellipse cx="42" cy="${top - 40}" rx="27" ry="18"/><circle cx="24" cy="${top - 34}" r="12"/><circle cx="58" cy="${top - 34}" r="13"/><circle cx="42" cy="${top - 52}" r="13"/></g><circle cx="31" cy="${top - 38}" r="7" fill="#ff8fa3"/><path d="M42,${top - 31} l8,-15 8,15z" fill="#b9a7ff"/>`;
      case "sparkles": return spark(-36, top - 8, 9) + spark(32, top - 22, 12) + spark(2, top - 36, 8);
      case "bulb": return `<path d="M-22,${top - 30} l-11,-5 M22,${top - 30} l11,-5 M0,${top - 50} v-12 M-15,${top - 44} l-8,-9 M15,${top - 44} l8,-9" ${ln}/><circle cx="0" cy="${top - 28}" r="13" fill="#ffd24a"/><rect x="-6" y="${top - 17}" width="12" height="9" rx="2.5" fill="${CREAM}"/>`;
      case "rewind": return `<path d="M52,${top - 22} a15,15 0 1 1 -8,-13" ${ln}/><path d="M38,${top - 44} l8,9 -12,3z" fill="${CREAM}"/>`;
      case "q": return `<text x="36" y="${top - 6}" font-size="46" font-style="italic" fill="${CREAM}">?</text>`;
      case "confetti": return `<rect x="-40" y="${top - 22}" width="9" height="5" rx="2" fill="#5fc2d6" transform="rotate(-25 -36 ${top - 20})"/><rect x="30" y="${top - 30}" width="9" height="5" rx="2" fill="#d8f26a" transform="rotate(30 34 ${top - 28})"/><circle cx="-14" cy="${top - 34}" r="4" fill="#ff8fa3"/><circle cx="14" cy="${top - 16}" r="3.5" fill="#b9a7ff"/><path d="M0,${top - 26} l4,-9 4,9z" fill="#ffa536"/>` + spark(46, top - 8, 7);
    }
    return "";
  }
  function accessory(kind, d) {
    var f = d.face, o = { front: "", head: "", lift: 0 };
    if (kind === "lunette") o.goggle = true;
    if (kind === "lunettes") o.glasses = true;
    if (kind === "banane") {  // poche en croissant, zip, boucle : portée décalée sur un côté
      var by = r1(Math.min(-20, f.y + 46 * f.s)), w = d.belly || d.sh[0], ox = r1(w * .26);
      o.front = `<path d="M-${w},${by - 6} Q0,${by + 7} ${w},${by - 3}" fill="none" stroke="${INK}" stroke-width="6.5" stroke-linecap="round"/>` +
        `<rect x="${-ox - 15}" y="${by - 7}" width="11" height="11" rx="2.5" fill="${CREAM}" stroke="${INK}" stroke-width="2.2" transform="rotate(8 ${-ox - 10} ${by - 2})"/>` +
        `<g transform="translate(${ox},${by}) rotate(-7)"><path d="M-25,-5 Q0,-11 25,-5 Q32,9 16,15 Q0,20 -16,15 Q-32,9 -25,-5Z" fill="#5fc2d6" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
        `<path d="M-21,5 Q0,13 21,5" fill="none" stroke="#1d5566" stroke-width="2.2" stroke-linecap="round" opacity=".7"/><path d="M-19,-1 Q0,-6 19,-1" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1.5 3.6"/>` +
        `<rect x="17" y="-3" width="5" height="9" rx="2" fill="${CREAM}" stroke="${INK}" stroke-width="1.6"/></g>`;
    }
    if (kind === "engrenages") {
      o.head = `<g class="turn"><circle cx="-6" cy="${d.top - 22}" r="12.5" fill="none" stroke="${CREAM}" stroke-width="9" stroke-dasharray="6.6 6.5"/><circle cx="-6" cy="${d.top - 22}" r="7.5" fill="none" stroke="${CREAM}" stroke-width="4"/></g>` +
        `<g class="turn rev"><circle cx="17" cy="${d.top - 9}" r="6.5" fill="none" stroke="#ffa536" stroke-width="6" stroke-dasharray="4.4 4.1"/></g>`;
      o.lift = 42;
    }
    if (kind === "etoile") {
      var x = d.tip || 0;
      o.head = `<path d="M${x},${d.top + 3} q-3,-10 1,-18" fill="none" stroke="${d.col[1]}" stroke-width="4" stroke-linecap="round"/><polygon class="twinkle" points="${star(x + 1, d.top - 28, 15, 6.5, 5)}" fill="#fff3d6" stroke="#fff3d6" stroke-width="3" stroke-linejoin="round"/>`;
      o.lift = 46;
    }
    return o;
  }
  var shine = function (x, y) { return `<ellipse cx="${x}" cy="${y}" rx="8" ry="14" fill="#fff" opacity=".22" transform="rotate(18 ${x} ${y})"/>`; };
  var blob = function (path, sx, sy) { return function (c) { return `<path d="${path}" fill="${c}"/>` + shine(sx, sy); }; };
  var WHO = {
    att: { body: blob("M-31,-8 C-38,-70 -27,-130 0,-130 C27,-130 38,-70 31,-8 C29,3 -29,3 -31,-8Z", -13, -108), face: { x: 0, y: -92, s: 1, eyes: 1 }, sh: [30, -52], top: -130, strap: 31, acc: "lunette" },
    mem: { body: blob("M-49,-10 C-59,-56 -41,-104 0,-104 C41,-104 59,-56 49,-10 C47,3 -47,3 -49,-10Z", -22, -84), face: { x: 0, y: -72, s: .92, eyes: 2 }, sh: [50, -48], belly: 52, top: -104, acc: "banane" },
    com: { body: blob("M-45,-10 C-54,-48 -30,-114 0,-114 C30,-114 54,-48 45,-10 C43,3 -43,3 -45,-10Z", -15, -94), face: { x: 0, y: -74, s: 1, eyes: 2 }, sh: [43, -46], top: -114, acc: "lunettes" },
    ref: { body: blob("M-41,-6 V-84 Q-41,-108 -18,-108 H18 Q41,-108 41,-84 V-6 Q41,3 30,3 H-30 Q-41,3 -41,-6Z", -24, -86), face: { x: 0, y: -70, s: 1, eyes: 2 }, sh: [41, -50], top: -108, acc: "engrenages" },
    ima: { body: blob("M-39,-10 C-51,-58 -27,-86 -7,-128 C2,-98 49,-62 39,-10 C37,3 -37,3 -39,-10Z", -18, -70), face: { x: 2, y: -58, s: .95, eyes: 2 }, sh: [38, -40], top: -128, tip: -7, acc: "etoile" },
    you: {  // l'explorateur : chapeau, foulard, sacoche en bandoulière d'où dépasse une carte
      back: function () { return `<ellipse cx="0" cy="-116" rx="45" ry="9" fill="#a9661a"/>`; },
      body: function (c) { return `<path d="M-27,-6 C-33,-38 -24,-66 0,-66 C24,-66 33,-38 27,-6 C25,3 -25,3 -27,-6Z" fill="${c}"/><circle cx="0" cy="-90" r="31" fill="${c}"/>` + shine(-13, -103); },
      over: function () {
        return `<path d="M-22,-60 L23,-20" stroke="#a9541a" stroke-width="5.5" stroke-linecap="round"/><path d="M18,-44 l9,-14 7,5 -6,13z" fill="#fff3d6" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><rect x="8" y="-38" width="27" height="22" rx="6" fill="#ffa536" stroke="${INK}" stroke-width="3"/><path d="M8,-30 H35" stroke="${INK}" stroke-width="2.5"/><circle cx="21.5" cy="-27" r="2.6" fill="#fff3d6" stroke="${INK}" stroke-width="1.5"/>` +
          `<path d="M-20,-64 Q0,-54 20,-64 L4,-46 Q0,-42 -4,-46Z" fill="#d8f26a"/>` +
          `<path d="M-26,-116 Q-27,-146 0,-146 Q27,-146 26,-116 Q0,-108 -26,-116Z" fill="#c98a3c"/><path d="M-26,-121 Q0,-113 26,-121" fill="none" stroke="${INK}" stroke-width="5.5"/><path d="M-44,-116 Q0,-102 44,-116" fill="none" stroke="#a9661a" stroke-width="7" stroke-linecap="round"/><path d="M17,-124 l9,-16 3,13z" fill="#ff8fa3"/>`;
      },
      face: { x: 0, y: -86, s: .76, eyes: 2 }, sh: [26, -44], top: -150 }
  };
  Object.keys(WHO).forEach(function (k) { WHO[k].col = COL[k]; });

  function G(k, o) {
    var d = WHO[k], e = EX[o.ex || "neutre"], c = d.col[0], dk = d.col[1], f = d.face, sx = d.sh[0], sy = d.sh[1], s = o.s || 1;
    var acc = accessory(d.acc, d), pose = e.arms || "down";
    var arm = function (p) { return `<path d="${p}" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`; };
    var L = `M-${sx},${sy} q-16,8 -16,26`;
    var A = {
      down: [L, `M${sx},${sy} q16,8 16,26`],
      up: [`M-${sx},${sy} q-18,-8 -22,-34`, `M${sx},${sy} q18,-8 22,-34`],
      open: [`M-${sx},${sy} q-20,-2 -28,-16`, `M${sx},${sy} q20,-2 28,-16`],
      point: [L, `M${sx},${sy} q20,-10 22,-40`],
      chin: [L, `M${sx},${sy} Q${sx + 18},${sy + 26} ${r1(f.x + 16 * f.s)},${r1(f.y + 40 * f.s)}`]
    }[pose];
    var g = `<g transform="translate(${o.x},${o.y}) scale(${o.flip ? -s : s},${s}) rotate(${e.tilt || 0})"><g class="bob" style="animation-delay:${(-(uid++ * .53) % 3.2).toFixed(2)}s">`;
    g += d.back ? d.back(c, dk) : "";
    g += `<ellipse class="foot a" cx="-15" cy="0" rx="13" ry="6.5" fill="${dk}"/><ellipse class="foot b" cx="15" cy="0" rx="13" ry="6.5" fill="${dk}"/>`;
    g += arm(A[0]) + (pose === "chin" ? "" : arm(A[1]));
    g += d.body(c, dk) + (d.over ? d.over(c, dk) : "") + acc.front + face(f, e, acc.glasses, acc.goggle && d.strap);
    if (pose === "chin") g += arm(A[1]);
    g += acc.head + (o.fx && e.fx ? halo(e.fx, d.top - acc.lift, f) : "");
    return g + "</g></g>";
  }
  window.G = G; window.EXPRESSIONS = Object.keys(EX);
})();
