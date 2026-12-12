/* Kabuk V5 — Esmâ sekmesi: doksan dokuz noktalı halka (tasarim/uygulama-v5/Esma.dc.html).
 * Veri: data/ibn-arabi/esma.json (101 düğüm: Zât, Allah ve 99 isim). Dış halka 99 ismi verideki sırayla taşır; noktanın
 * parlaklığı ismin kutbundan (cemâl / kemâl / celâl / nötr) gelir. İç halka (33 nokta) tasarımdaki gibi süstür, veri taşımaz.
 * Merkezdeki "الله" tasarımın kendi yazısıdır. Seçili ismin Arapça yazımı verimizde YOK; tasarımdaki sağ üst Arapça ad
 * bu yüzden gösterilmez (uydurulmaz). assets/esma.js (korunan dosya) kullanılmaz; ayrıntı için oraya bağlantı verilir.
 * Kurulum: assets/uygulama-v5.js çağırır (DostV5Esma.kur(ekran, ortak)). */
(function () {
  "use strict";
  if (window.DostV5Esma) return;
  var M = {
    baslik: { tr: "Esmâ", en: "Names", pt: "Nomes" },
    alt: { tr: "Daire: O’ndan O’na.", en: "A circle: from Him to Him.", pt: "Um círculo: d’Ele para Ele." },
    secili: { tr: "Seçili isim · halkada %i. nokta", en: "Selected name · point %i on the ring", pt: "Nome selecionado · ponto %i do anel" },
    anlami: { tr: "Anlamı", en: "Meaning", pt: "Sentido" },
    kunyeIsim: { tr: "İsim", en: "Name", pt: "Nome" },
    kunyeGrup: { tr: "İsim grubu · halkada %i. nokta", en: "Group of names · point %i on the ring", pt: "Grupo de nomes · ponto %i do anel" },
    kunyeGrupta: { tr: "İsim · %g grubunda", en: "Name · in the group %g", pt: "Nome · no grupo %g" },
    hacimFut: { tr: "Fütûhât · Cilt %n", en: "Futûhât · Volume %n", pt: "Futûhât · Volume %n" },
    hacimIzutsu: { tr: "Anahtar-Kavramlar (İzutsu)", en: "Key Concepts (Izutsu)", pt: "Conceitos-Chave (Izutsu)" },
    yerler: { tr: "Okuduğumuz yerler", en: "Where we read it", pt: "Onde o lemos" },
    halka: { tr: "Doksan dokuz noktalı halka: isimler ve isim grupları. Seçili: %s, %i. nokta. Ok tuşları ya da halkada sürükleme ismi değiştirir.", en: "A ring of ninety-nine points: names and groups of names. Selected: %s, point %i. Arrow keys or dragging on the ring change the name.", pt: "Um anel de noventa e nove pontos: nomes e grupos de nomes. Selecionado: %s, ponto %i. As setas ou arrastar no anel mudam o nome." },
    haritada: { tr: "Esmâ haritasında aç", en: "Open in the Names map", pt: "Abrir no mapa dos Nomes" },
    // A-17 (2026-12-11): kaynak satırları okuduğumuz Türkçe baskıların adlarıdır; EN/PT'de bunu söyleyip satırları lang="tr" ile işaretleriz (uydurma çeviri yok).
    kaynakTr: { tr: "Bu eserleri Türkçe baskılarından okuduk.", en: "We read these works in their Turkish editions; the lines below give those editions' titles in Turkish.", pt: "Lemos estas obras em suas edições turcas; as linhas abaixo trazem os títulos dessas edições em turco." },
    bagBaslik: { tr: "Sitede nerede geçiyor", en: "Where it appears on the site", pt: "Onde aparece no site" },
    bagHayat: { tr: "Bütün hayatı", en: "Whole life of this name", pt: "Toda a vida deste nome" },
    bagIlk: { tr: "İlk geçtiği kısım", en: "First part", pt: "Primeira parte" },
    bagYogun: { tr: "En yoğun geçtiği kısım", en: "Densest part", pt: "Parte mais densa" },
    bagSon: { tr: "Son geçtiği kısım", en: "Last part", pt: "Última parte" },
    bagFusus: { tr: "Füsûs'ta ilk geçtiği fass", en: "First fass in the Fusûs", pt: "Primeiro fass nos Fusûs" },
    bagTarama: { tr: "Metinde ad taramasıyla bulundu; yaklaşık bir taramadır.", en: "Found by scanning the text for the name; an approximate scan.", pt: "Encontrado por varredura do nome no texto; varredura aproximada." },
    kaynakYok: { tr: "Bu isim için kaynak satırı yazmadık.", en: "We have not written a source line for this name.", pt: "Não escrevemos uma linha de fonte para este nome." },
    kutup: { cemal: { tr: "Cemâl", en: "Beauty (jamal)", pt: "Beleza (jamal)" }, celal: { tr: "Celâl", en: "Majesty (jalal)", pt: "Majestade (jalal)" }, kemal: { tr: "Kemâl", en: "Perfection (kamal)", pt: "Perfeição (kamal)" } },
    okumalar: { tr: "Okumalar", en: "Readings", pt: "Leituras" },
    kutupAd: { tr: "Kutup", en: "Pole", pt: "Polo" },
    yuklenemedi: { tr: "Esmâ verisi şu an yüklenemedi.", en: "The Names data could not load right now.", pt: "Os dados dos Nomes não puderam carregar agora." },
  };
  var PARLAKLIK = { cemal: 0.65, kemal: 0.47, celal: 0.3, neutral: 0.38 };

  function kur(ekran, o) {
    var t = o.t, esc = o.esc;
    // <em> verinin kendi vurgusudur (esma.json); başka etiket geçmez.
    var em = function (s) { return esc(s).replace(/&lt;(\/?)em&gt;/g, "<$1em>"); };
    var isimler = [], sec = 0;
    ekran.innerHTML = '<h1 class="v5-h1">' + esc(t(M.baslik)) + '</h1><p class="v5-alt-baslik">' + esc(t(M.alt)) + "</p>"
      + '<div class="v5-halka" tabindex="0" role="slider" aria-valuemin="1" aria-valuemax="99" aria-valuenow="1"></div>'
      + '<div class="v5-isim-kart" hidden><div class="v5-isim-kart__ad" aria-live="polite"></div><div class="v5-isim-kart__alt"></div>'
      + '<div class="v5-isim-kart__dugmeler"><button type="button" class="v5-hap-dugme v5-hap-dugme--altin" data-a="anlam">' + esc(t(M.anlami)) + '</button><button type="button" class="v5-hap-dugme v5-hap-dugme--soluk" data-a="yer">' + esc(t(M.yerler)) + "</button></div></div>";
    o.kucukBaslik(ekran, t(M.baslik));
    var halka = ekran.querySelector(".v5-halka"), kart = ekran.querySelector(".v5-isim-kart");
    var noktalar = [];

    // Yerleşim (2026-12-10, ilk gerçek cihaz geri bildirimi: Android ~450 px, tarayıcı çubukları açık): kart eskiden sabit top:508 px'teydi;
    // kısa ekranda ve uzun (2-4 satıra saran) isimlerde düğmeler sekme çubuğunun altında kalıyordu. Artık halka ve kart, sekme çubuğunun
    // üstündeki gerçek boşluğa göre kurulur: kart en çok 2 satırlık başlıkla (bkz. adSigdir) çubuğun 12 px üstüne sığar, halka kalan
    // yüksekliği alır (en çok tasarımdaki 340 px). Boşluk 120 px'ten azsa (yatay ya da çok kısa ekran) halka 120 px kalır ve sayfa kayar.
    var duzen = { top: 150, H: 340, alt: 9999, dar: false };
    var pay = document.createElement("div");
    pay.className = "v5-esma-pay";
    pay.setAttribute("aria-hidden", "true");
    ekran.appendChild(pay);
    // Alt sınır (A-04, 2026-12-11): sekme çubuğu, onun üstüne binen ölçüm bildirimi şeridi (tam ya da küçük hap) ve "Ana ekrana ekle"
    // kartı -- hangisi en yukarıdaysa. Şerit/kart açılıp kapanınca uygulama-v5.js "dost-v5-alt" olayını yollar, yerleşim tazelenir.
    function altSinir() {
      var er = ekran.getBoundingClientRect(), ust = er.bottom;
      [".v5-sekmeler", "#consent-banner", ".v5-yukle"].forEach(function (q) {
        var x = document.querySelector(q);
        if (x && !x.hidden && x.getClientRects().length) ust = Math.min(ust, x.getBoundingClientRect().top);
      });
      return ust - er.top - 12;
    }
    function duzenle() {
      var ab = ekran.querySelector(".v5-alt-baslik");
      var top = 150;
      if (ab && ab.offsetHeight) top = Math.min(150, ab.offsetTop + ab.offsetHeight + 6);
      var ad = kart.querySelector(".v5-isim-kart__ad");
      var kh2 = kart.hidden ? 190 : kart.offsetHeight - ad.offsetHeight + 60;   // 2 satırlık başlıkla kart boyu
      var alt = altSinir(), bos = alt - kh2 - 8 - top;
      duzen = { top: top, H: Math.max(120, Math.min(340, bos)), alt: alt, dar: bos < 120 };
      halka.style.top = top + "px";
      halka.style.height = duzen.H + "px";
    }
    function kartYerlestir() {
      if (kart.hidden) return;
      var kt = duzen.top + duzen.H + 18;
      if (!duzen.dar) kt = Math.max(duzen.top + duzen.H + 8, Math.min(kt, duzen.alt - kart.offsetHeight));
      kart.style.top = kt.toFixed(0) + "px";
      // Kart mutlak konumlu; yalnız sığmadığında içerik boyu kaydırmaya katılsın diye akıştaki pay öğesi uzatılır.
      pay.style.height = duzen.dar ? Math.max(0, kt + kart.offsetHeight - pay.offsetTop) + "px" : "0px";
    }
    // Uzun isim (EN/PT'de 4 satıra kadar saran): yazı en çok 2 satıra sığana dek küçülür; yine sığmazsa CSS 2 satırda keser
    // (tam ad aria-live metninde ve Anlamı sayfasının başlığında durur).
    var BOYLAR = [[26, 30], [22, 26], [19, 23], [17, 21]];
    function adSigdir(ad) {
      for (var i = 0; i < BOYLAR.length; i++) {
        ad.style.fontSize = BOYLAR[i][0] + "px"; ad.style.lineHeight = BOYLAR[i][1] + "px";
        if (ad.scrollHeight <= BOYLAR[i][1] * 2 + 1) return;
      }
    }
    function geo() {
      var W = halka.clientWidth || 390, s = Math.min(1, W / 390), H = duzen.H;
      var R = Math.min(150 * s, H / 2 - 14);
      return { W: W, cx: W / 2, cy: H / 2, R: R, r: R * 98 / 150 };
    }
    function ciz() {
      duzenle();
      var g = geo();
      halka.innerHTML = "";
      noktalar = [];
      var parca = document.createDocumentFragment();
      isimler.forEach(function (n, i) {
        var a = -Math.PI / 2 + (i * 2 * Math.PI) / isimler.length;
        var d = document.createElement("div");
        d.className = "v5-halka__nokta";
        d.style.left = (g.cx + g.R * Math.cos(a) - 3).toFixed(1) + "px";
        d.style.top = (g.cy + g.R * Math.sin(a) - 3).toFixed(1) + "px";
        d.style.width = d.style.height = "6px";
        d.style.background = "rgb(var(--v5-yazi-rgb) / " + (PARLAKLIK[n.pole] || 0.38) + ")";
        noktalar.push(d);
        parca.appendChild(d);
      });
      for (var k = 0; k < 33; k++) {
        var b = -Math.PI / 2 + (k * 2 * Math.PI) / 33, e = document.createElement("div");
        e.className = "v5-halka__nokta";
        e.setAttribute("aria-hidden", "true");
        e.style.left = (g.cx + g.r * Math.cos(b) - 2.5).toFixed(1) + "px";
        e.style.top = (g.cy + g.r * Math.sin(b) - 2.5).toFixed(1) + "px";
        e.style.width = e.style.height = "5px";
        e.style.background = "rgba(237,161,0," + (0.25 + (k % 5) * 0.075).toFixed(2) + ")";
        parca.appendChild(e);
      }
      var m = document.createElement("div");
      m.className = "v5-halka__merkez";
      m.setAttribute("lang", "ar");
      m.setAttribute("aria-hidden", "true");
      m.style.left = (g.cx - 50) + "px";
      m.style.top = (g.cy - 50) + "px";
      m.textContent = "الله";
      if (g.R < 150) m.style.fontSize = Math.max(26, Math.round(50 * g.R / 150)) + "px";   // küçülen halkada merkez yazısı iç halkaya taşmasın
      parca.appendChild(m);
      halka.appendChild(parca);
      isaretle();
    }
    // E3-04: halkanın 5 noktası isim değil sınıftır (esma.json'da kendi alt isimleri olan kategori düğümleri); kartta ve halkada böyle gösterilir.
    var GRUP = { "zati-grup": 1, "nisbi-grup": 1, "fiili-grup": 1, celal: 1, cemal: 1 };
    function kunye(n, i) {
      if (GRUP[n.id]) return t(M.kunyeGrup).replace("%i", i + 1);
      var ust = null;
      isimler.forEach(function (x) { if (x.id === n.parent && GRUP[x.id]) ust = x; });
      return ust ? t(M.kunyeGrupta).replace("%g", t(ust.name)) : t(M.kunyeIsim);
    }
    function isaretle() {
      noktalar.forEach(function (d, i) {
        var s = i === sec;
        d.style.transform = s ? "scale(2.1667)" : "";
        d.style.background = s ? "var(--v5-altin-zemin)" : GRUP[isimler[i].id] ? "transparent" : "rgb(var(--v5-yazi-rgb) / " + (PARLAKLIK[isimler[i].pole] || 0.38) + ")";
        d.style.boxShadow = s ? "0 0 0 3.2px rgba(237,161,0,.22)" : GRUP[isimler[i].id] ? "inset 0 0 0 1.5px rgb(var(--v5-yazi-rgb) / 0.7)" : "";
        d.style.zIndex = s ? "2" : "";
      });
      var n = isimler[sec];
      if (!n) return;
      var adEl = kart.querySelector(".v5-isim-kart__ad");
      var ilk = kart.hidden;
      kart.hidden = false;
      adEl.textContent = t(n.name);
      kart.querySelector(".v5-isim-kart__alt").textContent = kunye(n, sec);
      adSigdir(adEl);
      if (ilk) { ciz(); return; }
      kartYerlestir();
      halka.setAttribute("aria-valuenow", String(sec + 1));
      halka.setAttribute("aria-valuetext", t(n.name));
      halka.setAttribute("aria-label", t(M.halka).replace("%s", t(n.name)).replace("%i", sec + 1));
    }
    function sec2(i, dokunus) {
      i = ((i % isimler.length) + isimler.length) % isimler.length;
      if (i === sec) return;
      sec = i;
      if (dokunus) o.titret();
      isaretle();
    }
    // Halkada dokunma ve sürükleme: parmağın açısı en yakın noktayı seçer (tek noktaya isabet ettirmek gerekmez).
    function acidanSira(e) {
      var r = halka.getBoundingClientRect(), g = geo();
      var x = e.clientX - r.left - g.cx, y = e.clientY - r.top - g.cy;
      var uz = Math.hypot(x, y);
      if (uz < g.r * 0.55 || uz > g.R + 40) return -1;
      var a = Math.atan2(y, x) + Math.PI / 2;
      if (a < 0) a += 2 * Math.PI;
      return Math.round((a / (2 * Math.PI)) * isimler.length) % isimler.length;
    }
    var surukle = false, pid = null;
    halka.addEventListener("pointerdown", function (e) {
      var i = acidanSira(e);
      if (i < 0) return;
      surukle = true; pid = e.pointerId;
      o.gk(function () { halka.setPointerCapture(pid); });
      sec2(i, true);
    });
    halka.addEventListener("pointermove", function (e) { if (!surukle || e.pointerId !== pid) return; var i = acidanSira(e); if (i >= 0) sec2(i, true); });
    var bit = function () { surukle = false; };
    halka.addEventListener("pointerup", bit);
    halka.addEventListener("pointercancel", bit);
    halka.addEventListener("keydown", function (e) {
      var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, PageDown: 9, PageUp: -9 }[e.key];
      if (e.key === "Home") { e.preventDefault(); sec2(0, true); return; }
      if (e.key === "End") { e.preventDefault(); sec2(isimler.length - 1, true); return; }
      if (e.key === "Enter") { e.preventDefault(); anlamAc(); return; }
      if (!d) return;
      e.preventDefault();
      sec2(sec + d, true);
    });
    kart.addEventListener("click", function (e) {
      var b = e.target.closest("[data-a]");
      if (!b) return;
      o.titret();
      if (b.dataset.a === "anlam") anlamAc(); else yerlerAc();
    });
    function anlamAc() {
      var n = isimler[sec];
      if (!n) return;
      var kutup = M.kutup[n.pole];
      var html = '<p style="color:var(--v5-yazi)">' + em(t(n.short)) + "</p>" + (kutup ? '<p class="v5-kucuk-not" style="font-size:.8125rem;color:var(--v5-ikincil)">' + esc(t(M.kutupAd)) + ": " + esc(t(kutup)) + "</p>" : "")
        + "<p>" + em(t(n.summary)) + "</p>";
      var ins = n.insights || [];
      if (ins.length) html += "<h3>" + esc(t(M.okumalar)) + "</h3>" + ins.map(function (x) {
        // E3-03: veride alan adı `volume` (sayı ya da "izutsu-anahtar"); eski kod olmayan `label`ı okuyup boş satır bırakıyordu.
        var v = x.volume, et = x.label ? t(x.label) : v === "izutsu-anahtar" ? t(M.hacimIzutsu) : (typeof v === "number" || /^\d+$/.test(String(v))) ? t(M.hacimFut).replace("%n", v) : "";
        return "<p>" + (et ? "<strong style=\"color:var(--v5-yazi)\">" + esc(et) + "</strong><br>" : "") + em(t(x.text)) + "</p>";
      }).join("");
      bagHtml(n).then(function (bag) { o.sayfaAc(t(n.name), html + bag + haritaDugme(n), baglaHarita(n)); });
    }
    function yerlerAc() {
      var n = isimler[sec];
      if (!n) return;
      var k = n.sources || [];
      var I = window.DostI18n, not = I && I.getLang && I.getLang() !== "tr" ? t(M.kaynakTr) : "";
      var html = k.length ? (not ? '<p class="v5-kucuk-not" style="font-size:.8125rem;color:var(--v5-ikincil)">' + esc(not) + "</p>" : "") + '<div class="v5-grup" style="margin-top:8px">' + k.map(function (s) { return '<div class="v5-grup__oge"' + (typeof s === "string" ? ' lang="tr"' : "") + ' style="font-size:.9375rem;line-height:1.3125rem;color:var(--v5-govde)">' + esc(typeof s === "string" ? s : t(s)) + "</div>"; }).join("") + "</div>"
        : '<p>' + esc(t(M.kaynakYok)) + "</p>";
      bagHtml(n).then(function (bag) { o.sayfaAc(t(M.yerler) + " · " + t(n.name), html + bag + haritaDugme(n), baglaHarita(n)); });
    }
    function bagHtml(n) {
      return o.json("data/ibn-arabi/kavram-hayati.json").then(function (d) {
        var k = (d.kavramlar || []).filter(function (x) { return x.view === "esma" && x.id === n.id; })[0];
        if (!k) return "";
        var I = window.DostI18n, l = I && I.getLang ? I.getLang() : "tr", on = l === "en" ? "/en" : l === "pt" ? "/pt" : "";
        var b = (document.querySelector("base") || {}).getAttribute ? (document.querySelector("base").getAttribute("href") || "/") : "/";
        b = b.replace(/\/$/, "");
        var sat = [];
        function ekle(et, r) { if (r && r.route) sat.push('<a class="v5-satir" href="' + b + on + r.route + '"><span>' + esc(t(et)) + ": " + esc(t(r.title)) + '</span><span class="v5-satir__ok">' + o.svg("sag", 18, 2.2) + "</span></a>"); }
        var f = k.futuhat || {}, u = k.fusus || {};
        ekle(M.bagIlk, f.ilk); ekle(M.bagYogun, f.enYogun); ekle(M.bagSon, f.son); ekle(M.bagFusus, u.ilk);
        sat.push('<a class="v5-satir" href="' + b + on + "/kavram/esma/" + encodeURIComponent(n.id) + '/"><span>' + esc(t(M.bagHayat)) + '</span><span class="v5-satir__ok">' + o.svg("sag", 18, 2.2) + "</span></a>");
        return "<h3>" + esc(t(M.bagBaslik)) + '</h3><div class="v5-grup">' + sat.join("") + '</div><p class="v5-kucuk-not" style="font-size:.8125rem;color:var(--v5-ikincil)">' + esc(t(M.bagTarama)) + "</p>";
      }).catch(function () { return ""; });
    }
    function haritaDugme() {
      return '<button type="button" class="v5-satir" data-harita style="margin:16px 0 12px;border-radius:20px;background:var(--v5-kart);border:1px solid var(--v5-kart-cizgi)"><span>' + esc(t(M.haritada)) + '</span><span class="v5-satir__ok">' + o.svg("sag", 18, 2.2) + "</span></button>";
    }
    function baglaHarita(n) {
      return function (g) { g.onclick = function (e) { if (e.target.closest("[data-harita]")) { o.sayfaKapat(true, function () { o.git("esma", n.id); }); } }; };
    }

    o.json("data/ibn-arabi/esma.json").then(function (d) {
      isimler = (d.nodes || []).filter(function (n) { return n.id !== "zat" && n.id !== "allah"; });
      var r = -1;
      isimler.forEach(function (n, i) { if (n.id === "rahman") r = i; });
      sec = r >= 0 ? r : 0;
      ciz();
    }).catch(function () {
      halka.innerHTML = '<p class="v5-bos" style="padding:0 16px">' + esc(t(M.yuklenemedi)) + "</p>";
    });
    var rz = null;
    window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { if (isimler.length && !ekran.hidden) ciz(); }, 120); });
    window.addEventListener("dost-v5-alt", function () { clearTimeout(rz); rz = setTimeout(function () { if (isimler.length && !ekran.hidden) ciz(); }, 60); });
  }

  window.DostV5Esma = { kur: kur };
})();
