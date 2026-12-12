/* Kabuk V5 — Harita sekmesi: Hâller sarmalı + üç duraklı çekmece (tasarim/uygulama-v5/Harita.dc.html).
 * Veri: data/ibn-arabi/hal.json (18 basamak, Nefs'ten Hayret'e; 9 bağ). Tasarımdaki dört karşıt çift (Kabz/Bast, Heybet/Üns…)
 * örnektir; bizim verimizde yalnız üç çift basamak var ("Havf ve Recâ", "Cem ve Fark", "Fenâ ve Bekâ"). Sarmal bu yüzden
 * gerçek 18 basamağı sırasıyla taşır; çift basamaklar iki iplik arasında bir basamakla (tasarımdaki yatay çizgi) gösterilir.
 * Sarmal, hal.js'teki helixPoint/project fikrinin sade bir iki boyutlu izdüşümüdür: θ açısında x = merkez + A·sin θ,
 * derinlik = cos θ (öndeki basamak iri ve parlak, arkadaki küçük ve soluk) — "dönüş var, tekrar yok".
 * Kurulum: assets/uygulama-v5.js çağırır (DostV5Harita.kur(ekran, ortak)). Korunan dosyalara dokunmaz. */
(function () {
  "use strict";
  if (window.DostV5Harita) return;
  var NS = "http://www.w3.org/2000/svg";
  var BAG = {
    gerilim: { tr: "Sırayla çelişen bağ", en: "Bond contradicting the sequence", pt: "Vínculo que contradiz a sequência" },
    dogurur: { tr: "Biri ötekini doğuruyor", en: "One gives rise to the other", pt: "Um dá origem ao outro" },
    yanki: { tr: "Aynı hamlenin yankısı", en: "Echo of the same move", pt: "Eco do mesmo gesto" },
  };
  var M = {
    baslik: { tr: "Hâller", en: "States", pt: "Estados" },
    haritalar: { tr: "Haritalar", en: "Maps", pt: "Mapas" },
    ayarlar: { tr: "Basamakların listesi", en: "List of the steps", pt: "Lista dos degraus" },
    rozet: { tr: "Basamak %i / %n", en: "Step %i / %n", pt: "Degrau %i / %n" },
    anlam: { tr: "Anlam", en: "Meaning", pt: "Sentido" },
    kaynak: { tr: "Kaynak", en: "Source", pt: "Fonte" },
    baglanti: { tr: "Bağlantı", en: "Connection", pt: "Conexão" },
    cizimiAc: { tr: "Çizimi aç", en: "Open the drawing", pt: "Abrir o desenho" },
    butunCizim: { tr: "Bütün çizimi aç", en: "Open the whole drawing", pt: "Abrir o desenho inteiro" },
    cekmece: { tr: "Seçili basamak", en: "Selected step", pt: "Degrau selecionado" },
    tutamak: { tr: "Çekmeceyi büyüt ya da küçült", en: "Expand or shrink the drawer", pt: "Expandir ou recolher a gaveta" },
    sarmal: { tr: "Hâller sarmalı: %n basamak, %a’ten %b’e. Seçili: %s. Ok tuşlarıyla basamak değişir.", en: "Helix of states: %n steps, from %a to %b. Selected: %s. Arrow keys change the step.", pt: "Hélice dos estados: %n degraus, de %a a %b. Selecionado: %s. As setas mudam o degrau." },
    kaynakYok: { tr: "Bu basamak için not ettiğimiz ayrı bir şârih okuması yok; anlamı yukarıdaki özetteki kaynaktan.", en: "We have not noted a separate commentator's reading for this step; its meaning comes from the source in the summary above.", pt: "Não anotamos uma leitura separada de comentador para este degrau; o sentido vem da fonte do resumo acima." },
    bagYok: { tr: "Bu basamaktan sıranın dışına uzanan bir bağ kaydetmedik; yalnız önceki ve sonraki basamakla komşu.", en: "We have not recorded a bond from this step reaching outside the sequence; it only neighbours the previous and next steps.", pt: "Não registramos um vínculo deste degrau que saia da sequência; ele só é vizinho dos degraus anterior e seguinte." },
    onceki: { tr: "Önceki basamak", en: "Previous step", pt: "Degrau anterior" },
    sonraki: { tr: "Sonraki basamak", en: "Next step", pt: "Degrau seguinte" },
    sira: { tr: "Sıradaki komşular", en: "Neighbours in the sequence", pt: "Vizinhos na sequência" },
    baglar: { tr: "Sıranın dışındaki bağlar", en: "Bonds outside the sequence", pt: "Vínculos fora da sequência" },
    okuma: { tr: "Okumalar", en: "Readings", pt: "Leituras" },
    yuklenemedi: { tr: "Hâller verisi şu an yüklenemedi.", en: "The states data could not load right now.", pt: "Os dados dos estados não puderam carregar agora." },
  };

  var SATIR_MIN = 24;
  function kur(ekran, o) {
    var t = o.t, esc = o.esc;
    var veri = null, secili = "havf-reca", segAd = "anlam", durak = 0, dugumler = [];
    ekran.innerHTML = "";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "v5-harita-svg");
    svg.setAttribute("tabindex", "0");
    // A-13 (2026-12-11): odaklanabilen ve oklarla basamak seçilen bir sarmal "img" olamaz (img rolü etkileşimsizdir); adlandırılmış bir grup.
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-roledescription", t({ tr: "sarmal", en: "spiral", pt: "espiral" }));
    // Dalga 4 (D-07, A-11): dar/kısa ekranda basamaklar arası en az SATIR_MIN px korunur; sığmazsa sarmal uzar ve bu kap dikey kayar.
    var kap = document.createElement("div");
    kap.className = "v5-harita-kap";
    kap.appendChild(svg);
    ekran.appendChild(kap);
    var bas = document.createElement("div");
    bas.className = "v5-harita-bas";
    ekran.appendChild(bas);
    var cek = document.createElement("div");
    cek.className = "v5-cekmece";
    cek.setAttribute("role", "region");
    ekran.appendChild(cek);

    function yazBas() {
      var n = veri ? veri.nodes.length : 0;
      var alt = veri ? altBaslik() : "";
      bas.innerHTML = '<div><h1 class="v5-h1">' + esc(t(M.baslik)) + '</h1><p class="v5-alt-baslik">' + esc(alt) + "</p></div>"
        + '<div class="v5-harita-bas__dugmeler">'
        + (o.haritalarAc ? '<button type="button" class="v5-yuvarlak" data-haritalar aria-label="' + esc(t(M.haritalar)) + '">' + o.svg("harita", 22, 1.8) + "</button>" : "")
        + '<button type="button" class="v5-yuvarlak" data-liste aria-label="' + esc(t(M.ayarlar)) + '"' + (n ? "" : " disabled") + ">" + o.svg("ayar", 22, 1.8) + "</button></div>";
      bas.querySelector("[data-liste]").onclick = listeAc;
      var hb = bas.querySelector("[data-haritalar]");
      if (hb) hb.onclick = function () { o.titret(); o.haritalarAc(); };
    }
    // Alt başlık veriden: basamak sayısı ve zincirin iki ucu.
    function altBaslik() {
      var ns = veri.nodes, a = ns[0], b = ns[ns.length - 1];
      return t({
        tr: ns.length + " basamak, " + a.name.tr + "’ten " + b.name.tr + "’e",
        en: ns.length + " steps, from " + a.name.en + " to " + b.name.en,
        pt: ns.length + " degraus, de " + a.name.pt + " a " + b.name.pt,
      });
    }

    // ── Sarmal ────────────────────────────────────────────────────────────
    function geometri() {
      var W = ekran.clientWidth || 390, H = ekran.clientHeight || 844;
      var cubuk = document.querySelector(".v5-sekmeler");
      var sh = (cubuk && cubuk.offsetHeight) || 84;
      var kapaliUst = H - sh - 12 - 176;
      // Başlığın üst boşluğu güvenli alan şeridine bağlı (--v5-ust: tasarımda 62 px, tarayıcı sekmesinde daha az): sarmalın tepesi (tasarımda 134)
      // ve tam açık çekmecenin üst durağı (tasarımda 96) onunla birlikte kayar.
      var bu = parseFloat(getComputedStyle(bas).paddingTop); if (!(bu > 0)) bu = 62;
      return { W: W, H: H, sh: sh, kapaliUst: kapaliUst, cx: W / 2, A: 75 * Math.min(1, W / 390), ust: bu + 72, tamUst: bu + 34, alt: Math.max(260, kapaliUst - 30) };
    }
    function el(ad, at, ana) { var e = document.createElementNS(NS, ad); for (var k in at) e.setAttribute(k, at[k]); if (ana) ana.appendChild(e); return e; }
    function cift(n) { var p = t(n.name).split(/ (?:ve|and|e) /); return p.length === 2 ? p : null; }
    function ciz() {
      if (!veri) return;
      var g = geometri(), ns = veri.nodes, N = ns.length;
      var dTheta = Math.PI / 3, th0 = Math.PI / 6;
      var adim = (g.alt - g.ust - 20) / (N - 1), SH = g.H;
      if (adim < SATIR_MIN) { SH = g.H + Math.ceil(SATIR_MIN * (N - 1) - (g.alt - g.ust - 20)); adim = SATIR_MIN; g.alt = g.ust + 20 + adim * (N - 1); }
      svg.style.height = SH > g.H ? SH + "px" : "";
      g.SH = SH;
      var yAt = function (th) { return g.ust + 10 + ((th - th0) / dTheta) * adim; };
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.setAttribute("viewBox", "0 0 " + g.W + " " + SH);
      var defs = el("defs", {}, svg);
      var lg = el("linearGradient", { id: "v5h-fade", gradientUnits: "userSpaceOnUse", x1: 0, y1: g.ust, x2: 0, y2: g.alt }, defs);
      el("stop", { offset: 0, "stop-color": "#eda100", "stop-opacity": ".15" }, lg);
      el("stop", { offset: ".45", "stop-color": "#eda100", "stop-opacity": ".95" }, lg);
      el("stop", { offset: 1, "stop-color": "#eda100", "stop-opacity": ".25" }, lg);
      // İki iplik (ikincisi tasarımdaki gibi soluk).
      var yol = function (faz) {
        var d = "", a = th0 - dTheta * 0.6, b = th0 + dTheta * (N - 1) + dTheta * 0.6;
        for (var th = a; th <= b + 1e-6; th += 0.06) d += (d ? "L" : "M") + (g.cx + g.A * Math.sin(th + faz)).toFixed(1) + " " + yAt(th).toFixed(1);
        return d;
      };
      el("path", { d: yol(0), fill: "none", stroke: "url(#v5h-fade)", "stroke-width": 2.4, "stroke-linecap": "round" }, svg);
      el("path", { d: yol(Math.PI), fill: "none", stroke: "url(#v5h-fade)", "stroke-width": 2.4, "stroke-linecap": "round", opacity: ".55" }, svg);
      dugumler = [];
      var katman = el("g", {}, svg), yazilar = el("g", { "font-family": "-apple-system,system-ui,sans-serif" }, svg);
      ns.forEach(function (n, i) {
        var th = th0 + i * dTheta, x = g.cx + g.A * Math.sin(th), y = yAt(th), z = Math.cos(th);
        var sec = n.id === secili, c = cift(n);
        var d = { n: n, i: i, x: x, y: y, z: z };
        dugumler.push(d);
        var es = c ? 2 * g.cx - x : null;
        if (c) el("path", { d: "M" + Math.min(x, es) + " " + y + "H" + Math.max(x, es), style: sec ? "stroke:var(--v5-altin-zemin)" : "stroke:rgb(var(--v5-yazi-rgb) / .2)", "stroke-width": sec ? 1.6 : 1.2 }, katman);
        var noktalar = c ? [[x, c[0]], [es, c[1]]] : [[x, t(n.name)]];
        noktalar.forEach(function (p) {
          if (sec) {
            el("circle", { cx: p[0], cy: y, r: 26, fill: "#eda100", "fill-opacity": ".2" }, katman);
            el("circle", { cx: p[0], cy: y, r: 10, fill: "#eda100" }, katman);
          } else {
            var on = c ? 1 : (z + 1) / 2;   // derinlik: arkadaki basamak küçük ve soluk
            el("circle", { cx: p[0], cy: y, r: (4 + 2 * on).toFixed(1), style: "fill:var(--v5-yazi)", "fill-opacity": (0.3 + 0.3 * on).toFixed(2) }, katman);
          }
          var sol = p[0] < g.cx - 1 || (Math.abs(p[0] - g.cx) <= 1 && i % 2);
          var tx = el("text", { x: sol ? p[0] - (sec ? 28 : 14) : p[0] + (sec ? 28 : 14), y: y + (sec ? 6 : 4.5), "text-anchor": sol ? "end" : "start",
            "font-size": sec ? 16 : 13, "font-weight": sec ? 600 : 400, style: sec ? "fill:var(--v5-yazi)" : "fill:var(--v5-ikincil)" }, yazilar);
          tx.textContent = p[1];
          sigdir(tx, p[1], sol, !!c, g.W);
          var bb = tx.getBBox();
          d.kutular = (d.kutular || []).concat([[bb.x - 6, bb.y - 4, bb.x + bb.width + 6, bb.y + bb.height + 4]]);
        });
      });
      var sn = dugumBul(secili);
      if (sn && SH > g.H) gorunurYap(sn.y, g);
      svg.setAttribute("aria-label", t(M.sarmal).replace("%n", N).replace("%a", t(ns[0].name)).replace("%b", t(ns[N - 1].name)).replace("%s", sn ? t(sn.n.name) : ""));
    }
    // Etiket ekrandan taşıyorsa: (tek basamakta) öbür yana geç; olmazsa yazıyı 11 px'e dek küçült; yine olmazsa kısalt (tam ad <title>'da).
    function sigdir(tx, ad, sol, cift2, W) {
      var PAY = 4, tasar = function () { var bb = tx.getBBox(); return bb.x < PAY || bb.x + bb.width > W - PAY; };
      if (!tasar()) return;
      if (!cift2) {
        var x = +tx.getAttribute("x"), bosluk = +tx.getAttribute("font-size") === 16 ? 28 : 14, nokta = sol ? x + bosluk : x - bosluk;
        tx.setAttribute("x", sol ? nokta + bosluk : nokta - bosluk);
        tx.setAttribute("text-anchor", sol ? "start" : "end");
        if (!tasar()) return;
        tx.setAttribute("x", x); tx.setAttribute("text-anchor", sol ? "end" : "start");
      }
      for (var fs = +tx.getAttribute("font-size") - 1; fs >= 11 && tasar(); fs--) tx.setAttribute("font-size", fs);
      if (!tasar()) return;
      for (var k = ad.length - 1; k > 2 && tasar(); k--) tx.textContent = ad.slice(0, k) + "…";
      var ttl = document.createElementNS(NS, "title"); ttl.textContent = ad; tx.appendChild(ttl);
    }
    // Uzamış sarmalda seçili basamak kapalı çekmecenin üstünde görünür kalır.
    function gorunurYap(y, g) {
      var ust = kap.scrollTop + g.ust, alt = kap.scrollTop + g.kapaliUst - 8;
      if (y < ust) kap.scrollTop = Math.max(0, y - g.ust);
      else if (y > alt) kap.scrollTop = y - g.kapaliUst + 8 + 24;
    }
    function dugumBul(id) { for (var i = 0; i < dugumler.length; i++) if (dugumler[i].n.id === id) return dugumler[i]; return null; }
    function sec(id, dokunus) {
      if (!id || id === secili) return;
      secili = id;
      if (dokunus) o.titret();
      ciz();
      cekmeceYaz();
    }
    // Dokunulan yere en yakın basamak (yakın basamaklarda tek tek küçük hedefler yerine). C-12 (Dalga 4): etiketin kendisine (tam genişliği,
    // birkaç px payla) dokunmak da o basamağı seçer; noktaya yakınlıkta dikey sapma daha ağır sayılır (satırlar dikey dizilidir: A-11, 6 px kayık dokunuş).
    svg.addEventListener("click", function (e) {
      var r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal, g = geometri();
      var px = (e.clientX - r.left) * (vb.width / r.width), py = (e.clientY - r.top) * (vb.height / r.height);
      var en = null, ed = 44;
      dugumler.forEach(function (d) {
        (d.kutular || []).forEach(function (k) { if (px >= k[0] && px <= k[2] && py >= k[1] && py <= k[3]) { var dd = Math.abs(py - d.y); if (dd < ed) { ed = dd; en = d; } } });
      });
      if (!en) dugumler.forEach(function (d) {
        var xs = cift(d.n) ? [d.x, 2 * g.cx - d.x] : [d.x];
        xs.forEach(function (x) { var dd = Math.hypot((px - x) * 0.5, (py - d.y) * 1.5); if (dd < ed) { ed = dd; en = d; } });
      });
      if (en) sec(en.n.id, true);
    });
    svg.addEventListener("keydown", function (e) {
      var d = dugumBul(secili);
      if (!d) return;
      var y = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (e.key === "Enter") { e.preventDefault(); o.git("hal", secili); return; }
      if (!y) return;
      e.preventDefault();
      var j = Math.max(0, Math.min(dugumler.length - 1, d.i + y));
      sec(dugumler[j].n.id, true);
    });

    // ── Çekmece (üç durak: kapalı · yarım · tam) ─────────────────────────
    function duraklar() {
      var g = geometri();
      var yarim = Math.round(g.H * 0.54);
      return [0, -Math.max(0, yarim - 176), -Math.max(0, g.kapaliUst - g.tamUst)];
    }
    // Çekmecenin alt kenarı sekme çubuğunun üstünde sabit kalır; durak değiştikçe yüksekliği büyür (tasarımdaki 176 px kapalı hâl).
    function konum(v) { cek.style.height = Math.round(176 - v) + "px"; }
    function durakaGit(k, hiz) {
      var d = duraklar(), hedef = d[k];
      var simdi = suankiY();
      durak = k;
      cek.setAttribute("data-durak", ["kapali", "yarim", "tam"][k]);
      var tm = cek.querySelector(".v5-tutamak");
      if (tm) tm.setAttribute("aria-expanded", String(k > 0));
      if (o.azHareket() || !cek.animate || Math.abs(simdi - hedef) < 1) { konum(hedef); return; }
      // Yaylı varış: biraz aşar ve yerine oturur (hız arttıkça süre kısalır).
      var sure = Math.max(260, Math.min(520, 520 - Math.abs(hiz || 0) * 120));
      var a = cek.animate([{ height: (176 - simdi) + "px" }, { height: (176 - hedef) + "px" }], { duration: sure, easing: "cubic-bezier(.3,1.35,.5,1)" });
      konum(hedef);
      a.onfinish = function () { a.cancel(); };
    }
    function suankiY() { var h = parseFloat(cek.style.height); return isNaN(h) ? 0 : 176 - h; }
    (function surukle() {
      var y0 = null, b0 = 0, son = [], pid = null, tasindi = false;
      cek.addEventListener("pointerdown", function (e) {
        var govde = cek.querySelector(".v5-cekmece__govde");
        if (govde && govde.contains(e.target) && durak === 2) return;   // tam açıkken gövde kendi içinde kayar
        y0 = e.clientY; b0 = suankiY(); son = [[e.timeStamp, e.clientY]]; pid = e.pointerId; tasindi = false;
      });
      // Hareket pencereden dinlenir: parmak/fare çekmecenin dışına taşsa da sürükleme sürer (yakalama ancak eşikten sonra).
      window.addEventListener("pointermove", function (e) {
        if (y0 == null || e.pointerId !== pid) return;
        var dy = e.clientY - y0;
        if (!tasindi && Math.abs(dy) < 6) return;
        if (!tasindi) { tasindi = true; o.gk(function () { cek.setPointerCapture(pid); }); cek.getAnimations && cek.getAnimations().forEach(function (a) { a.cancel(); }); }
        var d = duraklar(), v = b0 + dy, ust = d[2], alt = d[0];
        if (v < ust) v = ust - Math.sqrt(ust - v) * 2;      // uçlarda lastik direnç
        if (v > alt) v = alt + Math.sqrt(v - alt) * 2;
        konum(v);
        son.push([e.timeStamp, e.clientY]);
        if (son.length > 5) son.shift();
      });
      var birak = function (e) {
        if (y0 == null) return;
        y0 = null;
        if (!tasindi) return;
        var a = son[0], b = son[son.length - 1], hiz = (b[1] - a[1]) / Math.max(1, b[0] - a[0]);
        var tahmin = suankiY() + hiz * 180, d = duraklar(), en = 0;
        for (var k = 1; k < d.length; k++) if (Math.abs(d[k] - tahmin) < Math.abs(d[en] - tahmin)) en = k;
        if (en !== durak) o.titret();
        durakaGit(en, hiz);
        cek._yut = true;
        setTimeout(function () { cek._yut = false; }, 0);
      };
      window.addEventListener("pointerup", birak);
      window.addEventListener("pointercancel", birak);
      cek.addEventListener("click", function (e) { if (cek._yut) { e.stopPropagation(); e.preventDefault(); } }, true);
    })();

    function cekmeceYaz() {
      var d = dugumBul(secili);
      if (!d) return;
      var n = d.n, N = veri.nodes.length;
      cek.setAttribute("aria-label", t(M.cekmece));
      cek.innerHTML = '<button type="button" class="v5-tutamak" aria-label="' + esc(t(M.tutamak)) + '" aria-expanded="' + (durak > 0) + '"></button>'
        + '<div class="v5-cekmece__bas"><div class="v5-cekmece__ad" aria-live="polite">' + esc(t(n.name)) + '</div><span class="v5-rozet">'
        + esc(t(M.rozet).replace("%i", d.i + 1).replace("%n", N)) + "</span></div>"
        + '<div class="v5-seg" role="group">' + ["anlam", "kaynak", "baglanti"].map(function (s) {
          return '<button type="button" data-seg="' + s + '" aria-pressed="' + (s === segAd) + '">' + esc(t(M[s])) + "</button>";
        }).join("") + "</div>"
        + '<button type="button" class="v5-cekmece__satir" data-ac><span>' + esc(t(M.cizimiAc)) + '</span><span style="color:var(--v5-soluk)">' + o.svg("sag", 18, 2.2) + "</span></button>"
        + '<div class="v5-cekmece__govde">' + govde(n, d.i) + "</div>";
      adSigdir();
      cek.querySelector(".v5-tutamak").onclick = function () { if (cek._yut) return; o.titret(); durakaGit(durak === 0 ? 1 : 0); };
      cek.querySelector("[data-ac]").onclick = function () { o.titret(); o.git("hal", n.id); };
      cek.querySelectorAll("[data-seg]").forEach(function (b) {
        b.onclick = function () {
          segAd = b.dataset.seg;
          o.titret();
          cek.querySelectorAll("[data-seg]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
          cek.querySelector(".v5-cekmece__govde").innerHTML = govde(n, d.i);
          if (durak === 0) durakaGit(1);
        };
      });
      cek.querySelector(".v5-cekmece__govde").onclick = function (e) { var b = e.target.closest("[data-git]"); if (b) { e.preventDefault(); sec(b.dataset.git, true); } };
    }
    function adSigdir() {
      var a = cek.querySelector(".v5-cekmece__ad");
      if (!a || !a.clientWidth) return;
      a.classList.remove("v5-cekmece__ad--uzun");
      if (a.scrollWidth > a.clientWidth + 1) a.classList.add("v5-cekmece__ad--uzun");
    }
    function adi(id) { var n = veri.nodes.filter(function (x) { return x.id === id; })[0]; return n ? t(n.name) : id; }
    function govde(n, i) {
      if (segAd === "anlam") return '<p style="color:var(--v5-yazi)">' + esc(t(n.short)) + "</p><p>" + esc(t(n.summary)) + "</p>";
      if (segAd === "kaynak") {
        var ins = n.insights || [];
        if (!ins.length) return '<p class="v5-kucuk-not">' + esc(t(M.kaynakYok)) + "</p>";
        return "<h3>" + esc(t(M.okuma)) + "</h3>" + ins.map(function (x) { return '<p><strong style="color:var(--v5-yazi)">' + esc(t(x.label)) + "</strong><br>" + esc(t(x.text)) + "</p>"; }).join("");
      }
      var ns = veri.nodes, h = "<h3>" + esc(t(M.sira)) + "</h3>";
      if (i > 0) h += '<p><a href="#" data-git="' + esc(ns[i - 1].id) + '" style="color:var(--v5-altin)">‹ ' + esc(t(M.onceki)) + ": " + esc(t(ns[i - 1].name)) + "</a></p>";
      if (i < ns.length - 1) h += '<p><a href="#" data-git="' + esc(ns[i + 1].id) + '" style="color:var(--v5-altin)">' + esc(t(M.sonraki)) + ": " + esc(t(ns[i + 1].name)) + " ›</a></p>";
      var bs = (veri.relations || []).filter(function (r) { return r.source === n.id || r.target === n.id; });
      h += "<h3>" + esc(t(M.baglar)) + "</h3>";
      if (!bs.length) return h + '<p class="v5-kucuk-not">' + esc(t(M.bagYok)) + "</p>";
      return h + bs.map(function (r) {
        var obur = r.source === n.id ? r.target : r.source;
        return '<p><a href="#" data-git="' + esc(obur) + '" style="color:var(--v5-altin)">' + esc(adi(obur)) + '</a> · <span style="color:var(--v5-ikincil)">' + esc(t(BAG[r.kind] || { tr: r.kind })) + "</span><br>"
          + esc(t(r.note)) + (r.cite ? '<br><span class="v5-kucuk-not" style="display:block;margin-top:4px">' + esc(r.cite) + "</span>" : "") + "</p>";
      }).join("");
    }
    function listeAc() {
      if (!veri) return;
      o.titret();
      var html = '<div class="v5-grup" style="margin-top:8px">' + veri.nodes.map(function (n, i) {
        return '<button type="button" class="v5-satir" data-id="' + esc(n.id) + '"' + (n.id === secili ? ' aria-current="true"' : "") + '><span><span style="color:var(--v5-soluk);margin-right:10px">' + (i + 1) + "</span>" + esc(t(n.name))
          + "<small>" + esc(t(n.short)) + "</small></span>" + (n.id === secili ? '<span style="color:var(--v5-altin)">●</span>' : "") + "</button>";
      }).join("") + '</div><button type="button" class="v5-satir" data-butun style="margin-top:12px;border-radius:20px;background:var(--v5-kart);border:1px solid var(--v5-kart-cizgi)"><span>' + esc(t(M.butunCizim)) + '</span><span class="v5-satir__ok">' + o.svg("sag", 18, 2.2) + "</span></button><div style=\"height:12px\"></div>";
      o.sayfaAc(t(M.ayarlar), html, function (g) {
        g.onclick = function (e) {
          var b = e.target.closest("[data-id], [data-butun]");
          if (!b) return;
          // A-05: sayfanın tarih adımı geri alındıktan sonra gezinilir (geri al / it yarışı olmasın).
          if (b.hasAttribute("data-butun")) o.sayfaKapat(false, function () { o.git("hal"); });
          else { o.sayfaKapat(); sec(b.dataset.id, true); }
        };
      });
    }

    yazBas();
    o.json("data/ibn-arabi/hal.json").then(function (d) {
      veri = d;
      if (!dugumBulVeri(secili)) secili = d.nodes[0].id;
      yazBas();
      ciz();
      cekmeceYaz();
      durakaGit(0);
    }).catch(function () {
      cek.innerHTML = '<p class="v5-kucuk-not" style="margin:18px 0">' + esc(t(M.yuklenemedi)) + "</p>";
    });
    function dugumBulVeri(id) { return veri.nodes.some(function (n) { return n.id === id; }); }
    var rz = null;
    window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { if (!ekran.hidden) { ciz(); konum(duraklar()[durak]); adSigdir(); } }, 120); });
    new MutationObserver(function () { if (!ekran.hidden && veri) { ciz(); konum(duraklar()[durak]); adSigdir(); } }).observe(ekran, { attributes: true, attributeFilter: ["hidden"] });
  }

  window.DostV5Harita = { kur: kur };
})();
