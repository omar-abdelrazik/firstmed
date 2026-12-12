/* 3MA Medical Supplies Group — small, dependency-free behaviours. */
(function () {
  "use strict";
  var d = document, root = d.documentElement, AR = root.lang === "ar";
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var num = function (n) { return Number(n).toLocaleString("en-US"); };

  /* ---------- theme (the initial theme is set inline in <head> to avoid a flash) */
  var themeBtn = d.querySelector("[data-theme-toggle]");
  function syncTheme() {
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(root.getAttribute("data-theme") === "dark"));
  }
  if (themeBtn) {
    syncTheme();
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("fm-theme", next); } catch (e) {}
      syncTheme();
    });
  }

  /* ---------- mobile menu */
  var menuBtn = d.querySelector("[data-menu-toggle]"), nav = d.querySelector("[data-nav]");
  function setMenu(open) {
    if (!nav || !menuBtn) return;
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    d.body.classList.toggle("menu-open", open);
  }
  if (menuBtn) menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  d.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
  });

  /* ---------- tabs (home: the group's activities) */
  $$("[data-tabs]").forEach(function (box) {
    var tabs = $$('[role="tab"]', box);
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        d.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var n = tabs.length, j = null, rtl = root.dir === "rtl";
        if (e.key === "ArrowRight") j = rtl ? i - 1 : i + 1;
        else if (e.key === "ArrowLeft") j = rtl ? i + 1 : i - 1;
        else if (e.key === "Home") j = 0;
        else if (e.key === "End") j = n - 1;
        if (j === null) return;
        e.preventDefault();
        select(tabs[(j + n) % n], true);
      });
    });
  });

  /* ---------- coverage map: a manager's card lights up its region, and the other way round */
  var map = d.querySelector("[data-region-map]");
  if (map) {
    $$(".mgr[data-region]").forEach(function (card) {
      var g = map.querySelector('g[data-region="' + card.getAttribute("data-region") + '"]');
      if (!g) return;
      function on() { g.classList.add("is-on"); card.classList.add("is-on"); }
      function off() { g.classList.remove("is-on"); card.classList.remove("is-on"); }
      card.addEventListener("mouseenter", on); card.addEventListener("mouseleave", off);
      card.addEventListener("focusin", on); card.addEventListener("focusout", off);
      g.addEventListener("mouseenter", on); g.addEventListener("mouseleave", off);
    });
  }

  /* ---------- product variants (sizes) */
  $$("[data-variants]").forEach(function (group) {
    var scope = group.closest("[data-product]") || d;
    var img = scope.querySelector("[data-variant-img]");
    $$("[data-src], [data-key]", group).forEach(function (chip) {
      chip.addEventListener("click", function () {
        $$("[data-src], [data-key]", group).forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
        chip.setAttribute("aria-pressed", "true");
        if (img && chip.hasAttribute("data-src")) {
          img.src = chip.getAttribute("data-src");
          if (chip.dataset.w) { img.width = +chip.dataset.w; img.height = +chip.dataset.h; }
          if (chip.dataset.alt) img.alt = chip.dataset.alt;
        }
        $$("[data-bind]", scope).forEach(function (el) {
          var v = chip.getAttribute("data-" + el.getAttribute("data-bind"));
          if (v !== null) el.textContent = v;
        });
        var q = scope.querySelector("[data-quote-link]");
        if (q && chip.dataset.key) {
          q.setAttribute("href", q.getAttribute("href").split("?")[0] + "?add=" +
            encodeURIComponent(scope.getAttribute("data-product") + ":" + chip.dataset.key) + "#request");
        }
      });
    });
  });

  /* ---------- counting words: Arabic number agreement, English plurals */
  var WORDS = AR ? {
    item: ["صنف واحد", "صنفان", "أصناف", "صنفًا"],
    piece: ["قطعة واحدة", "قطعتان", "قطع", "قطعة"],
    carton: ["كرتونة واحدة", "كرتونتان", "كراتين", "كرتونة"],
    box: ["علبة واحدة", "علبتان", "علب", "علبة"],
    pack: ["عبوة واحدة", "عبوتان", "عبوات", "عبوة"],
    roll: ["ثوب واحد", "ثوبان", "أثواب", "ثوبًا"]
  } : {
    item: ["item", "items"], piece: ["piece", "pieces"], carton: ["carton", "cartons"],
    box: ["box", "boxes"], pack: ["pack", "packs"], roll: ["bolt", "bolts"]
  };
  function count(n, kind) {
    var w = WORDS[kind];
    if (!AR) return num(n) + " " + (n === 1 ? w[0] : w[1]);
    if (n === 1) return w[0];
    if (n === 2) return w[1];
    return num(n) + " " + (n >= 3 && n <= 10 ? w[2] : w[3]);
  }

  /* ---------- supply and export requests: compose a WhatsApp message or an email, store nothing */
  $$("[data-order]").forEach(function (form) {
    var lines = $$("[data-line]", form), msg = form.querySelector("[data-form-msg]");
    var sumText = form.querySelector("[data-sum-text]"), sendBtn = form.querySelector("[data-send]");
    var sep = AR ? "، " : ", ";
    /* on a phone the products start folded, except the first: a short list to open, not thirteen rows */
    var groups = $$("[data-og]", form);
    function openRow(row) { var g = row && row.closest("[data-og]"); if (g) g.open = true; }
    if (window.matchMedia("(max-width: 640px)").matches) groups.forEach(function (g, i) { if (i) g.open = false; });

    function read() {
      var out = [];
      lines.forEach(function (row) {
        var q = parseInt(row.querySelector("[data-qty]").value, 10);
        if (!(q > 0)) return;
        var sel = row.querySelector("[data-unit-select]"), unit = sel ? sel.value : row.dataset.unit;
        var pcs = +row.dataset.pcs || 0, carton = +row.dataset.carton || 0, pieces = null;
        if (unit === "carton" && pcs && carton) pieces = q * carton * pcs;
        else if ((unit === "box" || unit === "pack") && pcs) pieces = q * pcs;
        out.push({ row: row, qty: q, unit: unit, pieces: pieces });
      });
      return out;
    }
    function summary() {
      var items = read(), total = 0;
      lines.forEach(function (row) { row.classList.remove("is-on"); });
      items.forEach(function (it) { it.row.classList.add("is-on"); if (it.pieces) total += it.pieces; });
      groups.forEach(function (g) {
        var n = $$("[data-line].is-on", g).length, c = g.querySelector("[data-og-count]");
        if (c) { c.hidden = !n; c.querySelector("b").textContent = num(n); }
      });
      if (!items.length) { sumText.textContent = form.getAttribute("data-sum-empty"); return; }
      sumText.textContent = count(items.length, "item") + (total ? (AR ? "، بإجمالي " : ", ") + count(total, "piece") + (AR ? "" : " in total") : "");
    }
    function target() { return form.querySelector('input[name="to"]:checked'); }
    function compose() {
      var to = target(), out = [form.getAttribute("data-heading")];
      if (to) out.push((AR ? "إلى: " : "To: ") + to.getAttribute("data-to-name"));
      $$("[data-label]", form).forEach(function (el) {
        var v = el.tagName === "SELECT" ? (el.value ? el.options[el.selectedIndex].text : "") : el.value.trim();
        if (v) out.push(el.getAttribute("data-label") + ": " + v);
      });
      var items = read();
      if (items.length) {
        out.push("", form.getAttribute("data-l-items") + ":");
        items.forEach(function (it, i) {
          var r = it.row.dataset;
          out.push((i + 1) + ". " + r.name + sep + r.size + ": " + count(it.qty, it.unit) +
            (it.pieces ? " (" + count(it.pieces, "piece") + ")" : ""));
        });
      }
      var other = form.querySelector("[data-other]").value.trim();
      if (other) out.push("", form.getAttribute("data-l-other") + ": " + other);
      return out.join("\n");
    }
    function check() {
      $$("[aria-invalid]", form).forEach(function (f) { f.removeAttribute("aria-invalid"); });
      var name = form.querySelector("[data-required]");
      if (!read().length && !form.querySelector("[data-other]").value.trim()) {
        msg.textContent = form.getAttribute("data-err-items");
        openRow(lines[0]);
        lines[0].querySelector("[data-qty]").focus();
        return false;
      }
      if (!name.value.trim()) {
        name.setAttribute("aria-invalid", "true"); msg.textContent = form.getAttribute("data-err-name"); name.focus(); return false;
      }
      if (!target()) {
        msg.textContent = form.getAttribute("data-err-to");
        form.querySelector('input[name="to"]').focus();
        return false;
      }
      msg.textContent = ""; return true;
    }
    function syncSend() {
      var to = target(), email = to && to.value === "email";
      sendBtn.querySelector("span").textContent = sendBtn.getAttribute(email ? "data-label-email" : "data-label-wa");
      sendBtn.classList.toggle("is-email", !!email);
    }

    form.addEventListener("input", summary);
    form.addEventListener("change", function (e) { summary(); if (e.target.name === "to") syncSend(); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!check()) return;
      var to = target().value, text = compose();
      if (to === "email") {
        location.href = "mailto:" + form.getAttribute("data-email") + "?subject=" +
          encodeURIComponent(form.getAttribute("data-heading")) + "&body=" + encodeURIComponent(text);
      } else {
        window.open("https://wa.me/" + to + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      }
    });
    form.querySelector("[data-copy]").addEventListener("click", function () {
      if (!read().length && !form.querySelector("[data-other]").value.trim()) { check(); return; }
      var text = compose();
      function done() { msg.textContent = form.getAttribute("data-copied"); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      } else {
        var ta = d.createElement("textarea"); ta.value = text; d.body.appendChild(ta); ta.select();
        try { d.execCommand("copy"); done(); } catch (e) {}
        d.body.removeChild(ta);
      }
    });

    /* links from the products and the factory page arrive as ?add=product:size */
    var added = null;
    new URLSearchParams(location.search).getAll("add").join(",").split(",").forEach(function (id) {
      var row = id && form.querySelector('[data-line][data-id="' + id.replace(/"/g, "") + '"]');
      if (!row) return;
      var q = row.querySelector("[data-qty]");
      if (!q.value) q.value = "1";
      openRow(row);
      added = added || row;
    });
    summary();
    if (added) {
      added.classList.add("is-added");
      setTimeout(function () { added.scrollIntoView({ block: "center" }); }, 60);
    }
  });

  /* ---------- simple requests (import): compose a WhatsApp message, store nothing */
  $$("[data-wa-form]").forEach(function (form) {
    var msg = form.querySelector("[data-form-msg]");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = null;
      $$("[data-required]", form).forEach(function (f) {
        f.removeAttribute("aria-invalid");
        if (!bad && !f.value.trim()) bad = f;
      });
      if (bad) { bad.setAttribute("aria-invalid", "true"); msg.textContent = bad.getAttribute("data-err"); bad.focus(); return; }
      msg.textContent = "";
      var out = [form.getAttribute("data-heading")];
      $$("[data-label]", form).forEach(function (el) {
        var v = el.tagName === "SELECT" ? (el.value ? el.options[el.selectedIndex].text : "") : el.value.trim();
        if (v) out.push(el.getAttribute("data-label") + ": " + v);
      });
      window.open("https://wa.me/" + form.getAttribute("data-wa") + "?text=" + encodeURIComponent(out.join("\n")), "_blank", "noopener");
    });
  });

  /* ---------- footer year */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  /* ---------- phones: the header steps aside while reading down and comes back on the way up
     (a partially persistent header); the quick-actions dock shows once the page's own buttons
     have scrolled away, and steps aside for forms, the contact band, the footer and the keyboard. */
  var phone = window.matchMedia("(max-width: 860px)");
  var dock = d.querySelector("[data-dock]");
  var lastY = window.pageYOffset, ticking = false, near = [], band = [];
  function onScroll() {
    ticking = false;
    var y = window.pageYOffset, dy = y - lastY;
    if (!phone.matches || d.body.classList.contains("menu-open") || y < 90) d.body.classList.remove("hdr-hide");
    else if (dy > 6) d.body.classList.add("hdr-hide");
    else if (dy < -6) d.body.classList.remove("hdr-hide");
    if (Math.abs(dy) > 6 || y < 90) lastY = y;
    if (dock) dock.classList.toggle("is-off", y < 260 || near.length > 0 || band.length > 0 || d.body.classList.contains("hdr-hide"));
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  if (dock && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var i = near.indexOf(e.target);
        if (e.isIntersecting && i < 0) near.push(e.target);
        if (!e.isIntersecting && i > -1) near.splice(i, 1);
      });
      onScroll();
    });
    $$(".hero .actions, form, .cta-band, .site-footer").forEach(function (el) { io.observe(el); });
    /* the bottom strip of the screen, where the dock sits: any button of the page inside it hides the dock */
    var targets = $$("main .btn, main .szc-add, main .dressing"), bio = null;
    var watchBand = function () {
      if (bio) bio.disconnect();
      band.length = 0;
      bio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { var i = band.indexOf(e.target); if (e.isIntersecting && i < 0) band.push(e.target); if (!e.isIntersecting && i > -1) band.splice(i, 1); });
        onScroll();
      }, { rootMargin: "-" + Math.max(0, window.innerHeight - 130) + "px 0px 0px 0px" });
      targets.forEach(function (el) { bio.observe(el); });
    };
    watchBand();
    window.addEventListener("resize", function () { clearTimeout(watchBand.t); watchBand.t = setTimeout(watchBand, 200); });
  }
  if (dock) {
    d.addEventListener("focusin", function (e) {
      if (e.target.matches && e.target.matches("input, select, textarea")) dock.classList.add("is-typing");
    });
    d.addEventListener("focusout", function () { dock.classList.remove("is-typing"); });
  }
  onScroll();
})();
