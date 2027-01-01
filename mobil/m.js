/* Telefon okuma kabuğu: tek yüzer buton + açılan yüzey. Masaüstü betiklerinden bağımsızdır (mobil-taslak/ortak.js'in üretim sürümü).
 * Dil URL'dir (/en/, /pt/); tema "dost-theme", dil "dost-lang" anahtarlarını siteyle ortak kullanır. */
(function () {
  "use strict";
  var H = document.documentElement, S = H.getAttribute("data-rel") || "", ADR = {};
  try { ADR = JSON.parse(H.getAttribute("data-adresler") || "{}"); } catch (e) { ADR = {}; }
  var UI = {
    tr: { menu: "Menü", kapat: "Kapat", geri: "‹ Geri", ara: "Ara", icin: "İçindekiler", kald: "Kaldığım yer", dil: "Dil", gor: "Görünüm ve daha fazlası",
      ph: "Kısım, fass ya da hadis adı yaz…", yazi: "Yazı boyu", tema: "Açık / koyu", acik: "Açık tema", koyu: "Koyu tema", paylas: "Paylaş", genis: "Geniş ekran sürümü",
      yok: "Henüz kaydedilmiş bir yer yok. Okurken yerin kendiliğinden saklanır.", devam: "Okumaya devam et", sonuc: "Sonuç yok", kopya: "Bağlantı kopyalandı",
      olcum: "Ziyaret ölçümü", olcumAcik: "Açık (kapatmak için dokun)", olcumKapali: "Kapalı (açmak için dokun)", olcumNot: "Sayfa görüntülenmeleri anonim olarak ölçülür; reklam amaçlı kullanılmaz.",
      gizlilik: "Gizlilik", iletisim: "İletişim ve hata bildir", icinYok: "Bu sayfada bölüm başlığı yok." },
    en: { menu: "Menu", kapat: "Close", geri: "‹ Back", ara: "Search", icin: "Contents", kald: "Where I left off", dil: "Language", gor: "Appearance and more",
      ph: "Type a part, bezel or hadith title…", yazi: "Text size", tema: "Light / dark", acik: "Light theme", koyu: "Dark theme", paylas: "Share", genis: "Wide-screen version",
      yok: "No saved place yet. Your place is kept automatically as you read.", devam: "Continue reading", sonuc: "No results", kopya: "Link copied",
      olcum: "Visit measurement", olcumAcik: "On (tap to turn off)", olcumKapali: "Off (tap to turn on)", olcumNot: "Page views are measured anonymously; never used for advertising.",
      gizlilik: "Privacy", iletisim: "Contact and report an error", icinYok: "This page has no section headings." },
    pt: { menu: "Menu", kapat: "Fechar", geri: "‹ Voltar", ara: "Buscar", icin: "Sumário", kald: "Onde parei", dil: "Idioma", gor: "Aparência e mais",
      ph: "Digite o título de uma parte, engaste ou hadith…", yazi: "Tamanho do texto", tema: "Claro / escuro", acik: "Tema claro", koyu: "Tema escuro", paylas: "Compartilhar", genis: "Versão para tela grande",
      yok: "Nenhum lugar salvo ainda. Seu lugar é guardado automaticamente enquanto você lê.", devam: "Continuar a leitura", sonuc: "Sem resultados", kopya: "Link copiado",
      olcum: "Medição de visitas", olcumAcik: "Ligada (toque para desligar)", olcumKapali: "Desligada (toque para ligar)", olcumNot: "As visualizações de página são medidas de forma anônima; nunca usadas para publicidade.",
      gizlilik: "Privacidade", iletisim: "Contato e relatar erro", icinYok: "Esta página não tem títulos de seção." }
  };
  // Düğmenin görünen yazısı "Dost": erişilebilir ad bu sözcüğü içermeli (WCAG 2.5.3).
  var FABAD = { tr: ["Dost — menü", "Dost — kapat"], en: ["Dost — menu", "Dost — close"], pt: ["Dost — menu", "Dost — fechar"] };
  function fabAd(a) { return FABAD[dil()][a ? 1 : 0]; }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function dil() { var l = String(H.lang || "").slice(0, 2).toLowerCase(); return l === "en" ? "en" : l === "pt" ? "pt" : "tr"; }   // masaüstü kabuğundaki <html lang="pt-BR"> korunur
  var KIS = { fusus: { tr: "Tüm fasslar", en: "All bezels", pt: "Todos os engastes" }, miskat: { tr: "Tüm hadisler", en: "All hadith", pt: "Todos os hadith" } };   // kitaba göre birim: Füsûs'ta fass, Mişkât'ta hadis
  function ui(k) { var kk = k === "kis" && KIS[kitapYolu()]; if (kk) return kk[dil()]; var d = UI[dil()]; return d[k] !== undefined ? d[k] : UI2[dil()][k]; }
  function sonAd() { return dil() === "pt" && /^(fusus|miskat)$/.test(kitapYolu() || "") ? "Próximo" : ui("son"); }   // Engaste ve Hadith eril
  var UI2 = {
    tr: { aramaHata: "Başlık dizinini şu an okuyamadık (bağlantı yok olabilir). Bu, sonuç olmadığı anlamına gelmiyor; bağlantı gelince kendiliğinden yeniden deneriz; istersen şimdi de deneyebilirsin.", ay: "Ayet",  ana: "Ana sayfa", bol: "Bölümler", onc: "Önceki", son: "Sonraki", basa: "Başa dön", ac: "Tümünü aç", kp: "Tümünü kapat", ph2: "Bu sayfada ara…", gec: "Geç", dh: "daha fazla", kaldBas: "Son okuduklarım", bura: "şu an buradasın", zsn: "şu an", bug: "bugün", dun: "dün", gunO: "%d gün önce", gh: "geçen hafta", hfO: "%d hafta önce", devEt: "Kaldığın yerden devam et", cdAd: "Çevrimdışı okuma", cdNot: "İndirdiğin bölümler bağlantı olmadan açılır. Paketler yalnız şu anki dilde (%s) iner ve yalnız bu cihazda saklanır; hiçbir yere gönderilmez. Her paketin yanındaki boyut cihazda kaplayacağı yerdir; ağdan inen miktar sıkıştırma sayesinde bunun yaklaşık üçte biri kadardır. İlk indirmede ortak kabuk dosyaları da iner (cihazda ≈ 1,7 MB). Tarayıcı yer açmak için bu kayıtları silebilir; öyle olursa paket yeniden “İndirilmedi” görünür ve bir kez daha indirmen gerekir.", cdBag: "Bağlantı var", cdBagYok: "Bağlantı yok", cdSayfaVar: "Bu sayfa bu cihazda kayıtlı", cdSayfaYok: "Bu sayfa bu cihazda kayıtlı değil", cdListeYok: "Paket listesi okunamadı (bağlantı yok olabilir).", cdDesteksiz: "Bu tarayıcı çevrimdışı kaydı desteklemiyor.", cdYok: "İndirilmedi", cdVar: "İndirildi", cdHazir: "Hazır", cdEski: "Güncelleme var", cdIniyor: "İniyor", cdSayfa: "sayfa", ind: "İndir", dur: "Durdur", kal: "Kaldır", gnc: "Güncelle", cdHataYer: "Cihazda yeterli yer yok.", cdHataAg: "İndirme yarım kaldı (bağlantı). Tekrar dokun, kaldığı yerden sürer.", cdHataBasla: "İndirme başlayamadı (bağlantı yok ya da çok zayıf). Bağlantı gelince tekrar dokun.", tekrar: "Yeniden dene", cdYarim: "Yarım kaldı", cdSurd: "Sürdür", cdSira: "Bir paket iniyor; bittiğinde ya da Durdur düğmesine dokunduğunda öbürünü indirebilirsin.", cdPbol: "Bölümler (Esmâ, Terimler, Sırlar, Sorular, Hâller, Menziller, Ontoloji, Hadis konuları, Hocalar…)", cdPfus: "Füsûsü'l-Hikem", cdPmis: "Mişkâtü'l-Envâr", cdPkur: "Kur'ân-ı Kerîm", cdPfut: "Fütûhât-ı Mekkiyye", kis: "Tüm kısımlar", araniyor: "Aranıyor…", nSonuc: "%d sonuç", ilk30: "%d sonuç · ilk 30", kokNot: "Kök olarak da aradık: %s", sahneYok: "Bu sahne telefon görünümünde yok; geniş ekran sürümünde açılıyor.", yaz: "Yaz", arKap: "Yalnız başlıklarda arar (metin içinde aramaz). Aranan yerler: ", sonuc2: "Sonuç yok. Burada yalnız başlıklarda arıyoruz, metin içinde aramıyoruz; başka bir yazılışı ya da Bölümler'i deneyebilirsin.", cokNot: "Yazdığın sözcükleri ayrı ayrı da eşleştirdik.", yakin: "Yazılışı yakın sözcükler:", arapca: "Başlıklar Latin harfleriyle yazıldığı için Arapça harflerle arayamıyoruz; Latin yazılışını dene (örn. Rahmân).", dk: "≈ %d dk" },
    en: { aramaHata: "We couldn't read the title index just now (you may be offline). That doesn't mean there are no results; we'll try again on our own when the connection returns, or you can try now.", ay: "Verses", ana: "Home", bol: "Sections", onc: "Previous", son: "Next", basa: "Back to top", ac: "Expand all", kp: "Collapse all", ph2: "Search this page…", gec: "Skip", dh: "more", kaldBas: "Recently read", bura: "you are here", zsn: "now", bug: "today", dun: "yesterday", gunO: "%d days ago", gh: "last week", hfO: "%d weeks ago", devEt: "Continue where you left off", cdAd: "Offline reading", cdNot: "Sections you download open without a connection. Packs download in the current language only (%s) and stay on this device; nothing is sent anywhere. The size next to each pack is the space it takes on the device; what comes over the network is roughly a third of that, thanks to compression. The first download also fetches the shared shell files (≈ 1.7 MB on the device). Your browser may delete these saved files to free up space; if it does, the pack shows as “Not downloaded” again and you would need to download it once more.", cdBag: "Online", cdBagYok: "Offline", cdSayfaVar: "This page is saved on this device", cdSayfaYok: "This page is not saved on this device", cdListeYok: "Could not read the pack list (you may be offline).", cdDesteksiz: "This browser does not support offline saving.", cdYok: "Not downloaded", cdVar: "Downloaded", cdHazir: "Ready", cdEski: "Update available", cdIniyor: "Downloading", cdSayfa: "pages", ind: "Download", dur: "Stop", kal: "Remove", gnc: "Update", cdHataYer: "Not enough space on this device.", cdHataAg: "The download stopped midway (connection). Tap again to resume.", cdHataBasla: "The download couldn't start (no connection, or a very weak one). Tap again once you're connected.", tekrar: "Try again", cdYarim: "Paused", cdSurd: "Resume", cdSira: "One package is downloading; once it finishes or you tap Stop, you can start another.", cdPbol: "Sections (Names, Terms, Mysteries, Questions, States, Mansions, Ontology, Hadith topics, Teachers…)", cdPfus: "Fusus al-Hikam", cdPmis: "Mishkat al-Anwar", cdPkur: "The Qur'an", cdPfut: "al-Futuhat al-Makkiyya", kis: "All parts", araniyor: "Searching…", nSonuc: "%d results", ilk30: "%d results · first 30", kokNot: "Also searched as stem: %s", sahneYok: "This scene is not in the phone view; it opens in the wide-screen version.", yaz: "Write", arKap: "Searches titles only, not the text. Searched places: ", sonuc2: "No results. We search titles only, not the text; you could try another spelling or the Sections list.", cokNot: "We also matched the words you typed one by one.", yakin: "Spelled close to what you typed:", arapca: "Titles are written in Latin letters, so we can't search in Arabic script; try the Latin spelling (e.g. Rahman).", dk: "≈ %d min" },
    pt: { aramaHata: "Não conseguimos ler o índice de títulos agora (talvez sem conexão). Isso não significa que não há resultados; tentaremos de novo sozinhos quando a conexão voltar, ou você pode tentar agora.", ay: "Versículos", ana: "Página inicial", bol: "Seções", onc: "Anterior", son: "Próxima", basa: "Voltar ao topo", ac: "Abrir todos", kp: "Fechar todos", ph2: "Buscar nesta página…", gec: "Pular", dh: "mais", kaldBas: "Lidos recentemente", bura: "você está aqui", zsn: "agora", bug: "hoje", dun: "ontem", gunO: "há %d dias", gh: "semana passada", hfO: "há %d semanas", devEt: "Continue de onde parou", cdAd: "Leitura offline", cdNot: "As seções que você baixar abrem sem conexão. Os pacotes baixam só no idioma atual (%s) e ficam apenas neste dispositivo; nada é enviado a lugar nenhum. O tamanho ao lado de cada pacote é o espaço que ele ocupa no dispositivo; o que trafega pela rede é cerca de um terço disso, graças à compressão. O primeiro download também traz os arquivos comuns da interface (≈ 1,7 MB no dispositivo). O navegador pode apagar esses arquivos para liberar espaço; se isso acontecer, o pacote volta a aparecer como “Não baixado” e será preciso baixá-lo de novo.", cdBag: "Online", cdBagYok: "Offline", cdSayfaVar: "Esta página está salva neste dispositivo", cdSayfaYok: "Esta página não está salva neste dispositivo", cdListeYok: "Não foi possível ler a lista de pacotes (talvez sem conexão).", cdDesteksiz: "Este navegador não suporta salvamento offline.", cdYok: "Não baixado", cdVar: "Baixado", cdHazir: "Pronto", cdEski: "Atualização disponível", cdIniyor: "Baixando", cdSayfa: "páginas", ind: "Baixar", dur: "Parar", kal: "Remover", gnc: "Atualizar", cdHataYer: "Sem espaço suficiente no dispositivo.", cdHataAg: "O download parou no meio (conexão). Toque de novo para continuar.", cdHataBasla: "O download não conseguiu começar (sem conexão ou conexão muito fraca). Toque de novo quando estiver conectado.", tekrar: "Tentar de novo", cdYarim: "Interrompido", cdSurd: "Retomar", cdSira: "Um pacote está sendo baixado; quando terminar ou você tocar em Parar, poderá baixar outro.", cdPbol: "Seções (Nomes, Termos, Mistérios, Perguntas, Estados, Mansões, Ontologia, temas de hadith, Mestres…)", cdPfus: "Fusus al-Hikam", cdPmis: "Mishkat al-Anwar", cdPkur: "O Alcorão", cdPfut: "al-Futuhat al-Makkiyya", kis: "Todas as partes", araniyor: "Buscando…", nSonuc: "%d resultados", ilk30: "%d resultados · 30 primeiros", kokNot: "Também buscado como radical: %s", sahneYok: "Esta cena não está na visualização do celular; ela abre na versão para tela grande.", yaz: "Escrever", arKap: "Busca apenas nos títulos, não no texto. Locais buscados: ", sonuc2: "Sem resultados. Buscamos apenas nos títulos, não no texto; você pode tentar outra grafia ou a lista de Seções.", cokNot: "Também combinamos, uma a uma, as palavras que você digitou.", yakin: "Grafia próxima do que você digitou:", arapca: "Os títulos estão em letras latinas, por isso não buscamos em escrita árabe; tente a grafia latina (ex.: Rahman).", dk: "≈ %d min" }
  };
  function tema(t) {
    H.setAttribute("data-tema", t === "dark" ? "koyu" : "acik");
    var m = document.querySelector('meta[name="theme-color"]'); if (!m) { m = document.createElement("meta"); m.name = "theme-color"; document.head.appendChild(m); }
    m.content = t === "dark" ? "#0a0907" : "#f1e8d4";   // tarayıcı çubuğu sayfanın zeminiyle aynı
  }
  function sisTema() { return matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"; }
  function tmOto() { var k = ls("dost-theme"); return k !== "dark" && k !== "light"; }
  function setTema(t) { if (t === "auto") { try { localStorage.removeItem("dost-theme"); } catch (e) {} tema(sisTema()); } else { ls("dost-theme", t); tema(t); } }
  try { matchMedia("(prefers-color-scheme:dark)").addEventListener("change", function () { if (tmOto()) { tema(sisTema()); try { yenile(); } catch (e) {} } }); } catch (e) {}
  var TM = { tr: { tema: "Tema", acik: "Açık", koyu: "Koyu", oto: "Otomatik", not: "Otomatik, cihazının açık/koyu ayarını izler.", ornek: "O'ndan geldik, O'na gidiyoruz." }, en: { tema: "Theme", acik: "Light", koyu: "Dark", oto: "Auto", not: "Auto follows your device's light/dark setting.", ornek: "From Him we came, to Him we go." }, pt: { tema: "Tema", acik: "Claro", koyu: "Escuro", oto: "Automático", not: "Automático segue o modo claro/escuro do dispositivo.", ornek: "D'Ele viemos, a Ele vamos." } };
  // okuma yeri: yazı boyu değişince ekranın üstündeki öğe aynı yerde kalır
  var yerK = null;
  function yerDuzelt() { var k = yerK; yerK = null; if (!k) return; var f = function () { var d = k.e.getBoundingClientRect().top - k.t; if (Math.abs(d) > 1) window.scrollBy(0, d); }; setTimeout(f, 0); setTimeout(f, 150); setTimeout(f, 450); }
  function yerTut() {
    var es = document.querySelectorAll("article :is(h1,h2,h3,p:not(.cum),p.cum>span,li,blockquote)"), e = null, i;
    for (i = 0; i < es.length; i++) { if (es[i].getBoundingClientRect().bottom > 70) { e = es[i]; break; } }
    if (!e) return null; var t0 = e.getBoundingClientRect().top; if (!yerK) yerK = { e: e, t: t0 };
    return function () { var d = e.getBoundingClientRect().top - t0; if (d) window.scrollBy(0, d); };
  }
  function yazi(px) { px = Math.max(18, Math.min(26, px)); H.style.setProperty("--fs", px + "px"); ls("dost-m-yazi", String(px));
    H.style.setProperty("--lh", (1.62 - (px - 18) * 0.0125).toFixed(3));   // yazı büyüdükçe satır aralığı biraz daralır
    H.classList.toggle("m-yz-buyuk", px >= 22); }
  var kt = ls("dost-theme");
  tema(kt === "dark" || kt === "light" ? kt : (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"));
  yazi(parseInt(ls("dost-m-yazi") || "18", 10));
  var fab = document.createElement("button"); fab.className = "fab"; fab.type = "button"; fab.textContent = "Dost"; fab.setAttribute("aria-haspopup", "dialog");
  var sh = document.createElement("div"); sh.className = "sheet"; sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true");
  sh.innerHTML = '<div class="sheet__scrim"></div><div class="sheet__panel"></div>';
  document.body.appendChild(sh); document.body.appendChild(fab);
  var panel = sh.querySelector(".sheet__panel");
  sh.setAttribute("aria-label", ui("menu"));
  var mt = document.createElement("div"); mt.className = "mtop"; var mtb = document.createElement("b"); mtb.textContent = ui("menu");
  var mk = document.createElement("button"); mk.type = "button"; mk.className = "mkapat"; mk.innerHTML = ui("kapat") + ' <span aria-hidden="true">×</span>';
  var mg = document.createElement("button"); mg.type = "button"; mg.className = "mgeri"; mg.hidden = true; mg.addEventListener("click", function () { goster("ana", true); });
  mt.appendChild(mg); mt.appendChild(mtb); mt.appendChild(mk); panel.appendChild(mt);
  var mf = document.createElement("div"); mf.className = "mfade"; mf.setAttribute("aria-hidden", "true"); mf.textContent = "⌄ " + ui("dh"); panel.appendChild(mf);
  function fade() { var pb = parseFloat(getComputedStyle(panel).paddingBottom) || 0, r = panel.scrollHeight - panel.clientHeight - pb; mf.classList.toggle("var", r > 12 && panel.scrollTop < r - 12); }
  panel.addEventListener("scroll", fade, { passive: true }); addEventListener("resize", fade);
  if (window.MutationObserver) new MutationObserver(fade).observe(panel, { childList: true, subtree: true });
  function duyuru(v) { var d = el("p", "m-duyuru"); d.setAttribute("role", "status"); v.appendChild(d); return d; }
  function girdi(i) { i.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); i.blur(); } }); i.spellcheck = false; i.setAttribute("autocomplete", "off"); i.setAttribute("autocapitalize", "off"); i.setAttribute("enterkeyhint", "search"); return i; }
  function arka(v) { [].forEach.call(document.body.children, function (c) { if (c === sh || c === fab || c.tagName === "SCRIPT") return; if (v) c.setAttribute("inert", ""); else c.removeAttribute("inert"); }); }
  function tip(s) { return typeof s === "string" ? s.replace(/(\p{L})'(\p{L})/gu, "$1\u2019$2") : s; }
  function tirnakVeri(s) {
      if (typeof s !== "string") return s;
      return tip(s).replace(/(^|[\s(\[>—–\-\/])'(?=\p{L})/gu, "$1\u2018").replace(/'/g, "\u2019");
    }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = tip(x); return e; }
  function satir(txt, alt, fn, href) {
    var b = el(href ? "a" : "button", "satir"); if (href) b.href = href; else b.type = "button";
    b.appendChild(el("span", "ad", txt)); if (alt) b.appendChild(el("span", "alt2", alt)); if (fn) b.addEventListener("click", fn); return b;
  }
  function view(id, build) {
    var v = panel.querySelector('[data-view="' + id + '"]');
    if (!v) { v = el("div", "sheet__view"); v.setAttribute("data-view", id); panel.insertBefore(v, mf); }
    v.innerHTML = ""; build(v); return v;
  }
  var oOdak = null;   // ana listede menüyü açan satır; geri dönünce odak ona iner
  function goster(id, geriYon) {
    var onv = panel.querySelector(".sheet__view.on"); if (id !== "ana" && onv && onv.getAttribute("data-view") === "ana" && onv.contains(document.activeElement)) oOdak = document.activeElement;
    if (id === "ana" && geriYon) panel.setAttribute("data-yonu", "geri"); else panel.removeAttribute("data-yonu");
    if (id === "kald") kaldView(); else if (id === "cd") cdCiz(true);
    if (id === "ara" || id === "kis") dizinBaslat();
    [].forEach.call(panel.children, function (v) { v.classList.toggle("on", v.getAttribute("data-view") === id); });
    var BAS = { ara: "ara", icin: "icin", bol: "bol", kis: "kis", kald: "kald", cd: "cdAd", gor: "gor", dil: "dil" };
    if (BAS[id] && ui(BAS[id])) { mg.hidden = false; mtb.hidden = true; mg.textContent = ""; var ok = el("i", "mgok"); ok.setAttribute("aria-hidden", "true"); mg.appendChild(ok); mg.appendChild(el("span", "mgt", ui(BAS[id]))); mg.setAttribute("aria-label", ui("geri").replace(/^\S+\s/, "") + ": " + ui(BAS[id])); } else { mg.hidden = true; mtb.hidden = false; }
    panel.scrollTop = 0; var i = panel.querySelector(".on input"); if (i) i.focus(); else if (sh.classList.contains("acik")) { (id === "ana" ? (geriYon && oOdak && oOdak.isConnected ? oOdak : mk) : (mg.hidden ? mk : mg)).focus({ preventScroll: true }); } fade();
  }
  function gorTazele(sel) { var st = panel.scrollTop; yenile(); goster("gor"); panel.scrollTop = st; var e = panel.querySelector('[data-view="gor"] ' + sel); if (e) e.focus({ preventScroll: true }); fade(); }
  function geri(v) { var g = el("button", "geri", ui("geri")); g.type = "button"; g.addEventListener("click", function () { goster("ana", true); }); v.appendChild(g); }
  var dizin = null, aramaG = {};
  function nrm(x) { return String(x).toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’'`´\u2018\u201c\u201d\u2060]/g, ""); }
  // Dizin: [adres, başlık, bölüm kimliği, normalleştirilmiş başlık]. Kitap başlıkları (Fütûhât/Füsûs/Mişkât) kendi dizinlerinden, öteki bölümler mobil/arama.json'dan (scripts/mobil-arama-uret.py).
  function dizinYukle(cb) {
    if (dizin) return cb(dizin);
    var out = [], bekle = 3, d0 = dil(), hata = false;
    function bit() { if (--bekle === 0) { out.forEach(function (e) { e[3] = nrm(e[1]); }); if (hata) { cb(out, true); return; } dizin = out; cb(dizin); } }   // kaynak okunamadıysa dizin önbelleğe alınmaz: sonraki yazışta yeniden denenir
    function al(url, fn) { fetch(url).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(fn).catch(function () { hata = true; }).then(bit); }
    function kitap(id, route, liste, d) { (liste || []).forEach(function (p) { out.push([ONEK[d0] + route + p.id + "/", p.title[d0] || p.title.tr, id]); }); }
    al("data/ibn-arabi/futuhat-atlas-index.json", function (d) { kitap("futuhat", "futuhat/", d.parts); });
    al("data/ibn-arabi/fusus-atlas-index.json", function (d) { kitap("fusus", "fusus/", d.fasses); });
    al("mobil/arama.json", function (d) { aramaG = d.g || {}; (d[d0] || []).forEach(function (e) { out.push(e); }); });
  }
  // 9. tur: dizin (~780 KB JSON) menü kurulurken değil, Ara / Kitap içi görünümü ilk gösterildiğinde iner
  var dizinBekleyen = [], dizinBasladi = false;
  function dizinIste(cb) { if (dizin) return cb(dizin); dizinBekleyen.push(cb); }
  function dizinBaslat() { if (dizinBasladi) return; dizinBasladi = true; dizinYukle(function (d, h) { if (h) dizinBasladi = false; dizinBekleyen.splice(0).forEach(function (f) { f(d, h); }); }); }
  // Çekim eki payı: yazılan sözcük başlıktaki halinden uzunsa (kalpte, hearts, corações) kök adayları üretilir. Yalnız tam eşleşmenin ARDINA, ayrı bir notla eklenir.
  function koklar(s) {
    var d = dil(), o = [], g = {}, ALT = { b: "p", d: "t", g: "k" };
    function ekle(x, mn) { if (x.length >= (mn || 3) && x !== s && !g[x]) { g[x] = 1; o.push(x); } }
    if (d === "tr") { var mn = Math.max(4, Math.ceil(s.length * 0.55)); for (var n = 1; n <= 6 && s.length - n >= mn; n++) { var k = s.slice(0, -n); ekle(k); if (ALT[k.slice(-1)]) ekle(k.slice(0, -1) + ALT[k.slice(-1)]); } }
    else if (d === "pt") { if (/(oes|aes|aos)$/.test(s)) ekle(s.slice(0, -3) + "ao"); if (/ais$/.test(s)) ekle(s.slice(0, -3) + "al"); if (/es$/.test(s)) ekle(s.slice(0, -2)); if (/s$/.test(s)) ekle(s.slice(0, -1), 4); }
    else { if (/ies$/.test(s)) ekle(s.slice(0, -3) + "y"); if (/es$/.test(s)) ekle(s.slice(0, -2)); if (/s$/.test(s)) ekle(s.slice(0, -1), 4); }
    return o;
  }
  var SIRA = ["futuhat", "fusus", "miskat", "esma", "terimler", "sirlar", "sorular", "ontoloji", "kavram", "menziller", "hal", "hocalar", "eser-agi", "kuran", "hadis"];
  var ROM_ = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII"], KONUM = { tr: ["Cilt", "Kısım"], en: ["Volume", "Part"], pt: ["Volume", "Parte"] };
  var KITAP_NO = { fusus: { tr: "Fass", en: "Bezel", pt: "Engaste" }, miskat: { tr: "Hadis", en: "Hadith", pt: "Hadith" } };
  function kitapNo(k, n) { return (KITAP_NO[k][dil()] + " " + (k === "fusus" ? rom(n) : n)).replace(/ /g, "\u00a0"); }
  function konumAd(p) {
    var fk = (p[2] === "fusus" || p[2] === "miskat") && p[0].match(/\/(?:fs|h)(\d+)\/$/); if (fk) return grupAd(p[2]) + " · " + kitapNo(p[2], +fk[1]);
    var m = p[2] === "futuhat" && p[0].match(/\/c(\d+)k(\d+)\/$/), w = KONUM[dil()];
    return m ? grupAd(p[2]) + " · " + (w[0] + " " + (ROM_[+m[1]] || m[1]) + ", " + w[1] + " " + m[2]).replace(/ /g, "\u00a0") : grupAd(p[2]);
  }
  function grupAd(id) { var g = aramaG[id] || {}; return g[dil()] || g.tr || ""; }
  var ONEK = { tr: "", en: "en/", pt: "pt/" };
  var bolumler = null, bolDolu = false;
  function bolDoldur() {
    var kap = panel.querySelector('[data-view="bol"] .bolumler'); if (!kap || !bolumler) return;
    kap.innerHTML = ""; var sy = location.pathname.replace(/^\//, "").split("/"); if (sy[0] === "en" || sy[0] === "pt") sy.shift();
    bolumler.forEach(function (b) { var r = satir(b.ad[dil()] || b.ad.tr, "", null, b.h[dil()]); if (sy[0] && b.id === sy[0]) r.setAttribute("aria-current", "true"); kap.appendChild(r); });
  }
  function bolAc() {
    if (bolDolu) { goster("bol"); return; }
    bolumlerYukle(function () { if (bolumler) { bolDoldur(); bolDolu = true; } goster("bol"); });
  }
  function kitapYolu() { var m = location.pathname.match(/\/(futuhat|fusus|miskat)\/[^/]+\/?$/); return m ? m[1] : null; }
  // ---- Kaldığım yer: son 5 sayfa (başlık, yüzde, zaman); yalnız bu cihazın localStorage'ında ----
  function gecmisOku() { try { var a = JSON.parse(ls("dost-m-gecmis") || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function gecmisYaz() {
    var y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    if (y <= 60 || H.getAttribute("data-rel") === "" || !document.querySelector("article") || h < innerHeight * 0.5) return;
    var yol = location.pathname, a = gecmisOku().filter(function (e) { return e.yol !== yol; });
    a.unshift({ yol: yol, baslik: document.title.replace(/\s*[—-]\s*Dost Arab[îi]\s*$/, ""), y: Math.round(y), p: Math.min(100, Math.round(y / h * 100)), t: Date.now() });
    ls("dost-m-gecmis", JSON.stringify(a.slice(0, 5)));
  }
  var bolTried = false;
  function bolumlerYukle(cb) { if (bolumler) return cb(); fetch("mobil/bolumler.json").then(function (r) { return r.json(); }).then(function (j) { bolumler = j; }).catch(function () {}).then(cb); }
  function bolEtiket(yol) {
    var s2 = yol.replace(/^\//, "").split("/"); if (s2[0] === "en" || s2[0] === "pt") s2.shift(); var id = s2[0] || "";
    var EK = { hocalar: { tr: "Hocalar", en: "Teachers", pt: "Mestres" }, "eser-agi": { tr: "Eser Zaman Çizelgesi", en: "The Works Timeline", pt: "A Linha do Tempo das Obras" }, gizlilik: { tr: "Gizlilik", en: "Privacy", pt: "Privacidade" } };
    if (EK[id]) return EK[id][dil()];
    var r = ""; (bolumler || []).forEach(function (b) { if (b.id === id) r = b.ad[dil()]; });
    var km = yol.match(/\/futuhat\/c(\d+)k(\d+)\/$/); if (km && r) { var w = KONUM[dil()]; r += " · " + (w[0] + " " + (ROM_[+km[1]] || km[1]) + ", " + w[1] + " " + km[2]).replace(/ /g, "\u00a0"); }
    var fk = yol.match(/\/(fusus|miskat)\/(?:fs|h)(\d+)\/$/); if (fk && r) r += " · " + kitapNo(fk[1], +fk[2]);
    return r;
  }
  function pctYaz(p) { return dil() === "tr" ? "%" + p : p + "%"; }
  function zamanYaz(t) {
    var n = new Date(), bas = new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime(), d = new Date(t), tb = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    if (Date.now() - t < 120000) return ui("zsn"); if (t >= bas) return ui("bug");
    var g = Math.round((bas - tb) / 86400000); if (g <= 1) return ui("dun"); if (g < 7) return ui("gunO").replace("%d", g); if (g < 14) return ui("gh"); return ui("hfO").replace("%d", Math.floor(g / 7));
  }
  function bosGit() { var b = el("button", "cdd bosgit", ui("bol")); b.type = "button"; b.addEventListener("click", function () { bolAc(); }); return b; }   // boş durumdan tek dokunuşla çıkış
  function kaldView() {
    view("kald", function (v) {
      geri(v); gecmisYaz(); var a = gecmisOku();
      if (!a.length) { v.appendChild(el("p", "not bos", ui("yok"))); v.appendChild(bosGit()); return; }
      v.appendChild(el("p", "kb2", ui("kaldBas"))); var l = el("div", "kl");
      a.forEach(function (e) {
        var bu = e.yol === location.pathname, r = el("a", bu ? "bu" : ""); r.href = bu ? "#" : e.yol + "?y0=" + e.y;
        if (bu) r.addEventListener("click", function (ev) { ev.preventDefault(); kapat(); });
        r.appendChild(el("b", "", e.baslik)); var sm = el("small"), et = [bolEtiket(e.yol), pctYaz(e.p)].filter(Boolean).join(" · ");
        sm.appendChild(el("span", "", et + (bu ? " · " + ui("bura") : ""))); if (!bu) sm.appendChild(el("span", "", zamanYaz(e.t))); r.appendChild(sm);
        var cb = el("div", "cb"), i = el("i"); i.style.width = e.p + "%"; cb.appendChild(i); r.appendChild(cb); l.appendChild(r);
      });
      v.appendChild(l);
    });
    if (!bolumler && !bolTried) { bolTried = true; bolumlerYukle(kaldView); }
  }
  function devamKarti() {
    if (H.getAttribute("data-rel") !== "") return;
    var a = gecmisOku().filter(function (e) { return e.yol !== location.pathname; })[0], h1 = document.querySelector("article h1"); if (!a || !h1) return;
    var k = el("a", "dev"), alt = el("span", "", [pctYaz(a.p), zamanYaz(a.t)].filter(Boolean).join(" · "));   // kart hemen kurulur; bölüm etiketi sonradan alt satıra eklenir
    k.href = a.yol + "?y0=" + a.y; k.appendChild(el("small", "", ui("devEt"))); k.appendChild(el("b", "", a.baslik)); k.appendChild(alt);
    var cb = el("div", "cb"), i = el("i"); i.style.width = a.p + "%"; cb.appendChild(i); k.appendChild(cb); h1.parentNode.insertBefore(k, h1.nextSibling);
    bolumlerYukle(function () { alt.textContent = [bolEtiket(a.yol), pctYaz(a.p), zamanYaz(a.t)].filter(Boolean).join(" · "); });
  }
  function kuranCila() {
    var art = document.querySelector("article"); if (!art || !/^\/kuran\/(?:(?:en|pt)\/)?$/.test(location.pathname) || art.querySelector("details.kayit")) return;
    var h = art.querySelector(":scope > h2"), rows = [], n; if (!h) return;
    for (n = h.nextElementSibling; n && n.matches("p.mad") && n.querySelector('a[href*="/#a"]'); n = n.nextElementSibling) rows.push(n);
    if (rows.length < 20) return;
    var d = el("details", "kayit"), sm = el("summary"); art.insertBefore(d, h); sm.appendChild(h); sm.appendChild(el("span", "say", String(rows.length))); d.appendChild(sm);
    rows.forEach(function (r) { d.appendChild(r); });
  }
  function dizinCila() {
    var art = document.querySelector("article"); if (!art || !/\/(?:dizin|futuhat)\/(?:en\/|pt\/)?$/.test(location.pathname)) return;
    [].forEach.call(art.querySelectorAll(":scope > p.cum"), function (p) { var as = p.querySelectorAll("a"); if (as.length > 1 && [].every.call(as, function (a) { return /^#/.test(a.getAttribute("href")); })) p.classList.add("nav-gizli"); });
    [].forEach.call(art.querySelectorAll("details.kayit"), function (d) {
      var h = d.querySelector("summary h2"); if (!h) return;
      var hm = /^\/dizin\/(?:(?:en|pt)\/)?$/.test(location.pathname) && /^(.+?) · (\d.*)$/.exec(h.textContent);   // dizin ana sayfası: "Başlık · 3 dil, 352 sayfa" → başlık + sayı hapı (+ "3 dil" alt satırı); sayı gerçek bağlantı sayısıdır
      if (hm) { h.textContent = hm[1]; var hn = d.querySelectorAll("p.mad > a:first-child").length, hc = hm[2].split(",");
        h.parentNode.insertBefore(el("span", "say", String(hn)), h.nextSibling);
        if (hc.length > 1) h.parentNode.insertBefore(el("small", "dk", hc[0].trim()), h.nextSibling); return; }
      if (/\d/.test(h.textContent)) return;
      var n = d.querySelectorAll("p.mad > a:first-child").length; if (n) h.parentNode.insertBefore(el("span", "say", String(n)), h.nextSibling);
    });
    if (/^\/dizin\/(?:(?:en|pt)\/)?$/.test(location.pathname)) { var d0 = art.querySelector("details.kayit"); if (d0) d0.open = true; }   // dizin ana sayfası: ilk grup açık gelir
  }

  // ---- Çevrimdışı okuma (telefon): sayfalar bu cihazın önbelleğine iner; sw.js bağlantı yokken oradan verir. Paket listesi: mobil/cevrimdisi.json (scripts/mobil-cevrimdisi-uret.py) ----
  var CD = { c: "dost-cevrimdisi", d: "__telefon-durum.json", h: "X-Dost-Cevrimdisi" }, CD_PAKET = ["bol", "fus", "mis", "kur", "fut"], cdL = null, cdIs = null, cdMsg = null, cdTm = 0;
  function cdDestek() { return "caches" in window && "serviceWorker" in navigator && window.isSecureContext && typeof AbortController !== "undefined"; }
  function mut(p) { return location.origin + "/" + p; }
  function cdListeP() { if (cdL) return Promise.resolve(cdL); return fetch("mobil/cevrimdisi.json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { cdL = j; return j; }).catch(function () { return null; }); }
  function cdDurumP() { return caches.has(CD.c).then(function (v) { if (!v) return {}; return caches.open(CD.c).then(function (c) { return c.match(mut(CD.d)); }).then(function (r) { return r ? r.json() : {}; }); }).catch(function () { return {}; }); }
  function cdDurumYaz(d) { return caches.open(CD.c).then(function (c) { return c.put(mut(CD.d), new Response(JSON.stringify(d), { headers: { "Content-Type": "application/json" } })); }); }
  function mbYaz(b) { var m = b / 1048576; return String(m >= 10 ? Math.round(m) : Math.round(m * 10) / 10).replace(".", dil() === "en" ? "." : ",") + " MB"; }
  function cdAlt() {
    if (!cdDestek()) return; var r = panel.querySelector('[data-g="cd"]'); if (!r) return;
    cdDurumP().then(function (D) { var a = r.querySelector(".alt2"); if (!a) { a = el("span", "alt2"); r.appendChild(a); } a.textContent = Object.keys(D.paket || {}).length ? ui("cdVar") : ui("cdYok"); });
  }
  function cdTazele(hemen) { clearTimeout(cdTm); cdTm = setTimeout(function () { var v = panel.querySelector('[data-view="cd"]'); if (v && v.classList.contains("on")) cdCiz(false); }, hemen ? 0 : 300); }
  function cdYuzde() { return Math.round(cdIs.bitti / Math.max(1, cdIs.toplam) * 100); }
  function cdIlerle() {
    var k = panel.querySelector('.cdp[data-id="' + cdIs.id + '"]'), s = k && k.querySelector("small"), cb = k && k.querySelector(".cb"); if (!s || !cb) return false;
    var y = cdYuzde(); s.textContent = s.textContent.replace(/\d+%$/, y + "%"); cb.firstChild.style.width = y + "%"; cb.setAttribute("aria-valuenow", y); return true;
  }
  addEventListener("online", function () { cdTazele(true); }); addEventListener("offline", function () { cdTazele(true); });   // "Bağlantı var/yok" satırı bağlantı değişince kendiliğinden tazelenir
  function ortakDosya(L, d0, id, u, D) { return CD_PAKET.some(function (o) { return o !== id && (!D || (D.paket || {})[o + ":" + d0]) && (L.paket[d0][o] || []).some(function (x) { return x[0] === u; }); }); }
  function cdCiz(ilk) {
    if (ilk) view("cd", function (v) { geri(v); v.appendChild(el("h2", "kb", ui("cdAd"))); v.appendChild(el("p", "not", cdDestek() ? "…" : ui("cdDesteksiz"))); });
    if (!cdDestek()) return;
    if (!ilk && cdIs && cdIlerle()) return;   // iniş sürerken kartı yeniden kurma: yüzde ve çubuk yerinde güncellenir (odak ve dokunuş kaybolmasın)
    var oid = null, ao = document.activeElement, ak = ao && panel.contains(ao) && ao.closest ? ao.closest(".cdp") : null; if (ak) oid = ak.getAttribute("data-id");
    Promise.all([cdListeP(), cdDurumP(), caches.match(location.href.split("#")[0], { ignoreSearch: true }).catch(function () { return null; })]).then(function (r) {
      var L = r[0], D = r[1], kayitli = !!r[2], d0 = dil();
      view("cd", function (v) {
        geri(v); v.appendChild(el("h2", "kb", ui("cdAd")));
        v.appendChild(el("p", "not", ui("cdNot").replace("%s", { tr: "Türkçe", en: "English", pt: "Português" }[d0])));
        v.appendChild(el("p", "not cds", (navigator.onLine ? ui("cdBag") : ui("cdBagYok")) + " · " + (kayitli ? ui("cdSayfaVar") : ui("cdSayfaYok"))));
        if (!L) { v.appendChild(el("p", "not", ui("cdListeYok"))); return; }
        if (cdIs) v.appendChild(el("p", "not", ui("cdSira")));
        CD_PAKET.forEach(function (id) {
          var liste = L.paket[d0][id]; if (!liste || !liste.length) return;
          var toplam = liste.reduce(function (s2, g) { return s2 + g[1]; }, 0), k = (D.paket || {})[id + ":" + d0], calisan = cdIs && cdIs.id === id;
          var kart = el("div", "cdp"); kart.setAttribute("data-id", id); var bt = ui("cdP" + id), bi = bt.indexOf(" ("); kart.appendChild(el("b", "", bi > 0 ? bt.slice(0, bi) : bt)); if (bi > 0) kart.appendChild(el("span", "cdi", bt.slice(bi + 2).replace(/\)$/, "")));
          var Dd = D.dosyalar || {}, bitenB = liste.reduce(function (s3, g) { return s3 + (Dd[g[0]] === g[2] && !ortakDosya(L, d0, id, g[0]) ? g[1] : 0); }, 0), yarim = !k && !calisan && bitenB > 0, yarimYz = Math.min(99, Math.round(bitenB / Math.max(1, toplam) * 100)), bekler = !!cdIs && !calisan;
          var durum = calisan ? ui("cdIniyor") + " " + cdYuzde() + "%" : k ? (k.surum === L.surum ? ui("cdHazir") + " ✓" : ui("cdEski")) : yarim ? ui("cdYarim") + " " + yarimYz + "%" : ui("cdYok");
          kart.appendChild(el("small", "", liste.length + " " + ui("cdSayfa") + " · " + mbYaz(toplam) + " · " + durum));
          if (calisan) { var cb = el("div", "cb"), i = el("i"); i.style.width = cdYuzde() + "%"; cb.appendChild(i); cb.setAttribute("role", "progressbar"); cb.setAttribute("aria-label", ui("cdIniyor") + ": " + ui("cdP" + id)); cb.setAttribute("aria-valuemin", "0"); cb.setAttribute("aria-valuemax", "100"); cb.setAttribute("aria-valuenow", cdYuzde()); kart.appendChild(cb); }
          if (yarim) { var yb = el("div", "cb"), yi = el("i"); yi.style.width = yarimYz + "%"; yb.appendChild(yi); yb.setAttribute("aria-hidden", "true"); kart.appendChild(yb); }
          if (cdMsg && cdMsg.id === id) { var hp = el("p", "cdh", ui(cdMsg.k)); hp.setAttribute("role", "alert"); kart.appendChild(hp); }
          var br = el("div", "cdb");
          function dg(t, fn, bk) { var b = el("button", "cdd", t); b.type = "button"; if (bk) b.setAttribute("aria-disabled", "true"); b.addEventListener("click", function (e) { if (b.getAttribute("aria-disabled") === "true") { e.preventDefault(); return; } fn(e); }); br.appendChild(b); }
          if (calisan) dg(ui("dur"), function () { cdIs.ac.abort(); });
          else if (k) { if (k.surum !== L.surum) dg(ui("gnc"), function () { cdIndir(id); }, bekler); dg(ui("kal"), function () { cdSil(id); }, bekler); }
          else { dg(ui(yarim ? "cdSurd" : "ind"), function () { cdIndir(id); }, bekler); if (yarim) dg(ui("kal"), function () { cdSil(id); }, bekler); }
          kart.appendChild(br); v.appendChild(kart);
        });
      });
      if (oid) { var yk = panel.querySelector('.cdp[data-id="' + oid + '"] .cdd'); if (yk) yk.focus({ preventScroll: true }); }   // düğme yer değiştirse de odak aynı kartın ilk düğmesine döner (İndir → Durdur)
    });
  }
  function cdIndir(id) {
    if (cdIs) return; var ac = new AbortController(), L, cache, D, hata = null; cdIs = { id: id, ac: ac, bitti: 0, toplam: 0 }; cdMsg = null; cdTazele(true);
    cdListeP().then(function (l) {
      L = l; if (!L) throw "ag";
      try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) {}
      return navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }).catch(function () {});
    }).then(function () { return caches.open(CD.c); }).then(function (c) { cache = c; return cdDurumP(); }).then(function (d) {
      D = d; D.dosyalar = D.dosyalar || {}; D.paket = D.paket || {};
      var liste = L.temel.concat(L.paket[dil()][id]), yap = liste.filter(function (g) { return D.dosyalar[g[0]] !== g[2]; }), i = 0, son = Date.now();
      cdIs.toplam = liste.reduce(function (s2, g) { return s2 + g[1]; }, 0); cdIs.bitti = cdIs.toplam - yap.reduce(function (s2, g) { return s2 + g[1]; }, 0); cdIs.ilk = cdIs.bitti;
      function sonraki() {
        if (ac.signal.aborted || hata) return Promise.resolve(); var g = yap[i++]; if (!g) return Promise.resolve(); var hd = {}; hd[CD.h] = "1";
        return fetch(mut(g[0]), { cache: "no-store", headers: hd, signal: ac.signal }).then(function (r) { if (r.status !== 200) throw new Error("HTTP " + r.status); return cache.put(mut(g[0]), r); }).then(function () {
          D.dosyalar[g[0]] = g[2]; cdIs.bitti += g[1]; cdTazele(false);
          if (Date.now() - son > 2000) { son = Date.now(); return cdDurumYaz(D); }
        }).catch(function (e) { if (ac.signal.aborted) return; hata = e && e.name === "QuotaExceededError" ? "cdHataYer" : "cdHataAg"; }).then(sonraki);
      }
      var kalan = yap.reduce(function (s2, g) { return s2 + g[1]; }, 0);
      var on = navigator.storage && navigator.storage.estimate ? navigator.storage.estimate().then(function (e) { if (e && e.quota && kalan > 0 && (e.quota - (e.usage || 0)) < kalan * 1.2) hata = "cdHataYer"; }).catch(function () {}) : Promise.resolve();
      return on.then(function () { return Promise.all([sonraki(), sonraki(), sonraki(), sonraki()]); }).then(function () {
        if (!ac.signal.aborted && !hata && liste.every(function (g) { return D.dosyalar[g[0]] === g[2]; })) D.paket[id + ":" + dil()] = { surum: L.surum, zaman: Date.now() };
        return cdDurumYaz(D);
      });
    }).catch(function () { hata = hata || "cdHataAg"; }).then(function () { if (hata === "cdHataAg" && (!cdIs || cdIs.bitti <= (cdIs.ilk || 0))) hata = "cdHataBasla"; cdIs = null; cdMsg = hata ? { id: id, k: hata } : null; cdTazele(true); cdAlt(); });
  }
  function cdSil(id) {
    Promise.all([cdListeP(), cdDurumP()]).then(function (r) {
      var L = r[0], D = r[1]; if (!L) return; D.paket = D.paket || {}; D.dosyalar = D.dosyalar || {}; var d0 = dil();
      return caches.open(CD.c).then(function (c) {
        var sil = (L.paket[d0][id] || []).filter(function (g) { return !ortakDosya(L, d0, id, g[0], D); }); delete D.paket[id + ":" + d0]; if (!Object.keys(D.paket).length) sil = sil.concat(L.temel);
        return Promise.all(sil.map(function (g) { delete D.dosyalar[g[0]]; return c.delete(mut(g[0])); })).then(function () { return cdDurumYaz(D); });
      });
    }).then(function () { cdMsg = null; cdTazele(true); cdAlt(); });
  }
  function yenile() {
    fab.setAttribute("aria-label", fabAd(sh.classList.contains("acik")));
    view("ana", function (v) {
      function g(id, txt, alt, fn, href) { var b = satir(txt, alt, href ? null : (fn || function () { goster(id); }), href); b.setAttribute("data-g", id); v.appendChild(b); return b; }
      g("ana", ui("ana"), "", null, ONEK[dil()] || "./");
      g("bol", ui("bol"), "", function () { bolAc(); });
      [["onceki", "onc"], ["sonraki", "son"]].forEach(function (x) {
        var a = document.querySelector("article p." + x[0] + ":not(.ana) a"); if (!a) return;
        g(x[0], x[1] === "son" ? sonAd() : ui(x[1]), a.textContent.replace(/^\s*(←\s*)?(Önceki|Previous|Anterior|Sonraki|Next|Próxima|Próximo)\s*:\s*/i, "").replace(/\s*→\s*$/, ""), null, a.getAttribute("href"));
      });
      g("ara", ui("ara"), "");
      g("icin", ui("icin"), "");
      g("dil", ui("dil"), { tr: "Türkçe", en: "English", pt: "Português" }[dil()]);
      g("gor", ui("gor"), "");
      if (kitapYolu()) g("kis", ui("kis"), "");
      if (document.querySelector("details.kayit")) {
        var kapaliVar = !!document.querySelector("details.kayit:not([open])");
        g("tum", ui(kapaliVar ? "ac" : "kp"), "", function () { [].forEach.call(document.querySelectorAll("details.kayit"), function (d) { d.open = kapaliVar; }); kapat(); });
      }
      g("kald", ui("kald"), "");
      if (cdDestek()) g("cd", ui("cdAd"), "");
      if (document.documentElement.scrollHeight > innerHeight * 2) g("basa", ui("basa"), "", function () { kapat(); setTimeout(function () { scrollTo(0, 0); }, 60); });
    });
    view("bol", function (v) { geri(v); v.appendChild(el("div", "bolumler")); bolDoldur(); });
    view("ara", function (v) {
      geri(v); var i = girdi(el("input")); i.type = "search"; i.placeholder = ui("ph"); i.setAttribute("aria-label", ui("ara")); var out = el("div");
      var ipucu = el("p", "not", ui("arKap")); out.appendChild(ipucu);
      dizinIste(function () { ipucu.textContent = tip(ui("arKap") + ["futuhat", "fusus", "miskat", "esma", "terimler", "sirlar", "sorular", "ontoloji", "kavram", "menziller", "hal", "hocalar", "eser-agi", "kuran", "hadis"].map(grupAd).filter(Boolean).join(", ") + "."); });
      var sira = 0, ANAHTAR = "dost-m-ara";
      out.addEventListener("click", function (e) { if (e.target.closest("a[href]") && i.value.trim().length > 1) { try { sessionStorage.setItem(ANAHTAR, JSON.stringify({ q: i.value.trim(), d: dil(), t: Date.now() })); } catch (x) {} } });
      function vurgula(ad, q) {
        var t = ad.textContent, n = "", map = [], k, a, z, c, q2, j;
        for (q2 = 0; q2 < t.length; q2++) { c = nrm(t.charAt(q2)); for (j = 0; j < c.length; j++) { n += c.charAt(j); map.push(q2); } }
        k = n.indexOf(q); if (k < 0) return; a = map[k]; z = map[k + q.length - 1] + 1;
        ad.textContent = ""; ad.appendChild(document.createTextNode(t.slice(0, a))); ad.appendChild(el("mark", "", t.slice(a, z))); ad.appendChild(document.createTextNode(t.slice(z)));
      }
      i.addEventListener("input", function () {
        var s = nrm(i.value.trim()), my = ++sira; out.innerHTML = ""; if (s.length < 2) { out.appendChild(ipucu); return; }
        if (!dizin) out.appendChild(el("p", "not yuk", ui("araniyor")));
        dizinBaslat();   // önceki deneme başarısızsa yeniden dener (başarılıysa hiçbir şey yapmaz)
        dizinIste(function (d, h) {
          if (my !== sira) return;   // eski sorgunun geç kalan yanıtı
          out.innerHTML = ""; dy.textContent = "";
          var adr = {}; d.forEach(function (p) { adr[p[0]] = 1; });
          d = d.filter(function (p) { var m = p[2] === "kavram" && p[0].match(/^((?:en\/|pt\/)?)kavram\/([^\/]+)\/([^\/]+)\/$/); return !(m && adr[m[1] + m[2] + "/#" + m[3]]); });   // Terimler/Esmâ/Ontoloji satırının ikizi olan "Kavramlar" satırı listede bir kez daha çıkmaz (o satırdan "Kavram sayfası ›" ile gidilir)
          var AYR = /[\s\-–—]+/;
          function sik(x) { return x.replace(/[\s\-–—]+/g, ""); }
          function bulCok(q) {
            var kel = q.split(AYR).filter(function (x) { return x.length > 1; }), sk = sik(q), o = [];
            if (kel.length < 2) return o;
            d.forEach(function (p) { var t = p[3]; if (kel.every(function (k) { return t.indexOf(k) > -1; }) || (sk.length >= 5 && sik(t).indexOf(sk) > -1)) o.push(p); });
            return o;
          }
          function bir(a, b) {
            if (Math.abs(a.length - b.length) > 1) return false;
            var i = 0; while (i < a.length && i < b.length && a.charAt(i) === b.charAt(i)) i++;
            if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1);
            var u = a.length > b.length ? a : b, k = a.length > b.length ? b : a; return u.slice(i + 1) === k.slice(i);
          }
          function yakinlar(q) {
            if (q.length < 4 || AYR.test(q)) return [];
            var sy = {};
            d.forEach(function (p) { var nt = p[3].split(AYR), ot = p[1].split(AYR); nt.forEach(function (w, j) { if (w.length >= 3 && w !== q && bir(q, w) && ot[j]) { var k = ot[j].replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "").toLocaleLowerCase(dil()); sy[w] = sy[w] || { w: k, n: 0 }; sy[w].n++; } }); });
            return Object.keys(sy).map(function (k) { return sy[k]; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 3);
          }
          function rk(p) { var n = SIRA.indexOf(p[2]); return n < 0 ? 99 : n; }
          function sirala(a, b) { return a[3].length - b[3].length || rk(a) - rk(b); }
          function bul(q) {
            var tam = [], bas = [], ic = [];
            d.forEach(function (p) {
              var t = p[3], k = t.indexOf(q); if (k < 0) return;
              if (t === q || t.replace(/\s*\(.*$/, "") === q) tam.push(p);
              else if (k === 0 || /[\s\d(\-–]/.test(t.charAt(k - 1))) bas.push(p); else ic.push(p);
            });
            tam.sort(sirala); bas.sort(sirala); ic.sort(sirala); return tam.concat(bas, ic);
          }
          var tum = bul(s), ek = [], kk = [], cok = false;
          if (!tum.length) { var cc = bulCok(s); if (cc.length) { tum = cc.sort(sirala); cok = true; } }
          if (tum.length < 30 && !cok) {
            var tut = []; koklar(s).sort(function (a, b) { return a.length - b.length; }).forEach(function (k) { if (!tut.some(function (t) { return k.indexOf(t) === 0; })) tut.push(k); });   // "kalbi" zaten "kalb"ın içinde: yalnız en kısa kökler
            tut.forEach(function (k) { var n = 0; bul(k).forEach(function (p) { if (tum.indexOf(p) < 0 && !ek.some(function (x) { return x[0] === p; })) { ek.push([p, k]); n++; } }); if (n) kk.push(k); });
          }
          function kokYaz(k) { var x = ek.filter(function (e) { return e[1] === k; })[0], e = el("span", "", x[0][1]); try { vurgula(e, k); } catch (z) {} var m = e.querySelector("mark"); return "“" + (m ? m.textContent : k).toLocaleLowerCase(dil()) + "…”"; }
          var toplam = tum.length + ek.length, liste = tum.concat(ek.map(function (x) { return x[0]; })).slice(0, 30);
          dy.textContent = liste.length ? (toplam > 30 ? ui("ilk30") : ui("nSonuc")).replace("%d", toplam) : ui(h ? "aramaHata" : "sonuc2");
          if (liste.length) out.appendChild(el("p", "not say", (toplam > 30 ? ui("ilk30") : ui("nSonuc")).replace("%d", toplam)));
          if (cok && liste.length) out.appendChild(el("p", "not say kok yal", ui("cokNot")));
          liste.forEach(function (p, ix) {
            if (ek.length && ix === tum.length) out.appendChild(el("p", "not say kok" + (tum.length ? "" : " yal"), ui("kokNot").replace("%s", kk.map(kokYaz).join(", "))));
            var a = satir(p[1], konumAd(p), null, p[0]); try { vurgula(a.firstChild, ix < tum.length ? s : ek[ix - tum.length][1]); } catch (e) {} out.appendChild(a);
          });
          if (!liste.length) { var ar = !h && /[\u0600-\u06FF]/.test(i.value); out.appendChild(el("p", "not bos" + (h ? " hata" : ""), ui(h ? "aramaHata" : ar ? "arapca" : "sonuc2")));
            if (!h && !ar) { var yk = yakinlar(s); if (yk.length) { out.appendChild(el("p", "not yakin", ui("yakin"))); yk.forEach(function (y) { var yb = el("button", "cdd bosgit", y.w); yb.type = "button"; yb.addEventListener("click", function () { i.value = y.w; i.dispatchEvent(new Event("input")); i.focus(); }); out.appendChild(yb); }); } } if (h) { var yt = el("button", "cdd bosgit", ui("tekrar")); yt.type = "button"; yt.addEventListener("click", function () { i.dispatchEvent(new Event("input")); }); out.appendChild(yt); } out.appendChild(bosGit()); } else if (h) out.appendChild(el("p", "not", ui("aramaHata")));
        });
      });
      addEventListener("online", function () { if (i.isConnected && out.querySelector(".hata")) i.dispatchEvent(new Event("input")); });
      v.appendChild(i); v.appendChild(out); var dy = duyuru(v);
      out.addEventListener("touchmove", function () { if (document.activeElement === i) i.blur(); }, { passive: true });   // sonuçları sürüklerken klavye iner
      try {
        var son = JSON.parse(sessionStorage.getItem(ANAHTAR) || "null");
        if (son && son.d === dil() && Date.now() - son.t < 1800000) { i.value = son.q; i.dispatchEvent(new Event("input")); setTimeout(function () { try { i.select(); } catch (x) {} }, 60); }
      } catch (x) {}
    });
    view("icin", function (v) {
      geri(v); var hs = [].filter.call(document.querySelectorAll("article h2"), function (h) { return !h.closest(".kaynak"); });
      if (!hs.length) { v.appendChild(el("p", "not bos", ui("icinYok"))); v.appendChild(bosGit()); }
      var sat = [];
      if (hs.length > 12) {   // uzun liste: yalnız kayıt adlarında süz
        var f = girdi(el("input")); f.type = "search"; var AY = { tr: { ph: "Ayet numarası yaz (örn. 255)…", git: "Bu ayete git" }, en: { ph: "Type a verse number (e.g. 255)…", git: "Go to this verse" }, pt: { ph: "Digite o número do versículo (ex.: 255)…", git: "Ir para este versículo" } }[dil()]; f.placeholder = document.querySelector("details.ayetg") ? AY.ph : ui("ph2"); f.setAttribute("aria-label", f.placeholder);
        var git = null, dy = duyuru(v);
        f.addEventListener("input", function () {
          var q = f.value.trim().toLocaleLowerCase(dil()); sat.forEach(function (x) { x[0].style.display = !q || x[1].indexOf(q) > -1 ? "" : "none"; });
          dy.textContent = q ? ui("nSonuc").replace("%d", sat.filter(function (x) { return x[0].style.display !== "none"; }).length) : "";
          if (git) { git.parentNode && git.parentNode.removeChild(git); git = null; }
          var h = /^\d+$/.test(q) && document.querySelector("details.ayetg") && document.getElementById("a" + q);   // sûre sayfasında "142" yazınca doğrudan o ayete git
          if (h) { git = satir(ui("ay") + " " + q, AY.git, function () { for (var d = h.closest("details"); d; d = d.parentNode && d.parentNode.closest ? d.parentNode.closest("details") : null) d.open = true; kapat(); setTimeout(function () { h.scrollIntoView(); }, 60); }); v.insertBefore(git, f.nextSibling); }
        });
        v.appendChild(f);
      }
      if (document.querySelector("details.kayit")) {
        [["ac", true], ["kp", false]].forEach(function (x) { v.appendChild(satir(ui(x[0]), "", function () { [].forEach.call(document.querySelectorAll("details.kayit"), function (d) { d.open = x[1]; }); kapat(); })); });
      }
      [].forEach.call(hs, function (h) {
        var r = satir(h.textContent, "", function () { var d = h.closest("details"); if (d) d.open = true; kapat(); setTimeout(function () { h.scrollIntoView(); }, 60); });
        sat.push([r, h.textContent.toLocaleLowerCase(dil())]); v.appendChild(r);
      });
    });
    view("kis", function (v) {
      geri(v); var kt = kitapYolu(); if (!kt) return;
      var sat = [], f = girdi(el("input")); f.type = "search"; f.placeholder = ui("ph2"); f.setAttribute("aria-label", ui("ph2")); v.appendChild(f); var dy = duyuru(v);
      f.addEventListener("input", function () { var q = nrm(f.value.trim()); sat.forEach(function (x) { x[0].style.display = !q || x[1].indexOf(q) > -1 ? "" : "none"; }); dy.textContent = q ? ui("nSonuc").replace("%d", sat.filter(function (x) { return x[0].style.display !== "none"; }).length) : ""; });
      dizinIste(function (d) {
        var bu = location.pathname.replace(/^\/+/, ""), simdiki = null;
        d.filter(function (p) { return p[2] === kt; }).forEach(function (p) {
          var r = satir(p[1], "", null, p[0]); var nm = p[2] === "futuhat" && p[0].match(/\/c\d+k(\d+)\/$/); if (nm) r.setAttribute("data-no", nm[1]); if (bu.indexOf(p[0]) > -1 && /\/$/.test(p[0]) && bu.replace(/\/$/, "") === p[0].replace(/\/$/, "")) { r.setAttribute("aria-current", "true"); simdiki = r; } sat.push([r, p[3]]); v.appendChild(r);
        });
        if (simdiki) setTimeout(function () { simdiki.scrollIntoView({ block: "center" }); }, 80);
      });
    });
    kaldView();
    view("dil", function (v) {
      geri(v);
      [["tr", "Türkçe"], ["en", "English"], ["pt", "Português"]].forEach(function (x) {
        var b = satir(x[1], "", function (e) {
          if (dil() === x[0]) { e.preventDefault(); kapat(); return; }
          ls("dost-lang", x[0]); dilYeriKaydet();
          v.classList.add("bekle"); b.classList.add("bekle"); b.setAttribute("aria-busy", "true");
          b.appendChild(el("span", "alt2", { tr: "Açılıyor…", en: "Opening…", pt: "Abrindo…" }[x[0]]));
        }, ADR[x[0]]);
        b.lang = x[0] === "pt" ? "pt-BR" : x[0];
        if (dil() === x[0]) b.setAttribute("aria-current", "true"); v.appendChild(b);
      });
    });
    view("gor", function (v) {
      geri(v); v.appendChild(el("p", "not", ui("yazi"))); var r = el("div", "ikili");
      var yb = []; function fsNow() { return parseInt(getComputedStyle(H).getPropertyValue("--fs"), 10); }
      function sinir() { var n = fsNow(); yb[0].setAttribute("aria-disabled", String(n <= 18)); yb[1].setAttribute("aria-disabled", String(n >= 26)); }
      [["A−", -2], ["A+", 2]].forEach(function (x) { var b = el("button", "", x[0]); b.type = "button"; b.setAttribute("aria-label", ui("yazi") + " " + x[0]); yb.push(b); b.addEventListener("click", function () { if (b.getAttribute("aria-disabled") === "true") return; var a = yerTut(); yazi(fsNow() + x[1]); if (a) a(); cur.textContent = fsNow() + " px"; sinir(); }); r.appendChild(b); });
      var cur = el("span", "not", parseInt(getComputedStyle(H).getPropertyValue("--fs"), 10) + " px"); cur.style.alignSelf = "center"; cur.setAttribute("role", "status"); r.appendChild(cur); v.appendChild(r);
      sinir(); var orn = el("p", "ornek", TM[dil()].ornek); orn.setAttribute("aria-hidden", "true"); v.appendChild(orn);
      v.appendChild(el("p", "not", TM[dil()].tema)); var t = el("div", "ikili"); t.setAttribute("role", "group"); t.setAttribute("aria-label", TM[dil()].tema);
      [["light", TM[dil()].acik], ["dark", TM[dil()].koyu], ["auto", TM[dil()].oto]].forEach(function (x) {
        var b = el("button", "tm tm-" + x[0], x[1]); b.type = "button";
        b.setAttribute("aria-pressed", String(x[0] === "auto" ? tmOto() : (!tmOto() && (H.getAttribute("data-tema") === "koyu") === (x[0] === "dark"))));
        b.addEventListener("click", function () { setTema(x[0]); gorTazele(".tm-" + x[0]); }); t.appendChild(b);
      }); v.appendChild(t); v.appendChild(el("p", "not tmnot", TM[dil()].not));
      var acik = ls("dost-analytics-consent") !== "denied";
      v.appendChild(satir(ui("olcum"), acik ? ui("olcumAcik") : ui("olcumKapali"), function () {
        var o = window.__dostOlcum, a2 = ls("dost-analytics-consent") !== "denied";
        if (o) (a2 ? o.kapat : o.ac)(); else ls("dost-analytics-consent", a2 ? "denied" : "granted");
        gorTazele(".satir");
      }));
      v.appendChild(el("p", "not", ui("olcumNot")));
      var pb = satir(ui("paylas"), "", function () {
        var u = location.href;
        function not(t) { st.textContent = t; clearTimeout(pb._t); pb._t = setTimeout(function () { st.textContent = ""; }, 2800); }
        if (navigator.share) navigator.share({ title: document.title, url: u }).catch(function () {});
        else if (navigator.clipboard) navigator.clipboard.writeText(u).then(function () { not(ui("kopya")); }, function () { not(u); });
        else not(u);
      }), st = el("span", "alt2"); st.setAttribute("role", "status"); pb.appendChild(st); v.appendChild(pb);
      v.appendChild(satir(ui("genis"), "", function () { try { sessionStorage.setItem("dost-genis", "1"); } catch (e) {} location.reload(); }));
      v.appendChild(satir(ui("gizlilik"), "", null, ONEK[dil()] + "gizlilik/"));
      v.appendChild(satir(ui("iletisim"), "", null, ONEK[dil()] + "iletisim/?hata=1"));
    });
    cdAlt();
    if (!panel.querySelector(".on")) goster("ana");
  }
  // ---- Dil değişince okuma yeri korunur: görünen ilk başlığın sırası + ekrandaki konumu (başlık sayısı tutmazsa sayfa oranı). 20 sn'den eskiyse uygulanmaz. ----
  function dilYeriKaydet() {
    try {
      var hs = [].slice.call(document.querySelectorAll("article h2")), i = -1, k;
      for (k = 0; k < hs.length; k++) { if (hs[k].getBoundingClientRect().top <= 0) i = k; else break; }
      var mx = H.scrollHeight - innerHeight;
      var f = null; if (i >= 0) { var a0 = hs[i].getBoundingClientRect().top + scrollY, a1 = hs[i + 1] ? hs[i + 1].getBoundingClientRect().top + scrollY : H.scrollHeight; if (a1 - a0 > innerHeight * 2) f = (scrollY - a0) / (a1 - a0); }
      sessionStorage.setItem("dost-dil-yeri", JSON.stringify({ n: hs.length, i: i, off: i >= 0 ? hs[i].getBoundingClientRect().top : 0, f: f, r: mx > 0 ? scrollY / mx : 0, t: Date.now() }));
    } catch (e) {}
  }
  function dilYeriYukle() {
    var z; try { z = JSON.parse(sessionStorage.getItem("dost-dil-yeri") || "null"); sessionStorage.removeItem("dost-dil-yeri"); } catch (e) { z = null; }
    if (!z || Date.now() - z.t > 20000 || location.hash) return;
    function yap() {
      var hs = [].slice.call(document.querySelectorAll("article h2")), mx = H.scrollHeight - innerHeight;
      if (z.n === hs.length && z.i >= 0 && hs[z.i] && z.f != null) { var a0 = hs[z.i].getBoundingClientRect().top + scrollY, a1 = hs[z.i + 1] ? hs[z.i + 1].getBoundingClientRect().top + scrollY : H.scrollHeight; scrollTo(0, Math.round(a0 + z.f * (a1 - a0))); }
      else if (z.n === hs.length && z.i >= 0 && hs[z.i]) scrollTo(0, scrollY + hs[z.i].getBoundingClientRect().top - z.off);
      else if (mx > 0) scrollTo(0, Math.round(z.r * mx));
    }
    yap(); addEventListener("load", yap);
    var n = 0, durdu = false;
    ["touchstart", "wheel", "keydown", "mousedown"].forEach(function (t) { addEventListener(t, function () { durdu = true; }, { passive: true, once: true }); });
    (function dene() { if (durdu || ++n > 20) return; if (z.n && document.querySelectorAll("article h2").length === z.n) { yap(); return; } setTimeout(dene, 250); })();
  }
  function ac(v) { yerK = null; sh.classList.add("acik"); H.classList.add("kilit"); fab.textContent = "×"; fab.classList.remove("sol"); fab.setAttribute("aria-label", fabAd(true)); goster(v || "ana"); arka(true); if (!panel.querySelector(".on input")) mk.focus({ preventScroll: true }); try { history[history.state && history.state.m ? "replaceState" : "pushState"]({ m: 1 }, ""); } catch (e) {} }
  function kapat(pop) { if (!sh.classList.contains("acik")) return; yerDuzelt(); sh.classList.remove("acik"); H.classList.remove("kilit"); fab.textContent = "Dost"; fab.setAttribute("aria-label", fabAd(false)); arka(false); fab.focus({ preventScroll: true }); if (!pop && history.state && history.state.m) history.back(); }
  // ---- C taslağı (2026-12-29): halka düğme + başparmak yayı. Yalnız ?yay=1 ile açılır (kullanıcı onayına kadar tek sayfada denenir). ----
  var YAY = true, yayEl = null, yayScrim = null;   // 2026-12-29: C (başparmak yayı) kullanıcı onayıyla bütün telefon sayfalarında
  function yayKur() {
    H.classList.add("yay");
    var IK = {
      ara: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 15l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
      icin: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
      bol: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="5" y="4" width="14" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.5 9h7M8.5 13h7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
      dh: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="6" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="18" cy="12" r="1.8" fill="currentColor"/></svg>'
    };
    var dh = ui("dh"); dh = dh.charAt(0).toLocaleUpperCase(dil() === "tr" ? "tr" : undefined) + dh.slice(1);
    mtb.textContent = dh;   // yay "Daha fazla" ile açılan liste kendi adını taşır
    var ogeler = [["ara", ui("ara"), function () { ac("ara"); }], ["icin", ui("icin"), function () { ac("icin"); }], ["bol", ui("bol"), function () { ac(); bolAc(); }], ["dh", dh, function () { ac(); }]];
    yayScrim = el("div", "yay-scrim"); yayScrim.addEventListener("click", function () { yayKapat(true); });
    yayEl = el("nav", "yay-yay"); yayEl.setAttribute("aria-label", ui("menu"));
    ogeler.forEach(function (o) {
      var b = el("button", "yay-oge"); b.type = "button"; b.setAttribute("data-y", o[0]);
      var ik = el("b"); ik.innerHTML = IK[o[0]]; b.appendChild(ik); b.appendChild(el("span", "", o[1]));
      b.addEventListener("click", function () { yayKapat(false, true); o[2](); }); yayEl.appendChild(b);
    });
    document.body.appendChild(yayScrim); document.body.appendChild(yayEl);
    fab.setAttribute("aria-expanded", "false"); fab.setAttribute("aria-haspopup", "true");
  }
  function yayYerles() {
    var ogeler = yayEl.children, n = ogeler.length, dar = innerWidth < 360, son = dar ? 250 : 245, cx = innerWidth - (parseFloat(getComputedStyle(yayEl).right) || 16),
      cy = innerHeight - (parseFloat(getComputedStyle(yayEl).bottom) || 0),   // yayın merkezi (halka merkezi)
      r = Math.min(230, (cy - 36) / Math.abs(Math.sin(son * Math.PI / 180)));   // en üst öge en az 36 px aşağıda kalsın
    function koy(r) {
      [].forEach.call(ogeler, function (b, i) {
        var th = (180 + i * ((son - 180) / (n - 1))) * Math.PI / 180, l = Math.round(r * Math.cos(th)), t = Math.round(r * Math.sin(th));
        b.style.left = l + "px"; b.style.top = t + "px";
        b.style.transformOrigin = (26 - l) + "px " + (26 - t) + "px";   // ögeler halkanın merkezinden açılır
      });
    }
    koy(r);
    // etiket soldan taşmayana kadar yarıçapı küçült (ölçülen genişlikle; sabit sayı değil)
    for (var k = 0; k < 40; k++) {
      var tasan = [].some.call(ogeler, function (b) { var th = parseFloat(b.style.left) || 0; return cx + th - 26 - 10 - b.querySelector("span").offsetWidth < 8; });
      if (!tasan || r <= 120) break; r -= 6; koy(r);
    }
    [].forEach.call(ogeler, function (b, i) { b.style.setProperty("--yd", i * 30 + "ms"); });
  }
  function yayAc() { yayYerles(); H.classList.add("yay-acik"); fab.setAttribute("aria-expanded", "true"); var b = yayEl.querySelector(".yay-oge"); if (b) b.focus({ preventScroll: true }); try { history.pushState({ m: 1 }, ""); } catch (e) {} }
  function yayKapat(odak, tut) { if (!H.classList.contains("yay-acik")) return; H.classList.remove("yay-acik"); fab.setAttribute("aria-expanded", "false"); if (odak) fab.focus({ preventScroll: true }); if (!tut && history.state && history.state.m) { try { history.back(); } catch (e) {} } }
  if (YAY) { yayKur(); addEventListener("resize", function () { if (H.classList.contains("yay-acik")) yayYerles(); }); addEventListener("keydown", function (e) { if (e.key === "Escape") yayKapat(true); }); }
  addEventListener("focusin", function (e) {
    var t = e.target;
    if (!t || t === fab || !t.getBoundingClientRect || sh.contains(t) || (yayEl && yayEl.contains(t))) { fab.classList.remove("yay-gec"); return; }
    requestAnimationFrame(function () { var a = t.getBoundingClientRect(), b = fab.getBoundingClientRect(); fab.classList.toggle("yay-gec", a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom); });
  });
  addEventListener("focusout", function (e) { if (e.target !== fab) fab.classList.remove("yay-gec"); });
  addEventListener("focusin", function (e) { if (YAY && yayEl && H.classList.contains("yay-acik") && e.target !== fab && !yayEl.contains(e.target)) yayKapat(false); });
  fab.addEventListener("click", function () {
    if (YAY && !sh.classList.contains("acik")) { H.classList.contains("yay-acik") ? yayKapat(true) : yayAc(); return; }
    sh.classList.contains("acik") ? kapat() : ac();
  });
  mk.addEventListener("click", function () { kapat(); });
  sh.querySelector(".sheet__scrim").addEventListener("click", function () { kapat(); });
  var gidis = null;
  sh.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target || !(history.state && history.state.m)) return;
    var u = a.href; if (u.indexOf(location.origin + "/") !== 0 || u.split("#")[0] === location.href.split("#")[0]) return;
    e.preventDefault(); gidis = u; history.back();
    setTimeout(function () { if (gidis) { var g = gidis; gidis = null; location.href = g; } }, 450);
  }, true);
  addEventListener("popstate", function () {
    if (gidis) { var g = gidis; gidis = null; location.href = g; return; }
    if (H.classList.contains("yay-acik")) { yayKapat(true, true); return; }   // yay açıkken sistem Geri: önce yay kapanır
    var v = panel.querySelector(".on");
    if (sh.classList.contains("acik") && v && v.getAttribute("data-view") !== "ana") { goster("ana", true); try { history.pushState({ m: 1 }, ""); } catch (e) {} return; }   // alt görünümde sistem geri: önce ana listeye
    kapat(true);
  });
  addEventListener("keydown", function (e) { if (e.key === "Escape") kapat(); });
  addEventListener("keydown", function (e) {   // odak tuzağı: Tab menünün içinde döner
    if (e.key !== "Tab" || !sh.classList.contains("acik")) return;
    var f = [].filter.call(sh.querySelectorAll(".mkapat,.sheet__view.on a,.sheet__view.on button,.sheet__view.on input"), function (x) { return x.getClientRects().length && x.style.display !== "none"; });
    if (!f.length) return; var i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && (i === f.length - 1 || i < 0)) { e.preventDefault(); f[0].focus(); }
  });
  var ly = scrollY, tm;
  addEventListener("scroll", function () {
    var y = scrollY; if (sh.classList.contains("acik")) return;
    if (y > ly + 6 && y > 80) fab.classList.add("sol"); else if (y < ly - 6) fab.classList.remove("sol"); ly = y;
    if (YAY) { var hh = document.documentElement.scrollHeight - innerHeight; fab.style.setProperty("--pr", (hh > 0 ? Math.min(100, Math.round(y / hh * 100)) : 0) + "%"); }
    clearTimeout(tm); tm = setTimeout(gecmisYaz, 400);
  }, { passive: true });
  addEventListener("touchstart", function (e) { if (e.target && e.target.closest && e.target.closest(".fab")) fab.classList.remove("sol"); }, { passive: true });   // yalnız düğmeye dokununca açılır; metne dokunmak satır sonlarını örtmez
  setTimeout(function () { if (!sh.classList.contains("acik") && scrollY < 80 && !fab.matches(":focus-visible")) fab.classList.add("sol"); }, 2600);   // açılışta ad bir kez görünür, sonra metnin üstünden çekilir
  var y0 = parseInt((location.search.match(/[?&]y0=(\d+)/) || [])[1] || "0", 10); if (y0) { addEventListener("load", function () { scrollTo(0, y0); }); try { history.replaceState(history.state, "", location.pathname + location.search.replace(/([?&])y0=\d+(&|$)/, function (m, a, b) { return b ? a : ""; }) + location.hash); } catch (e) {} }

  // Veri bölümleri (yalnız ana sayfa: Ontoloji): kök index.html masaüstü ilk yüküdür (<80 KB kapısı), bu yüzden ≈100 KB'lık metin HTML'e gömülmez;
  // telefon belgesi yüklenince JSON'dan taşınır. Döküm kuralı scripts/mobil_veri.py ile AYNI (üç dilli alan eklenmez/çıkarılmaz).
  var BASLIK = ["title", "menzil", "eser", "baslik", "name", "label", "isim", "ad", "heading", "soru", "q", "question", "term", "kisa"];
  var ATLA = { id: 1, uretim: 1, url: 1, link: 1, route: 1, view: 1, ref: 1, refs: 1, x: 1, y: 1, lat: 1, lon: 1, latlng: 1, renk: 1, color: 1, sira: 1, no: 1, yil: 1, harf: 1, harfArapca: 1, okuma: 1, katman: 1 };
  function i18n(o) { return o && typeof o === "object" && !Array.isArray(o) && typeof o.tr === "string" && typeof o.en === "string" && typeof o.pt === "string"; }
  function metinGoster(o) { return String(o[dil()] || o.tr).trim(); }   // NOT: menü görünümünü açan goster(id) ile AYNI ad olamaz (sonraki tanım öncekini ezer; menü boş kalıyordu)
  function suffix(d) {
    var out = {}, gor = {};
    Object.keys(d).forEach(function (k) {
      if (typeof d[k] === "string" && !/_(tr|en|pt)$/.test(k) && typeof d[k + "_en"] === "string" && typeof d[k + "_pt"] === "string") { out[k] = { tr: d[k], en: d[k + "_en"], pt: d[k + "_pt"] }; gor[k] = 1; return; }
      var m = /^(.*)_(tr|en|pt)$/.exec(k);
      if (m && typeof d[k] === "string") { if (gor[m[1]] || typeof d[m[1]] === "string") return; gor[m[1]] = 1; out[m[1]] = { tr: d[m[1] + "_tr"] || "", en: d[m[1] + "_en"] || "", pt: d[m[1] + "_pt"] || "" }; }
      else out[k] = d[k];
    });
    return out;
  }
  function dok(o, derin, out) {
    if (i18n(o)) { var t = metinGoster(o); if (t) out.push(["p", t]); return; }
    if (Array.isArray(o)) { o.forEach(function (v) { dok(v, derin, out); }); return; }
    if (o && typeof o === "object") {
      var d = suffix(o), bas = null;
      for (var i = 0; i < BASLIK.length; i++) if (BASLIK[i] in d && i18n(d[BASLIK[i]])) { bas = BASLIK[i]; break; }
      if (bas && derin >= 1) out.push([derin <= 2 ? "h2" : "p", metinGoster(d[bas]), derin <= 2 && typeof d.id === "string" ? d.id : ""]);
      Object.keys(d).forEach(function (k) {
        if (ATLA[k] || k === bas || k.charAt(0) === "_") return;
        var v = d[k];
        if (typeof v === "string") { if ((k === "kaynak" || k === "source" || k === "not" || k === "note") && v.indexOf(" ") > -1) out.push(["p", v]); return; }
        dok(v, derin + 1, out);
      });
    }
  }
  function duz(h) { var d = document.createElement("div"); d.innerHTML = String(h).replace(/<(?!\/?(em|strong)\b)[^>]*>/g, ""); return d.innerHTML; }
  function veriBolumleri() {
    [].forEach.call(document.querySelectorAll("section[data-veri]"), function (sec) {
      fetch(sec.getAttribute("data-veri")).then(function (r) { return r.json(); }).then(function (j) {
        var a = sec.getAttribute("data-anahtar"), out = []; dok(a ? j[a] : j, 1, out);
        out.forEach(function (x) { var e = document.createElement(x[0] === "h2" ? "h2" : "p"); if (x[0] !== "h2") { e.className = "cum"; var sp = document.createElement("span"); sp.innerHTML = duz(tirnakVeri(x[1])); e.appendChild(sp); } else { e.innerHTML = duz(tirnakVeri(x[1])); if (x[2]) e.id = x[2]; } sec.appendChild(e); });
        akordeon(); try { ozetSatirlari(); ozetLead(); } catch (e) {} nereHazirla(); nereYaz(); hashAc(); ilerle(); yenile();
      }).catch(function () {});
    });
  }
  // ---- Liste sayfaları: kayıt başlıkları kapalı satır olur. Metin silinmez, özetlenmez, kısaltılmaz; yalnız açılır-kapanır. ----
  // Koşul: ≥12 kayıt başlığı ve ≥2500 kelime (kısa sayfalar olduğu gibi kalır). İçeriği olmayan başlık (kategori başlığı) düz başlık kalır.
  function akordeon() { try { akordeonIc(); try { sayfaNav(); } catch (e) {} } finally { var a = document.querySelector("article"); if (a) a.classList.add("m-ak-ok"); } }
  function akordeonIc() {
    var art = document.querySelector("article"); if (!art || art.querySelector("details.kayit")) return;
    var hs = [].filter.call(art.querySelectorAll("h2"), function (h) { return !h.closest(".kaynak") && (h.parentNode === art || h.parentNode.hasAttribute("data-veri") || (h.parentNode.tagName === "SECTION" && h.parentNode.parentNode === art)); });
    var sozcuk = art.textContent.split(/\s+/).length, ardisik = !!art.querySelector("p.onceki:not(.ana), p.sonraki:not(.ana)");
    // Uzun liste sayfaları kapalı satır olur; ardışık okuma sayfaları (Fütûhât/Füsûs/Mişkât) ve ayet gruplu sûreler olduğu gibi kalır.
    if (!(/\/futuhat\/?$/.test(location.pathname.replace(/\/(?:en|pt)\/?$/, "/")) || /^\/dizin\/(?:(?:en|pt)\/)?$/.test(location.pathname) || (hs.length >= 12 && sozcuk >= 2500) || (!ardisik && hs.length >= 8 && document.documentElement.scrollHeight > innerHeight * 8))) return;
    var sorularMi = /\/sorular\/?$/.test(location.pathname);
    hs.forEach(function (h) {
      var par = h.parentNode, sib = h.nextSibling, id = h.id, d = el("details", "kayit"), sm = el("summary");
      par.insertBefore(d, h); sm.appendChild(h); d.appendChild(sm); if (id) { h.removeAttribute("id"); d.id = id; }
      while (sib && !(sib.nodeType === 1 && (sib.tagName === "H2" || /\b(kaynak|sonraki|onceki)\b/.test(sib.className)))) { var n = sib.nextSibling; d.appendChild(sib); sib = n; }
      if (d.childNodes.length === 1) { par.insertBefore(h, d); par.removeChild(d); if (id) h.id = id; }
      else if (sorularMi) { var w = d.textContent.length, K = dil() === "tr" ? 1 : 1.15; if (w > 440 * K) { var dk = el("small", "dk", ui("dk").replace("%d", Math.max(1, Math.round(w / (1440 * K))))); sm.insertBefore(dk, sm.lastChild === h ? null : null); sm.appendChild(dk); } }
    });
  }
  // ---- Sûre sayfaları: ≥30 ayetli sûrede ayetler 10'arlı gruplara bölünür (kapalı satır). Metin aynen kalır; ilk grup açık. ----
  function ayetGruplari() {
    var art = document.querySelector("article"); if (!art || art.querySelector("details.ayetg")) return;
    var is = [].filter.call(art.children, function (e) { return e.tagName === "SPAN" && /^a\d+$/.test(e.id); });
    if (is.length < 30) return;
    var son = is[is.length - 1], bitis = null;
    for (var q = son.nextElementSibling; q; q = q.nextElementSibling) { if (q.querySelector && q.querySelector('a[href*="hata=1"]')) { bitis = q; break; } }
    if (!bitis) return;
    for (var g = 0; g < is.length; g += 10) {
      var ilk = is[g], sonEl = g + 10 < is.length ? is[g + 10].previousElementSibling : bitis;
      var d = el("details", "kayit ayetg"), sm = el("summary"), h = el("h2", "", ui("ay") + " " + is[g].id.slice(1) + "–" + is[Math.min(g + 9, is.length - 1)].id.slice(1));
      art.insertBefore(d, ilk); sm.appendChild(h); d.appendChild(sm);
      for (var n = ilk === d ? null : d.nextSibling; n; ) { var nx = n.nextSibling; d.appendChild(n); if (n === sonEl) break; n = nx; }
      if (g === 0) d.open = true;
    }
  }
  function kaynakKapat() {
    [].forEach.call(document.querySelectorAll("article section.kaynak"), function (sec) {
      var h = sec.querySelector(":scope > h2"), ps = sec.querySelectorAll(":scope > p"); if (!h || ps.length < 4 || sec.querySelector("details")) return;
      var d = el("details", "kaynakd"), sm = el("summary"), n = el("small", "", "(" + ps.length + ")");
      sm.appendChild(h); sm.appendChild(n); d.appendChild(sm);
      [].slice.call(sec.children).forEach(function (c) { d.appendChild(c); });
      sec.appendChild(d);
    });
  }
  function rom(n) { var r = ""; [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]].forEach(function (x) { while (n >= x[0]) { r += x[1]; n -= x[0]; } }); return r; }
  function kitapSonu() {
    var art = document.querySelector("article"); if (!art) return;
    var o = art.querySelector("p.onceki:not(.ana)"), s = art.querySelector("p.sonraki:not(.ana)"); if (!o && !s) return;
    var nav = el("nav", "cift");
    function kart(p, cls, lab) {
      var a = p.querySelector("a"); if (!a) return;
      var k = el("a", cls); k.href = a.getAttribute("href"); var sm = el("small", "", lab); k.appendChild(sm);
      var cur = location.pathname.match(/\/c(\d+)k(\d+)\/?$/), tgt = k.getAttribute("href").match(/\/c(\d+)k(\d+)\/?$/);
      var fk = k.getAttribute("href").match(/(?:^|\/)(fusus|miskat)\/(?:fs|h)(\d+)\/?$/);
      if (fk) { sm.textContent += " · " + kitapNo(fk[1], +fk[2]); sm.classList.add("cok"); }
      if (cur && tgt) { var w = KONUM[dil()]; sm.textContent += " · " + w[1] + "\u00a0" + rom(+tgt[2]) + (tgt[1] !== cur[1] ? " · " + w[0] + "\u00a0" + rom(+tgt[1]) : ""); sm.classList.add("cok"); }
      k.appendChild(el("span", "", a.textContent.replace(/^\s*(←\s*)?(Önceki|Previous|Anterior|Sonraki|Next|Próxima|Próximo)\s*:\s*/i, "").replace(/\s*→\s*$/, "")));
      nav.appendChild(k); p.classList.add("nav-gizli");
    }
    if (o) kart(o, "o", "‹ " + ui("onc")); if (s) kart(s, "s", sonAd());
    if (!nav.children.length) return;
    var ilk = o && s ? ((o.compareDocumentPosition(s) & 4) ? o : s) : (o || s); ilk.parentNode.insertBefore(nav, ilk);
    if (o && !s) { var ks = el("p", "kitap-sonu", { tr: "Kitabın sonu", en: "End of the book", pt: "Fim do livro" }[dil()]); nav.parentNode.insertBefore(ks, nav.nextSibling); }   // son sayfa: merkez noktalı kapanmış halka
    var kt = kitapYolu();
    if (kt) {
      var ka = el("a", "kis-don"); ka.href = (ONEK[dil()] || "") + kt + "/";
      ka.innerHTML = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 4h8M3 7h8M3 10h8"/></svg>'; ka.appendChild(document.createTextNode(ui("kis")));
      var rf = nav.nextElementSibling; rf = rf && rf.classList.contains("kitap-sonu") ? rf : nav; rf.parentNode.insertBefore(ka, rf.nextSibling);
    }
  }
  function duzeltmeler() {
    [].forEach.call(document.querySelectorAll('article p.cum > a[href*="hata=1"]'), function (a) {
      var p = a.parentNode; if (p.children.length === 1 && p.textContent.trim() === a.textContent.trim()) p.classList.add("duz");
    });
    // Hadis sayfalarındaki eylem bağlantıları (kaynağa git, sitede ara, düzeltme öner) parmağa uygun düğmeler
    [].forEach.call(document.querySelectorAll("article p.cum:not(.duz)"), function (p) {
      if (p.querySelector('a[href*="hadeethenc.com/"],a[href*="?ara="],a[href*="hata=1"]')) p.classList.add("rozet");
    });
    // Yalnız bağlantılardan oluşan satırlar (önceki / üstte / sonraki) parmağa uygun düğme olur
    [].forEach.call(document.querySelectorAll("article p.cum:not(.rozet):not(.duz):not(.sayfalar):not(.nav-gizli)"), function (p) {
      var as = p.querySelectorAll(":scope > a");
      if (as.length < 2 || p.matches("article > p.cum:first-child")) return;
      var t = p.textContent; [].forEach.call(as, function (a) { t = t.replace(a.textContent, ""); });
      if (t.replace(/[\s·|•–—]/g, "").length > 2) return;
      if (parseFloat(getComputedStyle(as[0]).borderTopWidth) > 0) return;
      p.classList.add("rozet", "gez");
    });
  }

  // ---- 10. tur (2026-12-30, cep görsel tasarım taraması): okuma ritmi, kapı/liste bileşenleri. Hepsi görünüş; metin silinmez, kısaltılmaz. ----
/* T6 — kıvrık tırnak/kesme: makale metnindeki düz ' ve " işaretlerini ‘ ’ “ ” biçimine çevirir (yalnız görünür metin;
     Arapça, kod, düzenlenebilir alanlar hariç). m.js'te kaynakKapat()/akordeon()'dan sonra bir kez çağrılır. */
  function tirnak() {
    var art = document.querySelector("article"); if (!art) return;
    var w = document.createTreeWalker(art, NodeFilter.SHOW_TEXT, null), n, son = " ", blok = null;
    var ACIK = /[\s(\[{\u2014\u2013\-\u00ab\u201c\u2018\/]/;
    while ((n = w.nextNode())) {
      var p = n.parentNode, t = n.nodeValue;
      var b = p.closest && p.closest("p,h1,h2,h3,h4,li,summary,blockquote,figcaption,span.ac");
      if (b !== blok) { blok = b; son = " "; }              // yeni blokta "önceki karakter" boşluk sayılır
      if (p.closest && p.closest("[lang=ar],.ar,script,style,textarea,code,pre")) { son = t.slice(-1) || son; continue; }
      if (t.indexOf("'") > -1 || t.indexOf('"') > -1) {
        var o = "";
        for (var i = 0; i < t.length; i++) {
          var c = t.charAt(i), on = i ? t.charAt(i - 1) : son;
          if (c === "'") o += ACIK.test(on) ? "\u2018" : "\u2019";   // sözcük başında ‘, aksi hâlde ’ (kesme ya da kapanış)
          else if (c === '"') o += ACIK.test(on) ? "\u201c" : "\u201d";
          else o += c;
        }
        n.nodeValue = o; t = o;
      }
      son = t.slice(-1) || son;
    }
  }
  
  /* T7 — hadis Türkçesinde satır akışı iki küçük kusur:
     (a) cümle bölücü "b." (bin/ibn), "Hz." gibi kısaltmalardan sonra da kesiyor: "Abdullah b." tek başına bir satır, devamı girintili ayrı bir satır oluyor → parçaları birleştir.
     (b) "Rasûlullah -sallallahu aleyhi ve sellem-" ve "anh-'dan" gibi tireli kalıplar tireden sonra/önce satır sonuna bölünüyor → tireyi komşu sözcüğe kenetle (U+2060).
     (Asıl çözüm kaynak tarafında: bölücünün kısaltma listesi. Bu, kabuk tarafında görünümü düzelten savunma katmanıdır.) */
  function hadisAkis() {
    var KISA = /(^|[\s(])(b|bin|Hz|Dr|Prof|ö|vb|vs|bkz|s|c|r)\.\s*$/;
    [].forEach.call(document.querySelectorAll("article p.cum"), function (p) {
      for (var i = 0; i < p.children.length - 1; i++) {
        var a = p.children[i], b = p.children[i + 1];
        if (a.tagName !== "SPAN" || b.tagName !== "SPAN" || a.lang || b.lang || !KISA.test(a.textContent)) continue;
        while (a.lastChild) b.insertBefore(a.lastChild, b.firstChild);
        p.removeChild(a); i--;
      }
    });
    var w = document.createTreeWalker(document.querySelector("article") || document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      if (n.parentNode.closest && n.parentNode.closest("[lang=ar],.ar,script,style")) continue;
      var t = n.nodeValue, u = t.replace(/ -(?=[^\s\-\d])/g, " -\u2060").replace(/([^\s\-])-(?=['\u2019\s.,;:!?)])/g, "$1\u2060-").replace(/-(?=['\u2019])/g, "-\u2060");
      if (u !== t) n.nodeValue = u;
    }
  }
  
  /* T9 — ayet numarası: mealin ilk sözcüğü gibi okunan "1 De ki…" → küçük, ikincil renkli, rakamları hizalı bir işaret.
     Yalnız Arapça paragrafın hemen ardından gelen meal paragrafında. Önkoşul: html.m-kuran */
  function ayetNo() {
    if (!document.documentElement.classList.contains("m-kuran")) return;
    [].forEach.call(document.querySelectorAll("article p.cum"), function (p) {
      var ar = p.previousElementSibling; if (!ar || !ar.querySelector(":scope > span[lang=ar]")) return;
      var s = p.querySelector(":scope > span:not([lang])"), t = s && s.firstChild;
      if (!t || t.nodeType !== 3) return;
      var m = /^\s*(\d{1,3})\s+/.exec(t.nodeValue); if (!m) return;
      var b = document.createElement("b"); b.className = "ano"; b.textContent = m[1];
      t.nodeValue = t.nodeValue.slice(m[0].length); s.insertBefore(b, t);
    });
  }
  
  // Akordeon satırının ikinci satırı (özet): ilk cümle ya da kısa açıklama. Fetch ile kurulan sayfalarda (Ontoloji) veriBolumleri() sonunda yine çağrılır.
  // ozetLead: açık kayıtta ilk satır tutarlılığı (tarama 15)
    function ozetLead() {
        var ol = dil() === "tr" ? 1 : 1.35, N = function (s) { return s.replace(/\s+/g, " ").trim(); }, kayit = document.querySelectorAll("details.kayit");
        [].forEach.call(kayit, function (d) {   // 1) özet satırı kurulamayan kayıtta küçük harfli, noktasız tanım parçası → p.mad (ozetSatirlari onu alır)
          if (d.querySelector(":scope>summary>.ozet")) return;
          var p = d.querySelector(":scope>summary+p.cum"); if (!p) return;
          var t = N(p.textContent), c = t.charAt(0);
          if (!t || t.length > 120 * ol || c === c.toLocaleUpperCase(dil()) || /[.!?…”’)]$/.test(t)) return;
          p.className = "mad";
        });
        ozetSatirlari();
        [].forEach.call(kayit, function (d) {   // 2) özet satırını AYNEN tekrarlayan ilk paragraf → p.mad (gri ön satır)
          var o = d.querySelector(":scope>summary>.ozet"), p = d.querySelector(":scope>summary+p.cum");
          if (o && p && N(o.textContent) === N(p.textContent)) p.className = "mad";
        });
      }
  function ozetSatirlari() {
    [].forEach.call(document.querySelectorAll("details.kayit>summary"), function (s) {
      if (!s.querySelector("h2")) return; var d = s.parentNode, t = "";
      var son = d.querySelector(":scope>p.mad:last-child");   // Yenilikler: tarih her zaman kazanır
      if (son && !son.querySelector("a")) { var tt = son.textContent.replace(/\s+/g, " ").trim();
        if (tt.length <= 30 && /\d{4}$/.test(tt)) { var eski = s.querySelector(".ozet"); if (eski) s.removeChild(eski);
          var e0 = document.createElement("span"); e0.className = "ozet"; e0.setAttribute("aria-hidden", "true"); e0.textContent = tt; s.insertBefore(e0, s.querySelector("h2").nextSibling); return; } }
      if (s.querySelector(".dk,.say,.ozet")) return;
      var k = d.querySelector(":scope>p.kisa") || [].find.call(d.querySelectorAll(":scope>p.mad"), function (p) { return !p.querySelector("a"); });
      if (k) t = k.textContent; else { var sp = d.querySelector(":scope>p.cum>span:first-child"); if (sp) t = sp.textContent; }
      var ol = dil() === "tr" ? 1 : 1.35;   // EN/PT çevirileri daha uzun
      t = t.replace(/\s+/g, " ").trim(); if (!t || (t.length > 64 * ol && !k)) return; if (t.length > 120 * ol) return;
      var e = document.createElement("span"); e.className = "ozet"; e.setAttribute("aria-hidden", "true"); e.textContent = t; s.insertBefore(e, s.querySelector("h2").nextSibling);
    });
  }
  // Kaynak/çekince satırlarının EN/PT karşılığı (veri alanları tek dilli olduğu için burada eşlenir; yalnız bu cümleler, hiçbiri başka yerde geçmez)
  var CEK = [
    ["roadmap'in işaret ettiği standart biyografi; henüz tam metnini okumadık.", "the standard biography the roadmap points to; we have not yet read its full text.", "a biografia de referência que o roadmap indica; ainda não lemos o texto completo."],
    ["Anqa — henüz tam metnini okumadık.", "Anqa — we have not yet read its full text.", "Anqa — ainda não lemos o texto completo."],
    ["eser-şehir-yıl verisinin doğrudan kaynağı (bkz. Eser Ağı sayfası).", "the direct source of the work–city–year data (see The Works Timeline page).", "fonte direta dos dados obra–cidade–ano (ver a página A Linha do Tempo das Obras)."],
    ["Knysh'ten farklı, ikinci bir araştırma turunun ürünü; makale/kitap metnine doğrudan erişemedik, arama sonuçlarındaki alıntılara dayanıyoruz — Knysh'in sayfa referanslı kesinliğiyle aynı düzeyde değil", "Unlike Knysh, the product of a second round of research; we could not access the article/book text directly and rely on quotations in search results — not at the level of Knysh's page-referenced precision", "Diferente de Knysh, fruto de uma segunda rodada de pesquisa; não tivemos acesso direto ao texto do artigo/livro e nos apoiamos em trechos citados nos resultados de busca — não ao mesmo nível da precisão com referência de página de Knysh"],
    ["Makale metnine doğrudan erişemedik, arama sonuçlarındaki alıntılara dayanıyoruz", "We could not access the article text directly; we rely on quotations in search results", "Não tivemos acesso direto ao texto do artigo; nos apoiamos em trechos citados nos resultados de busca"],
    ["Zarruq'un kendi metnine doğrudan erişemedik; Chodkiewicz'in makalesi ve arama sonucu özetlerine dayanıyoruz — Knysh'in sayfa referanslı kesinliğiyle aynı düzeyde değil", "We could not access Zarruq's own text directly; we rely on Chodkiewicz's article and search-result summaries — not at the level of Knysh's page-referenced precision", "Não tivemos acesso direto ao texto do próprio Zarruq; nos apoiamos no artigo de Chodkiewicz e em resumos de resultados de busca — não ao mesmo nível da precisão com referência de página de Knysh"],
    ["Makalenin PDF'i mohammedrustom.com'da açık erişimde görünüyor ama bu ortamda dosyayı doğrudan açıp okuyamadık; arama sonucu özetine dayanıyoruz", "The article's PDF appears to be open access at mohammedrustom.com, but we could not open and read the file directly in this environment; we rely on a search-result summary", "O PDF do artigo aparece em acesso aberto em mohammedrustom.com, mas não conseguimos abrir e ler o arquivo diretamente neste ambiente; nos apoiamos em um resumo de resultado de busca"],
    ["Makale metnine doğrudan erişemedik, arama sonucu özetine dayanıyoruz", "We could not access the article text directly; we rely on a search-result summary", "Não tivemos acesso direto ao texto do artigo; nos apoiamos em um resumo de resultado de busca"],
    ["İkincil kaynaklardan; mektubun kendi metnine erişemedik", "From secondary sources; we could not access the letter's own text", "De fontes secundárias; não tivemos acesso ao texto da própria carta"],
    ["(terimler sayfamızdaki kayda göre)", "(as recorded on our Terms page)", "(conforme o registro da nossa página de Termos)"]
  ];
  function cekinceCevir() {
    var L = dil(); if (L === "tr") return; var k = L === "en" ? 1 : 2;
    var art = document.querySelector("article"); if (!art) return;
    var w = document.createTreeWalker(art, NodeFilter.SHOW_TEXT), n, liste = [];
    while ((n = w.nextNode())) if (n.nodeValue.indexOf("erişemedik") > -1 || n.nodeValue.indexOf("okumadık") > -1 || n.nodeValue.indexOf("okuyamadık") > -1 || n.nodeValue.indexOf("kayda göre") > -1 || n.nodeValue.indexOf("Eser Ağı sayfası") > -1) liste.push(n);
    liste.forEach(function (t) { var v = t.nodeValue.replace(/[\u2019\u2018]/g, "'"); CEK.forEach(function (c) { if (v.indexOf(c[0]) > -1) v = v.replace(c[0], c[k]); }); t.nodeValue = v; });
  }
  function siraNo() {
    var art = document.querySelector("article"); if (!art) return;
    var P = location.pathname.replace(/^\/(?:en|pt)\//, "/");
    if (/^\/(?:fusus|miskat)\/$/.test(P)) {
      [].forEach.call(art.querySelectorAll("p.mad.sat"), function (p) {
        var a = p.querySelector("a"), m = a && a.getAttribute("href").match(/\/(?:fs|h)(\d+)\/?$/); if (m) p.setAttribute("data-no", m[1]);
      });
    } else if (/^\/futuhat\/$/.test(P)) {
      [].forEach.call(art.querySelectorAll("details.kayit>p.mad>a"), function (a) {
        var m = a.getAttribute("href").match(/\/c\d+k(\d+)\/?$/); if (m) a.parentNode.setAttribute("data-no", m[1]);
      });
    } else if (/^\/(?:hal|menziller)\/$/.test(P)) {
      var n = 0, hal = /^\/hal\/$/.test(P);
      [].forEach.call(art.querySelectorAll("details.kayit>summary"), function (s) {
        var d = s.parentNode, no = hal ? String(++n) : (/^\d+$/.test(d.id) ? d.id : "");
        if (no) s.setAttribute("data-no", no);
      });
    }
  }
  function eserYil() {
    if (!/(^|\/)eser-agi\/$/.test(location.pathname)) return;
    fetch("/data/ibn-arabi/eser-agi.json").then(function (r) { return r.json(); }).then(function (j) {
      (j.eserler || []).forEach(function (e) {
        var d = document.getElementById(e.id), y = e.yil && e.yil.miladi; if (!d || !y) return;
        var on = (e.yil.kesin ? "" : "≈ ") + y + " · ";
        var o = d.querySelector("summary>.ozet"), m = d.querySelector(":scope>p.mad:not(:has(a))");
        if (o && o.textContent.indexOf(on) !== 0) o.textContent = on + o.textContent;
        if (m && m.textContent.indexOf(on) !== 0) m.textContent = on + m.textContent;
      });
    }).catch(function () {});
  }
  function knSayac() {
    var re = { en: /(sourced relation|editorial mapping|research suggestion|no category mapping)/,
               pt: /(relação da fonte|mapeamento editorial|sugestão de pesquisa|sem mapeamento de categoria)/ }[dil()]
          || /(kaynaklı ilişki|editoryal eşleştirme|araştırma önerisi|kategori eşlemesi yok)/;
    [].forEach.call(document.querySelectorAll("a.kn-satir"), function (a) {
      if (a.querySelector(".ki")) return;
      [].slice.call(a.childNodes).forEach(function (n) { if (n.nodeType !== 3) return;
        var p = n.nodeValue.split(re); if (p.length < 2) return; var f = document.createDocumentFragment();
        p.forEach(function (s, i) { if (i % 2) f.appendChild(el("span", "kl", s)); else f.appendChild(document.createTextNode(s)); });
        a.replaceChild(f, n); });
      var g = null; [].slice.call(a.childNodes).forEach(function (c) { if (c.nodeType === 1 && c.className === "kn") return;
        if (!g || (c.nodeType === 1 && c.className === "kl")) { g = el("span", "ki"); a.appendChild(g); } g.appendChild(c); });
      var tx = function (n) { return n.textContent.replace(/\s+/g, " ").trim(); }, kn = a.querySelector(":scope>.kn");
      a.setAttribute("aria-label", [kn ? tx(kn) : ""].concat([].map.call(a.querySelectorAll(":scope>.ki"), tx)).filter(Boolean).join(", "));
    });
  }
  function alintiIsaret() {
    [].forEach.call(document.querySelectorAll("article p.cum"), function (p) {
      var ac = false, grup = [];
      function bitir() {
        if (!grup.length) return;
        var T = 0, Q = 0, E = 0, G = grup[grup.length - 1], son = G.t;
        grup.forEach(function (g) { T += g.t.length; Q += g.q; E += g.n; });
        var k = son.lastIndexOf("\u201d"), em = G.s.querySelectorAll(":scope>em"), sk = "", x = em.length ? em[em.length - 1].nextSibling : null;
        while (x) { sk += x.textContent; x = x.nextSibling; }
        sk = sk.trim(); var kuyruk = (em.length && sk.length < (k < 0 ? 1e9 : son.length - k - 1) ? sk : k < 0 ? "" : son.slice(k + 1)).replace(/\(\s*(?:s|p|pp)\.?[\s\u00a0]*[\d\u2013\-, ]+\)/g, "").replace(/^[\s.,;]+|[\s.,;]+$/g, "");
        if (T >= 90 && (E / T > .6 || Q / T > .6) && (kuyruk.length <= 80 || Math.max(E, Q) / T >= .75)) grup.forEach(function (g) { g.s.classList.add("al"); });
        grup = [];
      }
      [].forEach.call(p.querySelectorAll(":scope>span"), function (s) {
        var t = s.textContent.trim(), inq = ac, q = 0, i, c, n = 0;
        for (i = 0; i < t.length; i++) { c = t.charAt(i); if (c === "\u201c") inq = true; else if (c === "\u201d") inq = false; else if (c === '"') inq = !inq; else if (inq) q++; }
        [].forEach.call(s.querySelectorAll(":scope>em"), function (e) { n += e.textContent.length; });
        if (t.length) grup.push({ s: s, t: t, q: q, n: n });
        ac = inq; if (!ac) bitir();
      });
      bitir();
    });
  }
  function noktalama() {
    var art = document.querySelector("article"); if (!art) return;
    var w = document.createTreeWalker(art, NodeFilter.SHOW_TEXT, null), n,
        AB = /\b(Vols?|vol|nos?|pp?|ss?|çev)\.[ ]+(?=\d|~\d|[IVXLC]+\b)/g;
    while ((n = w.nextNode())) {
      var p = n.parentNode; if (p.closest && p.closest("[lang=ar],.ar,script,style,textarea,code,pre,p.kn a")) continue;
      var t = n.nodeValue, o = t
        .replace(/[ ]+\u2014[ ]+/g, "\u00A0\u2014 ")
        .replace(/(^|[\s(~])(\d{1,4})-(\d{1,4})(?=[\s).,;:]|$)/g, "$1$2\u2013$3")
        .replace(AB, function (m) { return m.replace(/[ ]+$/, "\u00A0"); });
      if (o !== t) n.nodeValue = o;
    }
    var REF = /(^|[\s(])(Vols?|vol|nos?|pp?|ss?|cap|art|fig|çev)\.\s*$/, TIT = /(^|[\s(])(Dr|Prof|Sr|Sra|St|Mr|Mrs)\.\s*$/;
    [].forEach.call(art.querySelectorAll("p.cum"), function (p) {
      for (var i = 0; i < p.children.length - 1; i++) {
        var a = p.children[i], b = p.children[i + 1]; if (a.tagName !== "SPAN" || b.tagName !== "SPAN" || a.lang || b.lang) continue;
        if (!(TIT.test(a.textContent) || (REF.test(a.textContent) && /^[\dIVXLC~(]/.test(b.textContent.trim())))) continue;
        a.appendChild(document.createTextNode(" ")); while (b.firstChild) a.appendChild(b.firstChild); p.removeChild(b); i--;
      }
    });
  }
  function akordeonGecis() {
    document.addEventListener("click", function (e) {
      var s = e.target.closest && e.target.closest("summary"); if (!s) return;
      var d = s.parentNode; if (!d || d.tagName !== "DETAILS") return;
      d.classList.add("m-anim"); void d.offsetHeight;
      clearTimeout(d._ma); d._ma = setTimeout(function () { d.classList.remove("m-anim"); }, 400);
    }, true);
  }
  // ---- 12. tur (2026-12-30, 3. tarama): arama/yardımcı sayfalar, erişilebilirlik, uzun okuma, grafik sayfalar. ----
  function sayfaNav() {
    var art = document.querySelector("article"); if (!art) return;
    var p = [].filter.call(art.querySelectorAll("details.kayit p.cum"), function (p) {
      var as = p.children; return as.length > 1 && [].every.call(as, function (a) { return a.tagName === "A"; }) && [].some.call(as, function (a) { return /^\d+$/.test(a.textContent.trim()); });
    })[0]; if (!p) return;
    var yol = location.pathname.replace(/\/?$/, "/");
    [].forEach.call(p.children, function (a) {
      var t = a.textContent.trim(); if (/^\d+$/.test(t)) { if (a.pathname.replace(/\/?$/, "/") === yol) a.setAttribute("aria-current", "page"); return; }
      a.className = "pn" + (/›\s*$/.test(t) ? " s" : "");
    });
    p.classList.add("sayfalar");
    p.setAttribute("role", "navigation"); p.setAttribute("aria-label", { tr: "Sayfalar", en: "Pages", pt: "Páginas" }[dil()]);
    [].forEach.call(p.children, function (a) { var t = a.textContent.trim(); a.setAttribute("aria-label", /^\d+$/.test(t) ? { tr: "Sayfa ", en: "Page ", pt: "Página " }[dil()] + t : t.replace(/[‹›]/g, "").trim()); });
    var ana = art.querySelector(":scope>p.sonraki.ana"); art.insertBefore(p, ana);
  }
  function hadisKonular() {
    var art = document.querySelector("article"), h1 = art && art.querySelector(":scope>h1"); if (!h1) return;
    var run = [].filter.call(art.querySelectorAll(":scope>p.mad"), function (p) { return p.compareDocumentPosition(h1) & 4 && p.children.length === 1 && /^\/hadis\/(?:(?:en|pt)\/)?[^\/]+\/$/.test(p.firstElementChild.getAttribute("href") || ""); });
    if (run.length < 4) return;
    var nav = el("nav", "konular"); nav.setAttribute("aria-label", { tr: "Konular", en: "Topics", pt: "Temas" }[dil()]);
    var yol = location.pathname.replace(/\d+\/$/, "");
    run.forEach(function (p) {
      var a = p.firstElementChild, m = a.textContent.trim().match(/^(.*?)\s+(\d+)$/);
      if (m) { a.textContent = m[1] + " "; a.appendChild(el("small", "", m[2])); }
      if (a.pathname.replace(/\/?$/, "/") === yol) a.setAttribute("aria-current", "page");
      nav.appendChild(a); p.parentNode.removeChild(p);
    });
    var ilk = art.querySelector(":scope>details.kayit") || art.querySelector(":scope>.sonraki.ana");
    art.insertBefore(nav, ilk);
  }
  function sureGecis() {
    var art = document.querySelector("article"); if (!art || !H.classList.contains("m-kuran")) return;
    var bos = art.querySelector(":scope>#kz-sureler:empty"), bh = bos && bos.previousElementSibling;
    if (bh && bh.tagName === "H2") bh.parentNode.removeChild(bh);
    var re = /\/kuran\/(?:(?:en|pt)\/)?(\d+)\/?$/, bu = +(location.pathname.match(re) || [])[1]; if (!bu) return;
    var p = [].filter.call(art.querySelectorAll(":scope>p.cum"), function (p) {
      return p.children.length && p.children.length <= 2 && [].every.call(p.children, function (a) { return a.tagName === "A" && re.test(a.getAttribute("href")); });
    })[0]; if (!p) return;
    var nav = el("nav", "cift");
    [].forEach.call(p.children, function (a) {
      var ad = a.textContent.trim().split(/\s+/).slice(2).join(" "), once = +a.getAttribute("href").match(re)[1] < bu;
      var k = el("a", once ? "o" : "s"); k.href = a.getAttribute("href"); k.appendChild(el("small", "", once ? "‹ " + ui("onc") : ui("son"))); k.appendChild(el("span", "", ad));
      nav.appendChild(k);
    });
    p.parentNode.insertBefore(nav, p); p.classList.add("nav-gizli");
  }
  function basaDon() {
    var son = document.querySelector("article>p.sonraki.ana"); if (!son) return;
    var b = el("button", "basa-don"); b.type = "button";
    b.innerHTML = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M7 12V3M3 6.5 7 2.5l4 4"/></svg>'; b.appendChild(document.createTextNode(ui("basa")));
    b.addEventListener("click", function () { scrollTo(0, 0); });
    son.parentNode.insertBefore(b, son);
    function yokla() { b.hidden = document.documentElement.scrollHeight < innerHeight * 5; }   // akordeon açılıp kapanınca yeniden ölçülür
    yokla(); addEventListener("toggle", yokla, true); addEventListener("resize", yokla); addEventListener("load", yokla);
  }
  function dizinSekme() {
    var p = document.querySelector("article>p.cum:first-child"); if (!p || !p.querySelector("a+a+a")) return;
    [].forEach.call(p.querySelectorAll("a"), function (a) { if (a.pathname.replace(/\/$/, "") === location.pathname.replace(/\/$/, "")) a.setAttribute("aria-current", "page"); });
  }
  function tabloYap() {
    var S = /[\u00a0 ]— /, ps = [].slice.call(document.querySelectorAll("article>p.mad")), i = 0, j, k, r;
    function n(p) { return p.textContent.split(S).length; }
    while (i < ps.length) { k = n(ps[i]); j = i; if (k < 3 || ps[i].nextElementSibling !== ps[i + 1]) { i++; continue; }
      while (j + 1 < ps.length && n(ps[j + 1]) === k && ps[j].nextElementSibling === ps[j + 1]) j++;
      if (j - i < 2) { i = j + 1; continue; }
      var t = document.createElement("table"), th = document.createElement("thead"), tb = document.createElement("tbody"), pc = [], mx = 1; t.className = "m-tablo";
      for (r = i + 1; r <= j; r++) { var c0 = ps[r].textContent.split(S), x0 = c0[c0.length - 1], m0 = /(\d+(?:,\d+)?)\s*%|%\s*(\d+(?:,\d+)?)/.exec(x0); var v0 = m0 ? parseFloat((m0[1] || m0[2]).replace(",", ".")) : 0; pc.push(v0); if (v0 > mx) mx = v0; }
      for (r = i; r <= j; r++) { var tr = document.createElement("tr"), c = ps[r].textContent.split(S);
        c.forEach(function (x, ci) { var e = document.createElement(r === i ? "th" : "td"); if (r === i) e.scope = "col"; e.textContent = x.trim();
          if (r !== i && ci === c.length - 1 && pc[r - i - 1] > 0) { e.className = "oran"; e.style.setProperty("--o", (pc[r - i - 1] / mx).toFixed(3)); }
          tr.appendChild(e); }); (r === i ? th : tb).appendChild(tr); }
      t.appendChild(th); t.appendChild(tb); ps[i].parentNode.insertBefore(t, ps[i]); for (r = i; r <= j; r++) ps[r].parentNode.removeChild(ps[r]); i = j + 1; }
  }
  function kunyeAyir() {
    var P = location.pathname.replace(/^\/(?:en|pt)\//, "/"), kt = P.match(/^\/dizin\/(?:(?:en|pt)\/)?(futuhat|fusus)\/$/); if (!kt) return;
    var ac = document.querySelectorAll("p.mad.sat>span.ac"), RE = /^((?:Cilt|Volume)\s\S+,\s(?:Kısım|Parte?)\s\d+(?:\s·\s(?:s|pp)\.[\u00a0 ][\d–-]+)?)\s+(\S[\s\S]*)$/;
    function bol(s, n) { var k = el("span", "kun", n); s.textContent = s.textContent.slice(n.length).replace(/^\s+/, ""); s.parentNode.insertBefore(k, s); }
    if (kt[1] === "futuhat") { [].forEach.call(ac, function (s) { var m = s.textContent.match(RE); if (m) bol(s, m[1]); }); return; }
    fetch("data/ibn-arabi/fusus-atlas-index.json").then(function (r) { return r.json(); }).then(function (j) {
      [].forEach.call(ac, function (s, n) { var f = j.fasses[n], hk = f && f.hikmet && (f.hikmet[dil()] || f.hikmet.tr), t = s.textContent, k = hk ? t.indexOf(hk) : -1; if (k > -1) bol(s, t.slice(0, k + hk.length)); });
    }).catch(function () {});
  }
  function gorselCila() {
    var P = location.pathname, art = document.querySelector("article"); if (!art) return;
    function dene(f) { try { f(); } catch (e) {} }
    // Kavram ve Dizin: bağlantı + açıklama satırı (başlık + en çok iki satır özet, tüm satır dokunma alanı)
    if (/(^|\/)(kavram|dizin)(\/|$)/.test(P)) dene(function () {
      [].forEach.call(art.querySelectorAll("p.mad"), function (p) {
        var a = p.firstElementChild; if (!a || a.tagName !== "A" || p.children.length !== 1 || (p.firstChild !== a && p.firstChild.textContent.trim())) return;
        var r = [].filter.call(p.childNodes, function (n) { return n !== a; }).map(function (n) { return n.textContent; }).join("").replace(/^\s*:\s*/, "").replace(/\s+/g, " ").trim();
        if (r.length < 3) return; [].filter.call(p.childNodes, function (n) { return n !== a; }).forEach(function (n) { p.removeChild(n); });
        var s = document.createElement("span"); s.className = "ac"; s.textContent = r; p.appendChild(s); p.classList.add("sat");
      });
    });
    // "Bağlantı: açıklama": tek bağlantılı satır -> başlık + özet (p.sat); çok bağlantılı -> iki katman (p.bs)
    dene(function () {
      [].forEach.call(document.querySelectorAll("p.mad"), function (p) {
        if (p.classList.contains("sat")) return;
        var a = p.firstElementChild, t = a && a.nextSibling;
        if (!a || a.tagName !== "A" || p.firstChild !== a || !t || t.nodeType !== 3 || !/\S/.test(t.nodeValue) || a.querySelector("strong,span")) return;
        if (p.children.length === 1) {
          var r = [].filter.call(p.childNodes, function (n) { return n !== a; }).map(function (n) { return n.textContent; }).join("").replace(/^\s*:\s*/, "").replace(/\s+/g, " ").trim();
          [].filter.call(p.childNodes, function (n) { return n !== a; }).forEach(function (n) { p.removeChild(n); });
          var sp = document.createElement("span"); sp.className = "ac"; sp.textContent = r; p.appendChild(sp); p.classList.add("sat");
        } else { t.nodeValue = t.nodeValue.replace(/^\s*:\s*/, ""); p.classList.add("bs"); }
      });
    });
    // Kavram sayfası: "Kaynak görünüm" bağlantısı kaynak listenin başına değil, o kavramın kendi satırına gider
    // (ontoloji: şimdiye dek ana sayfaya gidiyordu; esma/terimler: listenin başına).
    dene(function () {
      var m = /^(?:\/(en|pt))?\/kavram\/(ontoloji|esma|terimler)\/([^\/]+)\/?$/.exec(location.pathname); if (!m) return;
      var art = document.querySelector("article"); if (!art) return;
      var p = [].find.call(art.querySelectorAll(":scope>p:not([class])"), function (q) { return q.firstChild && q.firstChild.nodeType === 3 && /:\s*$/.test(q.firstChild.nodeValue) && q.querySelector(":scope>a"); });
      if (p) p.querySelector(":scope>a").setAttribute("href", (m[1] ? m[1] + "/" : "") + m[2] + "/" + m[3] + "/");
    });
    // Esmâ / Terimler / Ontoloji satırı açılınca altına "Kavram sayfası" bağlantısı (Fütûhât–Füsûs geçişleri, birlikte anılan esmâ).
    // Sayfa her kayıt için yok (Terimler'de 94/118); bu yüzden bağlantı yalnız HEAD isteği 200 dönerse eklenir.
    dene(function () {
      var m = /^(?:\/(en|pt))?\/(ontoloji|esma|terimler)\/?$/.exec(location.pathname); if (!m) return;
      var on = m[1] ? m[1] + "/" : "", T = { tr: "Kavram sayfası", en: "Concept page", pt: "Página do conceito" }[dil()];
      document.addEventListener("toggle", function (e) {
        var d = e.target; if (!d || d.tagName !== "DETAILS" || !d.open || !d.id || !d.classList.contains("kayit") || d.hasAttribute("data-kv")) return;
        d.setAttribute("data-kv", "");
        var u = on + "kavram/" + m[2] + "/" + d.id + "/";
        fetch(u, { method: "HEAD" }).then(function (r) {
          if (!r.ok) return;
          var p = el("p", "m-kv"), a = el("a", "", T); a.href = u; p.appendChild(a);
          d.insertBefore(p, d.querySelector(":scope>button.bolum-kapat"));
        }).catch(function () {});
      }, true);
    });
    // "c14k155" gibi ham kısım kodları → "Kısım 155" bağlantısı (Terimler 14, Sorular 5 yerde). Sonek (’te/’de) aynen kalır.
    dene(function () {
      var art = document.querySelector("article"); if (!art) return;
      var on = dil() === "tr" ? "" : dil() + "/", ad = { tr: "Kısım", en: "Part", pt: "Parte" }[dil()];
      var RE = /\bc(\d{1,2})k(\d{1,3})(?:[-–](\d{1,3}))?(?!\w)/g, w = document.createTreeWalker(art, NodeFilter.SHOW_TEXT), n, L = [];
      while ((n = w.nextNode())) if (/\bc\d{1,2}k\d{1,3}/.test(n.nodeValue) && !n.parentNode.closest("a,h1,h2,summary,script")) L.push(n);
      L.forEach(function (t) {
        var s = t.nodeValue, f = document.createDocumentFragment(), i = 0, m; RE.lastIndex = 0;
        while ((m = RE.exec(s))) {
          f.appendChild(document.createTextNode(s.slice(i, m.index)));
          var a = el("a", "", ad + "\u00a0" + m[2] + (m[3] ? "\u2013" + m[3] : "")); a.href = on + "futuhat/c" + m[1] + "k" + m[2] + "/"; f.appendChild(a);
          i = m.index + m[0].length;
        }
        f.appendChild(document.createTextNode(s.slice(i))); t.parentNode.replaceChild(f, t);
      });
    });
    // Kavram sayfası: 36'dan fazla âyet/hadis başvurusu varsa ilk 36'sı açık, kalanı "Tümünü göster (N)" arkasında (DOM silinmez, hidden).
    dene(function () {
      var T = { tr: ["Tümünü göster (%d)", "Daha az göster"], en: ["Show all (%d)", "Show fewer"], pt: ["Mostrar todos (%d)", "Mostrar menos"] }[dil()], ESIK = 36;
      [].forEach.call(document.querySelectorAll("article p.cum.ref"), function (p) {
        var sp = p.firstElementChild; if (!sp || p.nextElementSibling && p.nextElementSibling.classList.contains("ref-ac")) return;
        var ays = sp.querySelectorAll(":scope>span.ay"); if (ays.length < ESIK + 12) return;
        var rest = el("span", "ref-devam"), n = ays[ESIK].previousSibling; rest.hidden = true;
        while (n && n.nextSibling) rest.appendChild(n.nextSibling);   // ESIK. başvurudan öncesinin boşluğu açıkta kalır
        sp.appendChild(rest);
        var b = el("button", "bolum-sonraki ref-ac", T[0].replace("%d", ays.length)); b.type = "button"; b.setAttribute("aria-expanded", "false");
        b.addEventListener("click", function () { var ac = rest.hidden; rest.hidden = !ac; b.setAttribute("aria-expanded", String(ac)); b.firstChild.textContent = ac ? T[1] : T[0].replace("%d", ays.length); });
        p.parentNode.insertBefore(b, p.nextSibling);
      });
    });
    // Kavram sayfası: başlıksız üç-beş bağlantı satırına (nav) görünür etiket.
    dene(function () {
      if (!/\/kavram\/[^\/]+\/[^\/]+\/?$/.test(location.pathname)) return;
      var nav = document.querySelector("article>nav:not([class])"); if (!nav || nav.previousElementSibling && nav.previousElementSibling.classList.contains("m-nav-et")) return;
      var p = el("p", "m-nav-et", { tr: "İlgili kavramlar", en: "Related concepts", pt: "Conceitos relacionados" }[dil()]); nav.parentNode.insertBefore(p, nav);
    });
    dene(function () {
  if (!/\/elestiri-arkeolojisi\/$/.test(location.pathname)) return;
  var L = [].slice.call(document.querySelectorAll("article details.kayit[id]")), A = [], cnt = {};
  L.forEach(function (d, i) {
    var t = d.querySelector("summary h2").textContent.replace(/\u2011/g, "-").replace(/\s+/g, " ").trim(), w = t.split(" "), z = w[w.length - 1];
    [t].concat(w.length > 1 && z.length >= 5 ? [z] : []).forEach(function (a) { cnt[a] = (cnt[a] || 0) + 1; A.push([a, i]); });
  });
  A = A.filter(function (a) { return cnt[a[0]] === 1; }).sort(function (a, b) { return b[0].length - a[0].length; });
  var esc = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); };
  var re = new RegExp("(^|[^\\p{L}])(" + A.map(function (a) { return esc(a[0]); }).join("|") + ")(?![\\p{L}])", "u");
  var map = {}; A.forEach(function (a) { map[a[0]] = a[1]; });
  L.forEach(function (d, j) {
    var gor = {};
    [].forEach.call(d.querySelectorAll("p.cum"), function (p) {
      var w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, null), T = [], x;
      while ((x = w.nextNode())) if (!x.parentNode.closest("a")) T.push(x);
      T.forEach(function (n) {
        for (var g = 0; n && g < 6; g++) {
          var m = re.exec(n.nodeValue.replace(/\u2011/g, "-")), k = m && map[m[2]]; if (!m || k === j || gor[k]) break;
          gor[k] = 1;
          var r = n.splitText(m.index + m[1].length), son = r.splitText(m[2].length), a = document.createElement("a");
          a.className = "isl"; a.href = "#" + L[k].id; a.textContent = r.nodeValue; r.parentNode.replaceChild(a, r); n = son;
        }
      });
    });
  });
});
    dene(function () {
  if (!/\/kuran-dokusu\/$/.test(location.pathname)) return;
  var l = document.documentElement.lang === "en" ? "en" : document.documentElement.lang === "pt-BR" || document.documentElement.lang === "pt" ? "pt" : "tr",
    R = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI", "XXII", "XXIII", "XXIV", "XXV", "XXVI", "XXVII"],
    N = { fusus: { tr: "Füsûs · Fass", en: "Fuṣūṣ · Bezel", pt: "Fuṣūṣ · Engaste" }, fut: { tr: "Fütûhât · Cilt %c, Kısım %k", en: "Futūḥāt · Volume %c, Part %k", pt: "Futūḥāt · Volume %c, Parte %k" } };
  [].forEach.call(document.querySelectorAll("article details.kayit p.mad>a[href]"), function (a) {
    var h = a.getAttribute("href"), m = /fusus\/fs(\d+)\/?$/.exec(h), n = /futuhat\/c(\d+)k(\d+)\/?$/.exec(h), t;
    if (m) t = N.fusus[l] + " " + (R[+m[1]] || m[1]); else if (n) t = N.fut[l].replace("%c", R[+n[1]] || n[1]).replace("%k", n[2]); else return;
    var s = document.createElement("span"); s.className = "kd-yer"; s.textContent = t; a.parentNode.insertBefore(s, a.nextSibling);
  });
});
    // Hadis konu satırı: konu adı kendi satırında
    dene(function () {
      [].forEach.call(document.querySelectorAll("p.mad>a"), function (a) {
        var t = a.firstChild, s = a.querySelector(":scope>strong");
        if (!s || !t || t.nodeType !== 3 || !/\S/.test(t.nodeValue)) return;
        var k = document.createElement("span"); k.className = "kn"; k.textContent = t.nodeValue.trim(); a.replaceChild(k, t); a.classList.add("kn-satir");
      });
    });
    // Sûre satırı: no / ad / Arapça / künye
    dene(function () {
      [].forEach.call(document.querySelectorAll('p.mad>a[href^="/kuran/"]:not([href*="#"])'), function (a) {
        var ar = a.querySelector(".ar"); if (!ar || a.classList.contains("sr")) return;
        var on = a.firstChild.nodeValue || "", so = ar.nextSibling && ar.nextSibling.nodeValue || "";
        var m = on.match(/^\s*(\d+)\s+(.+?)\s*$/); if (!m) return;
        a.classList.add("sr");
        a.innerHTML = '<span class="sn">' + m[1] + '</span><span class="sa">' + m[2] + "</span>" + ar.outerHTML + '<span class="sm">' + so.trim() + "</span>";
      });
    });
    dene(ozetSatirlari); dene(ozetLead);   // akordeon satırının ikinci satırı
    dene(knSayac); dene(siraNo); dene(eserYil); dene(cekinceCevir);
    // Akademik künye kartı
    if (/akademik-kaynaklar/.test(P)) dene(function () {
      [].forEach.call(art.querySelectorAll("p.mad:has(>em)"), function (p) {
        if (p.classList.contains("kn") || p.querySelector('a:not([href*="doi.org"])')) return; var em = p.querySelector("em"); if (!em) return;
        var h = p.innerHTML, i = h.indexOf("<em>"), j = h.indexOf("</em>"); if (i < 0 || j < 0) return;
        var pre = h.slice(0, i).trim(), post = h.slice(j + 5), doi = (post.match(/<a [^>]*doi\.org[^>]*>.*?<\/a>/) || [""])[0];
        post = post.replace(doi, "").replace(/^\s*\.\s*/, "").trim();
        p.innerHTML = '<span class="t">' + em.outerHTML.replace("<em>", '<em style="font-style:normal">') + '</span><span class="y">' + pre.replace(/\.\s*$/, "") + '</span><span class="m">' + post + "</span>" + doi; p.classList.add("kn");
      });
    });
    dene(function () {
      [].forEach.call(art.querySelectorAll('p.mad.kn a[href*="doi.org"]'), function (a) {
        var t = a.parentNode.querySelector(".t"); if (t && !a.hasAttribute("aria-label")) a.setAttribute("aria-label", "DOI: " + t.textContent.trim());
      });
    });
    dene(function () {
      if (!/akademik-kaynaklar\//.test(P)) return;
      var d = dil(), cs = [].slice.call(art.querySelectorAll(":scope>p.cum"));
      var oku = cs.filter(function (p) { return /^(Nasıl okunur|How to read|Como ler)/.test(p.textContent.trim()); })[0];
      var secim = cs.filter(function (p) { return /^(Seçim ölçütü|Selection criterion|Critério de seleção)/.test(p.textContent.trim()); })[0];
      if (!oku || !secim) return;
      var sp = [].slice.call(oku.children);            // 4 cümle: grafiği anlatan 3'ü + "Veri: …" (sonuncu kalır)
      sp.slice(0, -1).forEach(function (s) { oku.removeChild(s); });
      var n = document.createElement("p"), s = document.createElement("span");
      s.textContent = {
        tr: "Telefonda grafik ve süzgeç yok. Seçilen 250 kaydın yalnız atıf sayısına göre ilk 60’ı burada listelenir; tamamı geniş ekran sürümünde.",
        en: "There is no graph or filter on the phone. Of the 250 selected records, only the 60 with the most citations are listed here; all of them are in the wide-screen version.",
        pt: "No celular não há gráfico nem filtros. Dos 250 registros selecionados, aqui aparecem só os 60 com mais citações; todos estão na versão para tela larga."
      }[d];
      n.className = "cum"; n.appendChild(s); secim.parentNode.insertBefore(n, secim.nextSibling);
    });
    dene(function () {
      if (!/\/hakkinda\/sozluk\/$/.test(P)) return;
      var d = dil(), ids = ["nefs","tovbe","mucahede","vera","zuhd","havf-reca","tevekkul","sukur","yakin","sabir","murakabe","riza","kulluk","istikamet","cemfark","fenabeka","tevhit","hayret"];
      var ad = {
        tr: ["Nefs","Tövbe","Mücâhede","Verâ","Zühd","Havf ve Recâ","Tevekkül","Şükür","Yakîn","Sabır","Murâkabe","Rızâ","Kulluk","İstikamet","Cem ve Fark","Fenâ ve Bekâ","Tevhid","Hayret"],
        en: ["The Soul","Repentance","Struggle","Scrupulousness","Asceticism","Fear and Hope","Reliance","Gratitude","Certainty","Patience","Vigilance","Contentment","Servanthood","Rectitude","Unity and Differentiation","Annihilation and Subsistence","Divine Unity","Bewilderment"],
        pt: ["A Alma","Arrependimento","Esforço","Escrúpulo","Ascetismo","Temor e Esperança","Confiança","Gratidão","Certeza","Paciência","Vigilância","Contentamento","Servidão","Retidão","Unidade e Diferenciação","Aniquilação e Subsistência","Unidade Divina","Espanto"]
      }[d], on = d === "tr" ? "/hal/#" : "/" + d + "/hal/#";
      [].forEach.call(art.querySelectorAll("section>p.mad:not(.sat)"), function (p) {
        var s = p.firstElementChild; if (!s || s.tagName !== "STRONG") return;
        var i = ad.indexOf(s.textContent.trim()); if (i < 0) return;
        var rest = p.textContent.slice(s.textContent.length).replace(/^\s*:\s*/, "");
        var a = document.createElement("a"), c = document.createElement("span");
        a.href = on + ids[i]; a.textContent = s.textContent.trim(); c.className = "ac"; c.textContent = rest;
        p.textContent = ""; p.appendChild(a); p.appendChild(c); p.classList.add("sat");
      });
    });
    dene(function () {
      if (!/\/hakkinda\/sozluk\/$/.test(P)) return;
      var sec = art.querySelector(":scope>section"); if (!sec) return;
      var rows = [].slice.call(sec.querySelectorAll(":scope>p.mad")); if (rows.length < 40) return;
      var d = dil(), loc = d === "pt" ? "pt-BR" : d === "en" ? "en" : "tr";
      var ART = { tr: /^(?:e[dlnrstzş]|[ae][dlnrstzş])-/i, en: /^(?:the |an? |[ae][dlnrstzş]-)/i, pt: /^(?:[ao]s? |[ae][dlnrstzş]-)/i }[d];
      var MAP = { Â: "A", Î: "İ", Û: "U", Ê: "E", Ô: "O", Ā: "A", Ī: "I", Ū: "U" };
      var col = new Intl.Collator(loc, { sensitivity: "base", ignorePunctuation: true });
      function ad(p) { var a = p.querySelector("a"); return (a || p).textContent.trim(); }
      function key(p) { return ad(p).replace(/^[‘’ʻʿʾ'"“”(\s]+/, "").replace(ART, "").replace(/^[‘’ʻʿʾ'"“”(\s]+/, ""); }
      function harf(k) { var c = k.charAt(0).toLocaleUpperCase(loc); return MAP[c] || c; }
      rows.forEach(function (p) { p.__k = key(p); }); rows.sort(function (a, b) { return col.compare(a.__k, b.__k); });
      var nav = document.createElement("nav"), son = "", h2 = sec.querySelector(":scope>h2"), frag = document.createDocumentFragment();
      nav.className = "harfler"; nav.setAttribute("aria-label", { tr: "Harfe atla", en: "Jump to letter", pt: "Ir à letra" }[d]);
      rows.forEach(function (p) {
        var h = harf(p.__k);
        if (h !== son) {
          son = h; var m = document.createElement("p"); m.className = "mad harf"; m.id = "harf-" + h; m.textContent = h; frag.appendChild(m);
          var a = document.createElement("a"); a.href = "#harf-" + h; a.textContent = h; nav.appendChild(a);
        }
        frag.appendChild(p);
      });
      sec.appendChild(frag); sec.insertBefore(nav, h2);
      nav.addEventListener("click", function (e) {   // geçmişe girdi eklemesin (sistem Geri'si sayfadan çıkar)
        var a = e.target.closest && e.target.closest("a"); if (!a) return; e.preventDefault();
        var t = document.getElementById(a.getAttribute("href").slice(1)); if (!t) return;
        t.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" });
        t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true });
      });
    });
    // Sahneler listesi: ad / künye / etkileşim türü
    dene(function () {
      if (!/\/sahneler\/((en|pt)\/)?$/.test(P)) return;
      [].forEach.call(document.querySelectorAll("article p.mad>a[href*='sahneler/']"), function (a) {
        if (a.classList.contains("sh")) return;
        var t = a.textContent.replace(/\s+/g, " ").trim(), tur = "";
        var m = /\s(Sürgülü|Dokunmalı|Slider|Touch|Com controle|Por toque)$/.exec(t); if (m) { tur = m[1]; t = t.slice(0, m.index); }
        var k = /\s(Fütûhât-ı Mekkiyye|Futūḥāt al-Makkiyya|Tercümânü['’]l-Eşvâk)/.exec(t); if (!k) return;
        a.classList.add("sh");
        a.innerHTML = '<span class="sh-ad"></span><span class="sh-kn"></span>' + (tur ? '<span class="sh-tur"></span>' : "");
        a.children[0].textContent = t.slice(0, k.index); a.children[1].textContent = t.slice(k.index + 1); if (tur) a.children[2].textContent = tur;
      });
    });
    // Kavram listesi: grup başına sayı; Kavram detay: yer satırları, çubuklar, numara listesi
    dene(function () {
      if (/(^|\/)kavram\/?$/.test(P)) [].forEach.call(document.querySelectorAll("article>section"), function (s) {
        var h = s.querySelector(":scope>h2"), n = s.querySelectorAll(":scope>p.sat").length; if (h && n) h.setAttribute("data-say", n);
      });
      if (!/\/kavram\/[^\/]+\/[^\/]+\/?$/.test(P)) return;
      [].forEach.call(art.querySelectorAll(":scope>section>p.mad:not(.sat)"), function (p) {
        var t = p.firstChild, a = p.querySelector(":scope>a"); if (!a || !t || t.nodeType !== 3 || !/:\s*$/.test(t.nodeValue)) return;
        var l = document.createElement("span"); l.className = "yl"; l.textContent = t.nodeValue.replace(/:\s*$/, ""); p.replaceChild(l, t); p.classList.add("yer");
        var r = a.nextSibling; if (r && r.nodeType === 3 && /\S/.test(r.nodeValue)) { var o = document.createElement("span"); o.className = "yo"; o.textContent = r.nodeValue.trim().replace(/^\(|\)$/g, ""); p.replaceChild(o, r); }
      });
      var rows = [].filter.call(art.querySelectorAll(":scope>section>p.sat"), function (p) { var c = p.querySelector(".ac"); return c && /^\(\d+\)$/.test(c.textContent.trim()); });
      var mx = Math.max.apply(null, rows.map(function (p) { return +p.querySelector(".ac").textContent.replace(/\D/g, ""); }).concat([1]));
      rows.forEach(function (p) { var c = p.querySelector(".ac"), n = +c.textContent.replace(/\D/g, ""); c.textContent = n; p.classList.add("kb"); p.style.setProperty("--o", (n / mx).toFixed(3)); });
      [].forEach.call(art.querySelectorAll(":scope>section>p.cum"), function (p) {
        if (!/^\s*\d+:\d+(,\s*\d+:\d+){5,}/.test(p.textContent)) return;
        p.classList.add("ref");
        var r = p.textContent.split(/\s*,\s*/).map(function (x) { var m = x.trim().match(/^(\d+):(\d+)$/); return m ? [+m[1], +m[2]] : null; });
        if (r.some(function (x) { return !x; })) return;
        r.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
        var on = dil() === "tr" ? "kuran/" : "kuran/" + dil() + "/", sp = document.createElement("span");
        r.forEach(function (x, n) {
          var k = document.createElement("span"), a = document.createElement("a"); k.className = "ay"; a.href = on + x[0] + "/#a" + x[1]; a.textContent = x[0] + ":" + x[1]; k.appendChild(a);
          if (n < r.length - 1) k.appendChild(document.createTextNode(",")); sp.appendChild(k); if (n < r.length - 1) sp.appendChild(document.createTextNode(" "));
        });
        p.textContent = ""; p.appendChild(sp);
      });
    });
    dene(alintiIsaret);
    dene(function () {   // sûre: grup sonunda "Devamı: Ayet 11–20"
      var T = { tr: "Devamı", en: "Continue", pt: "Continuar" }[dil()];
      var gs = [].slice.call(document.querySelectorAll("details.ayetg"));
      gs.forEach(function (d, i) {
        var n = gs[i + 1]; if (!n) return;
        var h = n.querySelector(":scope>summary>h2"); if (!h) return;
        var b = el("button", "bolum-sonraki"); b.type = "button";
        b.appendChild(el("span", "", T + ": " + h.textContent));
        b.addEventListener("click", function () { n.open = true; d.open = false; n.firstElementChild.scrollIntoView({ block: "start" }); });
        d.insertBefore(b, d.querySelector(":scope>button.bolum-kapat"));
      });
    });
    dene(function () {   // uzun giriş notu: ilk üç cümle açık, gerisi "Notun devamı" altında
      if (!/(^|\/)(elestiri-arkeolojisi|yolculuk)\/$/.test(location.pathname)) return;
      var art = document.querySelector("article"); if (!art) return;
      var p = [].find.call(art.querySelectorAll(":scope>p.cum"), function (e) { return e.textContent.length > 900; });
      if (p && p.children.length >= 5) {
        var d = el("details", "m-not"), s = el("summary", "", { tr: "Notun devamı", en: "Rest of the note", pt: "Resto da nota" }[dil()]), q = el("p", "cum");
        [].slice.call(p.children, 3).forEach(function (x) { q.appendChild(x); });
        d.appendChild(s); d.appendChild(q); p.parentNode.insertBefore(d, p.nextSibling);
      }
    });
    dene(dizinSekme); dene(tabloYap); dene(kunyeAyir);
    // İletişim: kabukta olmayan "Yaz" düğmesi (e-posta adresi düz metin değil; assets/iletisim.js tıklayınca kurar)
    if (/\/iletisim\/(?:(?:en|pt)\/)?$/.test(P)) dene(function () {
      var ps = art.querySelectorAll(":scope>p.cum"); if (ps.length < 2 || art.querySelector("[data-iletisim]")) return;
      var kn = { tr: ["Dost Arabî — mesaj", "Dost Arabî — düzeltme önerisi"], en: ["Dost Arabî — message", "Dost Arabî — suggested correction"], pt: ["Dost Arabî — mensagem", "Dost Arabî — sugestão de correção"] }[dil()];
      var pb = el("p", "baslat"), bt = el("button", "", ui("yaz")); bt.type = "button"; bt.setAttribute("data-iletisim", ""); bt.setAttribute("data-konu", kn[0]); bt.setAttribute("data-konu-hata", kn[1]); bt.setAttribute("data-dil", dil());
      pb.appendChild(bt); ps[1].parentNode.insertBefore(pb, ps[1].nextSibling);
      var sc = document.createElement("script"); sc.src = new URL("assets/iletisim.js", document.baseURI).href; document.head.appendChild(sc);
    });
    // Şemalar: köken halkası (veri: semalar-arsivi.json kok alanı; yeni iddia yok)
    if (/\/semalar\/?$/.test(P)) dene(function () {
      fetch("data/ibn-arabi/semalar-arsivi.json").then(function (r) { return r.json(); }).then(function (d) {
        var kok = {}, ad = {};
        d.ogeler.forEach(function (o) { kok[o.id] = o.kok; });
        Object.keys(d.kokenler).forEach(function (k) { ad[k] = d.kokenler[k].ad[dil()] || d.kokenler[k].ad.tr; });
        [].forEach.call(art.querySelectorAll("details.kayit"), function (dt) {
          var h = dt.querySelector("summary h2"); if (!h) return;
          var k = kok[dt.id], lejant = false;
          if (!k) Object.keys(ad).forEach(function (x) { if (h.textContent.trim() === ad[x]) { k = x; lejant = true; } });
          if (!k) return;
          dt.setAttribute("data-kok", k);
          if (!lejant) h.appendChild(el("span", "kh-sr", ", " + ad[k]));
        });
      }).catch(function () {});
    });
    // Sahne sayfası: telefon kabuğunda sahne yok, yerinde işaret
    dene(function () {
      var st = document.getElementById("stage"); if (!st || st.children.length || st.textContent.trim()) return;
      var k = el("div", "m-sahne-yok"), b = el("button", "", ui("genis")); b.type = "button";
      b.addEventListener("click", function () { try { sessionStorage.setItem("dost-genis", "1"); } catch (e) {} location.reload(); });
      k.appendChild(el("i")); k.lastChild.setAttribute("aria-hidden", "true"); k.appendChild(el("p", "", ui("sahneYok"))); k.appendChild(b); st.appendChild(k);
    });
    if (/(^|\/)(yolculuk|seyahat-atlasi)\/?$/.test(P)) art.classList.add("m-yol");
    // Liste sayfalarında sarmal sayaç: her kayıt bir nokta, açılan kayıt dolar
    if (/(^|\/)(hal|menziller|ontoloji|hocalar|eser-agi)\/?$/.test(P)) dene(function () {
      var L = [].slice.call(art.querySelectorAll("details.kayit")), n = L.length; if (n < 6 || n > 45) return;
      var NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"), D = [];
      svg.setAttribute("viewBox", "-36 -36 72 72"); svg.setAttribute("class", "m-sarmal"); svg.setAttribute("aria-hidden", "true");
      L.forEach(function (dt, i) {
        var t = i / Math.max(1, n - 1), a = -Math.PI / 2 + t * 1.25 * 2 * Math.PI, r = 31 - 17 * t;
        var c = document.createElementNS(NS, "circle"); c.setAttribute("cx", (r * Math.cos(a)).toFixed(1)); c.setAttribute("cy", (r * Math.sin(a)).toFixed(1)); c.setAttribute("r", "3");
        svg.appendChild(c); D.push(c);
        dt.addEventListener("toggle", function () { c.classList.toggle("a", dt.open); });
      });
      art.insertBefore(svg, art.firstChild);
      if (window.IntersectionObserver) {
        var io = new IntersectionObserver(function (es) { es.forEach(function (e) { D[L.indexOf(e.target)].classList.toggle("g", e.isIntersecting); }); }, { rootMargin: "-10% 0px -60% 0px" });
        L.forEach(function (dt) { io.observe(dt); });
      }
    });
    dene(tirnak);
    dene(noktalama);
    if (H.classList.contains("m-hadis")) { dene(hadisAkis); dene(hadisKonular); }
    dene(ayetNo);
    dene(sureGecis);
  }
  function hashAc() {
    if (y0 && !location.hash && scrollY < 5) scrollTo(0, y0);   // "kaldığın yer" konumu load'u beklemeden oturur
    var id = ""; try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) {} if (!id) return;
    var e = document.getElementById(id); if (!e) return;
    for (var d = e.closest("details"); d; d = d.parentNode && d.parentNode.closest ? d.parentNode.closest("details") : null) d.open = true;
    if (e.matches("section")) { var kd = e.querySelector(":scope>details.kayit"); if (kd) kd.open = true; }   // hedef bölümse kendi akordeonunu da aç
    e.scrollIntoView();
  }
  addEventListener("hashchange", hashAc);

  // ---- İnce ilerleme çizgisi (yalnız iki ekrandan uzun sayfalarda) ----
  var il = el("div", "ilerle"); il.setAttribute("aria-hidden", "true"); document.body.appendChild(il);
  var ilk = 0;
  function ilerle() { ilk = 0; var h = document.documentElement.scrollHeight - innerHeight; il.style.transform = "scaleX(" + (h > innerHeight ? Math.min(1, Math.max(0, scrollY / h)) : 0) + ")"; }
  addEventListener("scroll", function () { if (!ilk) ilk = requestAnimationFrame(ilerle); }, { passive: true });
  addEventListener("toggle", ilerle, true);
  // Ekranın alt yarısındaki satır açılınca gövde ekran dışında kalmasın: satırı üste getir
  document.addEventListener("click", function (e) {
    var s = e.target.closest && e.target.closest("details.kayit>summary"); if (!s) return;
    var d = s.parentNode;
    setTimeout(function () {
      if (!d.open || s.getBoundingClientRect().bottom <= innerHeight * .58) return;
      s.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
    }, 40);
  });
  addEventListener("load", ilerle);

  // ---- "Neredeyim" şeridi: uzun sayfada kaydırınca sayfa adı + içinde bulunulan başlık (süs; ekran okuyucuya gizli) ----
  var nere = el("div", "nere"), nb = el("b"), ni = el("i", "", "·"), ns = el("span"), nbas = [], nkum = [], nrec = 0, nh1 = null, nrows = [], nk = 0, nSon = null, nsay = el("em", "say");
  nere.setAttribute("aria-hidden", "true"); nere.appendChild(nb); nere.appendChild(ni); nere.appendChild(ns); document.body.appendChild(nere);
  function nereHazirla() { nh1 = document.querySelector("article h1"); nbas = [].slice.call(document.querySelectorAll("article h2")); if (nh1) nb.textContent = nh1.textContent;
    var u = document.querySelector("article>p.ust");
    if (u) { var P = u.textContent.split(" · "), l = /^(Cilt|Volume|Volumen)\b/i.test(P[1] || "") ? P[2] : P[1]; if (l) nb.textContent = l.replace(/,.*$/, "").trim(); }   // kısa künye: "Fass I", "Kısım CXLV"
    if (S === "esma/") nbas.forEach(function (h) { if (h.parentNode.nodeName === "ARTICLE") h.classList.add("g-yok"); });   // gövdesiz dört kayıt: bölüm etiketi değil, cümle satırı
    nbas = nbas.filter(function (h) { return !h.closest(".kaynak") && !h.classList.contains("g-yok"); });
    nrows = [].slice.call(document.querySelectorAll("article p.mad.sat[data-no], article p.mad > a.sr")).map(function (e) { return e.closest("p.mad"); });   // numaralı satır listeleri: şerit "no/toplam" gösterir
    nrec = 0; nkum = []; nbas.forEach(function (h) { if (h.closest("details.kayit")) nrec++; nkum.push(nrec); });   // sayaç yalnız gerçek kayıtları sayar
    if (!nsay.parentNode) nere.appendChild(nsay); }
  function nereYaz() {
    nk = 0; var goster2 = scrollY > 300 && nh1 && document.documentElement.scrollHeight > innerHeight * 2.5; nere.classList.toggle("var", !!goster2); if (!goster2) return;
    var lo = 0, hi = nbas.length - 1, r = -1; while (lo <= hi) { var m = (lo + hi) >> 1; if (nbas[m].getBoundingClientRect().top < 90) { r = m; lo = m + 1; } else hi = m - 1; }
    var t = r >= 0 ? nbas[r].textContent : ""; if (t !== nSon) { nSon = t; ns.textContent = t; ni.classList.toggle("bos", !t); }
    nsay.textContent = r < 0 ? "" : nrec ? (nkum[r] ? nkum[r] + "/" + nrec : "") : (r + 1) + "/" + nbas.length;
    if (nrows.length && (!nbas.length || /^kuran\/$/.test(S))) {
      var qa = 0, qz = nrows.length - 1, q = -1; while (qa <= qz) { var mm = (qa + qz) >> 1; if (nrows[mm].getBoundingClientRect().top < 90) { q = mm; qa = mm + 1; } else qz = mm - 1; }
      var rw = q >= 0 ? nrows[q] : null, no = rw && (rw.getAttribute("data-no") || (rw.querySelector(".sn") || {}).textContent);
      nsay.textContent = no ? no + "/" + nrows.length : "";
    }
  }
  addEventListener("scroll", function () { if (!nk) nk = requestAnimationFrame(nereYaz); }, { passive: true });

  // ---- Açılış dairesi: ana sayfa (kök, en/, pt/) site dışından/yenilemeyle açıldığında; site içi gezintide (menüden "Ana sayfa") çıkmaz ----
  function acilis() {
    if (H.getAttribute("data-rel") !== "") return;
    try { var nv0 = performance.getEntriesByType("navigation")[0]; if (nv0 && nv0.type === "back_forward") return; } catch (e) {}   // Geri ile dönünce açılış halkası yeniden çıkmasın
    try { if (document.referrer && new URL(document.referrer).origin === location.origin) return; } catch (e) {}
    var azalt = matchMedia("(prefers-reduced-motion:reduce)").matches;
    var o = el("div", "acilis" + (azalt ? " sakin" : "")); o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "O'ndan O'na");
    var sahne = el("div", "acilis__sahne"); sahne.setAttribute("role", "button"); sahne.tabIndex = 0; sahne.setAttribute("aria-label", "O'ndan O'na — " + { tr: "devam etmek için dokun", en: "tap to continue", pt: "toque para continuar" }[dil()]);
    sahne.innerHTML = '<svg class="acilis__halka" viewBox="0 0 300 300" aria-hidden="true"><circle class="iz" cx="150" cy="150" r="120"></circle><circle class="isik" cx="150" cy="150" r="120" transform="rotate(-90 150 150)"></circle><circle class="kivilcim" cx="150" cy="30" r="4"></circle></svg>';
    var yz = el("div", "acilis__yazi"); yz.setAttribute("lang", "tr");   // üç dil birlikte halkanın içinde (masaüstü karşılamasıyla aynı üç satır)
    [["tr", "O'ndan O'na"], ["en", "From Him to Him"], ["pt", "D'Ele a Ele"]].forEach(function (x) { var l = el("p", "acilis__satir acilis__satir--" + x[0], x[1]); l.setAttribute("lang", x[0] === "pt" ? "pt-BR" : x[0]); yz.appendChild(l); });
    sahne.appendChild(yz); o.appendChild(sahne);
        var dl = el("div", "acilis__diller"); dl.setAttribute("role", "group"); dl.setAttribute("aria-label", "Dil / Language / Idioma");
    [["tr", "TR", "TR – Türkçe"], ["en", "EN", "EN – English"], ["pt", "PT", "PT – Português"]].forEach(function (x) {
      var b = el("button", "", x[1]); b.type = "button"; b.setAttribute("aria-label", x[2]); b.setAttribute("aria-pressed", String(dil() === x[0]));
      b.addEventListener("click", function () { ls("dost-lang", x[0]); if (dil() === x[0]) bit(); else location.href = ONEK[x[0]] || "./"; }); dl.appendChild(b);
    });
    o.appendChild(dl);
    var gir = el("button", "acilis__gir", { tr: "Gir", en: "Enter", pt: "Entrar" }[dil()]); gir.type = "button"; o.appendChild(gir);   // tarama 5 / C-001: girişin nasıl yapıldığı görünür olsun (halkaya dokunmak da çalışmayı sürdürür)
    // Kendiliğinden kapanmaz: yalnız halkaya dokunmak, bir dil seçmek (ya da Enter/Boşluk/Esc) kapatır.
    function bit() { if (!o.parentNode) return; var oda = o.contains(document.activeElement); var fr = fab.getBoundingClientRect(); o.style.setProperty("--fx", Math.round(fr.left + fr.width / 2) + "px"); o.style.setProperty("--fy", Math.round(fr.top + fr.height / 2) + "px"); o.classList.add("bitti"); setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); H.classList.remove("kilit"); arka(false); if (oda) fab.focus({ preventScroll: true }); tema(H.getAttribute("data-tema") === "koyu" ? "dark" : "light"); }, 360); }
    o.addEventListener("click", function (e) { if (!e.target.closest(".acilis__diller")) bit(); });
    sahne.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); bit(); } });
    addEventListener("keydown", function (e) { if (e.key === "Escape") bit(); });
    H.classList.add("kilit"); o.setAttribute("aria-modal", "true"); arka(true); document.body.appendChild(o);
    o.addEventListener("keydown", function (e) { if (e.key !== "Tab") return; var f = [sahne, gir].concat([].slice.call(dl.querySelectorAll("button"))), i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && (i === f.length - 1 || i < 0)) { e.preventDefault(); f[0].focus(); } });
    sahne.focus({ preventScroll: true });
    var tcm = document.querySelector('meta[name="theme-color"]'); if (tcm) tcm.content = "#06070a";   // açılış koyu: tarayıcı çubuğu da
  }

  // ---- Bulunamayan adres: 404.html adresi ?p=…&g=yok ile ana sayfaya getirir. Telefon kabuğu bunu okur: dil önekliyse o dilin ana sayfasına gider, üstte "bulunamadı" notu çıkar. ----
  function yolBulunamadiNotu() {
    var T = { tr: ["Aradığın sayfa bulunamadı: ", "Sayfa bulunamadı — Dost Arabî"], en: ["We couldn't find the page: ", "Page not found — Dost Arabî"], pt: ["Não encontramos a página: ", "Página não encontrada — Dost Arabî"] };
    var q = new URLSearchParams(location.search), p = q.get("p");
    if (p && q.has("g") && H.getAttribute("data-rel") === "") {
      var m = /^\/(en|pt)(\/|$)/.exec(p), l = m ? m[1] : "tr";
      try { sessionStorage.setItem("dost-404", JSON.stringify({ p: p, t: Date.now() })); } catch (e) {}
      location.replace(l === "tr" ? "/" : "/" + l + "/"); return;
    }
    var z; try { z = JSON.parse(sessionStorage.getItem("dost-404") || "null"); } catch (e) { z = null; }
    if (!z || Date.now() - z.t > 15000) return;
    try { sessionStorage.removeItem("dost-404"); } catch (e) {}
    if (/[?&]y0=/.test(z.p)) { var yp = z.p.replace(/[?#].*$/, ""); ls("dost-m-gecmis", JSON.stringify(gecmisOku().filter(function (e) { return e.yol !== yp; }))); }   // "Kaldığım yer" kaydı artık var olmayan bir sayfayı gösteriyorsa listeden düşer
    var a = document.querySelector("main article") || document.querySelector("article"); if (!a) return;
    var d = el("div", "yolyok"), yt = el("span", "yy", T[dil()][0] + z.p.replace(/[?#].*$/, "").replace(/^\/(en|pt)(?=\/)/, "")), yb = el("button", "cdd yolara", ui("ara")); yb.type = "button"; yb.addEventListener("click", function () { ac("ara"); }); d.appendChild(yt); d.appendChild(yb); d.setAttribute("role", "status");
    a.insertBefore(d, a.firstChild); document.title = T[dil()][1];
  }
  // Kur'ân/hadis Arapçası: dil işareti (yazı tipi, yön ve ekran okuyucu için). Yalnız harflerinin çoğu Arapça olan span'lere.
  function arapcaIsaretle() {
    [].forEach.call(document.querySelectorAll("article p.cum > span"), function (sp) {
      if (sp.hasAttribute("lang")) return; var t = sp.textContent, ar = (t.match(/[\u0600-\u06FF]/g) || []).length, lat = (t.match(/[A-Za-zÇĞİÖŞÜçğıöşü]/g) || []).length;
      if ((ar > 3 && ar > lat * 2) || (ar > 0 && lat === 0 && !/[0-9]/.test(t))) sp.setAttribute("lang", "ar");
    });
  }
  if (/\/hadis\//.test(location.pathname)) H.classList.add("m-hadis");
  if (/\/kuran\//.test(location.pathname)) H.classList.add("m-kuran");
  kaynakKapat();
  akordeon();
  akordeonGecis();
  arapcaIsaretle();
  function yabanciBaglantiIsaretle() {
    [].forEach.call(document.querySelectorAll('main a[href*="yan-yana/en/"]'), function (a) { if (!a.hasAttribute("lang")) a.setAttribute("lang", "en"); });
    [].forEach.call(document.querySelectorAll('main a[href*="yan-yana/pt/"]'), function (a) { if (!a.hasAttribute("lang")) a.setAttribute("lang", "pt-BR"); });
  }
  yabanciBaglantiIsaretle();
  ayetGruplari();
  duzeltmeler();
  kitapSonu();
  basaDon();
  dizinCila();
  kuranCila();
  gorselCila();
  function kayitsizSayfaNotu() {
    var P = location.pathname;
    if (H.getAttribute("data-rel") !== "" || /^\/(?:(?:en|pt)\/)?$/.test(P) || /[?&]p=/.test(location.search)) return;
    var T = { tr: ["Bu sayfa bu cihazda kayıtlı değil ve şu an bağlantı yok; bu yüzden ana sayfayı gösteriyoruz.", "Yeniden dene"], en: ["This page isn't saved on this device and there is no connection right now, so we're showing the home page.", "Try again"], pt: ["Esta página não está salva neste dispositivo e não há conexão agora; por isso mostramos a página inicial.", "Tentar de novo"] };
    var m = /^\/(en|pt)\//.exec(P), l = m ? m[1] : "tr", a = document.querySelector("main article") || document.querySelector("article"); if (!a) return;
    H.classList.add("m-kayitsiz");
    var d = el("div", "yolyok"), yt = el("span", "yy", T[l][0]), yb = el("button", "cdd yolara", T[l][1]); yb.type = "button"; yb.addEventListener("click", function () { location.reload(); });
    d.appendChild(yt); d.appendChild(yb); d.setAttribute("role", "status"); a.insertBefore(d, a.firstChild);
    addEventListener("online", function () { location.reload(); });
  }
  yolBulunamadiNotu(); kayitsizSayfaNotu();
  devamKarti();
  yenile();
  veriBolumleri();
  hashAc();
  nereHazirla();
  ilerle();
  (function () {
    var k = kitapYolu(), u = document.querySelector("article > p.ust"), s = u && u.firstElementChild;
    if (!k || !s || s.querySelector("a")) return;
    var t = s.lastChild; if (!t || t.nodeType !== 3 || !/\s*·\s*$/.test(t.data)) return;
    t.data = t.data.replace(/\s*·\s*$/, "");
    var a = el("a", "ust-ana"); a.href = (ONEK[dil()] || "") + k + "/";
    while (s.firstChild) a.appendChild(s.firstChild);
    s.appendChild(a); s.appendChild(document.createTextNode(" ·"));
  })();
  dilYeriYukle();
  if (/[?&]g=ara\b/.test(location.search)) { try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) {} ac("ara"); }   // /arama/ adresi: menüdeki Ara görünümü
  // ---- 14. tur (tarama 9): sona eklenenler ----
  function dene(f) { try { f(); } catch (e) {} }
  // Arapça satır içi dil işareti (<bdi>: span blok olurdu)
  dene(function () {
    var m = document.querySelector("main"); if (!m) return;
    var H0 = "[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+", AR = new RegExp(H0 + "(?:[ \u00A0]+" + H0 + ")*", "g");
    var w = document.createTreeWalker(m, NodeFilter.SHOW_TEXT), dugum = [], n;
    while ((n = w.nextNode())) { if (n.parentElement.closest('[lang="ar"],[aria-hidden="true"],script,textarea')) continue; AR.lastIndex = 0; if (AR.test(n.nodeValue)) dugum.push(n); }
    dugum.forEach(function (t) {
      var f = document.createDocumentFragment(), x = t.nodeValue, i = 0, r; AR.lastIndex = 0;
      while ((r = AR.exec(x))) { if (r.index > i) f.appendChild(document.createTextNode(x.slice(i, r.index))); var sp = el("bdi", "ari", r[0]); sp.setAttribute("lang", "ar"); f.appendChild(sp); i = r.index + r[0].length; }
      if (i < x.length) f.appendChild(document.createTextNode(x.slice(i))); t.parentNode.replaceChild(f, t);
    });
  });
  // Landmark etiketleri
  dene(function () {
    [].forEach.call(document.querySelectorAll("nav.kapi"), function (n) { n.setAttribute("aria-label", { tr: "Eserler", en: "Works", pt: "Obras" }[dil()]); });
    [].forEach.call(document.querySelectorAll("nav.cift"), function (n) {
      n.setAttribute("aria-label", { tr: "Önceki ve sonraki bölüm", en: "Previous and next section", pt: "Seção anterior e próxima" }[dil()]);
      [].forEach.call(n.querySelectorAll("a"), function (a) { var k = a.querySelector("small"), y = a.querySelector("span"); if (k && y) a.setAttribute("aria-label", k.textContent.replace(/[‹›]/g, "").trim() + ": " + y.textContent.trim()); });
    });
  });
  // Yinelenen id'ler (kalıcı çözüm veride/üreticide olmalı)
  dene(function () { var say = {}; [].forEach.call(document.querySelectorAll("main details[id]"), function (d) { if (say[d.id]) d.id = d.id + "-" + (++say[d.id]); else say[d.id] = 1; }); });
  // Satır sonunda bölünmeyen kısa tireli sözcükler ve sayı aralıkları
  dene(function () {
    var kok = document.querySelector("article"); if (!kok) return;
    var on = /\d[–-]\d|\p{L}-\p{L}/u;
    var tw = document.createTreeWalker(kok, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      if (!on.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
      for (var p = n.parentNode; p && p !== kok; p = p.parentNode) { if (p.nodeType === 1 && (/^(SCRIPT|STYLE|BUTTON|SVG|TEXTAREA|D-NB)$/i.test(p.tagName) || p.getAttribute("lang") === "ar")) return NodeFilter.FILTER_REJECT; }
      return NodeFilter.FILTER_ACCEPT; } });
    var list = [], n; while ((n = tw.nextNode())) list.push(n);
    list.forEach(function (n) {
      var parts = n.nodeValue.split(/(\s+)/), degisti = false, fr = document.createDocumentFragment(), buf = "";
      parts.forEach(function (t) {
        var m = /^[“"‘(]*([\p{L}’']+)-([\p{L}’']+)[”"’),.;:!?]*$/u.exec(t), kisa = false;
        if (m) kisa = m[1].replace(/[’']/g, "").length <= 2 || m[2].replace(/[’']/g, "").length <= 2;
        if (kisa || /^[("“]*\d+[–-]\d+[)”",.;:]*$/.test(t)) { if (buf) { fr.appendChild(document.createTextNode(buf)); buf = ""; } var w = document.createElement("d-nb"); w.textContent = t; fr.appendChild(w); degisti = true; }
        else buf += t;
      });
      if (!degisti) return; if (buf) fr.appendChild(document.createTextNode(buf)); n.parentNode.replaceChild(fr, n);
    });
  });
  // Bölümü kapat: uzun açık bölümün sonunda
  (function () {
    var T = { tr: "Bölümü kapat", en: "Close section", pt: "Fechar seção" };
    document.addEventListener("toggle", function (e) {
      var d = e.target; if (!d || d.tagName !== "DETAILS" || !d.classList.contains("kayit")) return;
      var b = d.querySelector(":scope>button.bolum-kapat");
      if (!b) {
        b = el("button", "bolum-kapat"); b.type = "button";
        b.innerHTML = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 8.5 7 4.5l4 4"/></svg>'; b.appendChild(document.createTextNode(T[dil()]));
        b.addEventListener("click", function () { d.open = false; d.firstElementChild.scrollIntoView({ block: "start" }); });
        d.appendChild(b);
      }
      b.hidden = !d.open || d.getBoundingClientRect().height < innerHeight * 1.5;
    }, true);
  })();
  // Çizimi telefonda olmayan sayfalarda dürüst not
  dene(function () {
    var NS = { tr: "Çizimler telefonda yok; burada yalnız yazısı var.", en: "The drawings are not in the phone view; only their text is here.", pt: "Os desenhos não estão na visualização do celular; aqui há apenas o texto." };
    var BT = { tr: "Geniş ekran sürümü", en: "Wide-screen version", pt: "Versão para tela grande" }, D = dil();
    var P = location.pathname.replace(/^\/(?:en|pt)\//, "/"), art = document.querySelector("article"), h1 = art && art.querySelector(":scope>h1");
    if (h1 && !H.classList.contains("m-kayitsiz") && !document.getElementById("stage") && !art.querySelector(".m-cizim-yok") &&
        /^\/(esma|menziller|yolculuk|seyahat-atlasi|tasiyicilar|semalar|cizimler|terimler|sirlar|sorular|ontoloji|hocalar|eser-agi|kuran-dokusu|elestiri-arkeolojisi|berzah-ve-otesi|vahdet-ilkeleri|kavram|sahneler|fusus\/[^/]+|futuhat\/c\d+k\d+|miskat\/h1)\/?$/.test(P)) {
      var HR = { tr: "Harita telefonda çizilmiyor; düğümlerini burada liste olarak okuyorsun.", en: "The map is not drawn on a phone; you read its nodes here as a list.", pt: "O mapa não é desenhado no celular; aqui você lê seus nós como lista." };
      var HARITA = /^\/(esma|menziller|sirlar|ontoloji|yolculuk|seyahat-atlasi|sorular|eser-agi|kuran-dokusu|elestiri-arkeolojisi)\/?$/.test(P);
      var k = el("div", "m-cizim-yok"), b = el("button", "", BT[D]); k.setAttribute("role", "note"); b.type = "button";
      b.addEventListener("click", function () { try { sessionStorage.setItem("dost-genis", "1"); } catch (e) {} location.reload(); });
      var KP = { tr: "Notu kapat", en: "Dismiss note", pt: "Fechar nota" }, kx = el("button", "kapat", "×"), kk = "dost-m-cizimyok-kapali";
      kx.type = "button"; kx.setAttribute("aria-label", KP[D]);
      kx.addEventListener("click", function () { k.remove(); ls(kk, "1"); });   // 2026-12-31 tarama C3: kapatılınca hatırlanır
      k.appendChild(el("p", "", (HARITA ? HR : NS)[D])); k.appendChild(kx); if (!HARITA) k.appendChild(b);
      if (!ls(kk)) h1.parentNode.insertBefore(k, h1.nextSibling);
    }
  });
  // Şemalar: açılınca kendi özetini tekrar eden kayıtlar açılmaz
  dene(function () {
    if (!/^\/(?:(?:en|pt)\/)?(semalar|cizimler)\/?$/.test(location.pathname)) return;
    var n = function (x) { return String(x || "").replace(/[\s\u00a0]+/g, " ").trim(); };
    [].forEach.call(document.querySelectorAll("details.kayit"), function (dt) {
      var sm = dt.querySelector(":scope>summary"), oz = sm && sm.querySelector(".ozet"); if (!oz) return;
      var g = n([].filter.call(dt.children, function (c) { return c !== sm; }).map(function (c) { return c.textContent; }).join(" "));
      if (g && g === n(oz.textContent)) { dt.setAttribute("data-duz", ""); sm.addEventListener("click", function (e) { e.preventDefault(); }); dt.addEventListener("toggle", function () { if (dt.open) dt.open = false; }); }
    });
  });
  // Yakınlaştırma (pinch-zoom): metin sütunu görünen genişliğe yeniden akar; yatay kaydırma gerekmez
  (function () {
    var vv = window.visualViewport; if (!vv) return; var tm = 0, acik = false, sonX = -1, sonW = -1;
    function ustOge() { var es = document.querySelectorAll("article :is(h1,h2,h3,p,li,blockquote)"), i; for (i = 0; i < es.length; i++) { if (es[i].getBoundingClientRect().bottom > 4) return es[i]; } return null; }
    function uygula() {
      var s = vv.scale;
      if (s <= 1.06) { if (acik) { H.classList.remove("m-zoom"); H.style.removeProperty("--vvw"); H.style.removeProperty("--vvx"); H.style.removeProperty("--vvs"); acik = false; sonX = sonW = -1; } return; }
      var w = Math.floor(vv.width), x = Math.round(vv.offsetLeft + window.scrollX);
      if (acik && Math.abs(w - sonW) < 3 && Math.abs(x - sonX) < 3) return;
      var e = ustOge(), t0 = e ? e.getBoundingClientRect().top : 0;
      H.style.setProperty("--vvw", w + "px"); H.style.setProperty("--vvx", x + "px"); H.style.setProperty("--vvs", s.toFixed(2)); H.classList.add("m-zoom"); acik = true; sonW = w; sonX = x;
      if (e) { var d = e.getBoundingClientRect().top - t0; if (Math.abs(d) > 1) window.scrollBy(0, d); }
    }
    function planla() { clearTimeout(tm); tm = setTimeout(uygula, 200); }
    vv.addEventListener("resize", planla); vv.addEventListener("scroll", planla);
  })();
  dene(function () {
    var secs = [].slice.call(document.querySelectorAll("main section")).filter(function (x) { return x.querySelector(":scope>h2[data-say]"); });
    if (secs.length < 2 || document.querySelector("nav.m-gruplar")) return;
    var nav = document.createElement("nav"); nav.className = "konular m-gruplar";
    nav.setAttribute("aria-label", { tr: "Gruplara git", en: "Jump to group", pt: "Ir ao grupo" }[dil()]);
    var azalt = matchMedia("(prefers-reduced-motion: reduce)").matches;
    secs.forEach(function (x) {
      var h = x.querySelector(":scope>h2[data-say]"), a = document.createElement("a"); a.href = "#"; a.textContent = h.textContent + " ";
      var k = document.createElement("small"); k.textContent = h.getAttribute("data-say"); a.appendChild(k);
      a.addEventListener("click", function (e) { e.preventDefault(); x.scrollIntoView({ behavior: azalt ? "auto" : "smooth", block: "start" }); h.tabIndex = -1; h.focus({ preventScroll: true }); });
      nav.appendChild(a);
    });
    secs[0].parentNode.insertBefore(nav, secs[0]);
  });

  // ---- 16. tur (tarama 11) ----
  function kitapDevam() {
    if (!/^\/(?:(?:en|pt)\/)?(?:futuhat|fusus|miskat)\/$/.test(location.pathname)) return;
    var art = document.querySelector("article"), h1 = art && art.querySelector("h1"); if (!h1) return;
    var a = gecmisOku().filter(function (e) { return e.yol.indexOf(location.pathname) === 0 && e.yol !== location.pathname; })[0]; if (!a) return;
    var k = el("a", "dev"); k.href = a.yol + "?y0=" + a.y; k.appendChild(el("small", "", ui("devEt"))); k.appendChild(el("b", "", a.baslik));
    k.appendChild(el("span", "", pctYaz(a.p)));
    var cb = el("div", "cb"), i = el("i"); i.style.width = a.p + "%"; cb.appendChild(i); k.appendChild(cb);
    var ref = h1.nextElementSibling; ref = ref && ref.matches("p.cum") ? ref : h1; ref.parentNode.insertBefore(k, ref.nextSibling);
    var s = [].filter.call(art.querySelectorAll("p.mad>a:first-child"), function (x) { return new URL(x.href).pathname === a.yol; })[0];
    if (s) { s.parentNode.classList.add("son"); var d = s.closest("details"); if (d) d.open = true; }
  }
  function halDon() {
    if (H.getAttribute("data-rel") !== "hal/" || !document.getElementById("nefs") || !document.getElementById("hayret")) return;
    var T = { tr: ["Nefs’e dön", "Haritamızda Hayret’ten Nefs’e bir dönüş çiziyoruz; bu bizim okumamız."],
              en: ["Back to the Soul", "On our map we draw a return from Bewilderment to the Soul; this is our reading."],
              pt: ["De volta à Alma", "No nosso mapa traçamos um retorno do Espanto à Alma; esta é a nossa leitura."] }[dil()];
    var a = el("a", "don-bas"), s = el("span"); a.href = location.pathname + "#nefs";
    s.appendChild(el("b", "", T[0])); s.appendChild(el("small", "", T[1])); a.appendChild(s);
    var ref = document.querySelector("article > .basa-don") || document.querySelector("article > p.sonraki.ana");
    if (ref) ref.parentNode.insertBefore(a, ref);
  }
  
  dene(kitapDevam); dene(halDon);
  dene(function () {
/* m.js'e eklenir (tire.js'ten ÖNCE, DOMContentLoaded sonrası): metinde açık kalmış *işaretleme* yıldızlarını
   (*el-Mevâkıf*) <em>'e çevirir. Eşleşme paragraf düzeyindedir: m.js'in <d-nb> sarması yıldızları ayrı
   metin düğümlerine bölebilir, bu yüzden düğüm düğüm değil, birleşik metin üzerinden çalışılır. */
(function () {
  document.querySelectorAll("article p").forEach(function (p) {
    if (p.textContent.indexOf("*") < 0) return;
    var w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), map = [], s = "", n, m, hits = [];
    while ((n = w.nextNode())) { map.push({ n: n, o: s.length }); s += n.nodeValue; }
    var re = /\*([^*\n]{1,90}?)\*/g;
    while ((m = re.exec(s))) hits.push([m.index, m.index + m[0].length - 1]);   // [açılış*, kapanış*] karakter indeksleri
    function at(i) {
      for (var k = 0; k < map.length; k++)
        if (i >= map[k].o && i < map[k].o + map[k].n.nodeValue.length) return [map[k].n, i - map[k].o];
    }
    for (var h = hits.length - 1; h >= 0; h--) {
      var a = at(hits[h][0]), z = at(hits[h][1]);
      if (!a || !z) continue;
      z[0].deleteData(z[1], 1);
      a[0].deleteData(a[1], 1);
      var r = document.createRange();
      r.setStart(a[0], a[1]);
      r.setEnd(z[0], z[0] === a[0] ? z[1] - 1 : z[1]);
      var em = document.createElement("em");
      em.appendChild(r.extractContents());
      r.insertNode(em);
    }
  });
})();

/* m.js'e eklenir (DOMContentLoaded sonrası, yalnız <article> içinde): metindeki "-" tirelerini
   ayraç tiresine (—, sitenin Füsûs/Kaynak metinlerinde zaten kullandığı çizgi) çevirir; sözcük içi tire (Hakikat-i, el-Cîlî, 103-104) ASLA dokunulmaz. */
(function () {
  var A = document.querySelector("article");
  if (!A) return;
  var NB = "\u00a0", EN = "\u2014", ws = /\s/;
  var w = document.createTreeWalker(A, NodeFilter.SHOW_TEXT, {
    acceptNode: function (n) {
      return n.nodeValue.indexOf("-") < 0 || (n.parentNode.closest && n.parentNode.closest("[lang=ar],script,style"))
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    }
  });
  var nodes = [], n;
  while ((n = w.nextNode())) nodes.push(n);
  var blk = null, open = false, prev = " ";
  nodes.forEach(function (t) {
    var b = t.parentNode.closest("p,li,h1,h2,h3,blockquote,div") || A;
    if (b !== blk) { blk = b; open = false; prev = " "; }
    var s = t.nodeValue, o = "";
    for (var i = 0; i < s.length; i++) {
      var c = s[i], p = i ? s[i - 1] : prev, x = s[i + 1] || "";
      if (c === "-") {
        if (ws.test(p) && ws.test(x)) { o = i ? o.replace(/[ \t]+$/, "") + NB + EN : o + EN; open = false; continue; } // " - "
        if (ws.test(p) && x && !/[\d\-]/.test(x)) { o = (i ? o.replace(/[ \t]+$/, "") + NB : o) + EN + " "; open = true; continue; } // " -bir"
        if (open && p && !ws.test(p) && p !== "-" && (!x || ws.test(x) || /[.,;:)!?”’'"]/.test(x))) {         // "yaratmak- "
          o += NB + EN; open = false; continue; }
      }
      o += c;
    }
    if (o !== s) t.nodeValue = o;
    prev = s.slice(-1) || prev;
  });
})();

/* "Kaynak" künyelerinde ortak öneki ("Fütûhât-ı Mekkiyye, Cilt I, Kısım IX") ikincil satıra alır;
   ayırt edici kısım (bölüm adı + sayfa) kendi satırında, koyu. m.js'in <d-nb> sarmalarından SONRA çalışır. */
(function () {
  document.querySelectorAll(".kaynak p").forEach(function (p) {
    if (p.querySelector(".kn-on")) return;
    var tn = null;
    for (var n = p.firstChild; n; n = n.nextSibling)
      if (n.nodeType === 3 && /[\u00a0 ]\u2014 /.test(n.nodeValue)) { tn = n; break; }
    if (!tn) return;
    var m = /[\u00a0 ]\u2014 /.exec(tn.nodeValue), at = m.index, len = m[0].length;
    var r = document.createRange();
    r.setStart(p, 0); r.setEnd(tn, at);
    if (!r.toString().trim() || r.toString().length < 8) return;
    var on = document.createElement("span"); on.className = "kn-on"; on.appendChild(r.extractContents());
    /* extractContents tn'yi böler: kalan metin " — Beş Duyu…" p'nin ilk çocuğu olur */
    var rest = p.firstChild;
    rest.nodeValue = rest.nodeValue.slice(len);
    var dash = document.createElement("span"); dash.className = "kn-ay"; dash.textContent = " \u2014 ";   /* ekran okuyucuda ayraç kalır, görünmez */
    var ad = document.createElement("span"); ad.className = "kn-ad";
    while (p.firstChild) ad.appendChild(p.firstChild);
    p.append(on, dash, ad);
  });
})();

  });

  // ---- 17. tur (tarama 12) ----
  function dipnotAyir() {
    if (!H.classList.contains("m-kuran")) return;
    [].forEach.call(document.querySelectorAll("details.kayit>p.cum"), function (p) {
      var s = p.firstElementChild, t = s && s.firstChild, m;
      if (p.previousElementSibling && p.previousElementSibling.querySelector(":scope>span[lang=ar]")) {
        // meal paragrafı: metin içindeki [n] işaretleri üst simge
        [].forEach.call(p.querySelectorAll(":scope>span"), function (sp) {
          [].slice.call(sp.childNodes).forEach(function (n) {
            if (n.nodeType !== 3 || !/\[\d+\]/.test(n.nodeValue)) return;
            var parts = n.nodeValue.split(/(\[\d+\])/), f = document.createDocumentFragment();
            parts.forEach(function (x) {
              if (/^\[\d+\]$/.test(x)) { var u = document.createElement("sup"); u.className = "dm"; u.textContent = x; f.appendChild(u); }
              else if (x) f.appendChild(document.createTextNode(x));
            });
            sp.replaceChild(f, n);
          });
        });
        return;
      }
      if (t && t.nodeType === 3 && (m = /^\s*(\[\d+\])\s+/.exec(t.nodeValue))) {   // dipnot paragrafı
        var b = document.createElement("b"); b.className = "dno"; b.textContent = m[1];
        t.nodeValue = t.nodeValue.slice(m[0].length); s.insertBefore(b, t); p.classList.add("dn");
      }
    });
  }
  dene(dipnotAyir);
  function derecePar() {
    if (!H.classList.contains("m-hadis")) return;
    [].forEach.call(document.querySelectorAll("details.kayit"), function (d) {
      if (!d.querySelector(":scope>summary+p.cum>span[lang=ar]")) return;   // yalnız hadis kayıtları (Kaynak/Künye sayfalarındaki p.mad dizilerine dokunma)
      var k = [].slice.call(d.children), i = 0;
      function dz(x) { return x && x.matches("p.mad") && !x.querySelector("a"); }
      while (i < k.length) {
        if (!dz(k[i])) { i++; continue; }
        var j = i; while (j + 1 < k.length && dz(k[j + 1])) j++;
        var n = j - i + 1;
        if (n >= 6 && n % 3 === 0) {      // tablo: 3 sütun başlığı + satır başına 3 hücre
          var L = k.slice(i, i + 3), V = k.slice(i + 3, j + 1), ref = k[j].nextSibling, f = document.createDocumentFragment();
          V.forEach(function (v, q) {
            var e = q < 3 ? L[q] : L[q % 3].cloneNode(true);
            e.classList.add("dk"); v.classList.add("dv"); f.appendChild(e); f.appendChild(v);
          });
          d.insertBefore(f, ref);
        }
        i = j + 1;
      }
    });
  }
  dene(derecePar);
  dene(hadisOzet);
  function hadisOzet() {
    if (!H.classList.contains("m-hadis")) return;
    [].forEach.call(document.querySelectorAll("details.kayit"), function (d) {
      var o = d.querySelector(":scope>summary>.ozet"), k = d.querySelector(":scope>p.mad.dk"), v = d.querySelectorAll(":scope>p.mad.dv");
      if (!o || !k || v.length < 2 || o.textContent.trim() !== k.textContent.trim()) return;   // yalnız 'Kaynak' diye kalmış özet
      var g = v[1].cloneNode(true); [].forEach.call(g.querySelectorAll("[lang=ar]"), function (x) { x.remove(); });
      var t = g.textContent.replace(/\s+/g, " ").trim(), r = "";
      [].forEach.call(d.querySelectorAll(":scope>p.cum>span:first-child"), function (s) {
        var st = s.firstElementChild; if (r || !st || st.tagName !== "STRONG" || !/:\s*$/.test(st.textContent)) return;
        r = s.textContent.replace(st.textContent, "").replace(/\s+/g, " ").trim().split(/\.\s/)[0].replace(/\.$/, "");
      });
      o.textContent = "HadeethEnc: " + t + (r ? " \u00b7 " + r : "");
    });
  }
  var ETK = { tr: ["araştırma önerisi", "kaynaklı ilişki", "editoryal eşleştirme"], en: ["research suggestion", "sourced relation", "editorial mapping"], pt: ["sugestão de pesquisa", "relação da fonte", "mapeamento editorial"] };
  function rozetEtiket() {
    if (!H.classList.contains("m-hadis")) return;
    var L = ETK[dil()], tur = ["a", "k", "e"];
    [].forEach.call(document.querySelectorAll("details.kayit>p.cum, main.metin>article>p.cum"), function (p) {
      var s = p.firstElementChild, t = s && s.firstChild; if (!t || t.nodeType !== 3 || s.querySelector("strong")) return;   // özet satırı (strong'lu) dokunulmaz
      var v = t.nodeValue.replace(/\s+$/, "");
      for (var i = 0; i < 3; i++) {
        if (v === L[i]) { p.classList.add("etk-t"); var b0 = document.createElement("b"); b0.className = "etk etk-" + tur[i]; b0.textContent = v; s.replaceChild(b0, t); return; }
        if (v.indexOf(L[i] + " ") === 0) {
          var b = document.createElement("b"); b.className = "etk etk-" + tur[i]; b.textContent = L[i];
          t.nodeValue = v.slice(L[i].length + 1); s.insertBefore(b, t); p.classList.add("etk-s"); return;
        }
      }
    });
  }
  dene(rozetEtiket);
  function bosKonu() {
    if (!H.classList.contains("m-hadis")) return;
    // (1) arama kökündeki regex artığı: "ma.?rifet" → "ma’rifet, marifet" (.? = "arada isteğe bağlı tek karakter")
    [].forEach.call(document.querySelectorAll("article p.cum>span"), function (s) {
      var t = s.firstChild; if (!t || t.nodeType !== 3 || !/\.\?/.test(t.nodeValue)) return;
      t.nodeValue = t.nodeValue.replace(/([A-Za-zÂÎÛâîû]+)\.\?([A-Za-zÂÎÛâîû]+)/g, "$1\u2019$2, $1$2");
    });
    // (2) 0 hadisli konu hapları ve dizin satırları
    [].forEach.call(document.querySelectorAll("nav.konular a"), function (a) {
      var m = a.querySelector("small"); if (m && m.textContent.trim() === "0") a.classList.add("bos");
    });
    [].forEach.call(document.querySelectorAll("p.mad>a.kn-satir"), function (a) {
      var st = a.querySelector(".ki strong"); if (st && st.textContent.trim() === "0") a.classList.add("bos");
    });
  }
  dene(bosKonu);
  function noktaKirma() {
    // üst bilgi satırlarında " · " yeni satırın başına düşmesin: ayraç öncekiyle (yazılmaz boşlukla) bağlı kalır
    [].forEach.call(document.querySelectorAll("article p.cum>span"), function (s) {
      if (s.closest("[lang=ar]")) return;
      [].forEach.call(s.childNodes, function (n) { if (n.nodeType === 3 && n.nodeValue.indexOf(" \u00b7 ") > -1) n.nodeValue = n.nodeValue.replace(/ \u00b7 /g, "\u00a0\u00b7 "); });
    });
  }
  dene(noktaKirma);
  function konuSeridi() {
    var a = document.querySelector("html.m-hadis nav.konular a[aria-current]"); if (!a) return;
    var n = a.parentNode; n.scrollLeft = Math.max(0, a.offsetLeft - n.clientWidth / 2 + a.offsetWidth / 2);
  }
  dene(konuSeridi);
  function ipucuAlt() {
    if (!H.classList.contains("m-hadis")) return;
    var ds = [].slice.call(document.querySelectorAll("main.metin>article>details.kayit"));
    ds.forEach(function (d, i) {
      if (i < 2 || i === ds.length - 1) return;                       // ilk: kategoriler, son: Künye
      function hadis(x) { return !!x.querySelector(":scope>summary+p.cum>span[lang=ar]"); }   // Arapça metinle başlayan = hadisin kendisi
      if (!hadis(d) && hadis(ds[i - 1])) d.classList.add("ipucu");
    });
  }
  dene(ipucuAlt);
  dene(function () {
    var L = dil();
    // Ana sayfa: Dost'u kısaca tanıt, duruşu söyle (yeni metin bizim ağzımızdan, ikinci bir otorite sesi değil)
    if (H.getAttribute("data-rel") === "") {
      var g = document.querySelector("article>p.giris"), bb = document.querySelector("article>p.baslat a");
      if (g && bb && !document.querySelector("p.niyet")) {
        var TN = { tr: ["Sitede ona kısaca “Dost” diyoruz. Dost’u anlamaya çalışıyoruz; anlamakta zorlanıyoruz.", "Nasıl okunur →"],
                   en: ["Here we simply call him “Dost”. We are trying to understand Dost; we find it hard.", "How to read →"],
                   pt: ["Aqui o chamamos simplesmente de “Dost”. Procuramos compreender Dost; custa-nos.", "Como ler →"] }[L];
        var pn = el("p", "niyet"); pn.appendChild(document.createTextNode(TN[0] + " "));
        var an = el("a", "", TN[1]); an.href = bb.getAttribute("href").replace("hakkinda/nereden-baslamali/", "nasil-okunur/"); pn.appendChild(an);
        g.parentNode.insertBefore(pn, g.nextSibling);
      }
    }
    // Nereden başlamalı: telefonda olmayan çizim/panel vaadi yerine telefonda gerçekten olan
    var YV = { "kavram/ontoloji/dhat/": { tr: "Çemberin tepesindeki düğüm: Zât. Telefonda harita yok; yazılı sayfası var.", en: "The node at the top of the circle: the Essence. No map on a phone; its written page is there.", pt: "O nó no topo do círculo: a Essência. Sem mapa no celular; há a página escrita." },
      "kavram/ontoloji/kalp/": { tr: "Zât’a dönüşün başladığı düğüm: Kalp. Telefonda çizim yok; yazılı sayfası var.", en: "The node where the return to the Essence begins: the Heart. No drawing on a phone; its written page is there.", pt: "O nó em que começa o retorno à Essência: o Coração. Sem desenho no celular; há a página escrita." },
      "kavram/terimler/berzah/": { tr: "Bir terim: Berzah — iki tarafın birlikte bulunduğu yer. Telefonda çizim yok.", en: "A term: Barzakh — where both sides are together. No drawing on a phone.", pt: "Um termo: Barzakh — onde os dois lados estão juntos. Sem desenho no celular." } };
    [].forEach.call(/nereden-baslamali/.test(S) ? document.querySelectorAll("article p.mad.sat") : [], function (p) {   // yalnız bu sayfa: /kavram/ listesindeki özetler ezilmesin
      var a = p.querySelector("a"), sp = p.querySelector("span.ac"); if (!a || !sp) return;
      var t = YV[a.getAttribute("href").replace(/^(en|pt)\//, "")]; if (t && t[L]) sp.textContent = t[L];
    });
    if (S === "sorular/") {   // telefonda hedefte harita yok, yazılı sayfa var
      var HE = { tr: [[/^(.+?) hâlini haritada gör$/, "$1 hâlini Hâller sayfasında oku"], [/^Hâller Haritası’nı (.+?)’ten başlat$/, "Hâller sayfasını $1’ten oku"], [/^Esmâ haritasını (.+?)’tan başlat$/, "Esmâ sayfasını $1’tan oku"]],
                 en: [[/^See the state of (.+?) on the map$/, "Read the state of $1 on the States page"], [/^Start the Map of States from the (.+)$/, "Read the States page from the $1"], [/^Start the Names map from the (.+)$/, "Read the Names page from the $1"]],
                 pt: [[/^Veja o estado de (.+?) no mapa$/, "Leia o estado de $1 na página Estados"], [/^Iniciar o Mapa dos Estados pela (.+)$/, "Ler a página Estados a partir da $1"], [/^Iniciar o mapa dos Nomes pela (.+)$/, "Ler a página Nomes a partir da $1"]] }[L];
      [].forEach.call(document.querySelectorAll("details.kayit>p.mad>a"), function (a) { var t = a.textContent.trim(); HE.some(function (r) { if (r[0].test(t)) { a.textContent = t.replace(r[0], r[1]); return true; } }); });
    }
    // Hitap: sen
    if (L === "tr") {
      var RH = [["İstediğiniz durakta durabilir, istediğiniz yerden ayrılabilirsiniz", "İstediğin durakta durabilir, istediğin yerden ayrılabilirsin"], ["karşınıza çıkıyor", "karşına çıkıyor"], ["Kısmın kendi kayıtlarını okuyun", "Kısmın kendi kayıtlarını oku"], ["Bir hata gördüyseniz", "Bir hata gördüysen"]];
      var wk = document.createTreeWalker(document.querySelector("article") || document.body, NodeFilter.SHOW_TEXT, null), nd;
      while ((nd = wk.nextNode())) { var vv = nd.nodeValue; RH.forEach(function (r) { if (vv.indexOf(r[0]) > -1) vv = vv.replace(r[0], r[1]); }); if (vv !== nd.nodeValue) nd.nodeValue = vv; }
    }
    // Dost düğmesinin ilk kullanım ipucu (bir kez)
    if (!document.querySelector(".acilis") && !ls("dost-m-fabip") && fab && document.body.contains(fab)) {
      var ft = { tr: "Menü, arama ve içindekiler burada", en: "Menu, search and contents are here", pt: "Menu, busca e índice estão aqui" }[L];
      setTimeout(function () {
        if (document.querySelector(".acilis") || H.classList.contains("yay-acik") || sh.classList.contains("acik")) return;
        var fp = el("p", "fab-ip", ft); fp.setAttribute("role", "status"); document.body.appendChild(fp);
        var r = fab.getBoundingClientRect(); fp.style.bottom = (innerHeight - r.bottom + (r.height - 40) / 2) + "px";
        requestAnimationFrame(function () { fp.classList.add("var"); }); ls("dost-m-fabip", "1");
        function fk() { fp.classList.remove("var"); setTimeout(function () { fp.remove(); }, 300); }
        fab.addEventListener("click", fk, { once: true });
        var fz = Date.now();
        function fs2() { if (Date.now() - fz > 1200) { removeEventListener("scroll", fs2); fk(); } }
        addEventListener("scroll", fs2, { passive: true });
        setTimeout(fk, 4500);
      }, 1500);
    }
  });
/* tarama 13: hareketler-dokunmatik-dil */
dene(function () {
  if (H.getAttribute("data-rel") !== "hakkinda/nasil-okunur/") return;
  var L = dil();
  // [eski etiket önekleri (üç dil), yeni etiket, yeni gövde]  — sıra sayfadaki p.mad sırasıdır
  var S = {
    tr: [["Yaklaşmak", "Yaklaşmak", "İki parmakla açıp kapamak. Telefonda yakınlaşma yazılı sayfayı büyütür; haritalar bu kabukta yok."],
         ["Geri çekilmek", "Geri çekilmek", "Telefonda ortala düğmesi yok, çünkü harita yok. Sayfanın başına dönmek için “Başa dön” var."],
         ["Esc", "Bir adım geri", "Telefonun geri tuşu (masaüstünde Esc). Her seferinde yalnız bir adım: önce açık menü ya da panel, sonra önceki sayfa."],
         ["Değinmek", "Değinmek", "Telefonda üzerine gelmek yok. Masaüstünde üzerine gelince tıklamanın küçük bir önizlemesi görünür; burada doğrudan dokunulur."],
         ["Seçmek", "Seçmek", "Dokunmak. Yalnızca o öğe açılır; başka bir bölüme habersiz geçilmez."],
         ["Harita ya da liste", "Haritalar", "Haritalar yalnız geniş ekranda var. Telefonda aynı kayıtların yazılı sayfaları ve listeleri açılır."]],
    en: [["Drawing near", "Drawing near", "Pinch with two fingers. On a phone, zooming enlarges the written page; the maps are not in this phone version."],
         ["Stepping back", "Stepping back", "There is no recentre button on a phone, because there is no map. “Back to top” returns you to the start of the page."],
         ["Esc", "One step back", "The phone’s back key (Esc on a desktop). One step at a time: first the open menu or panel, then the previous page."],
         ["Touching lightly", "Touching lightly", "There is no hovering on a phone. On a desktop, hovering shows a small preview of what a click would open; here you simply tap."],
         ["Choosing", "Choosing", "Tap. Only that item opens; you are never moved to another section without notice."],
         ["Map or list", "Maps", "The maps exist only on a wide screen. On a phone, the written pages and lists of the same records open instead."]],
    pt: [["Aproximar-se", "Aproximar-se", "Pinça com dois dedos. No telefone, aproximar amplia a página escrita; os mapas não estão nesta versão para telefone."],
         ["Recuar", "Recuar", "No telefone não há botão de recentrar, porque não há mapa. “Voltar ao topo” leva ao início da página."],
         ["Esc", "Um passo atrás", "A tecla voltar do telefone (Esc no computador). Um passo de cada vez: primeiro o menu ou painel aberto, depois a página anterior."],
         ["Tocar de leve", "Tocar de leve", "No telefone não há passar o cursor. No computador, passar o cursor mostra uma pequena prévia do que um clique abriria; aqui basta tocar."],
         ["Escolher", "Escolher", "Tocar. Só esse item abre; ninguém é levado a outra seção sem aviso."],
         ["Mapa ou lista", "Mapas", "Os mapas existem só em tela larga. No telefone abrem, no lugar, as páginas escritas e as listas dos mesmos registros."]]
  }[L];
  var ps = [].slice.call(document.querySelectorAll("article.m-ak-ok>p.mad"));
  S.forEach(function (r) {
    var p = ps.filter(function (x) { return x.textContent.indexOf(r[0]) === 0; })[0]; if (!p) return;
    p.textContent = ""; var b = document.createElement("strong"); b.className = "et"; b.textContent = r[1];
    p.appendChild(b); p.appendChild(document.createTextNode(" " + r[2]));
  });
  var EK = { tr: ["Dil", "Yazı boyutu", "Çevrimdışı okuma"], en: ["Language", "Text size", "Offline reading"], pt: ["Idioma", "Tamanho do texto", "Leitura offline"] }[L];
  ps.forEach(function (p) {   // metni değişmeyen "Ayrıca" satırları: yalnız etiketi ayrılır
    if (p.querySelector("strong.et")) return;
    EK.forEach(function (e) { var t = p.textContent; if (t.indexOf(e + " ") !== 0) return;
      p.textContent = ""; var b = document.createElement("strong"); b.className = "et"; b.textContent = e; p.appendChild(b); p.appendChild(document.createTextNode(" " + t.slice(e.length + 1))); });
  });
  var cs = [].slice.call(document.querySelectorAll("article.m-ak-ok>p.cum>span")), CC = {
    tr: ["Haritalardaki çizim dili sabittir", "Masaüstündeki haritalarda çizim dili sabittir"],
    en: ["The drawing language of the maps", "On the desktop maps, the drawing language"],
    pt: ["A linguagem de desenho dos mapas", "Nos mapas do computador, a linguagem de desenho"] }[L];
  cs.forEach(function (s) { if (s.textContent.indexOf(CC[0]) === 0) s.textContent = s.textContent.replace(CC[0], CC[1]); });
});

/* tarama 13: kapsam-olmayan-sekiller */
dene(function () {
  if (H.getAttribute("data-rel") !== "hakkinda/kapsam/") return;
  var L = dil(), A = document.querySelector("article.m-ak-ok"); if (!A) return;
  var T = { tr: ["Fütûhât’ın 18 cildi aşağıdaki tabloda.", "Her satır bir cilt; son sütun, o ciltte sitedeki Türkçe metnin kaynak metne oranını gösterir, oranın altındaki çizgi de onunla birlikte uzar.", "Kitabın yirmi yedi fassı kendi sırasıyla Füsûs sayfasında. Sarmal gösterim telefonda yok."],
            en: ["The 18 volumes of the Futuhat are in the table below.", "Each row is a volume; the last column shows the ratio of the site’s Turkish text to the source text in that volume, and the line under it grows with the ratio.", "The book’s twenty-seven chapters, in the book’s own order, are on the Fusus page. The spiral view is not on a phone."],
            pt: ["Os 18 volumes do Futuhat estão na tabela abaixo.", "Cada linha é um volume; a última coluna mostra a razão entre o texto turco do site e o texto-fonte naquele volume, e o traço sob ela cresce com a razão.", "Os vinte e sete capítulos do livro, na ordem do próprio livro, estão na página do Fusus. A vista em espiral não existe no telefone."] }[L];
  var cs = A.querySelectorAll("p.cum>span");
  [].forEach.call(cs, function (s) {
    var x = s.textContent;
    if (/halkada|on one ring|em um anel/.test(x)) s.textContent = T[0] + " ";
    else if (/Her daire|Each circle|Cada círculo/.test(x)) s.textContent = T[1] + " ";
    else if (/kendi sırasıyla bir sarmalda|on a spiral|numa espiral/.test(x)) s.textContent = T[2] + " ";
    else if (/Her düğüm bir fass|Each node is a chapter|Cada nó é um capítulo|Bir düğüme dokununca|Touching a node|Ao tocar num nó|Klavyede ok|On a keyboard|No teclado, as setas/.test(x)) s.parentNode.removeChild(s);
  });
  // "Her sayı kendi bölümünü açar" doğru olsun: 15 satır, sırayla gerçek bölümlere bağlanır
  var HY = ["futuhat/", "fusus/", "miskat/", "kavram/", "terimler/", "esma/", "hal/", "ontoloji/", "sirlar/", "sorular/", "eser-agi/", "seyahat-atlasi/", "menziller/", "hakkinda/siirler/", "elestiri-arkeolojisi/"],
      on = { tr: "", en: "en/", pt: "pt/" }[L], ps = [];
  [].forEach.call(A.querySelectorAll("h2"), function (x, i, all) {
    if (/^(Sitedeki kayıtlar|Records on the site|Registros no site)$/.test(x.textContent)) { var n = x.nextElementSibling; n = n && n.nextElementSibling; while (n && n.matches("p.mad")) { ps.push(n); n = n.nextElementSibling; } }
  });
  ps.forEach(function (p, i) { if (!HY[i] || p.querySelector("a")) return; var a = document.createElement("a"); a.href = on + HY[i]; a.textContent = p.textContent; p.textContent = ""; p.appendChild(a); });
});

/* tarama 13: kunye-baglantisi */
dene(function () {
  var r = H.getAttribute("data-rel"), L = dil();
  // (a) Hareketler sayfasının son satırı: bağlantı olsun (künye sayfası /nasil-okunur/)
  if (r === "hakkinda/nasil-okunur/") {
    var AD = { tr: "Nasıl okunur", en: "How to read", pt: "Como ler" }[L];
    [].forEach.call(document.querySelectorAll("article.m-ak-ok>p.cum>span"), function (s) {
      var t = s.firstChild; if (!t || t.nodeType !== 3 || t.nodeValue.indexOf(AD) < 0 || s.querySelector("a")) return;
      var i = t.nodeValue.lastIndexOf(AD), a = document.createElement("a");
      a.href = ({ tr: "", en: "en/", pt: "pt/" }[L]) + "nasil-okunur/"; a.textContent = AD;
      t.nodeValue = t.nodeValue.slice(0, i); s.appendChild(a);
    });
  }
  // (b) Hakkında girişine künye satırı (Kaynakça'dan sonra)
  if (r === "hakkinda/") {
    var ref = document.querySelector('p.mad.sat a[href$="hakkinda/kaynakca/"]'); if (!ref) return;
    var kp = ref.parentNode.cloneNode(true), ka = kp.querySelector("a"), ks = kp.querySelector("span.ac");
    ka.setAttribute("href", ({ tr: "", en: "en/", pt: "pt/" }[L]) + "nasil-okunur/");
    ka.textContent = { tr: "Künye", en: "About this site", pt: "Sobre este site" }[L];
    ks.textContent = { tr: "Bu sitenin ne olduğu, hangi çeviriden okuduğumuz, neleri henüz yapmadığımız ve lisans.", en: "What this site is, which translation we read from, what we have not yet done, and the licence.", pt: "O que este site é, de qual tradução lemos, o que ainda não fizemos e a licença." }[L];
    ref.parentNode.parentNode.insertBefore(kp, ref.parentNode.nextSibling);
  }
});

/* tarama 13: okuma-yollari-yigin */
dene(function () {
  if (H.getAttribute("data-rel") !== "hakkinda/okuma-yollari/") return;
  var A = document.querySelector("article.m-ak-ok"); if (!A) return;
  [].slice.call(A.querySelectorAll("h2")).forEach(function (h) {
    var ps = [], n = h.nextElementSibling; while (n && n.matches("p.cum")) { ps.push(n); n = n.nextElementSibling; }
    var u = ps.filter(function (p) { return p.textContent.trim() !== "→"; });   // yalnız ok içeren satır: süs, işlevsiz
    var kartlar = [], k;
    u.forEach(function (p, i) { var t = p.textContent.trim(); if (/^[A-ZÇĞİÖŞÜ0-9 .’'\-]{3,}$/.test(t) && t === t.toUpperCase() && t.length < 24) { k = { e: p, g: [] }; kartlar.push(k); } else if (k) k.g.push(p); });
    var ref = ps[ps.length - 1].nextSibling, ol = document.createElement("ol"); ol.className = "oy";
    kartlar.forEach(function (c) {
      var li = document.createElement("li"), e = document.createElement("small"); e.className = "oy-e"; e.textContent = c.e.textContent.trim(); li.appendChild(e);
      c.g.forEach(function (p, i) { var x = document.createElement(i === 0 ? "strong" : "p"); x.className = ["oy-b", "oy-m", "oy-n"][i] || "oy-n"; x.innerHTML = p.querySelector("span").innerHTML; li.appendChild(x); });
      ol.appendChild(li);
    });
    ps.forEach(function (p) { p.parentNode.removeChild(p); }); h.parentNode.insertBefore(ol, ref);
  });
});

/* tarama 13: akordeon-geri */
(function () {
  var AK = "dost-m-acik:" + location.pathname, L = [].slice.call(document.querySelectorAll("details.kayit"));
  if (!L.length) return;
  try {
    var nv = performance.getEntriesByType("navigation")[0], s = JSON.parse(sessionStorage.getItem(AK) || "[]");
    if (nv && nv.type === "back_forward") s.forEach(function (i) { if (L[i]) L[i].open = true; }); else sessionStorage.removeItem(AK);
  } catch (e) {}
  addEventListener("toggle", function (e) {
    if (!e.target.matches || !e.target.matches("details.kayit")) return;
    var o = []; L.forEach(function (d, i) { if (d.open) o.push(i); });
    try { o.length ? sessionStorage.setItem(AK, JSON.stringify(o)) : sessionStorage.removeItem(AK); } catch (x) {}
  }, true);
})();

/* tarama 13: kaynak-satirlari-turkce — Sırlar/Sorular/Esmâ'nın EN/PT sayfalarında Türkçe kalan künye kalıpları (yalnız bilinen kalıplar; serbest parçalara dokunulmaz) */
dene(function () {
  var L = dil(); if (L === "tr") return;
  var K = L === "en"
    ? [[/Fütûhât-ı Mekkiyye/g, "al-Futuhat al-Makkiyya"], [/\bCilt (\d+|[IVXL]+)\b/g, "Volume $1"], [/(\d+)\. Bölüm/g, "Chapter $1"], [/(\d+)\. Kısım/g, "Part $1"], [/\bKısım ([IVXL]+|\d+)\b/g, "Part $1"], [/\(çev\. ([^)]+)\)/g, "(trans. $1)"], [/\(([^)]+?) çev\.\)/g, "(trans. $1)"], [/çev\. (?=[A-ZÇĞİÖŞÜ])/g, "trans. "], [/ — ve bu sayfadaki kayıtların tamamı/g, " — and all the records on this page"]]
    : [[/Fütûhât-ı Mekkiyye/g, "al-Futuhat al-Makkiyya"], [/\bCilt (\d+|[IVXL]+)\b/g, "Volume $1"], [/(\d+)\. Bölüm/g, "Capítulo $1"], [/(\d+)\. Kısım/g, "Parte $1"], [/\bKısım ([IVXL]+|\d+)\b/g, "Parte $1"], [/\(çev\. ([^)]+)\)/g, "(trad. $1)"], [/\(([^)]+?) çev\.\)/g, "(trad. $1)"], [/çev\. (?=[A-ZÇĞİÖŞÜ])/g, "trad. "], [/ — ve bu sayfadaki kayıtların tamamı/g, " — e todos os registros desta página"]];
  var art = document.querySelector("article"); if (!art) return;
  var w = document.createTreeWalker(art, NodeFilter.SHOW_TEXT, null), n, hep = [];
  while ((n = w.nextNode())) { if (/Cilt|çev\.|Fütûhât-ı|Bölüm|Kısım/.test(n.nodeValue) && !(n.parentNode.closest && n.parentNode.closest("[lang=tr],[lang=ar],script,style"))) hep.push(n); }
  var oncekiFut = false;   // "<d-nb>Fütûhât-ı</d-nb> Mekkiyye": ad iki metin düğümüne bölünmüş olabilir
  hep.forEach(function (n) { var t = n.nodeValue;
    if (oncekiFut && /^\s*Mekkiyye/.test(t)) t = t.replace(/^(\s*)Mekkiyye/, "$1al-Makkiyya");
    oncekiFut = /Fütûhât-ı\s*$/.test(t); if (oncekiFut) t = t.replace(/Fütûhât-ı(\s*)$/, "al-Futuhat$1");
    K.forEach(function (r) { t = t.replace(r[0], r[1]); }); if (t !== n.nodeValue) n.nodeValue = t; });
});
  /* tarama 5 / C-023: uzun Fütûhât kısımlarının başında açılır içindekiler (Dost menüsündeki "İçindekiler" ile aynı h2 listesi; menüyü açmadan erişilsin diye satır içi) */
  try {
    var ia = document.querySelector("article");
    var ih = ia ? [].filter.call(ia.querySelectorAll("h2"), function (h) { return h.textContent.trim() && !h.closest(".kaynak"); }) : [];
    if (ia && /\/futuhat\/[^/]+\/?$/.test(location.pathname) && ih.length >= 4 && document.documentElement.scrollHeight > 6000) {
      var IT = { tr: ["İçindekiler", "bölüm"], en: ["Contents", "sections"], pt: ["Sumário", "seções"] }[dil()];
      var idt = el("details", "ic-ind"); idt.appendChild(el("summary", "", IT[0] + " · " + ih.length + " " + IT[1]));
      var iol = el("ol");
      ih.forEach(function (h) {
        var li = el("li"), a = el("a", "", h.textContent.trim()); a.href = "#";
        a.addEventListener("click", function (e) { e.preventDefault(); idt.open = false; h.setAttribute("tabindex", "-1"); h.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" }); h.focus({ preventScroll: true }); });
        li.appendChild(a); iol.appendChild(li);
      });
      idt.appendChild(iol); var ik = ih[0].closest("section"); if (ik && ik.parentNode === ia) ia.insertBefore(idt, ik); else ia.insertBefore(idt, ia.firstChild);   // başlığın ve girişin altında, ilk bölümün önünde
    }
  } catch (e) {}
  acilis(); H.classList.remove("m-ilk");
})();
