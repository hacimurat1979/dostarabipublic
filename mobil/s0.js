(function () { try {
  var b = document.getElementById("m-kabuk");
  if (!b || !(Math.min(screen.width, screen.height) <= 500 && (matchMedia("(pointer:coarse)").matches || matchMedia("(any-pointer:coarse)").matches || matchMedia("(hover:none)").matches || navigator.maxTouchPoints > 0 || /Mobi|iPhone|Android/.test(navigator.userAgent)))) return;
  try { if (sessionStorage.getItem("dost-genis") === "1") return; } catch (e) {}
  try { var d0 = document.documentElement, k0 = localStorage.getItem("dost-theme"),
    t0 = (k0 === "dark" || k0 === "light") ? k0 : (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"),
    p0 = Math.max(18, Math.min(26, parseInt(localStorage.getItem("dost-m-yazi") || "18", 10)));
    d0.setAttribute("data-tema", t0 === "dark" ? "koyu" : "acik"); d0.style.setProperty("--fs", p0 + "px");
    d0.style.setProperty("--lh", (1.62 - (p0 - 18) * 0.0125).toFixed(3)); d0.classList.toggle("m-yz-buyuk", p0 >= 22); } catch (e) {}
  document.write(b.value.replace("{{BASE}}", location.origin + "/") + "<plaintext hidden>");
} catch (e) {} })();
