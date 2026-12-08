/* STRATUM Audio — language switch, mobile menu */
(function () {
  var root = document.documentElement;
  var KEY = "stratum-lang";

  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  function setLang(l) {
    l = l === "fr" ? "fr" : "en";
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l === "fr" ? "fr-CA" : "en");
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.l === l ? "true" : "false");
    });
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
    document.querySelectorAll('input[name="lang"]').forEach(function (i) { i.value = l; });
    // Only the visible language's select is submitted
    document.querySelectorAll("select.en, select.fr").forEach(function (s) { s.disabled = !s.classList.contains(l); });
    store(l);
  }

  // ?lang=fr in a link wins, then the saved choice, then English
  var q = new URLSearchParams(location.search).get("lang");
  setLang(q || read() || "en");

  document.addEventListener("click", function (e) {
    var b = e.target.closest(".lang button");
    if (b) setLang(b.dataset.l);
    var m = e.target.closest(".menu-btn");
    if (m) {
      var n = document.querySelector(".nav");
      var open = n.classList.toggle("open");
      m.setAttribute("aria-expanded", open ? "true" : "false");
    }
  });

})();
