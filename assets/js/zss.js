/* ZENITH SOUND SHARE: the client, shared by the ZENITH GP-5 editor and the STRATUM AUDIO website.
 * Products (blocks and model names for the chain preview), the server's API, the sound cards.
 * Design & Development: Michel Villeneuve, 2026. */
(function () {
  "use strict";
  const API = window.ZSS_API || "https://zenith-soundshare.stratumaudio.workers.dev";   /* (tests: a local server) */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------------------------------------------------------- products: what a sound's values mean */
  const CABS = ["C12N DEEP", "WHARFEDALE DEEP", "ALNICO BLUE DEEP", "CUSTOM 90 DEEP", "G12T75 DEEP", "GREENBACK DEEP", "C12N", "WHARFEDALE", "ALNICO BLUE", "CUSTOM 90", "G12T75", "GREENBACK",
    "CREAM 1x12", "SHORE 4x10 C", "SHORE 4x10", "BLACK 1x12", "LITTLE 1x10", "BLUE 2x12", "GRNBK 2x12", "T75 4x12", "CHIME 2x12", "V30 4x12"];
  const CAB_AUTO = [0, 0, 1, 1, 3, 3, 5, 5, 0, 13, 21, 21, 21, 21, 21, 21];
  const elCab = (v, vals) => {
    if (v <= 0) return "AUTO " + CABS[CAB_AUTO[Math.max(0, Math.min(15, vals["Amp/Amp model"] || 0))]];
    if (v <= 12) return CABS[v - 1];
    if (v >= 13 && v <= 15) return "USER " + (v - 12);
    if (v >= 25 && v <= 30) return "USER " + (v - 21);
    return v === 31 ? CABS[21] : CABS[v - 4] || "CAB";
  };
  const pick = l => (v => l[Math.max(0, Math.min(l.length - 1, v | 0))]);
  const PRODUCTS = {
    "gp5-electric": { label: "ZENITH GP-5 ELECTRIC", short: "ELECTRIC", fw: "zenith-gp5-electric",
      user: vals => { const v = vals["Cab/Cab IR"]; return (v >= 13 && v <= 15) || (v >= 25 && v <= 30); },
      blocks: [
        { n: "GATE", on: "Gate/Gate" },
        { n: "PRE", on: "Wah/Wah", m: "Wah/Pre model", t: pick(["Auto Wah", "Red Squeeze", "Boost", "Nova", "Country Driver", "Desert Wall", "Green Room", "Brass Ray", "Golden Hour", "Octave Stinger", "Ember One", "Dual Crown", "Low Key", "Uncle 73"]) },
        { n: "DRIVE", on: "Drive/Drive", m: "Drive/Drive model", t: pick(["Boost", "Nova", "Country Driver", "Desert Wall", "Green Room", "Brass Ray", "Golden Hour", "Octave Stinger", "Ember One", "Dual Crown", "Low Key", "Uncle 73"]) },
        { n: "AMP", on: "Amp/Amp", m: "Amp/Amp model", t: pick(["Black 65 Clean", "Black 65 Edge", "Brit 15 Normal", "Brit 15 Top Boost", "Ranch Star Clean", "Ranch Star Drive", "Ember 800 Edge", "Ember 800 Hot", "Bold Belle 40", "Shoreline 63", "Block 51 Rhythm", "Block 51 Lead", "Dual Forge Vintage", "Dual Forge Modern", "Vulcan 4 Ch 3", "Vulcan 4 Ch 4"]) },
        { n: "EQ", on: "EQ/EQ", m: "Main/Options", t: v => (v & 1) ? "GE-7" : "3 Band" },
        { n: "CAB", on: "Cab/Cab", m: "Cab/Cab IR", t: elCab },
        { n: "MOD", on: "Mod/Mod", m: "Mod/Mod model", t: pick(["Water Chorus", "Black Sine", "Harmonic Vibe", "Amber Phase", "Jet Flanger", "Bend Vibrato", "Lamplight Vibe", "Swamp Vibe", "Doubler", "Micro Pitch"]) },
        { n: "DELAY", on: "Delay/Delay", m: "Delay/Delay model", t: pick(["Slapback", "Analog", "Tape", "Digital", "Modulated", "Echo Five Mod", "Remembrance"]) },
        { n: "REVERB", on: "Reverb/Reverb", m: "Reverb/Reverb model", t: pick(["Room", "Hall", "Plate", "Spring", "Ambient", "Shimmer"]) }] },
    "gp5-bass": { label: "ZENITH GP-5 BASS", short: "BASS", fw: "zenith-gp5-bass",   /* BASS STATION 0.2.2: shared like the others */
      user: vals => { const v = vals["Cab/Cab IR"]; return (v >= 13 && v <= 15) || (v >= 25 && v <= 30); },
      blocks: [
        { n: "GATE", on: "Gate/Gate" },
        { n: "COMP", on: "Comp/Comp", m: "Comp/Comp model", t: pick(["Keel 87", "Anchor"]) },
        { n: "PRE", on: "Wah/Wah", m: "Wah/Pre model", t: pick(["Auto Wah", "Low Twin", "Sub Current", "Synth", "Tide", "Spectral Tide", "Slow Bloom", "Fretless"]) },
        { n: "DRIVE", on: "Drive/Drive", m: "Drive/Drive model", t: pick(["Boost", "Brine", "Faultline", "Panda", "Buff Fuzz", "Bass Clown", "Octave Stinger"]) },
        { n: "AMP", on: "Amp/Amp", m: "Amp/Amp model", t: pick(["Port 300", "Gold Compact", "Pure Array", "Obsidian 900", "Copper 700", "Hinge 15", "Monolith 70", "Boardwalk DI", "Blackcurrent DI"]) },
        { n: "EQ", on: "EQ/EQ", m: "Main/Options", t: v => (v & 1) ? "GE-7" : "3 Band" },
        { n: "CAB", on: "Cab/Cab" },
        { n: "MOD", on: "Mod/Mod", m: "Mod/Mod model", t: pick(["Chorus", "Phaser", "Flanger"]) },
        { n: "DELAY", on: "Delay/Delay", m: "Delay/Delay model", t: pick(["Slapback", "Analog", "Digital"]) },
        { n: "REVERB", on: "Reverb/Reverb", m: "Reverb/Reverb model", t: pick(["Room", "Plate", "Spring"]) }] },
    "gp5-acoustic": { label: "ZENITH GP-5 ACOUSTIC", short: "ACOUSTIC", fw: "zenith-gp5",
      user: vals => (vals["Body/Body"] | 0) >= 4,
      blocks: [
        { n: "BODY", m: "Body/Body", t: v => v >= 4 ? "USER " + (v - 3) : ["Classic DR", "J45", "J200C", "Parlor A"][Math.max(0, v | 0)] },
        { n: "EQ", on: "EQ/EQ" },
        { n: "COMP", on: "Comp/Comp" },
        { n: "BOOST", on: "PRE/Boost" },
        { n: "CHORUS", on: "Chorus/Chorus", m: "Chorus/Mod model", t: pick(["Chorus", "Doubler", "Vibrato", "Tremolo"]) },
        { n: "DELAY", on: "Delay/Delay", m: "Delay/Delay model", t: pick(["Slapback", "Analog", "Tape", "Digital", "Modulated", "Echo Five Mod", "Remembrance"]) },
        { n: "REVERB", on: "Reverb/Reverb", m: "Reverb/Space", t: pick(["Room", "Stage", "Hall", "Ambient", "Shimmer"]) }] },
  };
  const productOfFirmware = fw => Object.keys(PRODUCTS).find(k => PRODUCTS[k].fw === fw) || null;
  const TAGS = ["clean", "crunch", "high gain", "lead", "rhythm", "ambient", "country", "blues", "rock", "metal", "jazz", "funk", "pop", "worship", "vintage", "fingerstyle", "strumming"];

  /* the chain: each block, on or off, with its model */
  function preview(product, vals) {
    const p = PRODUCTS[product]; if (!p || !vals) return "";
    return `<div class="zss-chain">` + p.blocks.map(b => {
      const on = b.on ? !!vals[b.on] : true, m = b.m && vals[b.m] !== undefined ? b.t(vals[b.m], vals) : "";
      return `<span class="zss-blk${on ? " on" : ""}" title="${esc(b.n + (m ? ": " + m : "") + (on ? "" : " (off)"))}"><b>${esc(b.n)}</b>${m ? `<i>${esc(m)}</i>` : ""}</span>`;
    }).join("") + `</div>`;
  }

  /* ---------------------------------------------------------------- the server */
  async function api(method, path, body, key) {
    let r;
    try {
      r = await fetch(API + path, { method, headers: Object.assign(body !== undefined ? { "Content-Type": "application/json" } : {}, key ? { Authorization: "Bearer " + key } : {}),
        body: body === undefined ? undefined : JSON.stringify(body) });
    } catch (e) { throw new Error("Can't reach ZENITH SOUND SHARE. Are you online?"); }
    let j = null; try { j = await r.json(); } catch (e) { /* none */ }
    if (!r.ok) throw Object.assign(new Error((j && j.error) || "ZENITH SOUND SHARE answered " + r.status + "."), { status: r.status });
    return j;
  }
  /* a shared sound as a ZENITH sound file (the editor's Import sound takes it) */
  const fileOf = s => ({ format: "zenith-gp5-slot", version: 1, firmware: PRODUCTS[s.product].fw, firmwareVersion: s.firmwareVersion, name: s.name,
    description: s.description, by: s.nick, values: s.values });
  const fileName = s => `ZENITH-${PRODUCTS[s.product].short}_${(s.name || "sound").replace(/[^A-Za-z0-9 _-]/g, "").trim().replace(/ +/g, "_") || "sound"}.json`;
  function date(t) { try { return new Date(t * 1000).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }); } catch (e) { return ""; } }

  /* a sound's card; buttons carry data-zss="<action>" and the sound's id (the page wires them) */
  function card(s, o) {
    o = o || {};
    const p = PRODUCTS[s.product], acts = (o.actions || []).map(a => `<button class="zss-btn${a.main ? " main" : ""}" data-zss="${esc(a.act)}" data-id="${esc(s.id)}"${a.title ? ` title="${esc(a.title)}"` : ""}>${esc(a.label)}</button>`).join("");
    const state = s.hidden ? `<span class="zss-flag">${s.hidden === 2 ? "Hidden by reports" : "Hidden"}</span>` : s.reports ? `<span class="zss-flag">${s.reports} report${s.reports > 1 ? "s" : ""}</span>` : "";
    return `<div class="zss-card" data-card="${esc(s.id)}">
<div class="zss-top"><div class="zss-name">${esc(s.name)}</div>${state}<div class="zss-prod">${esc(p ? p.short : s.product)}${s.firmwareVersion ? " " + esc(s.firmwareVersion) : ""}</div></div>
<div class="zss-by">${s.nick ? `by <b>${esc(s.nick)}</b>${s.staff ? ' <span class="zss-staff">STRATUM</span>' : ""}` : ""}${s.created ? " · " + esc(date(s.created)) : ""}${s.downloads !== undefined ? " · " + esc(s.downloads) + " download" + (s.downloads === 1 ? "" : "s") : ""}</div>
${preview(s.product, s.values)}
${s.description ? `<div class="zss-desc">${esc(s.description).replace(/\n/g, "<br>")}</div>` : ""}
${s.tags && s.tags.length ? `<div class="zss-tags">${s.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
${p && p.user(s.values) ? `<div class="zss-note">Uses a USER IR of its own: you'll hear your own IR in that slot (IRs are not shared).</div>` : ""}
${acts ? `<div class="zss-acts">${acts}</div>` : ""}</div>`;
  }
  const CSS = `
.zss-card{background:var(--zss-card,#12151b);border:1px solid var(--zss-line,#262b35);border-radius:12px;padding:14px 16px;display:flex;flex-direction:column;gap:8px;min-width:0}
.zss-top{display:flex;align-items:baseline;gap:10px}.zss-name{font-weight:800;font-size:16px;letter-spacing:.04em;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.zss-prod{font-size:11px;font-weight:700;letter-spacing:.1em;color:var(--zss-muted,#8f98a8)}.zss-flag{font-size:11px;font-weight:700;color:#ffb35c}
.zss-by{font-size:12px;color:var(--zss-muted,#8f98a8)}.zss-by b{color:var(--zss-text,#e8ecf2)}.zss-staff{font-size:10px;font-weight:800;letter-spacing:.1em;color:#0b0d11;background:#D9A35F;border-radius:4px;padding:1px 5px}
.zss-chain{display:flex;flex-wrap:wrap;gap:4px}.zss-blk{display:inline-flex;flex-direction:column;border:1px solid var(--zss-line,#262b35);border-radius:6px;padding:3px 7px;font-size:10px;line-height:1.25;color:#5c6474;opacity:.75}
.zss-blk b{font-size:9px;letter-spacing:.1em}.zss-blk i{font-style:normal;white-space:nowrap}.zss-blk.on{color:var(--zss-text,#e8ecf2);border-color:var(--zss-accent,#3b6cff);background:rgba(59,108,255,.12);opacity:1}
.zss-desc{font-size:13px;line-height:1.45;color:var(--zss-text,#e8ecf2);overflow-wrap:anywhere}.zss-tags{display:flex;flex-wrap:wrap;gap:4px}.zss-tags span{font-size:11px;border-radius:20px;padding:2px 8px;background:#1d222c;color:#aeb6c4}
.zss-note{font-size:11px;color:#ffb35c}.zss-acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
.zss-btn{font:inherit;font-size:12px;font-weight:600;border-radius:8px;border:1px solid var(--zss-line,#262b35);background:#1a1f28;color:var(--zss-text,#e8ecf2);padding:6px 10px;cursor:pointer}
.zss-btn:hover{border-color:#4a5263}.zss-btn.main{background:var(--zss-accent,#3b6cff);border-color:var(--zss-accent,#3b6cff);color:#fff}.zss-btn:disabled{opacity:.45;cursor:default}`;
  function style() { if (document.getElementById("zss-css")) return; const s = document.createElement("style"); s.id = "zss-css"; s.textContent = CSS; document.head.appendChild(s); }

  const PRIVACY = "https://stratumaudio.github.io/privacy.html";
  window.ZSS = { API, PRODUCTS, TAGS, PRIVACY, esc, preview, api, card, style, fileOf, fileName, productOfFirmware, date };
})();
