/* ZENITH SOUND SHARE on the website: browse and download (sharing is done in the ZENITH GP-5 Editor). */
(function () {
  "use strict";
  const Z = window.ZSS, $ = s => document.querySelector(s);
  const fr = () => document.documentElement.getAttribute("data-lang") === "fr";
  const T = (en, f) => fr() ? f : en;
  const st = { product: "gp5-electric", q: "", tag: "", sort: "new", page: 0, list: [], more: false, pack: [] };
  Z.style();
  $("#zprod").innerHTML = Object.entries(Z.PRODUCTS).map(([k, p]) => `<option value="${k}">${Z.esc(p.label)}</option>`).join("");
  const tags = () => { $("#ztags").innerHTML = Z.TAGS.map(t => `<button type="button" class="${t === st.tag ? "on" : ""}" data-tag="${Z.esc(t)}">${Z.esc(t)}</button>`).join(""); };
  const actions = () => [{ act: "file", label: T("Download file", "Télécharger"), main: 1 }];
  function draw() {
    $("#zgrid").innerHTML = st.list.map(s => Z.card(s, { actions: actions() })).join("");
    $("#zpack").innerHTML = st.pack.filter(s => s.product === "gp5-electric").map(s => Z.card(s, { actions: actions() })).join("");
    const zb = $("#zpackb"); if (zb) zb.innerHTML = st.pack.filter(s => s.product === "gp5-bass").map(s => Z.card(s, { actions: actions() })).join("");
    $("#zmore").hidden = !st.more;
  }
  async function load(page) {
    $("#zmsg").textContent = T("Loading…", "Chargement…");
    try {
      const q = new URLSearchParams({ product: st.product, q: st.q, tag: st.tag, sort: st.sort, page });
      const r = await Z.api("GET", "/api/sounds?" + q);
      st.list = page ? st.list.concat(r.sounds) : r.sounds; st.page = page; st.more = r.more; draw();
      $("#zmsg").textContent = st.list.length ? "" : T("No sounds here yet. Be the first: share yours from the ZENITH GP-5 Editor (Sound Share).",
        "Pas encore de sons ici. Soyez le premier : partagez les vôtres dans l'éditeur ZENITH GP-5 (Sound Share).");
    } catch (e) { $("#zmsg").textContent = e.message; }
  }
  async function loadPack() {                     /* the starter pack's sounds, shown with the same cards */
    try {
      for (const f of ["STRATUM_ELECTRIC_Starter_Pack.json", "STRATUM_BASS_Starter_Pack.json"]) {   /* BASS 0.2.2: a second pack */
        const p = await (await fetch("downloads/" + f)).json();
        st.pack = st.pack.concat(p.sounds.map(s => Object.assign({ id: "pack:" + p.product + ":" + s.slot, product: p.product, nick: p.by, staff: true }, s))); draw();
      }
    } catch (e) { /* the zip link stays */ }
  }
  document.addEventListener("click", async e => {
    const b = e.target.closest("[data-zss=file]"); if (!b) return;
    const s = st.list.concat(st.pack).find(x => String(x.id) === b.dataset.id); if (!s) return;
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(Z.fileOf(s), null, 1)], { type: "application/json" }));
    a.download = Z.fileName(s); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    if (!String(s.id).startsWith("pack:")) Z.api("POST", `/api/sounds/${s.id}/download`).catch(() => { });
  });
  $("#zprod").onchange = e => { st.product = e.target.value; load(0); };
  $("#zsort").onchange = e => { st.sort = e.target.value; load(0); };
  $("#zgo").onclick = () => { st.q = $("#zq").value.trim(); load(0); };
  $("#zq").onkeydown = e => { if (e.key === "Enter") { st.q = $("#zq").value.trim(); load(0); } };
  $("#ztags").onclick = e => { const b = e.target.closest("[data-tag]"); if (!b) return; st.tag = st.tag === b.dataset.tag ? "" : b.dataset.tag; tags(); load(0); };
  $("#zmore").onclick = () => load(st.page + 1);
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });   /* EN / FR */
  tags(); load(0); loadPack();
})();
