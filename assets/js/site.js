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

/* Download counter: sums the .bin downloads of every GitHub release whose tag starts with data-gh-downloads.
   Hidden if GitHub can't be reached. Cached for 10 min per visitor. */
(function(){
  var els=document.querySelectorAll('[data-gh-downloads]'); if(!els.length) return;
  var API='https://api.github.com/repos/StratumAudio/stratumaudio.github.io/releases?per_page=100';
  function render(rels){
    els.forEach(function(el){
      var pre=el.getAttribute('data-gh-downloads'), n=0;
      rels.forEach(function(r){ if(r.tag_name && r.tag_name.indexOf(pre)===0 && !r.draft)
        (r.assets||[]).forEach(function(a){ if(/\.bin$/i.test(a.name)) n+=a.download_count||0; }); });
      if(!n) return;
      el.innerHTML='<span class="en">&#8595; '+n.toLocaleString('en-CA')+' downloads</span>'+
                   '<span class="fr">&#8595; '+n.toLocaleString('fr-CA')+' téléchargements</span>';
      el.hidden=false;
    });
  }
  try{ var c=JSON.parse(sessionStorage.getItem('gh-rel')||'null');
       if(c && Date.now()-c.t<600000){ render(c.d); return; } }catch(e){}
  fetch(API,{headers:{'Accept':'application/vnd.github+json'}}).then(function(r){ if(!r.ok) throw 0; return r.json(); })
   .then(function(d){ var slim=d.map(function(r){return {tag_name:r.tag_name,draft:r.draft,assets:(r.assets||[]).map(function(a){return {name:a.name,download_count:a.download_count}})}});
     try{ sessionStorage.setItem('gh-rel',JSON.stringify({t:Date.now(),d:slim})); }catch(e){}
     render(slim); }).catch(function(){});
})();
