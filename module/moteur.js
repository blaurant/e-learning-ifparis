/* Moteur du module : un monde qui défile scène après scène, Isabelle dans un petit hublot en bas,
   les sous-titres à côté d’elle, et les concepts de la scène qui s’allument au fil de sa parole. */
(function () {
  // Planche de contrôle : ?decors affiche toutes les illustrations d'un coup.
  if (/[?&]decors/.test(location.search)) {
    var G0 = window.G;
    document.body.innerHTML = '<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:10px;padding:10px;background:#0f3a47">' + window.MODULE.scenes.filter(function (s) { return s.art; }).map(function (s) {
      return '<figure class="art" style="opacity:1;transform:none;margin:0;width:auto;background:#0c2c36;border-radius:10px;padding:6px"><svg viewBox="0 0 600 520">' + window.DECOR(s) + '</svg><figcaption style="font-size:12px;color:#ffd9a0">' + s.id + "</figcaption></figure>";
    }).join("") + "</div>";
    return;
  }
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var M = window.MODULE, S = M.scenes, N = S.length, CUES = window.CUES || {}, G = window.G;
  var calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var COUL = { att: "#5fc2d6", mem: "#ffa536", com: "#b9a7ff", ref: "#d8f26a", ima: "#ff8fa3" };
  var TEINTES = ["transparent", "transparent", "rgba(96,60,150,.2)", "rgba(16,36,110,.26)", "rgba(150,92,20,.17)", "rgba(150,46,90,.15)", "rgba(30,140,110,.17)"];

  /* ---------- Mémoire locale : où j'en suis, ce que j'ai vu, mes réponses ---------- */
  var KEY = "ifp-module2", st = { vu: {}, quiz: {}, notes: "", last: null };
  try { var old = JSON.parse(localStorage.getItem(KEY) || "{}"); for (var k in old) st[k] = old[k]; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function vu(sc) { if (!st.vu[sc.id]) { st.vu[sc.id] = 1; save(); hud(); } }

  var firstOf = [], countOf = [];
  S.forEach(function (s, i) { if (firstOf[s.lieu] === undefined) firstOf[s.lieu] = i; countOf[s.lieu] = (countOf[s.lieu] || 0) + 1; });
  var idx = {}; S.forEach(function (s, i) { idx[s.id] = i; });

  /* ---------- Retrouver un mot dans les sous-titres : à quelle seconde est-il dit ? ---------- */
  var norm = function (s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’'«»".,;:!? ]/g, " ").replace(/\s+/g, " ").trim(); };
  function quand(media, mots) {
    var c = CUES[media]; if (!c) return null;
    var big = "", ou = [];
    c.forEach(function (q, i) { var n = norm(q[2]) + " "; for (var j = 0; j < n.length; j++) ou.push(i); big += n; });
    var p = big.indexOf(norm(mots)); return p < 0 ? null : c[ou[p]][0];
  }
  function at(o, media) {
    var t = o.at !== undefined ? o.at : (o.k && media ? quand(media, o.k) : null);
    return t === null || t === undefined ? "" : ' data-at="' + t + '"';
  }

  /* ---------- Fabrique des blocs de contenu ---------- */
  function bloc(b, sc) {
    var m = sc.v || sc.a;
    switch (b.t) {
      case "p": return "<p>" + b.x + "</p>";
      case "lead": return '<p class="lead"' + at(b, m) + ">" + b.x + "</p>";
      case "note": return '<p class="note"' + at(b, m) + ">" + b.x + "</p>";
      case "cite": return '<p class="cite">« ' + b.x + " »<small>" + b.de + "</small></p>";
      case "projet": return '<div class="projet"><b>Votre projet de lecture</b><p>' + b.x + "</p></div>";
      case "items":
        return '<ul class="items' + (b.cols ? " c" + b.cols : "") + (b.big ? " big" : "") + (b.num ? " num" : "") + (b.fil ? " frise" : "") + '">' +
          b.list.map(function (i) { return '<li class="it"' + at(i, m) + "><h3>" + i.h + "</h3>" + (i.d ? "<p>" + i.d + "</p>" : "") + "</li>"; }).join("") + "</ul>";
      case "duo":
        return '<div class="duo">' + [b.a, b.b].map(function (c) {
          return "<div" + at(c, m) + '><span class="tag">' + c.tag + "</span>" + (c.h ? "<h3>" + c.h + "</h3>" : "") + "<ul>" + c.list.map(function (l) { return "<li>" + l + "</li>"; }).join("") + "</ul></div>";
        }).join("") + "</div>";
      case "gestes":
        return '<ul class="gestes">' + b.list.map(function (g) {
          return '<li class="ge" style="--c:' + COUL[g.who] + '"' + at(g, m) + '><svg viewBox="-78 -196 156 206" aria-hidden="true">' + G(g.who, { x: 0, y: 0, s: 1, ex: g.ex, fx: 1 }) + "</svg><div><h3>" + g.h + "</h3><p>" + g.d + "</p></div>" +
            (g.e ? '<span class="ex">Exemple : ' + g.e.charAt(0).toLowerCase() + g.e.slice(1) + "</span>" : "") + "</li>";
        }).join("") + "</ul>";
      case "route":
        return '<ol class="route">' + M.lieux.slice(1).map(function (l, i) {
          return '<li><button data-lieu="' + (i + 1) + '"' + (b.ks && b.ks[i] ? at({ k: b.ks[i] }, m) : "") + "><b>" + (i + 1) + "</b><span>" + l.titre + "<small>" + l.nom + "</small></span></button></li>";
        }).join("") + "</ol>";
      case "mot": return '<button class="btn clair" data-mot>' + b.label + "</button>";
      case "lien": return '<a class="btn clair" target="_blank" rel="noopener" href="' + b.href + '">' + b.label + " ↗</a>";
      case "doc": return '<div class="rang"><button class="btn" disabled>' + b.label + "</button><small>Document à fournir : il n’est pas dans le PowerPoint." + (b.suite ? " " + b.suite : "") + "</small></div>";
      case "chat":
        return '<div class="chat" tabindex="0"></div><div class="rang"><button class="btn" data-chat="1">Suite du dialogue</button><button class="btn clair" data-chat="tout">Tout afficher</button></div>' +
          '<div class="mots">' + M.dialogue.mots.map(function (w) { return "<span>" + w + "</span>"; }).join("") + "</div>";
      case "timer":
        return '<div class="chrono"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.9155" fill="none" stroke="rgba(255,217,160,.2)" stroke-width="3.5"/><circle class="arc" cx="18" cy="18" r="15.9155" pathLength="100" fill="none" stroke="#ffa536" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="100" stroke-dashoffset="0"/></svg>' +
          '<span class="tps" data-s="' + b.s + '">3:00</span><button class="btn" data-chrono>Lancer les 3 minutes</button></div>' +
          '<textarea data-notes placeholder="Ce qui surgit dans ma tête…" aria-label="Mes notes">' + String(st.notes || "").replace(/</g, "&lt;") + "</textarea>";
      case "quiz":
        if (b.mode === "vf") return '<ol class="vf">' + b.list.map(function (q, i) { return '<li data-i="' + i + '"><span>' + q[0] + '</span><span class="ch"><button data-r="1">Vrai</button><button data-r="0">Faux</button></span></li>'; }).join("") + '</ol><p class="verdict"></p>';
        return '<p>Cochez toutes les bonnes réponses, puis validez.</p><div class="multi">' + b.list.map(function (q, i) { return '<button data-i="' + i + '" aria-pressed="false">' + q[0] + "</button>"; }).join("") + '</div><div class="rang"><button class="btn" data-valider>Valider</button><p class="verdict"></p></div>';
      case "livres":
        return '<ul class="livres">' + b.list.map(function (l) { return '<li><img src="media/' + l.img + '" alt="Couverture : ' + l.h + '" loading="lazy"><div><h3>' + l.h + "</h3><small>" + l.e + "</small><p>" + l.d + "</p></div></li>"; }).join("") + "</ul>";
      case "rayons":
        return '<ul class="rayons">' + b.list.map(function (r, i) {
          return '<li style="--c:' + ["#5fc2d6", "#ffa536", "#ff8fa3"][i] + '"><p class="per">' + r.p + "</p><h3>" + r.h + '</h3><div class="mots">' + r.mots.map(function (w) { return "<span>" + w + "</span>"; }).join("") + "</div><ol>" +
            r.livres.map(function (l) { return "<li><b>" + l[0] + "</b><span>" + l[1] + "</span></li>"; }).join("") + "</ol></li>";
        }).join("") + "</ul>";
      case "bilan": return '<div class="rang"><div class="bilan" data-bilan></div><button class="btn" data-plan>Revoir une étape</button><button class="btn clair" data-raz>Tout recommencer</button></div>';
    }
    return "";
  }
  function sceneHTML(sc) {
    var L = M.lieux[sc.lieu];
    return '<div class="card"><p class="sur">' + (sc.lieu ? "<b>" + sc.lieu + "</b>" : "") + "<span>" + L.nom + " · " + sc.sur + "</span></p><h2>" + sc.titre + "</h2>" +
      sc.blocs.map(function (b) { return bloc(b, sc); }).join("") + "</div>" +
      (sc.art ? '<div class="art"><svg viewBox="0 0 600 520" role="img" aria-label="' + L.nom + '">' + window.DECOR(sc) + "</svg></div>" : "");
  }

  /* ---------- Les scènes : des coquilles vides, remplies quand on s'en approche ---------- */
  var world = $("#world"), els = S.map(function (sc) {
    var e = document.createElement("section"); e.className = "scene" + (sc.large ? " large" : ""); e.id = "sc-" + sc.id; world.appendChild(e); return e;
  });
  function ensure(i) {
    var e = els[i], sc = S[i]; if (e.dataset.ok) return; e.dataset.ok = 1; e.innerHTML = sceneHTML(sc);
    var q = sc.blocs.filter(function (b) { return b.t === "quiz"; })[0];
    if (q && st.quiz[sc.id]) restoreQuiz(e, sc, q, st.quiz[sc.id].rep);
    if (sc.id === "dialogue") chat(e, 2);
  }
  $("#you").insertAdjacentHTML("beforeend", '<svg viewBox="-60 -150 120 160">' + G("you", { x: 0, y: -2, s: .88 }) + "</svg>");
  $("#mot-txt").innerHTML = M.bienvenue.map(function (p) { return "<p>" + p + "</p>"; }).join("");

  /* ---------- Défilement : on entre par la porte, puis on avance de scène en scène ---------- */
  var journey = $("#journey"), gate = $("#gate"), you = $("#you"), layers = $$(".layer"), bord = $("#bord"), fil = $("#fil");
  var vw, vh, cur = -1, x = 0, lastY = 0, walkT, snapT, shown = {};
  function size() {
    vw = innerWidth; vh = innerHeight;
    journey.style.height = ((N + 1) * vh) + "px";
    var d = $("#door").getBoundingClientRect(), g = gate.getBoundingClientRect();
    if (d.width && !gate.dataset.open) gate.style.transformOrigin = (d.left + d.width / 2 - g.left) + "px " + (d.top + d.height / 2 - g.top) + "px";
    frame();
  }
  function frame() {
    var y = Math.max(0, scrollY - journey.offsetTop), u = y / vh, k = Math.min(1, u);
    if (k < 1) {
      var e = k * k * k;
      gate.style.transform = "scale(" + (1 + e * 26) + ")"; gate.style.opacity = k < .7 ? 1 : 1 - (k - .7) / .3;
      gate.style.visibility = "visible"; delete gate.dataset.open;
    } else { gate.style.visibility = "hidden"; gate.dataset.open = 1; }
    var f = Math.max(0, Math.min(N - 1, u - 1)), lo = Math.max(0, Math.floor(f) - 1), hi = Math.min(N - 1, Math.ceil(f) + 1), n;
    for (n in shown) if (n < lo || n > hi) { els[n].style.display = "none"; delete shown[n]; }
    for (n = lo; n <= hi; n++) { ensure(n); if (!shown[n]) { els[n].style.display = "grid"; shown[n] = 1; } els[n].style.transform = "translate3d(" + ((n - f) * vw) + "px,0,0)"; }
    x = f * vw;
    layers.forEach(function (l) { l.style.backgroundPositionX = (-x * l.dataset.s) + "px"; });
    var i = k < .75 ? -1 : Math.round(f);
    if (i !== cur) arrive(i);
    if (Math.abs(y - lastY) > 1) {
      you.classList.add("walk"); you.classList.toggle("back", y < lastY);
      clearTimeout(walkT); walkT = setTimeout(function () { you.classList.remove("walk", "back"); }, 160);
      clearTimeout(snapT); snapT = setTimeout(snap, 220);
    }
    lastY = y;
  }
  // Quand le défilement s'arrête entre deux scènes, on se pose sur la plus proche.
  function snap() {
    var u = Math.max(0, scrollY - journey.offsetTop) / vh;
    if (u < .5) return;
    var t = Math.max(0, Math.min(N - 1, Math.round(u - 1)));
    if (Math.abs(u - 1 - t) > .015) go(t);
  }
  function go(i, direct) {
    i = Math.max(-1, Math.min(N - 1, i));
    var far = direct || Math.abs(i - cur) > 2;
    scrollTo({ top: journey.offsetTop + (i < 0 ? 0 : (1 + i) * vh), behavior: calm || far ? "auto" : "smooth" });
  }

  /* ---------- Arriver dans une scène ---------- */
  var loadT, seenT;
  function arrive(i) {
    cur = i;
    els.forEach(function (s, n) { s.classList.toggle("here", n === i); });
    var on = i >= 0; bord.classList.toggle("on", on); fil.classList.toggle("on", on); you.style.opacity = on ? 1 : 0;
    vid.pause(); clearTimeout(loadT); clearTimeout(seenT); $("#next").classList.remove("appel");
    if (!on) return;
    var sc = S[i];
    st.last = sc.id; save();
    try { history.replaceState(null, "", "#" + sc.id); } catch (e) {}
    $("#teinte").style.backgroundColor = TEINTES[sc.lieu];
    hud();
    loadT = setTimeout(function () { narrer(sc); }, 260);
    if (!(sc.v || sc.a) && !sc.blocs.some(function (b) { return b.t === "quiz" || b.t === "chat"; })) seenT = setTimeout(function () { vu(sc); }, 1500);
    var bi = $("[data-bilan]", els[i]); if (bi) bilan(bi);
    deborde();
  }
  // Si le contenu dépasse la hauteur disponible, la carte défile et son bas s'estompe pour le signaler.
  function deborde() { if (cur < 0) return; var c = $(".card", els[cur]); if (c) { c.classList.remove("deborde"); c.classList.toggle("deborde", c.scrollHeight > c.clientHeight + 6); } }
  function hud() {
    if (cur < 0) return;
    var sc = S[cur], L = sc.lieu, done = [];
    S.forEach(function (s) { if (st.vu[s.id]) done[s.lieu] = (done[s.lieu] || 0) + 1; });
    $$("#fil button").forEach(function (b, n) {
      $("i", b).style.width = Math.round(100 * (done[n] || 0) / countOf[n]) + "%";
      if (n === L) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
    });
    $("#ou").textContent = (L ? L + ". " : "") + M.lieux[L].nom + " · " + (cur - firstOf[L] + 1) + " sur " + countOf[L];
    $("#cpt").textContent = (cur + 1) + " / " + N;
    $("#prev").disabled = false; $("#next").disabled = cur === N - 1;
  }
  $("#fil ol").innerHTML = M.lieux.map(function (l, i) { return '<li><button data-lieu="' + i + '" aria-label="' + l.nom + '"><i></i><span>' + (i ? i + ". " : "") + l.nom + "</span></button></li>"; }).join("");

  /* ---------- Isabelle : une seule vidéo, qui change de source à chaque scène ---------- */
  var vid = $("#nar"), port = $("#port"), say = $("#say"), ring = $("#ring"), cues = null, auto = false, last = -1, scn = null;
  function aide(t) { say.textContent = t; say.classList.add("aide"); }
  function narrer(sc) {
    scn = sc; cues = null; last = -1; ring.style.strokeDashoffset = 100;
    var m = sc.v || sc.a;
    bord.classList.toggle("muet", !m); bord.classList.toggle("son", !!sc.a); port.classList.remove("grand");
    if (!m) {
      vid.removeAttribute("src"); vid.load();
      aide(sc.blocs.some(function (b) { return b.t === "quiz"; }) ? "À vous de jouer : répondez, puis passez à la suite." : sc.id === "dialogue" ? "Lisez le dialogue à votre rythme." : "Pas de vidéo pour cette étape : prenez le temps de lire.");
      return;
    }
    cues = CUES[m] || [];
    vid.poster = sc.v ? "media/" + m + ".jpg" : "";
    vid.src = "media/" + m + (sc.v ? ".mp4" : ".m4a");
    aide(sc.a ? "Écoutez le dialogue entre Karine et Isabelle : appuyez sur lecture." : "Appuyez sur lecture : Isabelle vous présente cette étape.");
    if (auto) { var p = vid.play(); if (p && p.catch) p.catch(function () {}); }
  }
  function sync(t, on) {
    if (cur < 0) return;
    var all = $$("[data-at]", els[cur]), best = null, bt = -1;
    all.forEach(function (e) { var a = +e.dataset.at; if (a <= t && a >= bt) { bt = a; best = e; } });
    all.forEach(function (e) { e.classList.toggle("lit", on && e === best); e.classList.toggle("wait", on && +e.dataset.at > t); });
  }
  function fini() {
    if (!scn) return;
    vu(scn); sync(0, false); ring.style.strokeDashoffset = 0;
    aide("Étape terminée. Passez à la suivante →"); if (cur < N - 1) $("#next").classList.add("appel");
  }
  vid.addEventListener("timeupdate", function () {
    if (!cues || !scn) return;
    var t = vid.currentTime, d = scn.fin || vid.duration || 1;
    ring.style.strokeDashoffset = Math.max(0, 100 - 100 * t / d);
    if (scn.fin && t >= scn.fin) { vid.pause(); fini(); return; }
    if (vid.paused && t === 0) return;
    var c = -1; for (var i = 0; i < cues.length; i++) if (t >= cues[i][0] && t < cues[i][1] + .6) { c = i; break; }
    if (c !== last) { last = c; if (c >= 0) { say.textContent = cues[c][2]; say.classList.remove("aide"); } else if (!vid.paused) say.textContent = ""; }
    sync(t, true);
    if (t / d > .92) vu(scn);
  });
  vid.addEventListener("ended", fini);
  ["play", "pause", "ended"].forEach(function (ev) { vid.addEventListener(ev, function () { port.classList.toggle("playing", !vid.paused && !vid.ended); }); });
  function jouer() {
    if (!scn || !(scn.v || scn.a)) return;
    if (vid.paused) { auto = true; $("#next").classList.remove("appel"); if (scn.fin && vid.currentTime >= scn.fin) vid.currentTime = 0; var p = vid.play(); if (p && p.catch) p.catch(function () {}); } else { vid.pause(); auto = false; }
  }
  $("#jouer").addEventListener("click", jouer); vid.addEventListener("click", jouer);
  $("#zoom").addEventListener("click", function () { port.classList.toggle("grand"); });

  /* ---------- Dialogue Karine – Isabelle ---------- */
  var chatN = 0;
  function chat(e, n) {
    var box = $(".chat", e), T = M.dialogue.tours, mots = $$(".mots span", e);
    n = Math.min(T.length, n);
    for (; chatN < n; chatN++) {
      var t = T[chatN]; box.insertAdjacentHTML("beforeend", '<p class="' + t[0] + '"><b>' + (t[0] === "K" ? "Karine" : "Isabelle") + "</b>" + t[1] + "</p>");
      if (t[2] !== undefined) mots[t[2]].classList.add("on");
    }
    box.scrollTop = box.scrollHeight;
    if (chatN >= T.length) { $$("[data-chat]", e).forEach(function (b) { b.hidden = true; }); mots.forEach(function (m) { m.classList.add("on"); }); vu(S[idx.dialogue]); }
  }

  /* ---------- Chrono de l'exercice ---------- */
  var chrT;
  function chrono(btn) {
    var box = btn.parentNode, tps = $(".tps", box), arc = $(".arc", box), total = +tps.dataset.s, left = +(tps.dataset.left || total);
    if (chrT) { clearInterval(chrT); chrT = null; btn.textContent = "Reprendre"; return; }
    if (left <= 0) left = total;
    btn.textContent = "Pause";
    chrT = setInterval(function () {
      left--; tps.dataset.left = left;
      tps.textContent = Math.floor(left / 60) + ":" + ("0" + left % 60).slice(-2); arc.style.strokeDashoffset = 100 - 100 * left / total;
      if (left <= 0) { clearInterval(chrT); chrT = null; btn.textContent = "Relancer"; tps.textContent = "0:00"; vu(S[idx.exercice]); }
    }, 1000);
  }

  /* ---------- Quiz ---------- */
  function guy(e, ex) { var q = $(".qg", e); if (q) q.innerHTML = G(q.dataset.who, { x: 300, y: 516, s: 1.7, ex: ex, fx: 1 }); }
  function noteVF(e, sc, q) {
    var lis = $$(".vf li", e), rep = lis.map(function (li) { var p = $("button.pris", li); return p ? +p.dataset.r : null; });
    if (rep.some(function (r) { return r === null; })) return;
    var ok = rep.filter(function (r, i) { return r === q.list[i][1]; }).length;
    $(".verdict", e).textContent = ok + " bonne" + (ok > 1 ? "s" : "") + " réponse" + (ok > 1 ? "s" : "") + " sur " + q.list.length + (ok === q.list.length ? " : bravo !" : ".");
    st.quiz[sc.id] = { ok: ok, total: q.list.length, rep: rep }; save(); vu(sc);
  }
  function repVF(li, r, q) {
    var bon = q.list[+li.dataset.i][1];
    $$("button", li).forEach(function (b) { b.classList.toggle("pris", +b.dataset.r === r); b.classList.toggle("bon", +b.dataset.r === bon); });
    li.className = r === bon ? "ok" : "ko"; return r === bon;
  }
  function valider(e, sc, q, silent) {
    var box = $(".multi", e), bs = $$("button", box), ok = 0, rep = [];
    bs.forEach(function (b, i) { var pris = b.classList.contains("pris"), bon = !!q.list[i][1]; rep.push(pris ? 1 : 0); b.classList.toggle("bon", bon); if (pris === bon) ok++; });
    box.classList.add("fini");
    $(".verdict", e).textContent = ok === bs.length ? "Tout est juste, bravo !" : ok + " propositions sur " + bs.length + " bien classées. En vert : les bonnes réponses.";
    $("[data-valider]", e).textContent = "Réessayer";
    if (!silent) { guy(e, ok === bs.length ? "reussite" : ok >= bs.length - 2 ? "declic" : "doute"); st.quiz[sc.id] = { ok: ok, total: bs.length, rep: rep }; save(); vu(sc); }
  }
  function restoreQuiz(e, sc, q, rep) {
    if (!rep) return;
    if (q.mode === "vf") { $$(".vf li", e).forEach(function (li, i) { if (rep[i] !== null && rep[i] !== undefined) repVF(li, rep[i], q); }); noteVF(e, sc, q); }
    else { $$(".multi button", e).forEach(function (b, i) { b.classList.toggle("pris", !!rep[i]); }); valider(e, sc, q, true); }
  }
  function bilan(box) {
    var n = S.filter(function (s) { return st.vu[s.id]; }).length, ok = 0, tot = 0, k;
    for (k in st.quiz) { ok += st.quiz[k].ok; tot += st.quiz[k].total; }
    box.innerHTML = "<div><b>" + n + " / " + N + "</b><span>étapes parcourues</span></div><div><b>" + (tot ? ok + " / " + tot : "—") + "</b><span>" + (tot ? "aux quiz" : "quiz à faire") + "</span></div>";
  }

  /* ---------- Plan du module ---------- */
  function plan() {
    $("#plan-txt").innerHTML = M.lieux.map(function (l, L) {
      return "<h4>" + (L ? L + ". " : "") + l.nom + (L ? " <small>" + l.titre + "</small>" : "") + "</h4><ol>" +
        S.map(function (s, i) { return s.lieu === L ? '<li><button data-aller="' + i + '" class="' + (st.vu[s.id] ? "vu" : "") + '"' + (i === cur ? ' aria-current="step"' : "") + ">" + s.nom + "</button></li>" : ""; }).join("") + "</ol>";
    }).join("");
    $("#plan").showModal();
  }

  /* ---------- Clics et clavier ---------- */
  document.addEventListener("click", function (ev) {
    var t = ev.target, b;
    if ((b = t.closest("[data-lieu]"))) { go(firstOf[+b.dataset.lieu], true); return; }
    if ((b = t.closest("[data-aller]"))) { $("#plan").close(); go(+b.dataset.aller, true); return; }
    if (t.closest("[data-mot]")) { $("#mot").showModal(); return; }
    if (t.closest("[data-plan]") || t.closest("#ouvrir-plan")) { plan(); return; }
    if ((b = t.closest("[data-chat]"))) { chat(els[cur], b.dataset.chat === "tout" ? 99 : chatN + 2); return; }
    if ((b = t.closest("[data-chrono]"))) { chrono(b); return; }
    if ((b = t.closest("[data-raz]"))) {
      if (b.dataset.sur) { try { localStorage.removeItem(KEY); } catch (e) {} location.hash = ""; location.reload(); }
      else { b.dataset.sur = 1; b.textContent = "Confirmer : effacer ma progression"; }
      return;
    }
    if (cur < 0) return;
    var e = els[cur], sc = S[cur], q = sc.blocs.filter(function (x) { return x.t === "quiz"; })[0];
    if (!q) return;
    if ((b = t.closest(".vf button"))) { guy(e, repVF(b.closest("li"), +b.dataset.r, q) ? "reussite" : "doute"); noteVF(e, sc, q); return; }
    if ((b = t.closest(".multi button"))) { var p = b.classList.toggle("pris"); b.setAttribute("aria-pressed", p); guy(e, "reflexion"); return; }
    if ((b = t.closest("[data-valider]"))) {
      var box = $(".multi", e);
      if (box.classList.contains("fini")) { box.classList.remove("fini"); $$("button", box).forEach(function (x) { x.classList.remove("pris", "bon"); x.setAttribute("aria-pressed", "false"); }); $(".verdict", e).textContent = ""; b.textContent = "Valider"; guy(e, "curiosite"); }
      else valider(e, sc, q);
    }
  });
  document.addEventListener("input", function (ev) { if (ev.target.matches("[data-notes]")) { st.notes = ev.target.value; save(); } });
  $("#prev").addEventListener("click", function () { go(cur - 1); });
  $("#next").addEventListener("click", function () { go(cur + 1); });
  $("#entrer").addEventListener("click", function () { go(0); });
  $(".cue").addEventListener("click", function () { go(0); });
  if (st.last && idx[st.last] > 0) { var r = $("#reprendre"); r.hidden = false; r.addEventListener("click", function () { go(idx[st.last], true); }); }
  document.addEventListener("keydown", function (e) {
    if ($("#mot").open || $("#plan").open || /^(TEXTAREA|INPUT)$/.test(e.target.tagName)) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(cur + 1); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(cur - 1); }
    if (e.key === " " && e.target.tagName !== "BUTTON" && e.target.tagName !== "A" && cur >= 0) { e.preventDefault(); jouer(); }
  });
  addEventListener("scroll", frame, { passive: true });
  addEventListener("resize", function () { size(); deborde(); });

  /* ---------- Les regards suivent le curseur ---------- */
  addEventListener("pointermove", function (e) {
    document.documentElement.style.setProperty("--px", ((e.clientX / innerWidth - .5) * 7).toFixed(1) + "px");
    document.documentElement.style.setProperty("--py", ((e.clientY / innerHeight - .5) * 6).toFixed(1) + "px");
  });

  /* ---------- Étincelles : l'influx qui circule ---------- */
  var cv = $("#sparks"), ctx = cv.getContext("2d"), P = [], dpr = Math.min(2, devicePixelRatio || 1);
  function fit() { cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr; }
  for (var n = 0; n < 60; n++) P.push({ x: Math.random(), y: Math.random() * .75, r: .6 + Math.random() * 2.2, s: .2 + Math.random() * .8, p: Math.random() * 6.28, h: Math.random() < .25 });
  function draw(t) {
    var w = cv.width, h = cv.height; ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < P.length; i++) {
      var p = P[i], px = (((p.x * w * 1.4 - x * dpr * p.s * .6 + t * .012 * p.s * dpr) % (w * 1.2)) + w * 1.2) % (w * 1.2) - w * .1;
      var py = p.y * h + Math.sin(t * .0006 * p.s + p.p) * 22 * dpr, a = .3 + .4 * Math.sin(t * .002 * p.s + p.p);
      ctx.globalAlpha = Math.max(.06, a); ctx.fillStyle = p.h ? "#ffb04a" : "#fff3d6";
      ctx.beginPath(); ctx.arc(px, py, p.r * dpr, 0, 6.28); ctx.fill();
      if (p.h) { ctx.globalAlpha *= .22; ctx.beginPath(); ctx.arc(px, py, p.r * dpr * 4, 0, 6.28); ctx.fill(); }
    }
    if (!calm) requestAnimationFrame(draw);
  }
  addEventListener("resize", fit); fit(); requestAnimationFrame(draw);

  /* ---------- Démarrage ---------- */
  size(); addEventListener("load", size);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
  var h = decodeURIComponent(location.hash.slice(1));
  try { history.scrollRestoration = "manual"; } catch (e) {}
  if (h && idx[h] !== undefined) setTimeout(function () { go(idx[h], true); }, 60);
  addEventListener("hashchange", function () { var k = decodeURIComponent(location.hash.slice(1)); if (idx[k] !== undefined && idx[k] !== cur) go(idx[k], true); });

})();
