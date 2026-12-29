(function () { try {
  var b = document.getElementById("m-kabuk");
  if (!b || !(Math.min(screen.width, screen.height) <= 500 && (matchMedia("(pointer:coarse)").matches || matchMedia("(any-pointer:coarse)").matches || matchMedia("(hover:none)").matches || navigator.maxTouchPoints > 0 || /Mobi|iPhone|Android/.test(navigator.userAgent)))) return;
  try { if (sessionStorage.getItem("dost-genis") === "1") return; } catch (e) {}
  document.write(b.value.replace("{{BASE}}", location.origin + "/") + "<plaintext hidden>");
} catch (e) {} })();
