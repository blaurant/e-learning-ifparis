/* Illustrations des scènes (viewBox 600 × 520, le sol est en bas).
   Chaque décor met en scène les galets et l’explorateur de la planche, avec l’expression qui convient au propos. */
(function () {
  var G = window.G;
  var N = "#071d24", D = "#0c2c36", T = "#36869c", GL = "#ffd9a0", O = "#ffa536", PK = "#ff8fa3", LI = "#b9a7ff", LM = "#d8f26a", CY = "#5fc2d6", CR = "#fff3d6";
  var tx = function (x, y, t, sz, fill, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || "middle") + '" font-size="' + (sz || 18) + '" font-weight="' + (o.w || 700) + '" fill="' + (fill || N) + '"' + (o.r ? ' transform="rotate(' + o.r + " " + x + " " + y + ')"' : "") + ">" + t + "</text>";
  };
  var sign = function (x, y, w, t, sz) {
    return '<g><rect x="' + (x - w / 2) + '" y="' + (y - 21) + '" width="' + w + '" height="38" rx="9" fill="' + GL + '"/>' + tx(x, y + 5, t, sz || 18) + "</g>";
  };
  // Bulle de parole : tail = position x de la pointe (relative), côté bas
  var bubble = function (x, y, w, h, lines, o) {
    o = o || {};
    var f = o.fill || CR, tl = o.tail === undefined ? w * .3 : o.tail, sz = o.sz || 19, lh = sz * 1.3;
    var px = x + tl, st = o.stroke ? ' stroke="' + o.stroke + '" stroke-width="3"' : "";
    var s = '<g class="bob" style="animation-delay:-' + (o.d || 0) + 's"><path d="M' + px + "," + (y + h - 4) + " l" + (o.flip ? 34 : -12) + ",30 l" + (o.flip ? -4 : 38) + ',-30z" fill="' + f + '"' + st + ' stroke-linejoin="round"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="' + f + '"' + st + '/><path d="M' + (px + 2) + "," + (y + h - 3) + " h" + (o.flip ? 28 : 24) + '" stroke="' + f + '" stroke-width="5"/>';
    var y0 = y + h / 2 - (lines.length - 1) * lh / 2 + sz * .35;
    lines.forEach(function (l, i) { s += tx(x + w / 2, y0 + i * lh, l, sz, o.col || N, { w: o.w || 700 }); });
    return s + "</g>";
  };
  var cloud = function (x, y, s, fill) {
    return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')" fill="' + (fill || CR) + '"><ellipse cx="0" cy="0" rx="70" ry="40"/><circle cx="-46" cy="12" r="30"/><circle cx="44" cy="10" r="32"/><circle cx="-14" cy="-26" r="34"/><circle cx="30" cy="-20" r="28"/></g>';
  };
  var dots = function (pts, fill) { return pts.map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] || 5) + '" fill="' + (fill || CR) + '"/>'; }).join(""); };
  var heart = function (x, y, s, fill) { return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path class="twinkle" d="M0,10 C-22,-8 -12,-24 0,-12 C12,-24 22,-8 0,10Z" fill="' + (fill || PK) + '"/></g>'; };
  var sheet = function (x, y, w, h, r, fill, n) {
    var s = '<g transform="translate(' + x + "," + y + ") rotate(" + (r || 0) + ')"><rect x="' + (-w / 2) + '" y="' + (-h / 2) + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (fill || CR) + '"/>';
    for (var i = 0; i < (n === undefined ? 5 : n); i++) s += '<path d="M' + (-w / 2 + 18) + "," + (-h / 2 + 26 + i * 24) + " h" + ((w - 36) * (i % 3 === 2 ? .6 : 1)) + '" stroke="' + N + '" stroke-width="4" stroke-linecap="round" opacity=".35"/>';
    return s + "</g>";
  };
  var racket = function (x, y, r) { return '<g transform="translate(' + x + "," + y + ") rotate(" + r + ')"><path d="M0,0 V-34" stroke="' + GL + '" stroke-width="7" stroke-linecap="round"/><ellipse cx="0" cy="-62" rx="22" ry="29" fill="rgba(255,243,214,.18)" stroke="' + CR + '" stroke-width="5"/><path d="M-14,-62 h28 M-18,-74 h36 M-18,-50 h36 M0,-88 v52 M-10,-86 v48 M10,-86 v48" stroke="' + CR + '" stroke-width="1.5" opacity=".7"/></g>'; };
  var piece = function (x, y, s, fill, r) { return '<g transform="translate(' + x + "," + y + ") rotate(" + (r || 0) + ") scale(" + s + ')"><path d="M-40,-40 h28 a13,13 0 1 1 24,0 h28 v28 a13,13 0 1 1 0,24 v28 h-80 v-28 a13,13 0 1 0 0,-24z" fill="' + fill + '" stroke="' + N + '" stroke-width="4" stroke-linejoin="round"/></g>'; };

  var V3 = [
    // 1. La boîte noire ouverte
    '<defs><linearGradient id="ray" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".75"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></linearGradient></defs>' +
    '<path d="M214,330 L120,20 H500 L406,330Z" fill="url(#ray)"/>' +
    '<g class="rise"><circle cx="270" cy="250" r="16" fill="#ff8fa3"/></g><g class="rise" style="animation-delay:-1.6s"><path d="M330,230 l18,32 h-36z" fill="#b9a7ff"/></g>' +
    '<g class="rise" style="animation-delay:-3.2s"><path d="M296,246 v-34 l26,-6 v32" fill="none" stroke="#d8f26a" stroke-width="6" stroke-linecap="round"/><circle cx="288" cy="248" r="9" fill="#d8f26a"/><circle cx="314" cy="240" r="9" fill="#d8f26a"/></g>' +
    '<g class="rise" style="animation-delay:-4.2s"><rect x="336" y="250" width="44" height="28" rx="10" fill="#fff3d6"/><path d="M346,264 h24" stroke="#071d24" stroke-width="4" stroke-linecap="round"/></g>' +
    '<path d="M196,330 L130,286 L190,262 L236,318Z" fill="#0c2c36" stroke="#36869c" stroke-width="4" stroke-linejoin="round"/><path d="M424,330 L490,286 L430,262 L384,318Z" fill="#0c2c36" stroke="#36869c" stroke-width="4" stroke-linejoin="round"/>' +
    G("ima", { x: 310, y: 346, s: .8, ex: "emerveillement" }) +
    '<rect x="196" y="326" width="228" height="194" rx="10" fill="#071d24" stroke="#36869c" stroke-width="4"/>' + sign(310, 430, 170, "La boîte noire") +
    G("att", { x: 96, y: 516, s: 1, ex: "curiosite" }) + G("ref", { x: 524, y: 516, s: .8, flip: 1, ex: "reflexion", fx: 1 }),

    // 2. L'atelier du dialogue
    '<path d="M90,520 V190 Q300,90 510,190 V520" fill="none" stroke="#36869c" stroke-width="10" stroke-linecap="round"/>' +
    '<path d="M92,196 Q300,280 508,196" fill="none" stroke="#ffd9a0" stroke-width="2.5"/>' +
    [150, 210, 270, 330, 390, 450].map(function (x, i) { var y = 196 + 42 * Math.sin((x - 92) / 416 * Math.PI); return '<circle class="twinkle" style="animation-delay:-' + i * .4 + 's" cx="' + x + '" cy="' + (y + 12) + '" r="9" fill="' + ["#ffa536", "#ff8fa3", "#d8f26a", "#b9a7ff", "#ffa536", "#ff8fa3"][i] + '"/>'; }).join("") +
    sign(300, 150, 230, "L’atelier du dialogue") +
    '<g class="bob"><path d="M96,300 h190 a16,16 0 0 1 16,16 v44 a16,16 0 0 1 -16,16 h-90 l-24,24 v-24 h-76 a16,16 0 0 1 -16,-16 v-44 a16,16 0 0 1 16,-16z" fill="#fff3d6"/><text x="191" y="334" text-anchor="middle" font-size="19" fill="#071d24">« Et dans votre tête,</text><text x="191" y="358" text-anchor="middle" font-size="19" fill="#071d24">ça se passe comment ? »</text></g>' +
    '<g class="bob" style="animation-delay:-1.4s"><path d="M366,246 h130 a16,16 0 0 1 16,16 v50 a16,16 0 0 1 -16,16 h-40 v24 l-24,-24 h-66 a16,16 0 0 1 -16,-16 v-50 a16,16 0 0 1 16,-16z" fill="#1a5868" stroke="#ffd9a0" stroke-width="3"/><circle cx="392" cy="287" r="13" fill="#ff8fa3"/><path d="M420,300 l14,-26 14,26z" fill="#b9a7ff"/><path d="M468,298 v-24 l18,-4 v22" fill="none" stroke="#d8f26a" stroke-width="5" stroke-linecap="round"/><circle cx="463" cy="299" r="6" fill="#d8f26a"/><circle cx="481" cy="293" r="6" fill="#d8f26a"/></g>' +
    G("mem", { x: 206, y: 516, s: 1, ex: "ecoute" }) + G("com", { x: 412, y: 516, s: 1.05, flip: 1, ex: "evocation" }),

    // 3. Le phare du fondateur
    '<defs><linearGradient id="bm" x1="0" x2="1"><stop offset="0" stop-color="#fff3d6" stop-opacity=".9"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></linearGradient></defs>' +
    '<g class="beam"><path d="M300,132 L640,60 V204Z" fill="url(#bm)"/></g>' +
    '<path d="M250,520 L270,170 H330 L350,520Z" fill="#fff3d6"/><path d="M264,290 H336 L340,360 H260Z M256,430 H344 L348,500 H252Z" fill="#36869c"/>' +
    '<rect x="256" y="160" width="88" height="14" rx="4" fill="#0c2c36"/><rect x="272" y="100" width="56" height="62" rx="6" fill="#ffd9a0" stroke="#0c2c36" stroke-width="5"/><circle class="twinkle" cx="300" cy="132" r="16" fill="#fff"/><path d="M262,102 L300,62 L338,102Z" fill="#ffa536"/>' +
    '<path d="M286,520 v-56 a14,14 0 0 1 28,0 v56z" fill="#0c2c36"/>' +
    '<path d="M150,520 q40,-60 100,-30 q20,-30 60,-16 q50,-30 110,10 q40,-10 60,36z" fill="#0c2c36"/>' +
    sign(300, 400, 150, "1920 – 2010", 20) +
    G("mem", { x: 126, y: 516, s: .9, ex: "rememoration", fx: 1 }) + G("att", { x: 490, y: 516, s: .78, flip: 1, ex: "attention" }),

    // 4. La bibliothèque
    '<path d="M70,520 V150 Q300,30 530,150 V520Z" fill="#0c2c36" stroke="#36869c" stroke-width="5"/>' +
    [0, 1, 2].map(function (r) { var y = 190 + r * 96, out = '<path d="M100,' + (y + 70) + ' H500" stroke="#36869c" stroke-width="5"/>'; for (var i = 0, x = 110; x < 480; i++) { var w = 16 + (i * 7 + r * 5) % 18, h = 44 + (i * 13 + r * 9) % 24, col = ["#5fc2d6", "#ffa536", "#ff8fa3", "#b9a7ff", "#d8f26a", "#ffd9a0"][(i + r * 2) % 6]; if (!(r === 1 && x > 220 && x < 380)) out += '<rect x="' + x + '" y="' + (y + 68 - h) + '" width="' + w + '" height="' + h + '" rx="3" fill="' + col + '" opacity=".85"/>'; x += w + 5; } return out; }).join("") +
    '<g class="bob"><rect x="232" y="230" width="136" height="176" rx="8" fill="#ffa536" stroke="#071d24" stroke-width="4"/><rect x="232" y="230" width="16" height="176" fill="#a9541a"/><text x="308" y="286" text-anchor="middle" font-size="21" font-weight="600" fill="#071d24">Les profils</text><text x="308" y="312" text-anchor="middle" font-size="21" font-weight="600" fill="#071d24">pédagogiques</text><text x="308" y="372" text-anchor="middle" font-size="30" fill="#071d24">1980</text></g>' +
    '<rect x="120" y="486" width="150" height="34" rx="5" fill="#b9a7ff"/><rect x="134" y="456" width="124" height="30" rx="5" fill="#5fc2d6"/>' +
    G("mem", { x: 196, y: 456, s: .82, ex: "concentration" }) + G("com", { x: 446, y: 516, s: .85, flip: 1, ex: "declic", fx: 1 }),

    // 5. La place des gestes mentaux
    '<path d="M10,150 Q300,230 590,150" fill="none" stroke="#ffd9a0" stroke-width="2.5"/>' +
    [40, 100, 160, 220, 280, 340, 400, 460, 520].map(function (x, i) { var y = 150 + 40 * Math.sin((x - 10) / 580 * Math.PI); return '<path d="M' + x + "," + y + " l14,34 l14,-" + (34 - (i < 4 ? -2 : 2)) + 'z" fill="' + ["#ffa536", "#ff8fa3", "#d8f26a", "#b9a7ff", "#5fc2d6"][i % 5] + '"/>'; }).join("") +
    '<rect x="6" y="470" width="588" height="50" rx="12" fill="#0c2c36" stroke="#36869c" stroke-width="4"/>' +
    [["att", "Attention", {}], ["mem", "Mémorisation", {}], ["com", "Compréhension", {}], ["ref", "Réflexion", {}], ["ima", "Imagination créatrice", { ex: "imagination" }]].map(function (p, i) {
      var x = 66 + i * 117, o = p[2]; o.x = x; o.y = 470; o.s = .78;
      var w = p[1].split(" "), l2 = w.length > 1 ? w.pop() : "";
      return G(p[0], o) + '<text x="' + x + '" y="' + (l2 ? 492 : 501) + '" text-anchor="middle" font-size="14.5" font-weight="600" fill="#ffd9a0">' + (l2 ? w.join(" ") : p[1]) + "</text>" + (l2 ? '<text x="' + x + '" y="510" text-anchor="middle" font-size="14.5" font-weight="600" fill="#ffd9a0">' + l2 + "</text>" : "");
    }).join(""),

    // 6. L'embarcadère
    '<g class="float"><path d="M300,20 C410,20 470,100 470,180 C470,260 380,310 350,360 H250 C220,310 130,260 130,180 C130,100 190,20 300,20Z" fill="#ffa536"/>' +
    '<path d="M300,20 C350,60 366,250 330,360 H270 C234,250 250,60 300,20Z" fill="#ffd9a0"/><path d="M196,62 C150,150 190,270 250,360 M404,62 C450,150 410,270 350,360" fill="none" stroke="#a9541a" stroke-width="4"/>' +
    '<path d="M256,360 L266,420 M344,360 L334,420" stroke="#ffd9a0" stroke-width="4"/>' +
    G("you", { x: 300, y: 450, s: .6, ex: "reussite" }) +
    '<path d="M254,418 h92 l-8,58 a10,10 0 0 1 -10,8 h-56 a10,10 0 0 1 -10,-8z" fill="#a9541a" stroke="#071d24" stroke-width="4"/><path d="M260,440 h80 M264,460 h72" stroke="#071d24" stroke-width="3" opacity=".5"/>' +
    '<path d="M346,418 l40,-50" stroke="#ffd9a0" stroke-width="3"/><path d="M386,366 l96,-10 -20,28 24,24 -96,8z" fill="#ff8fa3"/><text x="432" y="394" text-anchor="middle" font-size="19" font-weight="600" fill="#071d24" transform="rotate(-4 432 394)">À vous !</text></g>' +
    '<rect x="150" y="500" width="300" height="20" rx="6" fill="#0c2c36" stroke="#36869c" stroke-width="4"/><path d="M180,520 v-20 M420,520 v-20" stroke="#36869c" stroke-width="4"/>' +
    G("att", { x: 96, y: 516, s: .85, ex: "reussite" }) + G("ima", { x: 524, y: 516, s: .8, flip: 1, ex: "emerveillement" })
  ];

  var A = {
    boite: V3[0], atelier: V3[1], phare: V3[2], biblio: V3[3], place: V3[4], ballon: V3[5],

    bienvenue: function () {
      var who = [["att", "curiosite"], ["mem", "reussite"], ["com", "ecoute"], ["ref", "neutre"], ["ima", "emerveillement"]];
      return '<defs><radialGradient id="bvg"><stop offset="0" stop-color="#fff3d6"/><stop offset=".6" stop-color="#ffb04a" stop-opacity=".5"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient></defs>' +
        '<circle class="twinkle" cx="300" cy="200" r="190" fill="url(#bvg)" opacity=".5"/>' +
        '<path d="M40,150 Q300,250 560,150" fill="none" stroke="' + GL + '" stroke-width="2.5"/>' +
        [80, 150, 220, 300, 380, 450, 520].map(function (x, i) { var y = 150 + 50 * Math.sin((x - 40) / 520 * Math.PI); return '<path d="M' + (x - 14) + "," + y + " l14,34 14,-34z\" fill=\"" + [O, PK, LM, LI, CY][i % 5] + '"/>'; }).join("") +
        bubble(170, 232, 260, 74, ["Bienvenue !"], { sz: 34, tail: 100 }) +
        who.map(function (w, i) { return G(w[0], { x: 70 + i * 115, y: 516, s: .74, ex: w[1], flip: i > 2 }); }).join("");
    },

    carte: function () {
      var P = [[92, 452], [250, 392], [120, 290], [318, 226], [476, 300], [500, 128]];
      var ico = [
        '<rect x="-15" y="-13" width="30" height="26" rx="4" fill="' + N + '" stroke="' + T + '" stroke-width="3"/><path d="M-9,-13 l-8,-12 M9,-13 l8,-12" stroke="' + T + '" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-24" r="5" fill="' + PK + '"/>',
        '<path d="M-17,13 V-6 Q0,-24 17,-6 V13" fill="none" stroke="' + CY + '" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="2" r="5" fill="' + O + '"/>',
        '<path d="M-8,14 L-5,-10 H5 L8,14Z" fill="' + CR + '"/><rect x="-7" y="-20" width="14" height="10" rx="2" fill="' + O + '"/><path d="M7,-15 L24,-22 V-8Z" fill="' + CR + '" opacity=".6"/>',
        '<rect x="-15" y="-15" width="13" height="30" rx="2" fill="' + O + '"/><rect x="0" y="-9" width="13" height="24" rx="2" fill="' + LI + '"/><rect x="-18" y="15" width="36" height="4" rx="2" fill="' + T + '"/>',
        '<circle cx="-9" cy="-7" r="7" fill="' + CY + '"/><circle cx="9" cy="-7" r="7" fill="' + O + '"/><circle cx="-9" cy="10" r="7" fill="' + LM + '"/><circle cx="9" cy="10" r="7" fill="' + PK + '"/>',
        '<path d="M0,-22 C16,-22 20,-8 14,2 C10,8 6,10 5,14 H-5 C-6,10 -10,8 -14,2 C-20,-8 -16,-22 0,-22Z" fill="' + O + '"/><rect x="-5" y="17" width="10" height="7" rx="2" fill="#a9541a"/>'
      ];
      var d = "M" + P[0].join(",");
      for (var i = 1; i < P.length; i++) { var a = P[i - 1], b = P[i]; d += " C" + (a[0] + (i % 2 ? 90 : -90)) + "," + (a[1] - 10) + " " + (b[0] + (i % 2 ? 80 : -80)) + "," + (b[1] + 40) + " " + b.join(","); }
      return '<path d="' + d + '" fill="none" stroke="' + GL + '" stroke-width="4" stroke-dasharray="2 13" stroke-linecap="round"/>' +
        P.map(function (p, i) {
          return '<g class="pin" data-lieu="' + (i + 1) + '" transform="translate(' + p[0] + "," + p[1] + ')"><circle r="42" fill="' + D + '" stroke="' + GL + '" stroke-width="3"/>' + ico[i] +
            '<circle cx="30" cy="-30" r="15" fill="' + O + '"/>' + tx(30, -24, i + 1, 17) + "</g>";
        }).join("") +
        G("you", { x: 40, y: 516, s: .62, ex: "enroute" });
    },

    ages: function () {
      var nodes = [[120, 120], [200, 70], [290, 130], [370, 60], [450, 120], [520, 70], [240, 190], [400, 190]], links = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [2, 7], [4, 7], [0, 6]];
      return links.map(function (l) { return '<path d="M' + nodes[l[0]].join(",") + " L" + nodes[l[1]].join(",") + '" stroke="' + T + '" stroke-width="3"/>'; }).join("") +
        nodes.map(function (n, i) { return '<circle class="twinkle" style="animation-delay:-' + i * .3 + 's" cx="' + n[0] + '" cy="' + n[1] + '" r="' + (7 + i % 3 * 2) + '" fill="' + [GL, O, CR][i % 3] + '"/>'; }).join("") +
        '<path d="M70,430 Q300,250 540,300" fill="none" stroke="' + GL + '" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/><path d="M540,300 l-16,-10 m16,10 l-17,8" stroke="' + GL + '" stroke-width="3" stroke-linecap="round"/>' +
        G("ima", { x: 78, y: 516, s: .42, ex: "emerveillement" }) + G("att", { x: 200, y: 516, s: .64, ex: "curiosite" }) + G("ref", { x: 345, y: 516, s: .86, ex: "reflexion", fx: 1 }) + G("mem", { x: 500, y: 516, s: 1.08, flip: 1, ex: "rememoration", fx: 1 }) +
        sign(78, 440, 92, "7 mois", 16);
    },

    sevit: function () {
      return sign(300, 96, 300, "Activons notre pensée !", 21) +
        '<path d="M392,398 L226,410" stroke="' + GL + '" stroke-width="3" stroke-dasharray="2 11" stroke-linecap="round"/>' +
        G("com", { x: 160, y: 516, s: 1.15, ex: "evocation", fx: 1 }) + G("att", { x: 450, y: 516, s: 1.05, flip: 1, ex: "attention", fx: 1 });
    },

    exercice: function () {
      return sheet(230, 300, 230, 290, -6, CR, 8) +
        '<g transform="translate(330,420) rotate(38)"><rect x="-8" y="-90" width="16" height="96" rx="3" fill="' + O + '"/><path d="M-8,6 L0,26 8,6Z" fill="' + CR + '"/><path d="M-3,18 L0,26 3,18Z" fill="' + N + '"/><rect x="-8" y="-98" width="16" height="12" rx="3" fill="' + PK + '"/></g>' +
        G("ref", { x: 470, y: 516, s: 1.2, flip: 1, ex: "reflexion", fx: 1 });
    },

    dialogue: function () {
      return bubble(60, 190, 180, 96, ["?"], { sz: 60, tail: 60 }) + bubble(350, 150, 200, 110, ["…"], { sz: 60, fill: "#1a5868", stroke: GL, col: GL, flip: 1, tail: 100, d: 1.4 }) +
        G("mem", { x: 170, y: 516, s: 1.15, ex: "curiosite" }) + G("com", { x: 440, y: 516, s: 1.15, flip: 1, ex: "ecoute" }) +
        sign(170, 130, 110, "Karine", 17) + sign(450, 96, 120, "Isabelle", 17);
    },

    tennis: function () {
      return '<path d="M20,516 H580" stroke="' + CR + '" stroke-width="3" opacity=".5"/><path d="M300,516 V440 M240,440 H360" stroke="' + CR + '" stroke-width="3" opacity=".5"/>' +
        '<path d="M452,300 Q300,90 150,250" fill="none" stroke="' + GL + '" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/><circle class="twinkle" cx="212" cy="184" r="13" fill="' + LM + '"/>' +
        G("ima", { x: 440, y: 516, s: 1.05, ex: "enroute" }) + racket(504, 392, 24) +
        cloud(150, 150, .9, "#1a5868") + racket(150, 190, 20).replace('translate(150,190)', 'translate(142,186) scale(.55)') + dots([[150, 232, 7], [146, 258, 5]], "#1a5868") +
        G("att", { x: 130, y: 516, s: 1.05, ex: "attention", fx: 1 });
    },

    iceberg: function () {
      return '<circle cx="120" cy="70" r="30" fill="' + GL + '" opacity=".9"/>' +
        '<path d="M300,60 L352,150 L334,170 L392,250 H214 L262,186 L246,160Z" fill="' + CR + '"/><path d="M300,60 L352,150 L334,170 L392,250 H318 L300,170Z" fill="#dfeff2"/>' +
        '<rect x="0" y="250" width="600" height="270" rx="14" fill="#1b7186" opacity=".55"/>' +
        '<path d="M214,250 H392 L452,330 L420,420 L340,506 L262,470 L190,400 L160,316Z" fill="' + CY + '" opacity=".9"/><path d="M318,250 H392 L452,330 L420,420 L340,506 L330,380Z" fill="#3fa2b8" opacity=".9"/>' +
        '<path d="M0,250 q25,-9 50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0" fill="none" stroke="' + CR + '" stroke-width="4"/>' +
        tx(96, 214, "Ce qui se voit", 17, GL) + tx(96, 236, "méthode", 22, CR) +
        tx(300, 350, "Stratégies", 22, N) + tx(300, 378, "de pensée", 22, N) + tx(498, 300, "Ce qui ne", 17, GL) + tx(498, 322, "se voit pas", 17, GL) +
        G("att", { x: 300, y: 64, s: .42, ex: "curiosite" }) +
        dots([[80, 330, 5], [110, 400, 8], [520, 420, 6], [500, 380, 4], [70, 470, 6]], "rgba(255,243,214,.5)");
    },

    chemin: function () {
      return '<path d="M0,520 C120,400 300,470 600,330 V520Z" fill="' + D + '"/>' +
        '<path d="M150,520 C300,470 420,470 380,400 C340,340 180,360 220,290 C250,236 380,250 430,190" fill="none" stroke="' + O + '" stroke-width="34" stroke-linecap="round"/>' +
        '<path d="M150,520 C300,470 420,470 380,400 C340,340 180,360 220,290 C250,236 380,250 430,190" fill="none" stroke="' + GL + '" stroke-width="3" stroke-dasharray="14 16"/>' +
        '<path d="M440,190 V96" stroke="' + CR + '" stroke-width="5" stroke-linecap="round"/><path d="M440,98 l66,18 -66,22z" fill="' + PK + '"/>' +
        '<path d="M520,330 V250" stroke="' + T + '" stroke-width="6"/><circle cx="520" cy="230" r="34" fill="#17505f"/><circle cx="496" cy="256" r="22" fill="' + T + '"/>' +
        sign(130, 300, 150, "démarche", 19) + sign(470, 420, 200, "processus mental", 19) +
        G("you", { x: 268, y: 498, s: .78, ex: "enroute" });
    },

    jepense: function () {
      return cloud(250, 150, 2.05, CR) + dots([[392, 268, 13], [420, 300, 8]], CR) +
        tx(250, 118, "Je pense :", 30) + tx(250, 158, "oui, mais", 30) + tx(250, 204, "comment ?", 38, "#a8324b") +
        G("ref", { x: 440, y: 516, s: 1.35, flip: 1, ex: "reflexion" }) + G("att", { x: 120, y: 516, s: .8, ex: "curiosite" });
    },

    troisp: function () {
      var c = [O, PK, LM], w = [["mem", "reussite"], ["com", "ecoute"], ["ima", "enroute"]];
      return [110, 300, 490].map(function (x, i) {
        return '<path d="M' + x + ",400 V250\" stroke=\"" + CR + '" stroke-width="7" stroke-linecap="round"/><g class="bob" style="animation-delay:-' + i * .9 + 's"><rect x="' + (x - 62) + '" y="110" width="124" height="140" rx="18" fill="' + c[i] + '"/>' + tx(x, 222, "P", 112) + "</g>" +
          G(w[i][0], { x: x, y: 516, s: .9, ex: w[i][1] });
      }).join("");
    },

    reussite: function () {
      return '<path d="M40,520 L230,250 L300,330 L370,210 L560,520Z" fill="' + D + '" stroke="' + T + '" stroke-width="4" stroke-linejoin="round"/><path d="M370,210 L334,268 L372,290 L398,262Z" fill="' + CR + '" opacity=".85"/>' +
        '<path d="M370,212 V120" stroke="' + CR + '" stroke-width="5" stroke-linecap="round"/><path d="M370,122 l70,20 -70,24z" fill="' + O + '"/>' +
        G("you", { x: 300, y: 330, s: .7, ex: "reussite", fx: 1 }) +
        G("mem", { x: 96, y: 516, s: .9, ex: "reussite", fx: 1 }) + G("ima", { x: 510, y: 516, s: .85, flip: 1, ex: "emerveillement", fx: 1 });
    },

    masson: function () {
      return '<g transform="translate(40,10) scale(.74)"><path d="M228,590 V478 C150,444 104,364 104,276 C104,154 196,66 314,66 C428,66 506,146 508,250 C508,270 506,286 502,300 L540,364 L508,376 L512,404 L498,416 L506,438 C506,474 474,494 434,492 L404,490 V590Z" fill="' + D + '" stroke="' + T + '" stroke-width="6" stroke-linejoin="round"/>' +
        '<path d="M306,400 V250" stroke="' + LM + '" stroke-width="9" stroke-linecap="round"/><path d="M306,330 C250,330 226,290 230,250 C280,250 306,284 306,330Z M306,290 C360,290 388,250 384,206 C334,206 306,244 306,290Z M306,250 C286,214 296,176 306,150 C320,180 326,214 306,250Z" fill="' + LM + '"/>' +
        '<path d="M250,402 H362 L350,440 H262Z" fill="' + O + '"/></g>' +
        '<circle class="twinkle" cx="330" cy="86" r="8" fill="' + CR + '"/><circle class="twinkle" style="animation-delay:-.8s" cx="140" cy="150" r="6" fill="' + CR + '"/>' +
        G("com", { x: 490, y: 516, s: 1.05, flip: 1, ex: "declic", fx: 1 });
    },

    livre: function () {
      return '<path d="M300,250 C240,214 150,214 90,236 V440 C150,418 240,418 300,454 C360,418 450,418 510,440 V236 C450,214 360,214 300,250Z" fill="' + CR + '" stroke="' + N + '" stroke-width="4" stroke-linejoin="round"/><path d="M300,250 V454" stroke="' + N + '" stroke-width="4"/>' +
        [0, 1, 2, 3, 4].map(function (i) { return '<path d="M124,' + (270 + i * 30) + " q76,-18 150,8 M326," + (278 + i * 30) + ' q76,-26 150,-8" fill="none" stroke="' + N + '" stroke-width="4" stroke-linecap="round" opacity=".3"/>'; }).join("") +
        '<path d="M420,222 v90 l14,-14 14,14 v-90z" fill="' + PK + '"/>' +
        '<path d="M78,470 H522 V520 H78Z" fill="' + D + '" stroke="' + T + '" stroke-width="4"/>' +
        G("mem", { x: 300, y: 210, s: .8, ex: "concentration", fx: 1 }) + G("att", { x: 540, y: 516, s: .6, flip: 1, ex: "curiosite" });
    },

    panneaux: function () {
      var b = function (y, t, c, dir) { var x = 320; return '<g class="bob" style="animation-delay:-' + y / 100 + 's"><path d="M' + (x - 130) + "," + y + " h230 l" + (dir * 30) + ",26 l" + (-dir * 30) + ",26 h-230z\" transform=\"" + (dir < 0 ? "translate(" + (2 * x - 30) + ",0) scale(-1,1)" : "") + '" fill="' + c + '"/>' + tx(x - 6, y + 34, t, 21) + "</g>"; };
      return '<path d="M320,516 V110" stroke="' + CR + '" stroke-width="12" stroke-linecap="round"/><circle cx="320" cy="104" r="12" fill="' + O + '"/>' +
        b(140, "L’enseignement", CY, 1) + b(218, "Le monde du travail", O, -1) + b(296, "Le domaine personnel", PK, 1) +
        G("you", { x: 110, y: 516, s: .9, ex: "curiosite" }) + G("ref", { x: 510, y: 516, s: .8, flip: 1, ex: "doute", fx: 1 });
    },

    classe: function () {
      return '<rect x="60" y="80" width="330" height="200" rx="10" fill="#0e3a34" stroke="#c98a3c" stroke-width="10"/>' +
        '<circle cx="130" cy="160" r="26" fill="none" stroke="' + CR + '" stroke-width="5"/><path d="M200,186 l30,-54 30,54z" fill="none" stroke="' + CR + '" stroke-width="5" stroke-linejoin="round"/><rect x="292" y="134" width="50" height="50" fill="none" stroke="' + CR + '" stroke-width="5"/>' +
        tx(225, 244, "tous différents", 21, GL) +
        G("att", { x: 90, y: 516, s: .6, ex: "attention", fx: 1 }) + G("ima", { x: 196, y: 516, s: .6, ex: "imagination", fx: 1 }) + G("ref", { x: 300, y: 516, s: .6, ex: "reflexion", fx: 1 }) +
        G("com", { x: 480, y: 516, s: 1.15, flip: 1, ex: "ecoute" });
    },

    puzzle: function () {
      return piece(236, 250, 1.25, CY, -8) + piece(346, 240, 1.25, O, 6) + '<g class="bob">' + piece(292, 130, 1.1, PK, 18) + "</g>" +
        '<path d="M300,330 V516" stroke="' + T + '" stroke-width="6"/><path d="M190,330 H410" stroke="' + T + '" stroke-width="10" stroke-linecap="round"/>' +
        G("mem", { x: 110, y: 516, s: 1, ex: "enroute" }) + G("ref", { x: 490, y: 516, s: 1, flip: 1, ex: "declic", fx: 1 });
    },

    maisonnee: function () {
      return '<path d="M120,300 L300,150 L480,300 V516 H120Z" fill="' + D + '" stroke="' + T + '" stroke-width="5" stroke-linejoin="round"/><path d="M96,318 L300,146 L504,318" fill="none" stroke="' + O + '" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="262" y="230" width="76" height="76" rx="10" fill="' + GL + '"/><path d="M300,230 V306 M262,268 H338" stroke="' + D + '" stroke-width="5"/><rect x="392" y="170" width="30" height="60" fill="' + D + '" stroke="' + T + '" stroke-width="5"/>' +
        heart(300, 380, 1.5) + heart(340, 350, .8, GL) +
        G("com", { x: 230, y: 516, s: 1.05, ex: "ecoute" }) + G("ima", { x: 362, y: 516, s: .58, flip: 1, ex: "emerveillement" }) + G("mem", { x: 540, y: 516, s: .8, flip: 1, ex: "neutre" });
    },

    chaises: function () {
      var chair = function (x, f) { return '<g transform="translate(' + x + ",516) scale(" + f + ',1)"><path d="M-44,-70 H44" stroke="#c98a3c" stroke-width="12" stroke-linecap="round"/><path d="M-36,-66 V0 M36,-66 V0 M-50,-70 V-170" stroke="#c98a3c" stroke-width="8" stroke-linecap="round"/></g>'; };
      return sign(300, 90, 190, "dia · logos", 22) +
        '<path d="M196,250 Q300,170 404,250" fill="none" stroke="' + GL + '" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/><path d="M404,250 l-18,-6 m18,6 l-8,-17" stroke="' + GL + '" stroke-width="4" stroke-linecap="round"/>' +
        chair(150, 1) + chair(450, -1) +
        G("mem", { x: 150, y: 440, s: 1, ex: "ecoute" }) + G("com", { x: 450, y: 440, s: 1, flip: 1, ex: "evocation", fx: 1 }) +
        tx(150, 300, "dialogueur", 17, GL) + tx(450, 256, "dialogué", 17, GL);
    },

    troispas: function () {
      var e = ["doute", "declic", "reussite"];
      return [0, 1, 2].map(function (i) {
        var x = 110 + i * 190, y = 516 - i * 96;
        return '<rect x="' + (x - 86) + '" y="' + y + '" width="172" height="' + (i * 96 + 4) + '" rx="10" fill="' + D + '" stroke="' + T + '" stroke-width="4"/><circle cx="' + (x - 56) + '" cy="' + (y + 30) + '" r="17" fill="' + O + '"' + (i ? "" : ' opacity="0"') + "/>" + (i ? tx(x - 56, y + 37, i + 1, 19) : "") +
          G("ref", { x: x + 6, y: y, s: .74, ex: e[i], fx: 1 });
      }).join("") + '<circle cx="54" cy="486" r="17" fill="' + O + '"/>' + tx(54, 493, 1, 19);
    },

    rogers: function () {
      var c = function (x, y, f, t1, t2) { return '<circle cx="' + x + '" cy="' + y + '" r="104" fill="' + f + '" opacity=".82"/>' ; };
      return '<g style="mix-blend-mode:screen">' + c(220, 170, T) + c(380, 170, "#b0641c") + c(300, 300, "#8a3a50") + "</g>" +
        tx(190, 150, "Empathie", 20, CR) + tx(410, 150, "Congruence", 20, CR) + tx(300, 318, "Considération", 19, CR) + tx(300, 342, "positive", 19, CR) + tx(300, 366, "inconditionnelle", 17, CR) +
        heart(300, 214, 1.3, GL) + sign(300, 34, 200, "Carl Rogers", 19) +
        G("mem", { x: 84, y: 516, s: .85, ex: "ecoute" }) + G("att", { x: 520, y: 516, s: .8, flip: 1, ex: "neutre" });
    },

    posture: function () {
      return heart(150, 230, 1.6) +
        '<g class="bob"><circle cx="372" cy="330" r="12" fill="' + CR + '"/><circle cx="350" cy="280" r="22" fill="' + CR + '"/><circle cx="330" cy="196" r="48" fill="' + CR + '"/>' +
        '<circle cx="314" cy="190" r="12" fill="' + PK + '"/><path d="M332,208 l14,-26 14,26z" fill="' + LI + '"/></g>' +
        G("mem", { x: 150, y: 516, s: 1.2, ex: "ecoute" }) + G("ima", { x: 440, y: 516, s: 1.05, flip: 1, ex: "enroute" });
    },

    introspection: function () {
      return sign(300, 44, 230, "intro · spectare", 21) +
        cloud(250, 190, 1.75, CR) + dots([[330, 298, 12], [350, 326, 7]], CR) +
        G("com", { x: 236, y: 240, s: .62, ex: "curiosite" }) +
        '<g transform="translate(330,180)"><circle r="46" fill="rgba(95,194,214,.25)" stroke="' + N + '" stroke-width="8"/><path d="M34,34 L78,80" stroke="' + N + '" stroke-width="13" stroke-linecap="round"/></g>' +
        G("com", { x: 380, y: 516, s: 1.25, ex: "evocation" });
    },

    nathaliepaul: function () {
      return sheet(150, 190, 150, 190, -5, CR, 0).replace("</g>", "") + [0, 1, 2].map(function (i) { return '<circle cx="-46" cy="' + (-52 + i * 50) + '" r="13" fill="' + O + '"/>' + tx(-46, -46 + i * 50, i + 1, 16) + '<path d="M-22,' + (-52 + i * 50) + ' h78" stroke="' + N + '" stroke-width="5" stroke-linecap="round" opacity=".4"/>'; }).join("") + "</g>" +
        cloud(450, 170, 1.25, CR) + dots([[470, 250, 9], [476, 276, 6]], CR) +
        '<g transform="translate(450,166) rotate(-4)"><rect x="-64" y="-28" width="128" height="56" rx="5" fill="' + N + '"/>' + [-42, 0, 42].map(function (x, i) { return '<rect x="' + (x - 17) + '" y="-15" width="34" height="30" rx="3" fill="' + [PK, CY, LM][i] + '"/>'; }).join("") + "</g>" +
        G("mem", { x: 150, y: 516, s: 1.05, ex: "enroute" }) + G("ima", { x: 450, y: 516, s: 1.05, flip: 1, ex: "evocation" }) +
        sign(150, 340, 120, "Nathalie", 18) + sign(450, 330, 90, "Paul", 18);
    },

    abeilles: function () {
      var bee = function (x, y, s, d) { return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><g class="bob" style="animation-delay:-' + d + 's"><ellipse cx="-10" cy="-22" rx="16" ry="24" fill="' + CR + '" opacity=".75" transform="rotate(-24 -10 -22)"/><ellipse cx="12" cy="-22" rx="16" ry="24" fill="' + CR + '" opacity=".75" transform="rotate(24 12 -22)"/><ellipse rx="34" ry="24" fill="' + O + '"/><path d="M-10,-23 V23 M8,-23 V23" stroke="' + N + '" stroke-width="9"/><circle cx="24" cy="-5" r="4.5" fill="' + N + '"/><path d="M-34,0 l-12,0" stroke="' + N + '" stroke-width="5" stroke-linecap="round"/></g></g>'; };
      return '<path d="M80,150 C180,60 260,220 360,120 S520,90 540,180" fill="none" stroke="' + GL + '" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/>' +
        bee(360, 118, 1, 0) + bee(520, 150, .7, 1.2) +
        '<g transform="translate(250,340) rotate(-4)"><rect x="-120" y="-120" width="240" height="250" rx="10" fill="' + CR + '"/>' +
        [0, 1, 2, 3].map(function (i) { var l = i % 2; return '<rect x="' + (l ? -20 : -100) + '" y="' + (-98 + i * 56) + '" width="120" height="40" rx="14" fill="' + (l ? CY : O) + '" opacity=".85"/>'; }).join("") + "</g>" +
        G("att", { x: 490, y: 516, s: 1.05, flip: 1, ex: "curiosite" });
    },

    livredp: function () {
      return '<g transform="rotate(-5 230 280)"><g class="bob"><rect x="118" y="96" width="228" height="352" rx="6" fill="' + CR + '"/><image href="media/dialogue-eleve.jpg" x="126" y="104" width="212" height="336" preserveAspectRatio="xMidYMid slice"/></g></g>' +
        G("com", { x: 470, y: 516, s: 1.15, flip: 1, ex: "concentration", fx: 1 });
    },

    quiz: function (sc) {
      var who = { "quiz-dp": "com", "quiz-1": "att", "quiz-2": "ref", "quiz-3": "ima" }[sc.id] || "you";
      return tx(120, 210, "?", 190, "rgba(255,217,160,.14)") + tx(486, 170, "?", 120, "rgba(255,217,160,.1)") +
        '<g class="qg" data-who="' + who + '">' + G(who, { x: 300, y: 516, s: 1.7, ex: "curiosite" }) + "</g>";
    },

    portrait: function () {
      return '<defs><clipPath id="pc"><circle cx="300" cy="210" r="140"/></clipPath></defs>' +
        '<circle cx="300" cy="210" r="158" fill="#c98a3c"/><circle cx="300" cy="210" r="146" fill="' + N + '"/>' +
        '<image href="media/portrait.jpg" x="116" y="70" width="368" height="280" preserveAspectRatio="xMidYMid slice" clip-path="url(#pc)"/>' +
        '<rect x="150" y="372" width="300" height="64" rx="12" fill="' + GL + '"/>' + tx(300, 398, "Antoine de La Garanderie", 20) + tx(300, 424, "1920 – 2010", 18, "#5d3a10") +
        G("mem", { x: 84, y: 516, s: .85, ex: "rememoration", fx: 1 }) + G("att", { x: 520, y: 516, s: .8, flip: 1, ex: "attention" });
    },

    enfant: function () {
      var note = function (x, y, c, d) { return '<g class="bob" style="animation-delay:-' + d + 's"><path d="M' + x + "," + y + " v-46 l26,-8 v44\" fill=\"none\" stroke=\"" + c + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="' + (x - 9) + '" cy="' + y + '" rx="11" ry="8" fill="' + c + '"/><ellipse cx="' + (x + 17) + '" cy="' + (y - 10) + '" rx="11" ry="8" fill="' + c + '"/></g>'; };
      return note(110, 170, LI, 0) + note(190, 110, PK, 1) +
        '<circle cx="110" cy="486" r="30" fill="' + CR + '"/><path d="M110,470 l15,11 -6,18 h-18 l-6,-18z" fill="' + N + '"/>' + racket(520, 470, 30) + '<circle cx="556" cy="500" r="11" fill="' + LM + '"/>' +
        '<g transform="translate(440,170)"><path d="M0,40 C-44,40 -50,-40 0,-44 C40,-44 46,10 12,24 C0,30 6,52 -14,56" fill="none" stroke="' + GL + '" stroke-width="8" stroke-linecap="round"/><path d="M62,-30 q22,26 0,56 M84,-48 q36,44 0,92" fill="none" stroke="' + GL + '" stroke-width="6" stroke-linecap="round" opacity=".35"/><path d="M-70,70 L96,-70" stroke="' + PK + '" stroke-width="7" stroke-linecap="round"/></g>' +
        sheet(440, 350, 120, 150, 7, CR, 5) +
        G("ima", { x: 270, y: 516, s: 1.05, ex: "ecoute" });
    },

    copies: function () {
      var c = [CY, PK, LM, LI, O];
      return '<path d="M60,400 H450" stroke="#c98a3c" stroke-width="14" stroke-linecap="round"/><path d="M90,404 V516 M420,404 V516" stroke="#c98a3c" stroke-width="10" stroke-linecap="round"/>' +
        c.map(function (f, i) {
          var x = 110 + i * 68, d = ['<circle r="16" fill="none" stroke="' + N + '" stroke-width="4"/>', '<path d="M-18,10 l12,-22 12,22 12,-22" fill="none" stroke="' + N + '" stroke-width="4" stroke-linejoin="round"/>', '<path d="M-18,-8 h36 M-18,4 h36 M-18,16 h20" stroke="' + N + '" stroke-width="4" stroke-linecap="round"/>', '<rect x="-15" y="-13" width="30" height="26" fill="none" stroke="' + N + '" stroke-width="4"/>', '<path d="M-16,0 q8,-18 16,0 t16,0" fill="none" stroke="' + N + '" stroke-width="4" stroke-linecap="round"/>'][i];
          return '<g transform="translate(' + x + "," + (300 - (i % 2) * 34) + ") rotate(" + (i * 7 - 14) + ')"><g class="bob" style="animation-delay:-' + i * .6 + 's"><rect x="-32" y="-44" width="64" height="88" rx="6" fill="' + f + '"/>' + d + "</g></g>";
        }).join("") +
        '<rect x="80" y="352" width="110" height="40" rx="5" fill="' + O + '"/>' + tx(135, 379, "1974", 20) + '<rect x="96" y="312" width="110" height="40" rx="5" fill="' + LI + '"/>' + tx(151, 339, "1980", 20) +
        G("com", { x: 510, y: 516, s: 1.15, flip: 1, ex: "curiosite" });
    },

    bornes: function () {
      var b = function (x, y, s, t) { return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M-40,0 V-56 a40,40 0 0 1 80,0 V0Z" fill="' + CR + '"/><path d="M-40,-56 a40,40 0 0 1 80,0 v8 h-80z" fill="' + O + '"/>' + tx(0, -16, t, 24) + "</g>"; };
      return '<path d="M30,520 C200,420 320,330 470,250 L520,250 C440,340 400,430 400,520Z" fill="' + D + '"/><path d="M210,520 C290,430 380,330 494,252" fill="none" stroke="' + GL + '" stroke-width="4" stroke-dasharray="16 18"/>' +
        '<g transform="translate(500,120) scale(.34)"><path d="M250,520 L270,170 H330 L350,520Z" fill="' + CR + '"/><rect x="272" y="100" width="56" height="62" rx="6" fill="' + GL + '"/><path d="M262,102 L300,62 L338,102Z" fill="' + O + '"/><circle class="twinkle" cx="300" cy="132" r="26" fill="#fff"/></g>' +
        b(110, 500, 1.1, "1947") + b(252, 420, .92, "1980") + b(372, 344, .76, "1990") + b(452, 290, .6, "2002") +
        G("you", { x: 520, y: 516, s: .8, flip: 1, ex: "enroute" });
    },

    humaniste: function () {
      return '<circle class="twinkle" cx="300" cy="150" r="60" fill="rgba(255,176,74,.35)"/>' + heart(300, 160, 3.2, PK) +
        G("you", { x: 300, y: 516, s: 1.15, ex: "emerveillement", fx: 1 }) + G("mem", { x: 96, y: 516, s: .8, ex: "ecoute" }) + G("ref", { x: 510, y: 516, s: .8, flip: 1, ex: "reflexion", fx: 1 });
    },

    maison: function () {
      var col = function (x, w, c) { var L = w.split(""), h = 264 / L.length; return '<rect x="' + (x - 38) + '" y="196" width="76" height="284" rx="8" fill="' + c + '"/>' + L.map(function (l, i) { return tx(x, 196 + h * (i + .5) + 19, l, Math.min(30, h * .82)); }).join(""); };
      return '<path d="M84,196 L300,52 L516,196Z" fill="' + GL + '"/>' + tx(300, 160, "JE PENSE", 30) +
        col(160, "ÉVOCATION", CY) + col(440, "PROJET", O) +
        '<rect x="70" y="480" width="460" height="36" rx="8" fill="' + D + '" stroke="' + T + '" stroke-width="4"/>' +
        G("ima", { x: 300, y: 480, s: .95, ex: "evocation", fx: 1 }) + G("att", { x: 560, y: 516, s: .6, flip: 1, ex: "curiosite" });
    },

    articulation: function () {
      var n = function (x, y, w, c, a, b) { return '<rect x="' + (x - w / 2) + '" y="' + (y - 34) + '" width="' + w + '" height="68" rx="16" fill="' + c + '"/>' + (b ? tx(x, y - 3, a, 19) + tx(x, y + 20, b, 19) : tx(x, y + 7, a, 21)); };
      return '<g fill="none" stroke="' + GL + '" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"><path d="M130,110 Q300,30 470,110"/><path d="M110,150 Q60,250 110,350"/><path d="M490,150 Q540,250 490,350"/><path d="M130,390 Q300,460 470,390"/><path d="M160,130 L440,370 M440,130 L160,370"/></g>' +
        '<circle cx="300" cy="250" r="78" fill="' + D + '" stroke="' + GL + '" stroke-width="4"/>' + tx(300, 232, "La", 19, GL) + tx(300, 256, "Gestion", 21, CR) + tx(300, 282, "Mentale", 21, CR) +
        n(120, 116, 170, O, "Projet") + n(480, 116, 170, CY, "Évocation") + n(120, 372, 170, PK, "Gestes", "mentaux") + n(480, 372, 170, LM, "Structures", "de sens") +
        G("ref", { x: 250, y: 516, s: .55, ex: "reflexion" }) + G("com", { x: 350, y: 516, s: .55, flip: 1, ex: "declic", fx: 1 });
    },

    funambule: function () {
      return '<path d="M0,520 V250 H96 L130,300 L110,380 L150,520Z M600,520 V230 H504 L470,290 L494,372 L450,520Z" fill="' + D + '" stroke="' + T + '" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M96,252 Q300,290 504,232" fill="none" stroke="' + CR + '" stroke-width="4"/>' +
        '<g class="float" style="animation-duration:3s"><g transform="rotate(-4 300 270)"><path d="M150,196 H450" stroke="' + O + '" stroke-width="7" stroke-linecap="round"/></g>' + G("you", { x: 300, y: 272, s: .72, ex: "concentration" }) + "</g>" +
        tx(190, 130, "?", 64, GL) + tx(420, 110, "?", 46, PK) + tx(310, 80, "?", 36, LM) +
        cloud(470, 440, .7, "rgba(255,243,214,.18)") + cloud(180, 470, .9, "rgba(255,243,214,.14)") +
        G("att", { x: 52, y: 250, s: .6, ex: "attention", fx: 1 });
    },

    carnet: function () {
      return '<g transform="rotate(-7 230 300)"><rect x="118" y="160" width="230" height="300" rx="14" fill="' + O + '" stroke="' + N + '" stroke-width="4"/><rect x="118" y="160" width="34" height="300" rx="10" fill="#a9541a"/><path d="M300,160 V460" stroke="' + N + '" stroke-width="10"/>' +
        '<rect x="176" y="220" width="100" height="56" rx="8" fill="' + CR + '"/>' + tx(226, 256, "Carnet", 20) + "</g>" +
        '<g fill="none" stroke="' + GL + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 11"><path d="M470,250 Q400,150 330,200"/><path d="M500,240 Q520,120 420,90"/></g>' +
        '<circle class="twinkle" cx="322" cy="198" r="12" fill="' + PK + '"/><path class="twinkle" d="M400,96 l16,-28 16,28z" fill="' + LI + '"/>' +
        G("mem", { x: 470, y: 516, s: 1.25, flip: 1, ex: "rememoration", fx: 1 });
    }
  };

  window.DECOR = function (sc) { var a = A[sc.art]; return typeof a === "function" ? a(sc) : (a || ""); };
  window.DECORS = Object.keys(A);
})();
