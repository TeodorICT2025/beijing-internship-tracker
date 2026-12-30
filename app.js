/* Beijing AI inference internship tracker — all companies revealed */
(function () {
  "use strict";

  const DATA = window.COMPANY_DATA || [];
  const META = window.COMPANY_META || {};
  const PER_DAY = META.perDay || 5; // used only to group the list into readable batches of 5

  const $ = (sel) => document.querySelector(sel);

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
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
    const search = ($("#search").value || "").trim();
    const cat = $("#category-filter").value || "all";

    $("#stat-total").textContent = total;
    $("#stat-cats").textContent = categories().length;
    $("#stat-updated").textContent = META.updatedAt || "—";
    $("#day-pill").textContent = `${total} companies · all revealed`;
    $("#last-updated").textContent =
      `Data updated ${META.updatedAt || "—"} · grows by ${PER_DAY} companies/day (scheduled)`;

    const timeline = $("#timeline");

    // Filtered flat view
    if (search || (cat && cat !== "all")) {
      const hits = DATA.filter((c) => matchesFilter(c, search, cat));
      if (!hits.length) {
        timeline.innerHTML = `<div class="empty">No matching companies — try another keyword.</div>`;
        return;
      }
      timeline.innerHTML = `<div class="grid">${hits.map(cardHtml).join("")}</div>`;
      return;
    }

    // All companies, grouped into readable batches of 5
    const batches = Math.ceil(total / PER_DAY);
    let html = "";
    for (let b = 1; b <= batches; b++) {
      const slice = DATA.slice((b - 1) * PER_DAY, b * PER_DAY);
      html += `<div class="day-block">
        <div class="day-head"><span class="day-title">Batch ${b}</span><span class="day-date">${slice.length} companies</span></div>
        <div class="grid">${slice.map(cardHtml).join("")}</div>
      </div>`;
    }
    timeline.innerHTML = html;
  }

  populateFilter();
  $("#search").addEventListener("input", render);
  $("#category-filter").addEventListener("change", render);
  render();
})();
