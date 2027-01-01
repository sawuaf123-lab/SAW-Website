/* =====================================================================
   home.js : Home page only.
   (1) typing hero title + ticker  (2) Cabinet slider  (3) ONE row of Categories
   (4) News slider.  Cabinet + News open the same small pop-up card.
   Data comes from data.js (HOME_CABINET, HOME_CATEGORIES, HOME_FOCUS, HOME_NEWS).
   ===================================================================== */
(function () {
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- SPEED: pixels per second (bigger number = faster) ---------- */
  const SPEED = 110;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- hero title: typed letter by letter with a blinking gold cursor ---------- */
  const ht = document.getElementById("hero-title");
  if (ht) {
    const full = ht.textContent.trim();
    ht.setAttribute("aria-label", full);
    if (reduce) { ht.innerHTML = `<span>${esc(full)}</span>`; }
    else {
      ht.innerHTML = '<span id="tw" class="caret" aria-hidden="true"></span>';
      const tw = document.getElementById("tw");
      let n = 0;
      setTimeout(function type() {
        tw.textContent = full.slice(0, ++n);
        if (n < full.length) setTimeout(type, 85);
      }, 500);
    }
  }
  const tk = document.getElementById("ticker-in");
  if (tk) {
    const t = "✦ Welcome to SAW ✦ Mother of All Societies ✦ Since 1987 ✦ Urdu · Punjabi · English ✦ Prose &amp; Poetry ✦ Share Your Voice ";
    tk.innerHTML = t.repeat(8);
  }

  /* ---------- endless row, moves right to left ---------- */
  function row(cardsHtml, count, cardWidth) {
    const copies = Math.max(2, Math.ceil(3600 / (count * cardWidth)));
    const secs = Math.max(12, Math.round((count * cardWidth) / SPEED));
    let all = "";
    for (let i = 0; i < copies; i++) all += cardsHtml(i);
    return `<div class="slider"><div class="strack" style="--shift:-${(100 / copies).toFixed(4)}%;--dur:${secs}s">${all}</div></div>`;
  }

  /* ---------- ONE pop-up card used by Cabinet and News ---------- */
  document.body.insertAdjacentHTML("beforeend", `
    <div class="pop" id="pop" aria-hidden="true">
      <div class="pbox" role="dialog" aria-modal="true" aria-labelledby="pop-name">
        <button type="button" class="pclose" id="pop-x" aria-label="Close">&times;</button>
        <img id="pop-img" alt="">
        <div class="ptxt">
          <h3 id="pop-name"></h3>
          <p class="prole" id="pop-role"></p>
          <p class="pintro" id="pop-intro"></p>
          <a class="pcontact" id="pop-contact" href="#"></a>
        </div>
      </div>
    </div>`);
  const pop = document.getElementById("pop");
  function openPop(o) {
    document.getElementById("pop-img").src = o.img;
    document.getElementById("pop-img").alt = o.title;
    document.getElementById("pop-name").textContent = o.title;
    document.getElementById("pop-role").textContent = o.tag;
    const intro = document.getElementById("pop-intro");
    intro.innerHTML = o.html;
    intro.className = "pintro" + (o.urdu ? " urdu" : "");
    intro.dir = o.urdu ? "rtl" : "ltr";
    intro.lang = o.urdu ? "ur" : "en";
    const c = document.getElementById("pop-contact");
    if (o.contact) { c.href = o.contact; c.textContent = o.contact.replace(/^(tel:|mailto:)/, ""); c.style.display = ""; }
    else c.style.display = "none";
    pop.classList.add("show");
    pop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closePop() {
    pop.classList.remove("show");
    pop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    /* remove focus from the card, otherwise the slider could stay paused */
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  }
  document.getElementById("pop-x").onclick = closePop;
  pop.addEventListener("click", (e) => { if (e.target === pop) closePop(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && pop.classList.contains("show")) closePop(); });

  /* ---------- CABINET ---------- */
  const cabBox = document.getElementById("cab-slider");
  if (cabBox && typeof HOME_CABINET !== "undefined") {
    const card = (m, k, copy) => `
      <button type="button" class="ccard" data-k="${k}" ${copy ? 'tabindex="-1" aria-hidden="true"' : ""}>
        <img src="${esc(m.img)}" alt="${esc(m.name)}" loading="lazy">
        <h4>${esc(m.name)}</h4>
        <span class="crole">${esc(m.role)}</span>
      </button>`;
    cabBox.innerHTML = row((i) => HOME_CABINET.map((m, k) => card(m, k, i > 0)).join(""), HOME_CABINET.length, 270);
    cabBox.addEventListener("click", (e) => {
      const b = e.target.closest(".ccard");
      if (!b) return;
      const m = HOME_CABINET[b.dataset.k];
      openPop({ img: m.img, title: m.name, tag: m.role, html: m.intro, urdu: true, contact: m.contact });
    });
  }

  /* ---------- CATEGORIES: all groups together in ONE row ---------- */
  const catBox = document.getElementById("cat-slider");
  if (catBox && typeof HOME_CATEGORIES !== "undefined") {
    if (document.getElementById("cat-focus")) document.getElementById("cat-focus").textContent = HOME_FOCUS;
    const all = [];
    HOME_CATEGORIES.forEach((g) => g.items.forEach((n) => all.push({ n, g: g.title })));
    catBox.innerHTML = row((i) => all.map((x) => `
      <div class="catcard en" lang="en" ${i > 0 ? 'aria-hidden="true"' : ""}>
        <small>${esc(x.g)}</small><span class="corn"></span><p>${esc(x.n)}</p>
      </div>`).join(""), all.length, 252);
  }

  /* ---------- NEWS ---------- */
  const newsBox = document.getElementById("news-slider");
  if (newsBox && typeof HOME_NEWS !== "undefined") {
    const card = (n, k, copy) => `
      <button type="button" class="ncard" data-k="${k}" ${copy ? 'tabindex="-1" aria-hidden="true"' : ""}>
        <span class="nimg"><img src="${esc(n.img)}" alt="${esc(n.title)}" loading="lazy"><em>${esc(n.tag)}</em></span>
        <span class="nbody"><h4>${esc(n.title)}</h4><span class="ntext">${esc(n.text)}</span><span class="nmore">Read more &rarr;</span></span>
      </button>`;
    newsBox.innerHTML = row((i) => HOME_NEWS.map((n, k) => card(n, k, i > 0)).join(""), HOME_NEWS.length, 380);
    newsBox.addEventListener("click", (e) => {
      const b = e.target.closest(".ncard");
      if (!b) return;
      const n = HOME_NEWS[b.dataset.k];
      openPop({ img: n.img, title: n.title, tag: n.tag, html: esc(n.text), urdu: false });
    });
  }
})();
