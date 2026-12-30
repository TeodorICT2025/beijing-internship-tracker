/* Beijing AI inference internship tracker — reveal 5 companies per day */
(function () {
  "use strict";

  const DATA = window.COMPANY_DATA || [];
  const META = window.COMPANY_META || {};
  const PER_DAY = META.perDay || 5;
  const START = parseLocalDate(META.startDate || "2026-12-29");

  const $ = (sel) => document.querySelector(sel);

  function parseLocalDate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function todayLocal() {
    const t = new Date();
    return new Date(t.getFullYear(), t.getMonth(), t.getDate());
  }

  function dayIndex() {
    const ms = todayLocal().getTime() - START.getTime();
    return Math.floor(ms / 86400000) + 1; // 1-based
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmtDate(dayNumber) {
    const d = new Date(START.getTime() + (dayNumber - 1) * 86400000);
    return `${MONTHS[d.getMonth()]} ${d.getDate()}`;
  }

  function linkify(url) {
    const u = String(url || "").trim();
    if (!u) return "";
    const label = u.replace(/^https?:\/\//, "").replace(/\/$/, "");
    const short = label.length > 34 ? label.slice(0, 34) + "…" : label;
    return `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(short)}</a>`;
  }

  function founderHtml(f) {
    const contact = f.contact && f.contact !== "未公开"
      ? `<div class="f-contact">📬 ${esc(f.contact)}</div>` : "";
    const note = f.contact_note ? `<div class="f-note">Source: ${esc(f.contact_note)}</div>` : "";
    return `<li class="founder">
      <div class="f-name">${esc(f.name)}</div>
      <div class="f-title">${esc(f.title)}</div>
      ${contact}${note}
    </li>`;
  }

  function cardHtml(c) {
    const founders = (c.founders && c.founders.length)
      ? `<ul class="founders">${c.founders.map(founderHtml).join("")}</ul>`
      : `<p class="f-note">No founder info recorded.</p>`;
    const fits = (c.fit_reasons || []).map((r) => `<li>${esc(r)}</li>`).join("");
    const sources = (c.sources || []).map(linkify).filter(Boolean).join("");
    return `<article class="card">
      <div class="card-top">
        <h3 class="card-title">${esc(c.name_en)}<span class="en">${esc(c.name_zh)}</span></h3>
        <span class="badge">${esc(c.category || "")}</span>
      </div>
      <div class="meta-row">
        <span class="badge city">📍 ${esc(c.city || "")}</span>
        <span>Founded ${esc(c.founded_year || "—")}</span>
      </div>
      <div>
        <p class="section-label">Company Goal</p>
        <p class="goal">${esc(c.goal || "")}</p>
      </div>
      <div>
        <p class="section-label">Founders / Key Executives</p>
        ${founders}
      </div>
      <div>
        <p class="section-label">Fit with Your Resume</p>
        <p class="goal">${esc(c.alignment || "")}</p>
        <ul class="fits">${fits}</ul>
      </div>
      <p class="reasoning"><strong>Why recommended:</strong> ${esc(c.reasoning || "")}</p>
      <div class="sources">${sources}</div>
    </article>`;
  }

  function categories() {
    const set = new Set(DATA.map((c) => c.category).filter(Boolean));
    return Array.from(set).sort();
  }

  function populateFilter() {
    const sel = $("#category-filter");
    categories().forEach((cat) => {
      const o = document.createElement("option");
      o.value = cat;
      o.textContent = cat;
      sel.appendChild(o);
    });
  }

  function matchesFilter(c, search, cat) {
    const hay = [c.name_zh, c.name_en, c.category, c.city, c.goal, c.alignment,
      (c.founders || []).map((f) => f.name).join(" "), (c.fit_reasons || []).join(" ")]
      .join(" ").toLowerCase();
    if (search && !hay.includes(search.toLowerCase())) return false;
    if (cat && cat !== "all" && c.category !== cat) return false;
    return true;
  }

  function render() {
    const total = DATA.length;
    const dayN = dayIndex();
    const unlockedCount = Math.min(dayN * PER_DAY, total);
    const search = ($("#search").value || "").trim();
    const cat = $("#category-filter").value || "all";

    $("#stat-unlocked").textContent = unlockedCount;
    $("#stat-total").textContent = total;
    $("#stat-day").textContent = "Day " + dayN;
    $("#day-pill").textContent = `Day ${dayN} · ${unlockedCount} unlocked`;
    $("#last-updated").textContent =
      `Start ${META.startDate || "—"} · ${PER_DAY} per day · data updated ${META.updatedAt || "—"}`;

    const timeline = $("#timeline");

    // Filtered flat view
    if (search || (cat && cat !== "all")) {
      const unlocked = DATA.slice(0, unlockedCount);
      const hits = unlocked.filter((c) => matchesFilter(c, search, cat));
      if (!hits.length) {
        timeline.innerHTML = `<div class="empty">No matching companies — try another keyword.</div>`;
        return;
      }
      timeline.innerHTML =
        `<div class="grid">${hits.map(cardHtml).join("")}</div>`;
      return;
    }

    // Day-by-day timeline
    const days = Math.ceil(total / PER_DAY);
    let html = "";
    for (let d = 1; d <= days; d++) {
      const slice = DATA.slice((d - 1) * PER_DAY, d * PER_DAY);
      const unlocked = d <= dayN;
      const head = unlocked
        ? `<div class="day-head"><span class="day-title">Day ${d}</span><span class="day-date">unlocked ${fmtDate(d)}</span></div>`
        : `<div class="day-head locked"><span class="day-title">Day ${d}</span><span class="day-date">unlocks ${fmtDate(d)}</span><span class="lock-tag">🔒 Coming soon</span></div>`;
      const body = unlocked
        ? `<div class="grid">${slice.map(cardHtml).join("")}</div>`
        : `<div class="grid">${slice.map(() =>
            `<article class="card locked-card">🔒 Day ${d} · unlocks ${fmtDate(d)} (5/day)</article>`).join("")}</div>`;
      html += `<div class="day-block">${head}${body}</div>`;
    }
    timeline.innerHTML = html;
  }

  populateFilter();
  $("#search").addEventListener("input", render);
  $("#category-filter").addEventListener("change", render);
  render();
})();
