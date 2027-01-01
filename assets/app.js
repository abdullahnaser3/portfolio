(function () {
  "use strict";
  var S = window.SITE;
  var LS = "an-lang";
  var lang = "en";
  try { lang = localStorage.getItem(LS) === "ar" ? "ar" : "en"; } catch (e) {}
  var qm = /[?&]lang=(en|ar)/.exec(location.hash || "");
  if (qm) lang = qm[1];
  var root = document.getElementById("root");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  function t(v) { return v && typeof v === "object" && !Array.isArray(v) ? (v[lang] != null ? v[lang] : v.en) : v; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    });
    if (html != null) n.innerHTML = html;
    return n;
  }
  var projects = S.projects;
  var exercise = S.exercise;
  function byslug(slug) { return projects.filter(function (p) { return p.slug === slug; })[0]; }
  function indexOfSlug(slug) { for (var i = 0; i < projects.length; i++) if (projects[i].slug === slug) return i; return -1; }

  /* ---------- meta ---------- */
  var ORIGIN = "https://abdullahnaser3.github.io/portfolio/";
  function setMeta(title, desc, hash, type) {
    document.title = title;
    function m(sel, attr, val, create) {
      var node = document.head.querySelector(sel);
      if (!node) { node = document.createElement(create || "meta"); node.setAttribute(attr === "property" ? "property" : "name", sel.replace(/^meta\[(?:name|property)="|"\]$/g, "")); document.head.appendChild(node); }
      node.setAttribute("content", val);
    }
    function prop(p, v) {
      var node = document.head.querySelector('meta[property="' + p + '"]');
      if (!node) { node = document.createElement("meta"); node.setAttribute("property", p); document.head.appendChild(node); }
      node.setAttribute("content", v);
    }
    var d = document.head.querySelector('meta[name="description"]');
    if (!d) { d = document.createElement("meta"); d.setAttribute("name", "description"); document.head.appendChild(d); }
    d.setAttribute("content", desc);
    prop("og:title", title); prop("og:description", desc); prop("og:type", type || "website");
    prop("og:url", ORIGIN + (hash || "")); prop("og:site_name", "Abdullah Nasser");
    prop("og:locale", lang === "ar" ? "ar_EG" : "en_GB");
    var tw = document.head.querySelector('meta[name="twitter:card"]');
    if (!tw) { tw = document.createElement("meta"); tw.setAttribute("name", "twitter:card"); document.head.appendChild(tw); }
    tw.setAttribute("content", "summary_large_image");
    var can = document.head.querySelector('link[rel="canonical"]');
    if (!can) { can = document.createElement("link"); can.setAttribute("rel", "canonical"); document.head.appendChild(can); }
    can.setAttribute("href", ORIGIN + (hash || ""));
  }

  /* ---------- chrome ---------- */
  function header(route) {
    var h = el("header", { class: "site-head" });
    var inHtml = '<div class="wrap site-head__in">' +
      '<a class="brand" href="#/">' + esc(t(S.brand)) + '<span>' + esc(t(S.role)) + '</span></a>' +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="sitenav">' + esc(t(S.ui.menu)) + '</button>' +
      '<nav class="nav" id="sitenav" aria-label="' + esc(t(S.ui.menu)) + '">' +
      S.nav.map(function (n) {
        var cur = route.indexOf(n[0].slice(2)) === 0 && !(n[0] === "#/work" && route === "") ? ' aria-current="page"' : "";
        return '<a href="' + n[0] + '"' + cur + '>' + esc(t(n[1])) + '</a>';
      }).join("") +
      '<button class="lang" type="button" lang="' + (lang === "en" ? "ar" : "en") + '" aria-label="' + esc(t(S.ui.langLabel)) + '">' + esc(t(S.ui.lang)) + '</button>' +
      '</nav></div>';
    h.innerHTML = inHtml;
    return h;
  }
  function footer() {
    var f = el("footer", { class: "site-foot" });
    f.innerHTML = '<div class="wrap site-foot__in"><div>' + esc(t(S.brand)) + ' · ' + esc(t(S.role)) + ' · ' + esc(t(S.location)) +
      '</div><div>' + esc(t(S.availability)) + ' · <a href="#/needs" style="text-decoration:underline">' + esc(t({ en: "Missing evidence", ar: "أدلة ناقصة" })) + '</a></div></div>';
    return f;
  }
  function page(route, nodes) {
    var skip = el("a", { class: "skip", href: "#main" }, esc(t(S.ui.skip)));
    root.innerHTML = "";
    root.appendChild(skip);
    root.appendChild(header(route));
    var main = el("main", { id: "main", tabindex: "-1" });
    nodes.forEach(function (n) { if (n) main.appendChild(n); });
    root.appendChild(main);
    root.appendChild(footer());
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }

  /* ---------- home ---------- */
  function home() {
    var wrap = el("div", { class: "wrap" });
    var hero = el("section", { class: "hero" });
    hero.innerHTML =
      '<p class="eyebrow">' + esc(t(S.role)) + '</p>' +
      '<h1 class="hero__name">' + esc(t(S.brand)) + '</h1>' +
      '<p class="hero__role">' + esc(t(S.lead)) + '</p>' +
      '<p class="hero__role">' + esc(t(S.lead2)) + '</p>' +
      '<p class="hero__since">' + esc(t(S.since)) + '</p>' +
      '<div class="hero__actions">' +
      '<a class="btn btn--primary" href="#/work">' + esc(t(S.ui.viewAll)) + '</a>' +
      '<a class="btn" href="' + esc(S.links.cv) + '" type="application/pdf">CV</a>' +
      '</div>' +
      '<div class="hero__meta">' +
      '<div><b>' + esc(t(S.location)) + '</b> · ' + esc(t(S.availability)) + '</div>' +
      '<div><a class="email" style="font-size:15px" href="mailto:' + esc(S.links.email) + '">' + esc(S.links.email) + '</a></div>' +
      '<div>' + esc(t(S.specialism)) + '</div>' +
      '</div>' +
      '<ul class="proof">' + S.proof.map(function (p) { return '<li>' + esc(t(p)) + '</li>'; }).join("") + '</ul>';
    wrap.appendChild(hero);

    var work = el("section", { class: "section", id: "work" });
    work.innerHTML = '<div class="section__head"><h2 class="section__title">' + esc(t(S.ui.workTitle)) + '</h2>' +
      '<a class="section__link" href="#/work">' + esc(t(S.ui.viewAll)) + '</a></div>' +
      '<p style="max-width:60ch;color:var(--ink-3);margin:0 0 18px">' + esc(t(S.ui.homeWorkLead)) + '</p>' +
      worklistHtml(projects, false);
    wrap.appendChild(work);

    var ex = el("section", { class: "section" });
    ex.innerHTML = '<div class="section__head"><h2 class="section__title">' + esc(t(S.ui.exercisesTitle)) + '</h2>' +
      '<a class="section__link" href="#/exercises">' + esc(t(S.ui.viewAll)) + '</a></div>' + worklistHtml([exercise], true);
    wrap.appendChild(ex);

    var film = el("section", { class: "section" });
    film.innerHTML = '<div class="section__head"><h2 class="section__title">' + esc(t(S.ui.filmTitle)) + '</h2>' +
      '<a class="section__link" href="#/film">' + esc(t(S.ui.play)) + '</a></div>' +
      '<p style="max-width:60ch;color:var(--ink-3);margin:0">' + esc(t(S.ui.filmLead)) + '</p>';
    wrap.appendChild(film);

    var contact = el("section", { class: "section", id: "contact" });
    contact.innerHTML = '<h2 class="section__title" style="margin-bottom:12px">' + esc(t(S.ui.contactTitle)) + '</h2>' +
      '<p style="max-width:52ch;color:var(--ink-2)">' + esc(t(S.ui.contactLead)) + '</p>' +
      '<p><a class="email" href="mailto:' + esc(S.links.email) + '">' + esc(S.links.email) + '</a></p>' + contactLinks();
    wrap.appendChild(contact);

    page("", [wrap]);
    setMeta(t(S.brand) + " — " + t(S.role), t(S.lead) + " " + t(S.since), "", "profile");
    mount();
  }
  function contactLinks() {
    var L = S.links;
    return '<ul class="contact">' +
      '<li><a href="' + esc(L.cv) + '">CV (PDF)</a></li>' +
      '<li><a href="' + esc(L.linkedin) + '" rel="me noopener">LinkedIn</a></li>' +
      '<li><a href="' + esc(L.behance) + '" rel="me noopener">Behance</a></li>' +
      '<li><a href="' + esc(L.github) + '" rel="me noopener">GitHub</a></li>' +
      '<li><a href="' + esc(L.dribbble) + '" rel="me noopener">Dribbble</a></li></ul>';
  }
  function worklistHtml(list, isExercise) {
    return '<ul class="worklist">' + list.map(function (p) {
      var href = isExercise ? "#/exercises/" + p.slug : "#/work/" + p.slug;
      return '<li><a href="' + href + '">' +
        '<span class="worklist__num">' + esc(p.number) + '</span>' +
        '<span class="worklist__name">' + esc(t({ en: p.name, ar: p.nameAr })) + '</span>' +
        '<span class="worklist__type">' + esc(t(p.typeLabel)) + '</span>' +
        '<span class="worklist__sub">' + esc(t(p.subtitle)) + '</span></a></li>';
    }).join("") + '</ul>';
  }

  /* ---------- work index ---------- */
  function workIndex() {
    var wrap = el("div", { class: "wrap" });
    wrap.innerHTML = '<section class="section" style="border-top:0"><p class="eyebrow">' + esc(t(S.ui.workTitle)) + '</p>' +
      '<h1 style="font-size:var(--t-h1);margin-bottom:12px">' + esc(t(S.ui.workTitle)) + '</h1>' +
      '<p style="max-width:60ch;color:var(--ink-2)">' + esc(t(S.ui.workLead)) + '</p>' +
      worklistHtml(projects, false) + '</section>';
    page("work", [wrap]);
    setMeta(t(S.ui.workTitle) + " — " + t(S.brand), t(S.ui.workLead), "#/work");
    mount();
  }
  function exercises() {
    var wrap = el("div", { class: "wrap" });
    wrap.innerHTML = '<section class="section" style="border-top:0"><p class="eyebrow">' + esc(t(S.ui.exercisesTitle)) + '</p>' +
      '<h1 style="font-size:var(--t-h1);margin-bottom:12px">' + esc(t(S.ui.exercisesTitle)) + '</h1>' +
      '<p style="max-width:60ch;color:var(--ink-2)">' + esc(t(S.ui.exercisesLead)) + '</p>' +
      worklistHtml([exercise], true) + '</section>';
    page("exercises", [wrap]);
    setMeta(t(S.ui.exercisesTitle) + " — " + t(S.brand), t(S.ui.exercisesLead), "#/exercises");
    mount();
  }

  /* ---------- case study ---------- */
  function casePage(slug, isExercise) {
    var p = isExercise ? exercise : byslug(slug);
    if (!p) { notFound(); return; }
    var list = isExercise ? [exercise] : projects;
    var i = list.indexOf(p);
    var prev = i > 0 ? list[i - 1] : null;
    var next = i > -1 && i < list.length - 1 ? list[i + 1] : null;
    var base = isExercise ? "#/exercises/" : "#/work/";
    var wrap = el("div", { class: "wrap" });
    var art = el("article", { class: "case" });
    var top = '<div class="case__top"><a class="case__back" href="' + (isExercise ? "#/exercises" : "#/work") + '">← ' + esc(t(S.ui.allWork)) + '</a>' +
      '<span class="case__type">' + esc(t(p.typeLabel)) + '</span></div>' +
      '<h1 class="case__title">' + esc(t({ en: p.name, ar: p.nameAr })) + '</h1>' +
      '<p class="case__sub">' + esc(t(p.subtitle)) + '</p>' +
      '<ul class="case__tags">' + p.tags.map(function (x) { return '<li>' + esc(t(x)) + '</li>'; }).join("") + '</ul>' +
      '<dl class="facts">' + p.facts.map(function (f) {
        return '<div><dt>' + esc(t(f.label)) + '</dt><dd>' + esc(t(f.value)) + '</dd></div>';
      }).join("") + (p.tools ? '<div><dt>' + esc(t({ en: "Tools", ar: "الأدوات" })) + '</dt><dd>' + esc(t(p.tools)) + '</dd></div>' : "") + '</dl>';

    var body = '<div class="case__body">';
    p.sections.forEach(function (s) {
      body += '<section class="case__section" id="s-' + esc(s.id) + '"><h2>' + esc(t(s.label)) + '</h2>';
      (s.paras || []).forEach(function (para) {
        var text = t(para);
        if (/\[NEEDS ABDULLAH INPUT:/.test(text)) {
          body += '<p>' + esc(text).replace(/\[NEEDS ABDULLAH INPUT:([^\]]*)\]/g, '<mark style="background:rgba(125,95,44,.16);color:inherit;padding:1px 4px;border-radius:3px">[NEEDS ABDULLAH INPUT:$1]</mark>') + '</p>';
        } else body += '<p>' + esc(text) + '</p>';
      });
      if (s.figures && s.figures.length) {
        body += '<div class="figs' + (s.figures.length === 2 ? ' figs--2' : '') + '">' + s.figures.map(function (f) {
          return '<figure><button class="figbtn" type="button" data-lb="' + esc(f.src) + '" data-cap="' + esc(t(f.cap)) + '" aria-label="' + esc(t(S.ui.openImage) + ": " + t(f.cap)) + '">' +
            '<img src="' + esc(f.src) + '" alt="' + esc(t(f.alt)) + '" width="' + f.w + '" height="' + f.h + '" loading="lazy" decoding="async"></button>' +
            '<figcaption>' + esc(t(f.cap)) + '</figcaption></figure>';
        }).join("") + '</div>';
      }
      body += '</section>';
    });
    if (p.placeholders && p.placeholders.length) {
      body += '<div class="need"><h3>' + esc(t({ en: "Missing evidence", ar: "أدلة ناقصة" })) + '</h3><ul>' +
        p.placeholders.map(function (x) { return '<li>' + esc(t(x)) + '</li>'; }).join("") + '</ul></div>';
    }
    body += '<nav class="case__nav" aria-label="' + esc(t(S.ui.workTitle)) + '">' +
      (prev ? '<a href="' + base + prev.slug + '"><span class="mono">' + esc(t(S.ui.prev)) + '</span><b>' + esc(t({ en: prev.name, ar: prev.nameAr })) + '</b></a>' : '<span></span>') +
      (next ? '<a href="' + base + next.slug + '" style="text-align:end"><span class="mono">' + esc(t(S.ui.next)) + '</span><b>' + esc(t({ en: next.name, ar: next.nameAr })) + '</b></a>' : '') +
      '</nav></div>';

    var toc = '<nav class="toc" aria-label="' + esc(t(S.ui.contents)) + '"><ol>' + p.sections.map(function (s) {
      return '<li><a href="#s-' + esc(s.id) + '" data-toc="s-' + esc(s.id) + '">' + esc(t(s.label)) + '</a></li>';
    }).join("") + '</ol></nav>';

    art.innerHTML = top + '<div class="case__layout">' + toc + body + '</div>';
    wrap.appendChild(art);
    page(isExercise ? "exercises" : "work", [wrap]);
    setMeta(t(p.meta), t(p.subtitle) + " — " + t(p.typeLabel) + " · " + t(S.brand), base.replace("#/", "") + p.slug, "article");
    mount();
    var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc a"));
    if (tocLinks.length && "IntersectionObserver" in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          tocLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
          var link = document.querySelector('.toc a[data-toc="' + en.target.id + '"]');
          if (link) link.setAttribute("aria-current", "true");
        });
      }, { rootMargin: "-90px 0px -70% 0px" });
      p.sections.forEach(function (s) { var n = document.getElementById("s-" + s.id); if (n) obs.observe(n); });
    }
  }

  /* ---------- about ---------- */
  function about() {
    var a = S.about;
    var wrap = el("div", { class: "wrap" });
    var sec = el("section", { class: "section", style: "border-top:0" });
    var html = '<p class="eyebrow">' + esc(t(S.brand)) + ' · ' + esc(t(S.location)) + '</p>' +
      '<h1 style="font-size:var(--t-h1);margin-bottom:18px">' + esc(t(a.title)) + '</h1>' +
      '<div class="about"><div class="about__grid"><div>' +
      a.paras.map(function (p) { return '<p>' + esc(t(p)) + '</p>'; }).join("") +
      '</div><div>' +
      '<p class="eyebrow">' + esc(t(S.ui.contactTitle)) + '</p>' +
      '<p><a class="email" href="mailto:' + esc(S.links.email) + '">' + esc(S.links.email) + '</a></p>' +
      '<p style="color:var(--ink-3);font-size:13.5px">' + esc(t(S.location)) + ' · ' + esc(t(S.availability)) + '</p>' +
      contactLinks() + '</div></div>' +
      '<h2 style="font-size:var(--t-h2);margin:var(--s7) 0 var(--s3)">' + esc(t(a.skillsTitle)) + '</h2>' +
      '<ul class="skills">' + a.skills.map(function (s) {
        return '<li><b>' + esc(t(s[0])) + '</b><span>' + esc(t(s[1])) + '</span><em>' + esc(t(s[2])) + '</em></li>';
      }).join("") + '</ul>' +
      '<h2 style="font-size:var(--t-h2);margin:var(--s7) 0 var(--s3)">' + esc(t(a.olderTitle)) + '</h2>' +
      '<p style="max-width:66ch;color:var(--ink-2)">' + esc(t(a.olderBody)) + '</p>' +
      '<h2 style="font-size:var(--t-h2);margin:var(--s7) 0 var(--s3)">' + esc(t(a.certsTitle)) + '</h2>' +
      '<p style="max-width:66ch;color:var(--ink-3);font-size:13.5px">' + esc(t(a.certsNote)) + '</p>' +
      '<ul style="max-width:66ch">' + a.certs.map(function (c) { return '<li>' + esc(t(c)) + '</li>'; }).join("") + '</ul>' +
      '</div>';
    sec.innerHTML = html;
    wrap.appendChild(sec);
    page("about", [wrap]);
    setMeta(t(a.title) + " — " + t(S.brand), t(a.paras[0]), "#/about", "profile");
    mount();
  }

  /* ---------- film ---------- */
  function filmPage() {
    var wrap = el("div", { class: "wrap" });
    var sec = el("section", { class: "section", style: "border-top:0" });
    var frames = S.film.frames;
    sec.innerHTML = '<p class="eyebrow">' + esc(t(S.ui.filmTitle)) + '</p>' +
      '<h1 style="font-size:var(--t-h1);margin-bottom:12px">' + esc(t(S.ui.filmTitle)) + '</h1>' +
      '<p style="max-width:60ch;color:var(--ink-2)">' + esc(t(S.ui.filmLead)) + '</p>' +
      '<div class="film" id="film"><div class="film__stage" role="group" aria-label="' + esc(t(S.ui.filmTitle)) + '">' +
      frames.map(function (f, i) {
        return '<div class="film__frame" data-on="' + (i === 0 ? 1 : 0) + '" data-i="' + i + '">' +
          '<img src="' + esc(f.img) + '" alt="' + esc(t(f.title)) + '" loading="' + (i === 0 ? "eager" : "lazy") + '" decoding="async">' +
          '<div class="film__grade"></div></div>';
      }).join("") +
      '<div class="film__cap" aria-live="polite"><span class="mono" id="filmLabel">' + esc(t(frames[0].label)) + '</span>' +
      '<h3 id="filmTitle">' + esc(t(frames[0].title)) + '</h3><p id="filmBody">' + esc(t(frames[0].body)) + '</p></div>' +
      '<div class="film__controls">' +
      '<button class="film__btn" type="button" id="filmPlay">' + esc(t(S.ui.play)) + '</button>' +
      '<button class="film__btn" type="button" id="filmPrev" aria-label="' + esc(t(S.ui.prevFrame)) + '">←</button>' +
      '<button class="film__btn" type="button" id="filmNext" aria-label="' + esc(t(S.ui.nextFrame)) + '">→</button>' +
      '<button class="film__btn" type="button" id="filmSound" aria-pressed="false">' + esc(t(S.ui.soundOff)) + '</button>' +
      '<div class="film__dots" role="tablist" aria-label="' + esc(t(S.ui.filmTitle)) + '">' +
      frames.map(function (f, i) { return '<button type="button" role="tab" data-dot="' + i + '" aria-current="' + (i === 0) + '" aria-label="' + esc(t(f.label)) + '"></button>'; }).join("") +
      '</div></div></div>' +
      '<p class="film__note" id="filmNote"></p></div>' +
      '<audio id="filmAudio" src="./assets/bed-O7QSHB44.mp3" loop preload="none"></audio>';
    wrap.appendChild(sec);
    page("film", [wrap]);
    setMeta(t(S.ui.filmTitle) + " — " + t(S.brand), t(S.ui.filmLead), "#/film");
    mount();
    var film = document.getElementById("film");
    var idx = 0, playing = false, timer = null;
    var audio = document.getElementById("filmAudio");
    var playBtn = document.getElementById("filmPlay");
    var soundBtn = document.getElementById("filmSound");
    var note = document.getElementById("filmNote");
    function show(i) {
      idx = (i + frames.length) % frames.length;
      Array.prototype.forEach.call(film.querySelectorAll(".film__frame"), function (n) {
        n.setAttribute("data-on", +n.getAttribute("data-i") === idx ? "1" : "0");
      });
      Array.prototype.forEach.call(film.querySelectorAll("[data-dot]"), function (b) {
        b.setAttribute("aria-current", +b.getAttribute("data-dot") === idx ? "true" : "false");
      });
      document.getElementById("filmLabel").textContent = t(frames[idx].label);
      document.getElementById("filmTitle").textContent = t(frames[idx].title);
      document.getElementById("filmBody").textContent = t(frames[idx].body);
    }
    function stop() { playing = false; clearInterval(timer); playBtn.textContent = t(S.ui.play); }
    function start() {
      if (reduce.matches) { note.textContent = t(S.ui.reduced); return; }
      playing = true; playBtn.textContent = t(S.ui.pause);
      timer = setInterval(function () { show(idx + 1); }, 5000);
    }
    playBtn.addEventListener("click", function () { if (playing) stop(); else start(); });
    document.getElementById("filmNext").addEventListener("click", function () { stop(); show(idx + 1); });
    document.getElementById("filmPrev").addEventListener("click", function () { stop(); show(idx - 1); });
    Array.prototype.forEach.call(film.querySelectorAll("[data-dot]"), function (b) {
      b.addEventListener("click", function () { stop(); show(+b.getAttribute("data-dot")); });
    });
    soundBtn.addEventListener("click", function () {
      var on = soundBtn.getAttribute("aria-pressed") === "true";
      soundBtn.setAttribute("aria-pressed", on ? "false" : "true");
      soundBtn.textContent = t(on ? S.ui.soundOff : S.ui.soundOn);
      if (on) { audio.pause(); } else { audio.volume = 0.35; audio.play().catch(function () {}); }
    });
    if (reduce.matches) note.textContent = t(S.ui.reduced);
    document.addEventListener("keydown", function (e) {
      if (!document.getElementById("film")) return;
      if (e.target.closest("dialog")) return;
      if (e.key === "ArrowRight") { stop(); show(idx + 1); }
      if (e.key === "ArrowLeft") { stop(); show(idx - 1); }
    });
  }

  /* ---------- checklist ---------- */
  function needs() {
    var wrap = el("div", { class: "wrap" });
    var sec = el("section", { class: "section", style: "border-top:0" });
    sec.innerHTML = '<p class="eyebrow">' + esc(t(S.ui.needsTitle)) + '</p>' +
      '<h1 style="font-size:var(--t-h1);margin-bottom:12px">' + esc(t(S.ui.needsTitle)) + '</h1>' +
      '<p style="max-width:66ch;color:var(--ink-2)">' + esc(t(S.ui.needsLead)) + '</p>' +
      '<ul class="checklist">' + S.checklist.map(function (c) {
        return '<li><div><b>' + esc(t(c[0])) + '</b><span>' + esc(t(c[1])) + '</span></div></li>';
      }).join("") + '</ul>' +
      '<h2 style="font-size:var(--t-h2);margin:var(--s8) 0 var(--s3)">' + esc(t(S.profileCopy.title)) + '</h2>' +
      '<p style="max-width:66ch;color:var(--ink-3);font-size:13.5px">' + esc(t(S.profileCopy.lead)) + '</p>' +
      '<ul class="checklist">' + S.profileCopy.items.map(function (c) {
        return '<li><div><b>' + esc(t(c[0])) + '</b><span style="color:var(--ink-2);font-size:13.5px">' + esc(t(c[1])) + '</span></div></li>';
      }).join("") + '</ul>';
    wrap.appendChild(sec);
    page("needs", [wrap]);
    setMeta(t(S.ui.needsTitle) + " — " + t(S.brand), t(S.ui.needsLead), "#/needs");
    mount();
  }

  function notFound() {
    var wrap = el("div", { class: "wrap" });
    wrap.innerHTML = '<section class="section" style="border-top:0"><h1 style="font-size:var(--t-h1);margin-bottom:12px">404</h1>' +
      '<p><a href="#/work">' + esc(t(S.ui.allWork)) + '</a></p></section>';
    page("", [wrap]);
    setMeta("404 — " + t(S.brand), t(S.ui.allWork), "");
    mount();
  }

  /* ---------- lightbox + chrome behaviour ---------- */
  function mount() {
    var dlg = document.querySelector("dialog.lb");
    if (!dlg) {
      dlg = el("dialog", { class: "lb", "aria-label": t(S.ui.openImage) });
      dlg.innerHTML = '<div class="lb__bar"><span class="lb__count"></span><div class="lb__btns">' +
        '<button class="lb__btn" type="button" data-act="prev" aria-label="' + esc(t(S.ui.prevFrame)) + '">←</button>' +
        '<button class="lb__btn" type="button" data-act="next" aria-label="' + esc(t(S.ui.nextFrame)) + '">→</button>' +
        '<button class="lb__btn" type="button" data-act="close" aria-label="' + esc(t(S.ui.close)) + '">✕</button>' +
        '</div></div><div class="lb__body"><img alt=""></div><p class="lb__cap"></p>';
      document.body.appendChild(dlg);
    }
    var btns = Array.prototype.slice.call(document.querySelectorAll("[data-lb]"));
    var cur = -1;
    function open(i) {
      cur = i;
      var b = btns[i];
      var img = dlg.querySelector("img");
      img.src = b.getAttribute("data-lb");
      img.alt = b.querySelector("img") ? b.querySelector("img").alt : "";
      img.classList.remove("zoomed");
      dlg.querySelector(".lb__cap").textContent = b.getAttribute("data-cap") || "";
      dlg.querySelector(".lb__count").textContent = (i + 1) + " / " + btns.length;
      if (!dlg.open) dlg.showModal();
      dlg.querySelector('[data-act="close"]').focus();
    }
    btns.forEach(function (b, i) { b.addEventListener("click", function () { open(i); }); });
    dlg.addEventListener("click", function (e) {
      var a = e.target.closest("[data-act]");
      if (a) {
        var act = a.getAttribute("data-act");
        if (act === "close") dlg.close();
        if (act === "prev") open((cur - 1 + btns.length) % btns.length);
        if (act === "next") open((cur + 1) % btns.length);
        return;
      }
      if (e.target.tagName === "IMG") e.target.classList.toggle("zoomed");
    });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); open((cur + 1) % btns.length); }
      if (e.key === "ArrowLeft") { e.preventDefault(); open((cur - 1 + btns.length) % btns.length); }
      if (e.key === "Tab") {
        var f = Array.prototype.slice.call(dlg.querySelectorAll("button, [href], img[tabindex], [tabindex]:not([tabindex='-1'])"));
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && (document.activeElement === first || !dlg.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && (document.activeElement === last || !dlg.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
      }
    });
    var langBtn = document.querySelector(".lang");
    if (langBtn) langBtn.addEventListener("click", function () {
      lang = lang === "en" ? "ar" : "en";
      try { localStorage.setItem(LS, lang); } catch (e) {}
      var scroll = window.scrollY; render(); window.scrollTo(0, scroll);
    });
    var tog = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".nav");
    if (tog && nav) tog.addEventListener("click", function () {
      var open = nav.getAttribute("data-open") === "1";
      nav.setAttribute("data-open", open ? "0" : "1");
      tog.setAttribute("aria-expanded", open ? "false" : "true");
    });
    Array.prototype.forEach.call(document.querySelectorAll('a[href^="#/"]'), function (a) {
      a.addEventListener("click", function () { if (nav) { nav.setAttribute("data-open", "0"); if (tog) tog.setAttribute("aria-expanded", "false"); } });
    });
  }

  /* ---------- router ---------- */
  function route() {
    var h = (location.hash || "").replace(/^#\/?/, "").replace(/[?&]lang=(en|ar)/, "");
    if (h === "work/qutool" || h === "work/qutool/") { location.replace("#/work/qutoof"); return; }
    if (h === "" || h === "home") return home();
    if (h === "work") return workIndex();
    if (h === "exercises") return exercises();
    if (h === "about") return about();
    if (h === "film") return filmPage();
    if (h === "needs") return needs();
    if (h.indexOf("work/") === 0) return casePage(h.slice(5), false);
    if (h.indexOf("exercises/") === 0) return casePage(h.slice(10), true);
    return notFound();
  }
  var lastHash = location.hash;
  function render() { route(); lastHash = location.hash; }
  window.addEventListener("hashchange", function () {
    var goingToSection = /^#s-/.test(location.hash);
    if (goingToSection) return;
    render();
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
})();
