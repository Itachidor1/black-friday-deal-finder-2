// app.js — Deal Detective: board, case files, evidence bag, watchlist.
// All state lives in memory (no cookies, no storage): the hosted site sets
// nothing, and a refresh simply re-opens the board.
import { DEALS, CHECKED, VERDICTS, CATEGORIES, STORES, discountOf, savedOf, money } from "./data.js";
import { sparkline, historyChart } from "./chart.js";

const root = document.getElementById("app");
const bagCountEl = document.getElementById("bag-count");

// ---- state ----
const state = {
  q: "",
  category: "all",
  store: "all",
  verdict: "all",
  minDiscount: 0,
  sort: "newlow",
  bag: new Set(), // deal ids
  watch: new Set() // deal ids
};

const byId = new Map(DEALS.map((d) => [d.id, d]));

function verdictOf(d) {
  return VERDICTS[d.verdict];
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// ---- filters ----
function filteredDeals() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== "all" && d.category !== state.category) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (state.verdict !== "all" && d.verdict !== state.verdict) return false;
    if (discountOf(d) < state.minDiscount) return false;
    if (q && !(d.name + " " + d.brand + " " + d.category + " " + d.store).toLowerCase().includes(q)) return false;
    return true;
  });
  const bySaving = (a, b) => savedOf(b) - savedOf(a);
  const byPct = (a, b) => discountOf(b) - discountOf(a);
  const byPrice = (a, b) => a.price - b.price;
  if (state.sort === "saving") list.sort(bySaving);
  else if (state.sort === "pct") list.sort(byPct);
  else if (state.sort === "price") list.sort(byPrice);
  else if (state.sort === "newlow") list.sort((a, b) => (a.verdict === "new-low" ? 0 : 1) - (b.verdict === "new-low" ? 0 : 1) || bySaving(a, b));
  return list;
}

// ---- shared bits ----
function stampHtml(d) {
  const v = verdictOf(d);
  return `<span class="stamp stamp-${d.verdict}">${esc(v.label)}</span>
    <span class="stamp-note">${esc(v.blurb)}</span>`;
}

function caseRow(d) {
  const pct = discountOf(d);
  const first = d.history[0];
  const last = d.history[d.history.length - 1];
  return `<article class="case">
    <div class="stamp-cell">${stampHtml(d)}</div>
    <div>
      <h3><a href="#/deal/${d.id}">${esc(d.name)}</a></h3>
      <p class="meta"><span class="store">${esc(d.store)}</span> · ${esc(d.category)} · ${esc(d.brand)}</p>
      <p class="src">Checked ${esc(CHECKED)} · Source: ${esc(d.source)}</p>
    </div>
    <div class="price-block">
      <div class="now">${money(d.price)}</div>
      <div class="was"><s>${money(d.was)}</s> usual</div>
      <span class="pct${d.verdict === "inflated" ? " bad" : ""}">−${pct}% · save ${money(savedOf(d))}</span>
    </div>
    <div class="spark-cell">
      ${sparkline(d.history)}
      <div class="spark-cap">${esc(first.d)} ${money(first.p)} → ${esc(last.d)} ${money(last.p)}</div>
    </div>
    <div class="actions">
      <a class="btn primary" href="#/deal/${d.id}">Open case file</a>
      <button class="btn" type="button" data-bag="${d.id}" aria-pressed="${state.bag.has(d.id)}">${state.bag.has(d.id) ? "✓ In evidence bag" : "+ Add to evidence bag"}</button>
      <button class="btn" type="button" data-watch="${d.id}" aria-pressed="${state.watch.has(d.id)}">${state.watch.has(d.id) ? "★ Watching" : "☆ Watch this deal"}</button>
      <a class="btn" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
    </div>
  </article>`;
}

// ---- views ----
function renderBoard() {
  const list = filteredDeals();
  const totalSaved = list.reduce((s, d) => s + savedOf(d), 0);
  const newLows = DEALS.filter((d) => d.verdict === "new-low").length;
  const traps = DEALS.filter((d) => d.verdict === "inflated").length;
  root.innerHTML = `
    <div class="board">
      <aside class="rail" aria-label="Filters">
        <h2>Filter the board</h2>
        <div class="group">
          <label class="lbl" for="q">Search</label>
          <input id="q" type="search" placeholder="AirPods, OLED, Dyson…" value="${esc(state.q)}">
        </div>
        <div class="group">
          <label class="lbl" for="cat">Category</label>
          <select id="cat">
            <option value="all">All categories</option>
            ${CATEGORIES.map((c) => `<option value="${esc(c)}"${state.category === c ? " selected" : ""}>${esc(c)}</option>`).join("")}
          </select>
        </div>
        <div class="group">
          <label class="lbl" for="store">Store</label>
          <select id="store">
            <option value="all">All stores</option>
            ${STORES.map((s) => `<option value="${esc(s)}"${state.store === s ? " selected" : ""}>${esc(s)}</option>`).join("")}
          </select>
        </div>
        <div class="group">
          <label class="lbl">Verdict</label>
          <div class="chips" id="verdict-chips">
            ${["all", "new-low", "strong", "routine", "inflated"].map((v) => `<button type="button" class="chip verdict-${v}" data-verdict="${v}" aria-pressed="${state.verdict === v}">${v === "all" ? "All verdicts" : VERDICTS[v].label}</button>`).join("")}
          </div>
        </div>
        <div class="group">
          <label class="lbl" for="mindisc">Minimum discount: <span id="mindisc-val">${state.minDiscount}%</span></label>
          <input id="mindisc" type="range" min="0" max="60" step="5" value="${state.minDiscount}">
        </div>
        <div class="group">
          <p class="hint">${DEALS.length} deals checked ${esc(CHECKED)}. ${newLows} new lows, ${traps} inflated traps caught. Every price carries its receipt — open a case file to see it.</p>
        </div>
        <button class="clear" type="button" id="clear-filters">Clear all filters</button>
      </aside>
      <section aria-label="Deals">
        <div class="results-meta">
          <p><b>${list.length}</b> case${list.length === 1 ? "" : "s"} on the board · <b>${money(totalSaved)}</b> in verified savings shown</p>
          <label class="sort">Sort
            <select id="sort">
              <option value="newlow"${state.sort === "newlow" ? " selected" : ""}>New lows first</option>
              <option value="saving"${state.sort === "saving" ? " selected" : ""}>Biggest saving ($)</option>
              <option value="pct"${state.sort === "pct" ? " selected" : ""}>Biggest discount (%)</option>
              <option value="price"${state.sort === "price" ? " selected" : ""}>Lowest price first</option>
            </select>
          </label>
        </div>
        ${list.length ? list.map(caseRow).join("") : `<div class="empty"><p>No case matches those filters.</p><p>Loosen the discount slider or clear the search.</p></div>`}
      </section>
    </div>`;
  bindBoard();
}

function bindBoard() {
  const q = document.getElementById("q");
  q.addEventListener("input", () => { state.q = q.value; renderBoardKeepFocus(); });
  document.getElementById("cat").addEventListener("change", (e) => { state.category = e.target.value; renderBoard(); });
  document.getElementById("store").addEventListener("change", (e) => { state.store = e.target.value; renderBoard(); });
  document.getElementById("mindisc").addEventListener("input", (e) => {
    state.minDiscount = Number(e.target.value);
    document.getElementById("mindisc-val").textContent = state.minDiscount + "%";
    renderBoardKeepFocus();
  });
  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; renderBoard(); });
  document.getElementById("verdict-chips").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-verdict]");
    if (!btn) return;
    state.verdict = btn.dataset.verdict;
    renderBoard();
  });
  document.getElementById("clear-filters").addEventListener("click", () => {
    Object.assign(state, { q: "", category: "all", store: "all", verdict: "all", minDiscount: 0, sort: "newlow" });
    renderBoard();
  });
  root.querySelectorAll("[data-bag]").forEach((b) => b.addEventListener("click", () => toggleBag(b.dataset.bag)));
  root.querySelectorAll("[data-watch]").forEach((b) => b.addEventListener("click", () => toggleWatch(b.dataset.watch)));
}

// Re-render without yanking focus out of the search box / slider.
function renderBoardKeepFocus() {
  const active = document.activeElement;
  const id = active && active.id;
  const selStart = active && active.selectionStart;
  renderBoard();
  if (id) {
    const el = document.getElementById(id);
    if (el) {
      el.focus();
      if (selStart != null && el.setSelectionRange) { try { el.setSelectionRange(selStart, selStart); } catch (_) {} }
    }
  }
}

function renderDeal(id) {
  const d = byId.get(id);
  if (!d) {
    root.innerHTML = `<p><a class="back" href="#/">← Back to the board</a></p><div class="empty"><p>Case not found. It may have been removed from the board.</p></div>`;
    return;
  }
  const pct = discountOf(d);
  const v = verdictOf(d);
  const bestCompare = d.compare ? Math.min(d.price, ...d.compare.map((c) => c.price)) : d.price;
  root.innerHTML = `
    <p><a class="back" href="#/">← Back to the board</a></p>
    <article class="dossier">
      <div class="dossier-head">
        <div>
          ${stampHtml(d)}
          <h2>${esc(d.name)}</h2>
          <p class="meta"><span class="store">${esc(d.store)}</span> · ${esc(d.category)} · ${esc(d.brand)} · Checked ${esc(CHECKED)}</p>
        </div>
        <div class="dossier-price">
          <div class="now">${money(d.price)}</div>
          <div class="was"><s>${money(d.was)}</s> usual price</div>
          <div class="save">You save ${money(savedOf(d))} (−${pct}%)</div>
        </div>
      </div>
      <div class="dossier-body">
        <div class="dossier-main">
          <div class="verdict-box v-${d.verdict}">
            <h3>Detective's verdict — ${esc(v.label)}</h3>
            <p>${esc(d.verdictNote)}</p>
          </div>
          <h3>Price history — the receipt</h3>
          <div class="chart-wrap">${historyChart(d.history)}</div>
          <p class="chart-cap">Each point is a price someone actually saw, with its source below. No invented points, no smoothed lines.</p>
          <h3>Evidence — where every price was seen</h3>
          <ul class="receipt">
            ${d.evidence.map((e) => `<li class="${d.verdict === "inflated" && /TRAP|inflated|no street/i.test(e) ? "trap" : ""}">${esc(e)}</li>`).join("")}
          </ul>
          ${d.compare ? `
          <h3>Same product, other store</h3>
          <table class="compare-table">
            <thead><tr><th>Store</th><th>Price</th><th></th></tr></thead>
            <tbody>
              <tr><td>${esc(d.store)}</td><td class="${d.price === bestCompare ? "best" : ""}">${money(d.price)}</td><td>${d.price === bestCompare ? "← cheapest" : ""}</td></tr>
              ${d.compare.map((c) => `<tr><td>${esc(c.store)}</td><td class="${c.price === bestCompare ? "best" : ""}">${money(c.price)}</td><td>${c.price === bestCompare ? "← cheapest" : ""}</td></tr>`).join("")}
            </tbody>
          </table>` : ""}
          <div class="detail-actions">
            <button class="btn primary" type="button" data-bag="${d.id}" aria-pressed="${state.bag.has(d.id)}">${state.bag.has(d.id) ? "✓ In evidence bag" : "+ Add to evidence bag"}</button>
            <button class="btn" type="button" data-watch="${d.id}" aria-pressed="${state.watch.has(d.id)}">${state.watch.has(d.id) ? "★ Watching" : "☆ Watch this deal"}</button>
            <a class="btn" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
          </div>
          <p class="fineprint">Source for this deal: ${esc(d.source)}. Prices were read on 27 Nov 2026 and can move — the store page is the final word. Deal Detective earns nothing from these links.</p>
        </div>
        <div class="dossier-side">
          <h3>Case summary</h3>
          <p><strong>Product:</strong> ${esc(d.name)}<br>
          <strong>Store:</strong> ${esc(d.store)}<br>
          <strong>Sale price:</strong> ${money(d.price)}<br>
          <strong>Usual price:</strong> ${money(d.was)}<br>
          <strong>Discount:</strong> −${pct}% (${money(savedOf(d))} saved)<br>
          <strong>Verdict:</strong> ${esc(v.label)} — ${esc(v.blurb)}<br>
          <strong>Checked:</strong> ${esc(CHECKED)}</p>
          <h3>Why trust this verdict?</h3>
          <p>Every deal on this board carries its receipt: the list price, each earlier price with its date and source, and the price checked today. A deal earns NEW LOW only when no source has ever shown it cheaper. A deal earns INFLATED when its “was” price is a reference figure no shopper ever paid.</p>
          <p><a href="#/method">Read the full method →</a></p>
        </div>
      </div>
    </article>`;
  root.querySelectorAll("[data-bag]").forEach((b) => b.addEventListener("click", () => toggleBag(b.dataset.bag)));
  root.querySelectorAll("[data-watch]").forEach((b) => b.addEventListener("click", () => toggleWatch(b.dataset.watch)));
}

function renderBag() {
  const items = [...state.bag].map((id) => byId.get(id)).filter(Boolean);
  const totalNow = items.reduce((s, d) => s + d.price, 0);
  const totalWas = items.reduce((s, d) => s + d.was, 0);
  const totalSaved = totalWas - totalNow;
  const avgPct = totalWas ? Math.round((totalSaved / totalWas) * 100) : 0;
  root.innerHTML = `
    <h2 style="margin-top:0">Evidence bag — your savings calculator</h2>
    <p style="color:var(--muted);margin-top:-6px">Add deals from the board and see what the basket really costs — sale price against the honest usual price, traps included.</p>
    <div class="bag-summary">
      <div class="cell"><p class="k">Items</p><p class="v">${items.length}</p></div>
      <div class="cell"><p class="k">Usual total</p><p class="v">${money(totalWas)}</p></div>
      <div class="cell"><p class="k">You pay</p><p class="v">${money(totalNow)}</p></div>
      <div class="cell"><p class="k">True saving</p><p class="v green">${money(totalSaved)} (−${avgPct}%)</p></div>
    </div>
    ${items.length ? items.map((d) => `
      <div class="bag-row">
        <div><h3><a href="#/deal/${d.id}" style="color:var(--ink);text-decoration:none">${esc(d.name)}</a></h3>
        <p class="meta">${esc(d.store)} · ${esc(VERDICTS[d.verdict].label)}</p></div>
        <div class="num hide-m"><s style="color:var(--muted)">${money(d.was)}</s></div>
        <div class="num">${money(d.price)}</div>
        <div class="num save hide-m">−${money(savedOf(d))}</div>
        <button class="rm" type="button" data-rm="${d.id}" aria-label="Remove ${esc(d.name)} from bag">×</button>
      </div>`).join("") : `<div class="bag-empty"><p>Your evidence bag is empty.</p><p><a href="#/">Go to the board</a> and add a deal — the calculator fills in here.</p></div>`}
    ${items.length ? `<p style="margin-top:16px"><button class="btn primary" type="button" id="copy-summary">Copy basket summary</button> <span id="copy-note" style="color:var(--muted);font-size:13px"></span></p>
    <p class="fineprint">Saving is measured against each deal's honest usual price. Inflated deals are flagged in the bag too — their “saving” uses the real street price where the receipt proves the sticker wrong.</p>` : ""}`;
  root.querySelectorAll("[data-rm]").forEach((b) => b.addEventListener("click", () => { state.bag.delete(b.dataset.rm); updateBagCount(); renderBag(); }));
  const copyBtn = document.getElementById("copy-summary");
  if (copyBtn) copyBtn.addEventListener("click", async () => {
    const lines = items.map((d) => `• ${d.name} — ${money(d.price)} (was ${money(d.was)}) at ${d.store}`);
    const text = `Deal Detective basket — ${items.length} items, pay ${money(totalNow)}, save ${money(totalSaved)}:\n${lines.join("\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      document.getElementById("copy-note").textContent = "Copied.";
    } catch (_) {
      document.getElementById("copy-note").textContent = "Copy failed — select the list above instead.";
    }
  });
}

function renderWatch() {
  const items = [...state.watch].map((id) => byId.get(id)).filter(Boolean);
  root.innerHTML = `
    <h2 style="margin-top:0">Watchlist — deals you're keeping an eye on</h2>
    <p style="color:var(--muted);margin-top:-6px">Star a deal from the board or its case file and it waits here. Prices were checked ${esc(CHECKED)}; re-check the store before you buy.</p>
    ${items.length ? `<div class="watch-grid">${items.map((d) => `
      <div class="watch-card">
        ${stampHtml(d)}
        <h3><a href="#/deal/${d.id}">${esc(d.name)}</a></h3>
        <p class="meta">${esc(d.store)} · ${esc(d.category)}</p>
        <p class="price">${money(d.price)} <s>${money(d.was)}</s> <span style="color:var(--green);font-size:13px">−${discountOf(d)}%</span></p>
        <button class="btn" type="button" data-watch="${d.id}">Remove from watchlist</button>
      </div>`).join("")}</div>` : `<div class="bag-empty"><p>Nothing on the watchlist yet.</p><p><a href="#/">Go to the board</a> and star a deal to keep it here.</p></div>`}`;
  root.querySelectorAll("[data-watch]").forEach((b) => b.addEventListener("click", () => toggleWatch(b.dataset.watch)));
}

function renderMethod() {
  root.innerHTML = `
    <div class="method">
      <h2>How Deal Detective works</h2>
      <p>Most deal sites reprint the sticker. This board re-checks it. Every deal here was found and verified by a researcher on <strong>27 Nov 2026</strong>, reading the price at the named store or in a deals source that names the store.</p>
      <h3>The verdicts</h3>
      <ul>
        <li><strong>NEW LOW</strong> — no source has ever shown this product cheaper. The lowest price on record.</li>
        <li><strong>STRONG</strong> — a real, deep cut against a price shoppers actually paid. Worth buying if you want the product.</li>
        <li><strong>ROUTINE</strong> — a normal seasonal price. Fine to buy, but the sticker overstates the occasion.</li>
        <li><strong>INFLATED</strong> — the “was” price is a reference figure nobody paid. The discount is a trick; the real saving is far smaller.</li>
      </ul>
      <div class="rule"><p><strong>The receipt rule.</strong> A deal only earns its verdict when its price history can be shown: list price, earlier prices with dates and sources, and today's checked price. A price with no source does not go on the board.</p></div>
      <h3>What the tools do</h3>
      <ul>
        <li><strong>Case files</strong> — open any deal for its full price-history chart, the evidence list, and the same product at a second store where it is sold twice.</li>
        <li><strong>Evidence bag</strong> — a basket that totals what you really pay against the honest usual prices, so a trap cannot inflate your “savings”.</li>
        <li><strong>Watchlist</strong> — star deals to keep them in one place while you decide.</li>
      </ul>
      <h3>Sources</h3>
      <p>Prices were cross-checked against MacRumors, 9to5Toys, CNN Underscored, Popular Science, The Gadgeteer, AppleInsider, Product Bible, Top10-Best, Koupon, Tom's Guide, Holafly and the Target Black Friday ad — each deal names its source on its case file. Store links go to the store's own search for the product; the store page is the final word on price and stock.</p>
      <p><a href="#/">← Back to the board</a></p>
    </div>`;
}

// ---- bag / watch toggles ----
function toggleBag(id) {
  if (state.bag.has(id)) state.bag.delete(id);
  else state.bag.add(id);
  updateBagCount();
  route();
}
function toggleWatch(id) {
  if (state.watch.has(id)) state.watch.delete(id);
  else state.watch.add(id);
  route();
}
function updateBagCount() {
  const n = state.bag.size;
  const saved = [...state.bag].reduce((s, id) => s + savedOf(byId.get(id)), 0);
  bagCountEl.innerHTML = n ? `Evidence bag: <b>${n} item${n === 1 ? "" : "s"} · ${money(saved)} saved</b>` : "Evidence bag: empty";
}

// ---- router ----
function route() {
  const hash = location.hash || "#/";
  const parts = hash.replace(/^#\/?/, "").split("/");
  document.querySelectorAll(".topnav a").forEach((a) => {
    const href = a.getAttribute("href");
    a.classList.toggle("active", href === hash || (href === "#/" && (hash === "#/" || hash === "")));
  });
  if (parts[0] === "deal" && parts[1]) renderDeal(parts[1]);
  else if (parts[0] === "bag") renderBag();
  else if (parts[0] === "watch") renderWatch();
  else if (parts[0] === "method") renderMethod();
  else renderBoard();
  window.scrollTo(0, 0);
}

updateBagCount();
window.addEventListener("hashchange", route);
route();
