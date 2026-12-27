/* Telefon okuma kabuğu: tek yüzer buton + açılan yüzey. Masaüstü betiklerinden bağımsızdır (mobil-taslak/ortak.js'in üretim sürümü).
 * Dil URL'dir (/en/, /pt/); tema "dost-theme", dil "dost-lang" anahtarlarını siteyle ortak kullanır. */
(function () {
  "use strict";
  var H = document.documentElement, S = H.getAttribute("data-rel") || "", ADR = {};
  try { ADR = JSON.parse(H.getAttribute("data-adresler") || "{}"); } catch (e) { ADR = {}; }
  var UI = {
    tr: { menu: "Menü", kapat: "Kapat", geri: "‹ Geri", ara: "Ara", icin: "İçindekiler", kald: "Kaldığım yer", dil: "Dil", gor: "Görünüm ve daha fazlası",
      ph: "Kısım, fass ya da hadis adı yazın…", yazi: "Yazı boyu", tema: "Açık / koyu", acik: "Açık", koyu: "Koyu", paylas: "Paylaş", genis: "Geniş ekran sürümü",
      yok: "Henüz kaydedilmiş bir yer yok. Okurken yeriniz kendiliğinden saklanır.", devam: "Okumaya devam et", sonuc: "Sonuç yok", kopya: "Bağlantı kopyalandı",
      olcum: "Ziyaret ölçümü", olcumAcik: "Açık (kapatmak için dokunun)", olcumKapali: "Kapalı (açmak için dokunun)", olcumNot: "Sayfa görüntülenmeleri anonim olarak ölçülür; reklam amaçlı kullanılmaz.",
      gizlilik: "Gizlilik", iletisim: "İletişim ve hata bildir", icinYok: "Bu sayfada bölüm başlığı yok." },
    en: { menu: "Menu", kapat: "Close", geri: "‹ Back", ara: "Search", icin: "Contents", kald: "Where I left off", dil: "Language", gor: "Appearance and more",
      ph: "Type a part, bezel or hadith title…", yazi: "Text size", tema: "Light / dark", acik: "Light", koyu: "Dark", paylas: "Share", genis: "Wide-screen version",
      yok: "No saved place yet. Your place is kept automatically as you read.", devam: "Continue reading", sonuc: "No results", kopya: "Link copied",
      olcum: "Visit measurement", olcumAcik: "On (tap to turn off)", olcumKapali: "Off (tap to turn on)", olcumNot: "Page views are measured anonymously; never used for advertising.",
      gizlilik: "Privacy", iletisim: "Contact and report an error", icinYok: "This page has no section headings." },
    pt: { menu: "Menu", kapat: "Fechar", geri: "‹ Voltar", ara: "Buscar", icin: "Índice", kald: "Onde parei", dil: "Idioma", gor: "Aparência e mais",
      ph: "Digite o título de uma parte, engaste ou hadith…", yazi: "Tamanho do texto", tema: "Claro / escuro", acik: "Claro", koyu: "Escuro", paylas: "Compartilhar", genis: "Versão para tela grande",
      yok: "Nenhum lugar salvo ainda. Seu lugar é guardado automaticamente enquanto você lê.", devam: "Continuar a leitura", sonuc: "Sem resultados", kopya: "Link copiado",
      olcum: "Medição de visitas", olcumAcik: "Ligada (toque para desligar)", olcumKapali: "Desligada (toque para ligar)", olcumNot: "As visualizações de página são medidas de forma anônima; nunca usadas para publicidade.",
      gizlilik: "Privacidade", iletisim: "Contato e relatar erro", icinYok: "Esta página não tem títulos de seção." }
  };
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function dil() { return H.lang === "en" ? "en" : H.lang === "pt" ? "pt" : "tr"; }
  function ui(k) { return UI[dil()][k]; }
  function tema(t) { H.setAttribute("data-tema", t === "dark" ? "koyu" : "acik"); }
  function setTema(t) { ls("dost-theme", t); tema(t); }
  function yazi(px) { px = Math.max(18, Math.min(26, px)); H.style.setProperty("--fs", px + "px"); ls("dost-m-yazi", String(px)); }
  var kt = ls("dost-theme");
  tema(kt === "dark" || kt === "light" ? kt : (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"));
  yazi(parseInt(ls("dost-m-yazi") || "18", 10));
  var fab = document.createElement("button"); fab.className = "fab"; fab.type = "button"; fab.textContent = "Dost"; fab.setAttribute("aria-haspopup", "dialog");
  var sh = document.createElement("div"); sh.className = "sheet"; sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true");
  sh.innerHTML = '<div class="sheet__scrim"></div><div class="sheet__panel"></div>';
  document.body.appendChild(sh); document.body.appendChild(fab);
  var panel = sh.querySelector(".sheet__panel");
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }
  function satir(txt, alt, fn, href) {
    var b = el(href ? "a" : "button", "satir"); if (href) b.href = href; else b.type = "button";
    b.appendChild(el("span", "ad", txt)); if (alt) b.appendChild(el("span", "alt2", alt)); if (fn) b.addEventListener("click", fn); return b;
  }
  function view(id, build) {
    var v = panel.querySelector('[data-view="' + id + '"]');
    if (!v) { v = el("div", "sheet__view"); v.setAttribute("data-view", id); panel.appendChild(v); }
    v.innerHTML = ""; build(v); return v;
  }
  function goster(id) {
    [].forEach.call(panel.children, function (v) { v.classList.toggle("on", v.getAttribute("data-view") === id); });
    panel.scrollTop = 0; var i = panel.querySelector(".on input"); if (i) i.focus();
  }
  function geri(v) { var g = el("button", "geri", ui("geri")); g.type = "button"; g.addEventListener("click", function () { goster("ana"); }); v.appendChild(g); }
  var dizin = null;
  function dizinYukle(cb) {
    if (dizin) return cb(dizin);
    var out = [], bekle = 3, k = { tr: "tr", en: "en", pt: "pt" };
    function bit() { if (--bekle === 0) { dizin = out; cb(dizin); } }
    function al(url, fn) { fetch(url).then(function (r) { return r.json(); }).then(fn).catch(function () {}).then(bit); }
    al("data/ibn-arabi/futuhat-atlas-index.json", function (d) { d.parts.forEach(function (p) { out.push(["futuhat/" + p.id + "/", p.title]); }); });
    al("data/ibn-arabi/fusus-atlas-index.json", function (d) { (d.fasses || []).forEach(function (p) { out.push(["fusus/" + p.id + "/", p.title]); }); });
    al("data/ibn-arabi/miskat-atlas.json", function (d) { (d.hadisler || []).forEach(function (p) { out.push(["miskat/" + p.id + "/", p.title]); }); });
  }
  var ONEK = { tr: "", en: "en/", pt: "pt/" };
  function kayit() { try { return JSON.parse(ls("dost-m-kald") || "null"); } catch (e) { return null; } }
  function yenile() {
    fab.setAttribute("aria-label", sh.classList.contains("acik") ? ui("kapat") : ui("menu"));
    view("ana", function (v) {
      v.appendChild(satir(ui("ara"), "", function () { goster("ara"); }));
      v.appendChild(satir(ui("icin"), "", function () { goster("icin"); }));
      v.appendChild(satir(ui("kald"), "", function () { goster("kald"); }));
      v.appendChild(satir(ui("dil"), { tr: "Türkçe", en: "English", pt: "Português" }[dil()], function () { goster("dil"); }));
      v.appendChild(satir(ui("gor"), "", function () { goster("gor"); }));
    });
    view("ara", function (v) {
      geri(v); var i = el("input"); i.type = "search"; i.placeholder = ui("ph"); i.setAttribute("aria-label", ui("ara")); var out = el("div");
      i.addEventListener("input", function () {
        var s = i.value.trim().toLocaleLowerCase(dil()); out.innerHTML = ""; if (s.length < 2) return;
        dizinYukle(function (d) {
          var n = 0;
          d.forEach(function (p) { var t = p[1][dil()] || p[1].tr; if (n < 10 && t.toLocaleLowerCase(dil()).indexOf(s) > -1) { n++; out.appendChild(satir(t, "", null, ONEK[dil()] + p[0])); } });
          if (!n) out.appendChild(el("p", "not", ui("sonuc")));
        });
      });
      v.appendChild(i); v.appendChild(out);
    });
    view("icin", function (v) {
      geri(v); var hs = document.querySelectorAll("article h2"); if (!hs.length) v.appendChild(el("p", "not", ui("icinYok")));
      [].forEach.call(hs, function (h) { v.appendChild(satir(h.textContent, "", function () { kapat(); setTimeout(function () { h.scrollIntoView(); }, 60); })); });
    });
    view("kald", function (v) {
      geri(v); var k = kayit();
      if (k && k.y > 60) v.appendChild(satir(ui("devam"), k.baslik, null, k.yol + "?y0=" + k.y)); else v.appendChild(el("p", "not", ui("yok")));
    });
    view("dil", function (v) {
      geri(v);
      [["tr", "Türkçe"], ["en", "English"], ["pt", "Português"]].forEach(function (x) {
        var b = satir(x[1], "", function () { ls("dost-lang", x[0]); }, ADR[x[0]]); if (dil() === x[0]) b.setAttribute("aria-current", "true"); v.appendChild(b);
      });
    });
    view("gor", function (v) {
      geri(v); v.appendChild(el("p", "not", ui("yazi"))); var r = el("div", "ikili");
      [["A−", -2], ["A+", 2]].forEach(function (x) { var b = el("button", "", x[0]); b.type = "button"; b.setAttribute("aria-label", ui("yazi") + " " + x[0]); b.addEventListener("click", function () { yazi(parseInt(getComputedStyle(H).getPropertyValue("--fs"), 10) + x[1]); cur.textContent = parseInt(getComputedStyle(H).getPropertyValue("--fs"), 10) + " px"; }); r.appendChild(b); });
      var cur = el("span", "not", parseInt(getComputedStyle(H).getPropertyValue("--fs"), 10) + " px"); cur.style.alignSelf = "center"; r.appendChild(cur); v.appendChild(r);
      v.appendChild(el("p", "not", ui("tema"))); var t = el("div", "ikili");
      [["light", ui("acik")], ["dark", ui("koyu")]].forEach(function (x) {
        var b = el("button", "", x[1]); b.type = "button"; b.setAttribute("aria-pressed", (H.getAttribute("data-tema") === "koyu") === (x[0] === "dark")); b.addEventListener("click", function () { setTema(x[0]); yenile(); goster("gor"); }); t.appendChild(b);
      }); v.appendChild(t);
      var acik = ls("dost-analytics-consent") !== "denied";
      v.appendChild(satir(ui("olcum"), acik ? ui("olcumAcik") : ui("olcumKapali"), function () {
        var o = window.__dostOlcum, a2 = ls("dost-analytics-consent") !== "denied";
        if (o) (a2 ? o.kapat : o.ac)(); else ls("dost-analytics-consent", a2 ? "denied" : "granted");
        yenile(); goster("gor");
      }));
      v.appendChild(el("p", "not", ui("olcumNot")));
      v.appendChild(satir(ui("paylas"), "", function () {
        var u = location.href; if (navigator.share) navigator.share({ title: document.title, url: u }).catch(function () {});
        else if (navigator.clipboard) navigator.clipboard.writeText(u).catch(function () {});
      }));
      v.appendChild(satir(ui("genis"), "", function () { try { sessionStorage.setItem("dost-genis", "1"); } catch (e) {} location.reload(); }));
      v.appendChild(satir(ui("gizlilik"), "", null, ONEK[dil()] + "gizlilik/"));
      v.appendChild(satir(ui("iletisim"), "", null, ONEK[dil()] + "iletisim/?hata=1"));
    });
    if (!panel.querySelector(".on")) goster("ana");
  }
  function ac(v) { sh.classList.add("acik"); H.classList.add("kilit"); fab.textContent = "×"; fab.classList.remove("sol"); fab.setAttribute("aria-label", ui("kapat")); goster(v || "ana"); try { history.pushState({ m: 1 }, ""); } catch (e) {} }
  function kapat(pop) { if (!sh.classList.contains("acik")) return; sh.classList.remove("acik"); H.classList.remove("kilit"); fab.textContent = "Dost"; fab.setAttribute("aria-label", ui("menu")); if (!pop && history.state && history.state.m) history.back(); }
  fab.addEventListener("click", function () { sh.classList.contains("acik") ? kapat() : ac(); });
  sh.querySelector(".sheet__scrim").addEventListener("click", function () { kapat(); });
  addEventListener("popstate", function () { kapat(true); });
  addEventListener("keydown", function (e) { if (e.key === "Escape") kapat(); });
  var ly = scrollY, tm;
  addEventListener("scroll", function () {
    var y = scrollY; if (sh.classList.contains("acik")) return;
    if (y > ly + 6 && y > 80) fab.classList.add("sol"); else if (y < ly - 6) fab.classList.remove("sol"); ly = y;
    clearTimeout(tm); tm = setTimeout(function () { ls("dost-m-kald", JSON.stringify({ yol: ADR[dil()] || S, baslik: document.title, y: Math.round(scrollY) })); }, 400);
  }, { passive: true });
  addEventListener("touchstart", function () { fab.classList.remove("sol"); }, { passive: true });
  var y0 = parseInt((location.search.match(/[?&]y0=(\d+)/) || [])[1] || "0", 10); if (y0) addEventListener("load", function () { scrollTo(0, y0); });
  yenile();
})();
