/* ============================================================
   Site behavior. Reads window.SITE from content.js and builds
   the project cards, project drawer, timeline and skills.
   You should not need to edit this file to add content.
   ============================================================ */
(function () {
  "use strict";
  var S = window.SITE || { PROJECTS: [], TIMELINE: [], SKILLS: {}, AWARDS: [] };
  var P = S.PROJECTS;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }

  /* Line-art cover used when a project has no photo yet */
  var ART = {
    solar:
      '<svg viewBox="0 0 320 220" aria-hidden="true" fill="none" stroke="#1747c9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect width="320" height="220" fill="#f1f4fa" stroke="none"/>' +
      '<g stroke="#d5dff5" stroke-width="1">' +
      '<path d="M0 40h320M0 80h320M0 120h320M0 160h320M0 200h320M40 0v220M80 0v220M120 0v220M160 0v220M200 0v220M240 0v220M280 0v220"/></g>' +
      '<circle cx="262" cy="46" r="16" stroke="#e2552d"/>' +
      '<path stroke="#e2552d" d="M262 18v-8M262 82v-8M234 46h-8M298 46h-8M242 26l-6-6M282 66l6 6M282 26l6-6M242 66l-6 6"/>' +
      '<path d="M30 150c20-26 60-40 130-40s110 14 130 40z" fill="#fff"/>' +
      '<path d="M70 132l18-14h144l18 14M100 118l8 14M140 118l4 14M180 118v14M220 118l-4 14"/>' +
      '<path d="M128 112c6-14 18-20 32-20s26 6 32 20" fill="#fff"/>' +
      '<path d="M30 150h260"/>' +
      '<circle cx="90" cy="160" r="14" fill="#fff"/><circle cx="90" cy="160" r="4"/>' +
      '<circle cx="230" cy="160" r="14" fill="#fff"/><circle cx="230" cy="160" r="4"/>' +
      '<path stroke="#94a3b8" stroke-width="1.5" d="M20 190h280M20 184v12M300 184v12"/>' +
      '</svg>'
  };

  function cover(p, cls) {
    if (p.cover) {
      return '<img src="' + esc(p.cover) + '" alt="" loading="lazy" class="' + (p.coverFit === "contain" ? "contain" : "") + '">';
    }
    return ART[p.art] || "";
  }

  /* ---------- Projects: one clearly separated block per project ---------- */
  var grid = $("#grid");
  function photo(x, cls) {
    return '<img class="' + cls + (x.fit === "contain" ? " contain" : "") + '" src="' + esc(x.src) + '" alt="' + esc(x.cap) + '" loading="lazy">';
  }
  grid.innerHTML = P.map(function (p, i) {
    var g = p.gallery || [];
    var lead = g.length ? photo(g[0], "main") : cover(p);
    var extra = g.slice(1, 4);
    var meta = [p.when, p.role, p.team].filter(Boolean).map(esc).join('<i aria-hidden="true"></i>');
    return '<article class="proj reveal" id="project-' + esc(p.id) + '">' +
      '<header class="proj-head">' +
        '<span class="num">' + String(i + 1).padStart(2, "0") + '</span>' +
        '<div class="ttl"><h3>' + esc(p.title) + '</h3><p class="meta">' + meta + '</p></div>' +
        (p.status ? '<span class="live">In progress</span>' : "") +
      '</header>' +
      '<div class="proj-body">' +
        '<div class="media">' +
          '<button type="button" class="shot lead" data-id="' + esc(p.id) + '" aria-label="Open the full ' + esc(p.title) + ' write-up">' + lead + '</button>' +
          (g.length ? '<p class="cap">' + esc(g[0].cap) + '</p>' : "") +
          (extra.length ? '<div class="strip">' + extra.map(function (x) {
            return '<button type="button" class="shot" data-id="' + esc(p.id) + '" aria-label="Open the full ' + esc(p.title) + ' write-up">' + photo(x, "") + '</button>';
          }).join("") + '</div>' : "") +
        '</div>' +
        '<div class="info">' +
          '<p class="short">' + esc(p.short) + '</p>' +
          (p.highlights ? '<ul class="hl">' + p.highlights.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join("") + '</ul>' : "") +
          (p.stats && p.stats.length ? '<div class="mini">' + p.stats.map(function (s) { return '<div><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div>'; }).join("") + '</div>' : "") +
          '<button type="button" class="btn primary" data-id="' + esc(p.id) + '">Read the full write-up</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }).join("");

  /* ---------- Timeline ---------- */
  $("#timeline").innerHTML = S.TIMELINE.map(function (t) {
    var inner = '<span class="when">' + esc(t.when) + '</span><span class="what">' + esc(t.what) + '</span><span class="detail-t">' + esc(t.detail) + '</span>';
    return '<li class="reveal">' + (t.link
      ? '<button type="button" class="tl" data-open="' + esc(t.link) + '">' + inner + '</button>'
      : '<div class="tl">' + inner + '</div>') + '</li>';
  }).join("");

  /* ---------- Skills and awards ---------- */
  var sk = Object.keys(S.SKILLS).map(function (k) {
    return '<div class="box reveal"><h3>' + esc(k) + '</h3><div class="tags">' +
      S.SKILLS[k].map(function (s) { return '<span class="tag">' + esc(s) + '</span>'; }).join("") + '</div></div>';
  }).join("");
  $("#skills").innerHTML = sk;

  /* ---------- Project drawer ---------- */
  var dlg = $("#drawer"), body = $("#d-body"), cur = -1;

  function render(i) {
    var p = P[i];
    var meta = [["When", p.when], ["Role", p.role], ["Team", p.team], ["Tools", p.tools]].filter(function (m) { return m[1]; });
    var h = '<div class="tags">' + p.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join("") + '</div>' +
      '<h2 id="d-title">' + esc(p.title) + '</h2>' +
      (p.status ? '<div class="status">' + esc(p.status) + '</div>' : "") +
      '<p class="d-short">' + esc(p.short) + '</p>' +
      '<dl class="titleblock">' + meta.map(function (m) { return '<div><dt>' + esc(m[0]) + '</dt><dd>' + esc(m[1]) + '</dd></div>'; }).join("") + '</dl>';
    if (p.stats && p.stats.length) {
      h += '<div class="stats">' + p.stats.map(function (s) { return '<div class="stat"><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div>'; }).join("") + '</div>';
    }
    h += (p.sections || []).map(function (s) {
      return '<div class="d-sec"><h3>' + esc(s.h) + '</h3>' +
        (s.p ? '<p>' + esc(s.p) + '</p>' : "") +
        (s.list ? '<ul>' + s.list.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join("") + '</ul>' : "") + '</div>';
    }).join("");
    var g = p.gallery || [];
    if (g.length) {
      h += '<div class="gallery' + (g.length < 2 ? " solo" : "") + '"><div class="g-head"><h3>Photos and drawings</h3>' +
        '<div class="g-ctrl"><button type="button" class="nav-btn" data-g="-1" aria-label="Previous photo">&#8592;</button>' +
        '<button type="button" class="nav-btn" data-g="1" aria-label="Next photo">&#8594;</button></div></div>' +
        '<div class="track" tabindex="0" aria-label="Photo carousel">' + g.map(function (x) {
          return '<figure class="slide"><div class="pic"><img src="' + esc(x.src) + '" alt="' + esc(x.cap) + '" loading="lazy" class="' + (x.fit === "contain" ? "contain" : "") + '"></div>' +
            '<figcaption>' + esc(x.cap) + '</figcaption></figure>';
        }).join("") + '</div><div class="dots">' + g.map(function (x, j) {
          return '<button type="button" aria-label="Photo ' + (j + 1) + '" data-dot="' + j + '"' + (j === 0 ? ' aria-current="true"' : "") + '></button>';
        }).join("") + '</div></div>';
    }
    body.innerHTML = h;
    $("#d-count").textContent = "Project " + (i + 1) + " of " + P.length;
    dlg.querySelector(".sheet").scrollTop = 0;
    wireGallery();
  }

  function wireGallery() {
    var track = body.querySelector(".track");
    if (!track) return;
    var dots = body.querySelectorAll(".dots button");
    function idx() { return Math.round(track.scrollLeft / track.clientWidth); }
    function go(n) {
      n = Math.max(0, Math.min(dots.length - 1, n));
      track.scrollTo({ left: n * track.clientWidth, behavior: "smooth" });
    }
    body.querySelectorAll("[data-g]").forEach(function (b) {
      b.addEventListener("click", function () { go(idx() + Number(b.getAttribute("data-g"))); });
    });
    dots.forEach(function (d) { d.addEventListener("click", function () { go(Number(d.getAttribute("data-dot"))); }); });
    track.addEventListener("scroll", function () {
      var n = idx();
      dots.forEach(function (d, j) { if (j === n) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
    }, { passive: true });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); go(idx() + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); e.stopPropagation(); go(idx() - 1); }
    });
  }

  function open(id, push) {
    var i = P.findIndex(function (p) { return p.id === id; });
    if (i < 0) return;
    cur = i;
    render(i);
    if (!dlg.open) {
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
      document.body.style.overflow = "hidden";
    }
    if (push !== false) {
      try { history.replaceState(null, "", "#" + id); } catch (e) { /* ignore */ }
    }
  }
  function close() {
    if (dlg.open) dlg.close();
  }
  dlg.addEventListener("close", function () {
    document.body.style.overflow = "";
    cur = -1;
    try { history.replaceState(null, "", "#work"); } catch (e) { /* ignore */ }
  });
  function step(d) { open(P[(cur + d + P.length) % P.length].id); }

  $("#d-close").addEventListener("click", close);
  $("#d-prev").addEventListener("click", function () { step(-1); });
  $("#d-next").addEventListener("click", function () { step(1); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });
  dlg.addEventListener("keydown", function (e) {
    if (e.target.closest && e.target.closest(".track")) return;
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });

  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-id], [data-open]");
    if (!c || dlg.contains(c)) return;
    open(c.getAttribute("data-id") || c.getAttribute("data-open"));
  });

  /* Deep link: index.html#sign opens that project */
  function fromHash() {
    var h = (location.hash || "").slice(1);
    if (h && P.some(function (p) { return p.id === h; })) {
      var w = document.getElementById("work");
      if (w) w.scrollIntoView();
      open(h, false);
    }
  }
  window.addEventListener("hashchange", fromHash);
  fromHash();

  /* ---------- Copy email ---------- */
  var copy = $("#copy");
  if (copy) copy.addEventListener("click", function () {
    var email = "rfukunari@gmail.com";
    function done(msg) { copy.textContent = msg; setTimeout(function () { copy.textContent = "Copy"; }, 1800); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(function () { done("Copied"); }).catch(function () { done("Select it"); });
    } else { done("Select it"); }
  });

  /* ---------- Nav: shadow on scroll and active section ---------- */
  var nav = $("#nav");
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var links = Array.prototype.slice.call(document.querySelectorAll(".links a[href^='#']"));
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["work", "journey", "about", "contact"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });

    /* Reveal on scroll */
    var rv = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var t = en.target;
          t.classList.add("in");
          rv.unobserve(t);
          setTimeout(function () { t.style.transitionDelay = ""; }, 900);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 80 + "ms";
      rv.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

})();
