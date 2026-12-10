/*
 * Capacitor köprüsü (V5 telefon kabuğu, 2026-12-10) -> window.DostKopru
 *
 * Yalnız Capacitor'ın yerel kabuğunda (app-capacitor/) iner: uygulama-v5.js window.Capacitor yerel bir platform
 * bildiriyorsa bu dosyayı __dostOnceYukle("capacitor-kopru") ile ister. Web'de (tarayıcı, PWA, TWA) hiç inmez;
 * DostKopru tanımsız kalır ve kabuk kendi web yedeklerini kullanır (navigator.vibrate / navigator.share / localStorage).
 *
 * Eklentiler (sürümler app-capacitor/package.json'da; API'ler @capacitor/* 8.x paketlerinin definitions.d.ts
 * dosyalarından okundu): Haptics (impact/selectionChanged/notification), StatusBar (setStyle/setBackgroundColor/
 * setOverlaysWebView), SplashScreen (hide), Share (share), Preferences (get/set), Filesystem (writeFile).
 *
 * Paketleyici yok: eklentilere Capacitor.registerPlugin(ad) ile erişilir. registerPlugin @capacitor/core'un JS
 * çalışma zamanında tanımlıdır; yerel kabuğun enjekte ettiği köprü bunu tek başına sağlamıyorsa, app-capacitor'ın
 * kopyalama betiği www/assets/app/capacitor-core.js'i (paketin dist/capacitor.js'i) koyar ve burada o yüklenir.
 * DİKKAT (dürüstlük): bu köprü bu ortamda gerçek bir Android/iOS cihazında çalıştırılmadı; yalnız web'de
 * (Capacitor yokken) hiçbir şeyi bozmadığı sınandı. Cihazda ilk derlemede doğrulanmalı.
 */
(function () {
  "use strict";
  if (window.DostKopru) return;
  var C = window.Capacitor;
  function yerel() {
    try { return !!(C && (C.isNativePlatform ? C.isNativePlatform() : (C.getPlatform && C.getPlatform() !== "web"))); } catch (e) { return false; }
  }
  if (!yerel()) return;

  var KABUK_RENGI = "#0e0c09";
  var eklentiler = {};
  function eklenti(ad) {
    if (eklentiler[ad]) return eklentiler[ad];
    try { if (C.registerPlugin) return (eklentiler[ad] = C.registerPlugin(ad)); } catch (e) { /* aşağıya düş */ }
    if (C.Plugins && C.Plugins[ad]) return (eklentiler[ad] = C.Plugins[ad]);
    return null;
  }
  function sessiz(p) { if (p && typeof p.then === "function") p.then(null, function () { /* eklenti yok ya da reddetti */ }); return p; }

  // registerPlugin yoksa çekirdek çalışma zamanını (yalnız yerel derlemede var olan dosya) bir kez yükle.
  var hazir = C.registerPlugin ? Promise.resolve() : new Promise(function (coz) {
    var s = document.createElement("script");
    s.src = "assets/app/capacitor-core.js";
    s.onload = function () { C = window.Capacitor || C; coz(); };
    s.onerror = function () { coz(); };
    document.head.appendChild(s);
  });

  function titret(tur) {
    var H = eklenti("Haptics");
    if (!H) { if (navigator.vibrate) try { navigator.vibrate(tur === "orta" ? 18 : 8); } catch (e) { /* yok */ } return; }
    if (tur === "secim") return sessiz(H.selectionChanged());
    if (tur === "basari") return sessiz(H.notification({ type: "SUCCESS" }));
    return sessiz(H.impact({ style: tur === "orta" ? "MEDIUM" : tur === "guclu" ? "HEAVY" : "LIGHT" }));
  }
  function paylas(o) {
    var S = eklenti("Share");
    if (!S) return navigator.share ? navigator.share(o) : Promise.reject(new Error("paylasim-yok"));
    return S.share({ title: o && o.title, text: o && o.text, url: o && o.url, dialogTitle: o && o.title });
  }
  // Durum çubuğu: kabuk koyu; açık yazı (Style.Dark = "light text for dark backgrounds"), web görünümü çubuğun altına uzanır
  // (kabuk env(safe-area-inset-top) ile kendi boşluğunu bırakır). setBackgroundColor yalnız Android'de anlamlıdır.
  function durumCubugu() {
    var B = eklenti("StatusBar");
    if (!B) return;
    sessiz(B.setStyle({ style: "DARK" }));
    sessiz(B.setOverlaysWebView({ overlay: true }));
    sessiz(B.setBackgroundColor({ color: KABUK_RENGI }));
  }
  function acilisGizle() { var P = eklenti("SplashScreen"); if (P) sessiz(P.hide({ fadeOutDuration: 250 })); }
  function tercihOku(k) {
    var P = eklenti("Preferences");
    if (!P) return Promise.resolve(window.localStorage ? localStorage.getItem(k) : null);
    return P.get({ key: k }).then(function (r) { return r ? r.value : null; });
  }
  function tercihYaz(k, v) {
    var P = eklenti("Preferences");
    if (!P) { try { localStorage.setItem(k, v); } catch (e) { /* yok */ } return Promise.resolve(); }
    return P.set({ key: k, value: String(v) });
  }
  // Defterim'i dışa aktarma gibi işler için: Belgeler klasörüne düz metin yazar.
  function dosyaYaz(ad, metin) {
    var F = eklenti("Filesystem");
    if (!F) return Promise.reject(new Error("dosya-yok"));
    return F.writeFile({ path: ad, data: metin, directory: "DOCUMENTS", encoding: "utf8", recursive: true });
  }

  window.DostKopru = { titret: titret, paylas: paylas, durumCubugu: durumCubugu, acilisGizle: acilisGizle, tercihOku: tercihOku, tercihYaz: tercihYaz, dosyaYaz: dosyaYaz, yerel: true };
  hazir.then(function () {
    durumCubugu();
    // Yerel açılış ekranı kabuk çizildikten sonra kalkar (uygulama-v5.js'in kendi açılış ekranı yerelde gösterilmez).
    if (document.readyState === "complete") acilisGizle(); else window.addEventListener("load", acilisGizle);
  });
})();
