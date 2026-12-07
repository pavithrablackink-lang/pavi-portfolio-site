/* Belcab case study preview: content, galleries, navigation and lightbox */
(function () {
  "use strict";
  window.__belcab = true;
  var root = document.documentElement;
  var IMG = "assets/img/";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- content: file number -> [image, heading, short description, light panel] ---------- */
  var D = {
    26: ["f26.jpg", "Belcab Reception Wall Signage", "The wordmark as lit dimensional lettering on a navy reception wall: the identity in full brand colour at architectural scale."],
    15: ["f15.webp", "Belcab Primary Logo", "A heavy, rounded lowercase wordmark with a sliced \"e\", the ® mark and the tagline. Every other piece is built around it.", 1],
    2: ["f02.jpg", "Meeting Room Feature Wall", "The wordmark as raised lettering behind a meeting table, holding its shape at large size."],
    14: ["f14.jpg", "Belcab Colour System", "Five colours with their roles, and the four approved text-on-colour pairs that keep every layout readable and on brand."],
    19: ["f19.jpg", "Corporate Envelope", "A white envelope where the navy flap and the UK flag corner do the work."],
    20: ["f20.jpg", "Branded Notepad", "A bold logo on the navy cover and a faint watermark on every sheet."],
    25: ["f25.jpg", "Embossed Hardcover Notebook", "The logo debossed tone-on-tone into a textured navy cover."],
    21: ["f21.jpg", "Employee ID Card & Lanyard", "The pixel motif and flag curve frame the photo and QR code, on matching navy lanyards."],
    18: ["f18.jpg", "Branded Carry Bag", "Two versions, plain and with the pixel motif; the back lists the company's offices."],
    1: ["f01.jpg", "Branded Merchandise Collection", "Twelve items, from backpack to bottle, with the wordmark set to fit each object across fabric, ceramic, metal and paper."],
    28: ["f28.jpg", "Belcab Lapel Pin Badge", "The wordmark as an enamel pin with a silver outline, worn on a navy jacket lapel."],
    7: ["f07.jpg", "CAT6 & CAT6A Cable Packaging", "A carton system with a shared badge row, vertical wordmark and warranty seal, so the range reads as one family."],
    12: ["f12.jpg", "Industrial Control Cables Trifold", "The product brochure for LiYCY, YSLY-JZ, YSLY-OZ and SY cables, shown closed and open."],

    17: ["f17.jpg", "Website Homepage Design", "A homepage that leads with British engineering: Tower Bridge at night, a hero cable fan, a trust strip and product tiles."],
    9: ["f09.webp", "Website Loader Animation", "The \"b\" of the wordmark drawn as a stroke, then unwound: a loading state in brand colour and letterform.", 1],
    27: ["f27.jpg", "Corporate Email Signature", "A banner-style signature combining contacts, the company's own headline figures and a product image."],
    16: ["f16.jpg", "Smart Building Carousel Post", "The closing slide of a five-part carousel linking the cable to the building systems it serves."],
    8: ["f08.jpg", "Christmas Greeting Post", "The CAT6 carton dressed for Christmas, with red script warming the usual navy."],
    11: ["f11.jpg", "Online Store Billboard", "Outdoor advertising for the online shop, with a phone screen tying the poster to the website."],
    6: ["f06.jpg", "Fibre Solutions Display Ad", "A square Google ad pairing a two-weight headline with fibre cables cut back to their cores."],
    5: ["f05.jpg", "Connectivity Partner Display Ad", "A landscape Google ad putting the full product range on one stage, with the cartons at the centre."],
    10: ["f10-poster.jpg", "Cabling Solutions Video Ad", "A 23-second motion ad built from the website, product photography and cartons, ending on the logo."],
    3: ["f03.jpg", "Reception Wall Signage, Alternate View", "A second render of the reception wall."],

    /* product category images from belcab.co.uk (name and line as the website gives them) */
    c1: ["web/cat-bms.webp", "Building Management Cables (BMS)", "Built for building automation, security, audio and control systems that keep modern commercial spaces connected.", 1, "Product category · belcab.co.uk"],
    c2: ["web/cat-fibre.webp", "Fibre Optic Cables", "Designed for fast, stable data transmission across indoor, outdoor, enterprise and infrastructure networks.", 1, "Product category · belcab.co.uk"],
    c3: ["web/cat-lan.webp", "Category LAN Cables", "Supports structured Ethernet networks with dependable performance for commercial and enterprise connectivity.", 1, "Product category · belcab.co.uk"],
    c4: ["web/cat-industrial.webp", "Industrial Control Cables", "Made for automation, machinery and signal transmission where industrial reliability and site performance matter.", 1, "Product category · belcab.co.uk"],
    c5: ["web/cat-av.webp", "Professional AV Cables", "Helps deliver clear audio, video and signal performance across commercial, broadcast and installation projects.", 1, "Product category · belcab.co.uk"],
    c6: ["web/cat-marine.webp", "Marine Cables", "Designed for offshore, marine and shipboard projects, supporting reliable power, control and signal transmission.", 1, "Product category · belcab.co.uk"],
    c7: ["web/cat-power.webp", "Power Cables", "Reliable power cables for safe electrical distribution, supporting commercial, industrial and infrastructure installations.", 1, "Product category · belcab.co.uk"],
    c8: ["web/cat-irrigation.webp", "Irrigation Cables", "Irrigation cables for pumps, valves and control systems, built for reliable performance across outdoor watering networks.", 1, "Product category · belcab.co.uk"],
    c9: ["web/cat-avacc.webp", "AV Accessories", "Supports professional AV installations with HDMI cables, wall plates, connectors and cable management for clean, reliable sites.", 1, "Product category · belcab.co.uk"],
    c10: ["web/cat-copper.webp", "Copper Connectivity", "Provides essential patching, termination and distribution support for reliable structured cabling systems.", 1, "Product category · belcab.co.uk"],
    c11: ["web/cat-fibreconn.webp", "Fibre Connectivity", "Supports optical termination, distribution and integration for efficient, high-performance network installations.", 1, "Product category · belcab.co.uk"],
    c12: ["web/cat-cabinet.webp", "Cabinet & Enclosures", "Keeps network, AV and low-voltage systems secure, organised and ready for professional installations.", 1, "Product category · belcab.co.uk"],

    /* homepage banners and images from belcab.co.uk */
    i1: ["web/ig-eid-al-adha.jpg", "Eid Al-Adha Greeting Post", "Navy and gold Eid greeting for GCC customers, with a mosque framed in an arched window and the UK flag corner.", 0, "Instagram post · @belcab_uk, 26 May 2026"],
    i2: ["web/ig-halloween.jpg", "Halloween Post", "Pumpkins built from orange and black cable under the line \"This Halloween, the cables come alive.\"", 0, "Instagram post · @belcab_uk, 30 Oct 2026"],
    h4: ["web/home-automation.webp", "Industrial & Manufacturing", "LiYCY shielded control, power and instrumentation for factories and automation lines.", 0, "Homepage industry image · belcab.co.uk"],
    h5: ["web/home-data.webp", "Data Centers & Telecom", "Industry image from the belcab.co.uk homepage.", 0, "Homepage industry image · belcab.co.uk"],
    h6: ["web/home-security.webp", "Security & Defense", "Industry image from the belcab.co.uk homepage.", 0, "Homepage industry image · belcab.co.uk"],
    h7: ["web/home-audio.webp", "Broadcast & AV", "Industry image from the belcab.co.uk homepage.", 0, "Homepage industry image · belcab.co.uk"],
    h8: ["web/home-lab.webp", "Belcab Cable Testing", "Image from the belcab.co.uk homepage.", 0, "Homepage image · belcab.co.uk"]
  };

  /* brochures shown as page-turning viewers (pages are images of the original PDF pages, uncropped) */
  var BOOKS = [
    { id: "trifold", t: "Company Profile Trifold Brochure", tag: "Brochure · 2 sides",
      d: "A corporate trifold. The outside carries About Us, Why Choose Us and the contact panel beside the cover; the inside opens to values, mission and vision, company analysis and services.",
      src: "File 29 · Belcab Trifold Brochure.pdf, shown outside then inside", dir: "assets/brochures/trifold/", n: 2, ext: "jpg", pad: 0, ar: "1755 / 1241",
      labels: ["Outside", "Inside"] },
    { id: "catalogue", t: "Belcab 2026 Product Catalogue", tag: "Catalogue · 36 pages",
      d: "Belcab's 2026 product range catalogue, as published on the Belcab website: every page in order, from the cover to the back.",
      src: "Pages from the catalogue PDF on belcab.co.uk/catalogue", href: "https://belcab.co.uk/catalogue", dir: "assets/brochures/catalogue/", n: 36, ext: "webp", pad: 2, ar: "1100 / 775" }
  ];

  /* ---------- sections in the final sequence ---------- */
  var CATS = ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "c11", "c12"];
  var OCC = ["8", "i1", "i2"];
  var HOME = ["h4", "h5", "h6", "h7", "h8"];
  var S = [
    { id: "overview", nav: "Introduction", only: "nav" },
    { id: "logo", nav: "Logo & Identity", t: "Logo Design & Brand Identity", p: "The wordmark on its own, then at scale in the workplace.",
      b: [["f", 15], ["f", 2]] },
    { id: "guidelines", nav: "Guidelines", t: "Brand Guidelines & Brand Kit", p: "The colour system that holds every application together.", b: [["f", 14]] },
    { id: "stationery", nav: "Stationery", t: "Corporate Stationery", p: "Paper first, then objects: the identity growing into things people carry.",
      b: [["r", "Stationery", [19, 20, 25, 21]], ["f", 1], ["r", "Merchandise", [18, 28]]] },
    { id: "packaging", nav: "Packaging", t: "Industrial & Cable Packaging Design", p: "The cartons that reappear across the ads, posts and video.", b: [["f", 7]] },
    { id: "labels", nav: "Labels", t: "Product Labels & Product Artwork", ul: ["Product labels", "Cable drum stencil", "Product datasheets"],
      b: [["cg", "Product categories from belcab.co.uk", CATS]] },
    { id: "print", nav: "Print", t: "Brochures, Catalogues & Print Design", p: "Turn the pages of each brochure below, or open it full screen. The trifold mockup follows.",
      b: [["covers"], ["bk", 0], ["f", 12], ["bk", 1]] },
    { id: "digital", nav: "Digital", t: "Website Design Assets & Digital Communication", p: "The identity on screen: homepage design, images from the live site, the loader and everyday email.",
      b: [["fb", 17], ["r", "Homepage images · belcab.co.uk", HOME, "home"], ["r", "Digital assets", [9, 27]]] },
    { id: "social", nav: "Social", t: "Social Media & Marketing Campaigns", p: "Organic posts: an editorial carousel slide, then greetings for special occasions.", b: [["f", 16], ["r", "Special occasion posts", OCC, "occ"]] },
    { id: "ads", nav: "Advertising", t: "Exhibition Branding & Advertising", p: "Outdoor, display and video advertising. No exhibition stand work was uploaded, so this section shows advertising only.",
      b: [["f", 11], ["r", "Google display ads", [6, 5]], ["v", 10]] },
    { id: "gallery", nav: "Gallery", t: "Complete Project Gallery", p: "Every design image in one place, including the alternate reception view. The brochures are in the Print section.", b: [["g"]] }
  ];
  var ALL = [26, 15, 2, 14, 19, 20, 25, 21, 18, 1, 28, 7, 12, 17, 9, 27, 16, 8, 11, 6, 5, 10, 3].map(String);
  var MAINSET = ALL.filter(function (n) { return n !== "3"; });
  var SETS = { all: ALL, cats: CATS, home: HOME, occ: OCC };

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fn(n) { return D[n][4] || ("File " + (+n < 10 ? "0" + n : n)); }
  function lt(n) { return D[n][3] ? " light" : ""; }
  function src(n) { return D[n][0].indexOf("/") > -1 ? "assets/" + D[n][0] : IMG + D[n][0]; }
  function img(n, eager) { return '<img ' + (eager ? "" : 'loading="lazy" ') + 'src="' + src(n) + '" alt="' + esc(D[n][1]) + '" draggable="false">'; }
  function cap(n) { return '<div class="cap"><div><h3>' + esc(D[n][1]) + "</h3><small>" + esc(fn(n)) + "</small></div><p>" + esc(D[n][2]) + "</p></div>"; }
  function ds(setName) { return setName ? ' data-set="' + setName + '"' : ""; }
  function card(n, setName) {
    return '<article class="card"><div class="img' + lt(n) + '" data-open="' + n + '"' + ds(setName) + ' tabindex="0" role="button" aria-label="Enlarge ' + esc(D[n][1]) + '">' + img(n) +
      "</div><h3>" + esc(D[n][1]) + "</h3><p>" + esc(D[n][2]) + "</p><small>" + esc(fn(n)) + "</small></article>";
  }
  function pageSrc(bk, i, thumb) { var num = String(i + 1); while (num.length < bk.pad) num = "0" + num; return bk.dir + (thumb ? "t" : "p") + num + "." + bk.ext; }
  function pageName(bk, i) { return bk.labels ? bk.labels[i] : "Page " + (i + 1); }

  var railCount = 0;
  function block(b) {
    var k = b[0], n = b[1];
    if (k === "f") return '<div class="feature reveal"><div class="frame' + lt(n) + '" data-open="' + n + '" tabindex="0" role="button" aria-label="Enlarge ' + esc(D[n][1]) + '">' + img(n) + "</div>" + cap(n) + "</div>";
    if (k === "fb") return '<div class="feature reveal"><div class="frame" data-open="' + n + '" tabindex="0" role="button" aria-label="Enlarge ' + esc(D[n][1]) + '"><div class="browser"><i><b></b><b></b><b></b></i>' + img(n) + "</div></div>" + cap(n) + "</div>";
    if (k === "v") return '<div class="feature reveal"><div class="frame video"><video src="' + IMG + 'f10.mp4" poster="' + IMG + 'f10-poster.jpg" muted loop playsinline controls preload="metadata"></video></div>' + cap(n) + "</div>";
    if (k === "r") {
      var id = "rail" + (railCount++), items = b[2], arrows = items.length > 1;
      return '<div class="reveal"><div class="railhead"><span>' + esc(b[1]) + " · " + items.length + "</span>" +
        (arrows ? '<div class="arrows"><button class="nb" data-rail="' + id + '" data-d="-1" aria-label="Previous in ' + esc(b[1]) + '">←</button><button class="nb" data-rail="' + id + '" data-d="1" aria-label="Next in ' + esc(b[1]) + '">→</button></div>' : "") +
        '</div><div class="rail" id="' + id + '" tabindex="0" aria-label="' + esc(b[1]) + ' gallery, use arrow keys or drag">' + items.map(function (x) { return card(x, b[3]); }).join("") + "</div></div>";
    }
    if (k === "cg") return '<div class="reveal"><div class="railhead"><span>' + esc(b[1]) + " · " + b[2].length + '</span></div><div class="catgrid">' + b[2].map(function (x) {
      return '<figure class="light" data-open="' + x + '" data-set="cats" tabindex="0" role="button" aria-label="Enlarge ' + esc(D[x][1]) + '"><div class="ci">' + img(x) + "</div><figcaption><b>" + esc(D[x][1]) + "</b><span>" + esc(D[x][2]) + "</span></figcaption></figure>";
    }).join("") + "</div></div>";
    if (k === "covers") return '<div class="covers reveal">' + BOOKS.map(function (bk) {
      return '<a class="cover" href="#bk-' + bk.id + '"><span class="cv"><img loading="lazy" src="' + pageSrc(bk, 0) + '" alt="Cover of ' + esc(bk.t) + '"></span><span class="ct"><small>' + esc(bk.tag) + "</small><b>" + esc(bk.t) + "</b><i>Open the page viewer ↓</i></span></a>";
    }).join("") + "</div>";
    if (k === "bk") {
      var bk = BOOKS[n], thumbs = "";
      for (var i = 0; i < bk.n; i++) thumbs += '<button class="th' + (i ? "" : " on") + '" data-pg="' + i + '" aria-label="Go to ' + esc(pageName(bk, i)) + '"><img loading="lazy" src="' + pageSrc(bk, i, 1) + '" alt=""><span>' + (bk.labels ? esc(bk.labels[i]) : i + 1) + "</span></button>";
      return '<div class="book reveal" id="bk-' + bk.id + '" data-book="' + n + '" style="--ar:' + bk.ar + '">' +
        '<div class="bk-head"><div><small class="tag">' + esc(bk.tag) + "</small><h3>" + esc(bk.t) + "</h3><p>" + esc(bk.d) + "</p><small>" + esc(bk.src) + "</small></div>" +
        '<div class="bk-actions"><button class="pill" data-fs>Full screen</button>' + (bk.href ? '<a class="pill ghost" href="' + bk.href + '" target="_blank" rel="noopener">Source page ↗</a>' : "") + "</div></div>" +
        '<div class="bk-stage" tabindex="0" aria-label="' + esc(bk.t) + ', use the arrow keys to turn pages"><div class="bk-page"><img class="cur" src="' + pageSrc(bk, 0) + '" alt="' + esc(bk.t) + ", " + esc(pageName(bk, 0)) + '" draggable="false"></div>' +
        '<button class="nb bk-prev" data-turn="-1" aria-label="Previous page" disabled>←</button><button class="nb bk-next" data-turn="1" aria-label="Next page">→</button></div>' +
        '<div class="bk-bar"><span class="bk-count" aria-live="polite">' + esc(pageName(bk, 0)) + " · 1 of " + bk.n + '</span><span class="bk-hint">Drag, swipe or use ← →</span></div>' +
        '<div class="bk-thumbs">' + thumbs + "</div></div>";
    }
    if (k === "g") return '<div class="grid">' + ALL.map(function (x) {
      return '<figure class="reveal' + lt(x) + '" data-open="' + x + '" data-set="all" tabindex="0" role="button" aria-label="Enlarge ' + esc(D[x][1]) + '">' + img(x) + "<figcaption>" + esc(D[x][1]) + "</figcaption></figure>";
    }).join("") + "</div>";
    return "";
  }

  var html = "";
  S.forEach(function (s, i) {
    if (s.only) return;
    var intro = s.ul ? '<ul class="scope">' + s.ul.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p>" + esc(s.p) + "</p>";
    html += '<section class="cat" id="' + s.id + '"><div class="wrap"><div class="shead reveal"><div><span class="n">' + (i + 1) + " of " + S.length + "</span><h2>" + esc(s.t) + "</h2></div>" + intro + "</div>" + s.b.map(block).join("") + "</div></section>";
  });
  document.getElementById("main").innerHTML = html;
  document.getElementById("nav").innerHTML = S.map(function (s, i) { return '<a href="#' + s.id + '" data-id="' + s.id + '"><b>' + (i + 1) + "</b>" + esc(s.nav) + "</a>"; }).join("");
  var navEl = document.querySelector("nav.cats");
  var bar = document.createElement("span"); bar.className = "progress"; navEl.appendChild(bar);

  /* ---------- opening: Pavi's own loader, then the hero animates in ---------- */
  var splash = document.getElementById("splash");
  function endSplash() {
    if (!splash || splash.classList.contains("out")) return;
    splash.classList.add("out");
    root.classList.remove("wait");
    setTimeout(function () { if (splash && splash.parentNode) splash.parentNode.removeChild(splash); }, 700);
  }
  if (reduce || !splash) { endSplash(); root.classList.remove("wait"); }
  else {
    var started = Date.now();
    var finish = function () { setTimeout(endSplash, Math.max(0, 1700 - (Date.now() - started))); };
    if (document.readyState === "complete") finish(); else window.addEventListener("load", finish);
    setTimeout(endSplash, 3000);
    splash.addEventListener("click", endSplash);
  }

  /* ---------- scroll reveals ---------- */
  var reveals = [].slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !reduce) {
    var revealObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    reveals.forEach(function (el) { revealObs.observe(el); });
  } else reveals.forEach(function (el) { el.classList.add("in"); });

  /* ---------- count-up on the facts ---------- */
  var counted = false;
  var facts = document.querySelector(".facts");
  if (facts && "IntersectionObserver" in window && !reduce) {
    var factObs = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting || counted) return;
      counted = true; factObs.disconnect();
      [].forEach.call(facts.querySelectorAll("[data-count]"), function (el) {
        var to = +el.getAttribute("data-count"), t0 = performance.now();
        (function tick(t) { var k = Math.min(1, (t - t0) / 900); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + (el.getAttribute("data-suffix") || ""); if (k < 1) requestAnimationFrame(tick); })(t0);
      });
    }, { threshold: 0.4 });
    factObs.observe(facts);
  }

  /* ---------- active section + reading progress ---------- */
  var links = [].slice.call(document.querySelectorAll("nav.cats a"));
  var targets = S.map(function (s) { return document.getElementById(s.id); });
  function onScroll() {
    var y = window.scrollY + window.innerHeight * 0.35, cur = null;
    targets.forEach(function (t) { if (t && t.offsetTop <= y) cur = t.id; });
    links.forEach(function (a) {
      var on = a.getAttribute("data-id") === cur;
      if (on && !a.classList.contains("on")) {
        var w = a.parentNode; var l = a.offsetLeft - w.clientWidth / 2 + a.clientWidth / 2;
        w.scrollTo({ left: l, behavior: reduce ? "auto" : "smooth" });
      }
      a.classList.toggle("on", on);
    });
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ")";
  }
  var ticking = false;
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { onScroll(); ticking = false; }); } }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- galleries: buttons, keys, mouse drag (touch swipe is native) ---------- */
  function stepOf(r) { var c = r.querySelector(".card"); return c ? c.getBoundingClientRect().width + 18 : r.clientWidth * 0.8; }
  function scrollRail(r, d) { r.scrollBy({ left: d * stepOf(r), behavior: reduce ? "auto" : "smooth" }); }
  function updateArrows(r) {
    var max = r.scrollWidth - r.clientWidth - 2;
    [].forEach.call(document.querySelectorAll('[data-rail="' + r.id + '"]'), function (b) {
      b.disabled = (+b.getAttribute("data-d") < 0) ? r.scrollLeft <= 2 : r.scrollLeft >= max;
    });
  }
  [].forEach.call(document.querySelectorAll("[data-rail]"), function (b) {
    b.addEventListener("click", function () { scrollRail(document.getElementById(b.getAttribute("data-rail")), +b.getAttribute("data-d")); });
  });
  var dragMoved = false;
  [].forEach.call(document.querySelectorAll(".rail"), function (r) {
    r.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); scrollRail(r, 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); scrollRail(r, -1); }
    });
    r.addEventListener("scroll", function () { updateArrows(r); }, { passive: true });
    updateArrows(r);
    var down = false, sx = 0, sl = 0, pid = null;
    r.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; dragMoved = false; sx = e.clientX; sl = r.scrollLeft; pid = e.pointerId;
    });
    r.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - sx;
      if (!dragMoved && Math.abs(dx) > 6) { dragMoved = true; r.classList.add("drag"); try { r.setPointerCapture(pid); } catch (err) {} }
      if (dragMoved) r.scrollLeft = sl - dx;
    });
    function up() {
      if (!down) return; down = false;
      if (dragMoved) {
        r.classList.remove("drag");
        var s = stepOf(r), target = Math.round(r.scrollLeft / s) * s;
        r.scrollTo({ left: target, behavior: reduce ? "auto" : "smooth" });
        setTimeout(function () { dragMoved = false; }, 50);
      }
    }
    r.addEventListener("pointerup", up); r.addEventListener("pointercancel", up); r.addEventListener("pointerleave", up);
  });
  window.addEventListener("resize", function () { [].forEach.call(document.querySelectorAll(".rail"), updateArrows); });

  /* ---------- video: play only while in view ---------- */
  var vid = document.querySelector(".frame.video video");
  if (vid && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && !reduce) { var p = vid.play(); if (p && p.catch) p.catch(function () {}); } else if (!e.isIntersecting) vid.pause(); });
    }, { threshold: 0.4 }).observe(vid);
  }

  /* ---------- brochure viewers: page turn, thumbnails, keys, swipe/drag, full screen ---------- */
  [].forEach.call(document.querySelectorAll(".book"), function (el) {
    var bk = BOOKS[+el.getAttribute("data-book")], cur = 0, busy = false;
    var stage = el.querySelector(".bk-stage"), page = el.querySelector(".bk-page"), im = el.querySelector(".bk-page img.cur");
    var prev = el.querySelector(".bk-prev"), next = el.querySelector(".bk-next"), count = el.querySelector(".bk-count");
    var strip = el.querySelector(".bk-thumbs"), ths = [].slice.call(el.querySelectorAll(".th"));
    function preload(i) { if (i >= 0 && i < bk.n) { var p = new Image(); p.src = pageSrc(bk, i); } }
    function sync() {
      prev.disabled = cur === 0; next.disabled = cur === bk.n - 1;
      count.textContent = pageName(bk, cur) + " · " + (cur + 1) + " of " + bk.n;
      im.alt = bk.t + ", " + pageName(bk, cur);
      ths.forEach(function (t, i) { t.classList.toggle("on", i === cur); });
      var t = ths[cur]; if (t) strip.scrollTo({ left: t.offsetLeft - strip.clientWidth / 2 + t.clientWidth / 2, behavior: reduce ? "auto" : "smooth" });
      preload(cur + 1); preload(cur - 1);
    }
    function go(i) {
      i = Math.max(0, Math.min(bk.n - 1, i));
      if (i === cur || busy) return;
      var fwd = i > cur, oldSrc = im.src, newSrc = pageSrc(bk, i);
      cur = i;
      if (reduce) { im.src = newSrc; sync(); return; }
      busy = true;
      var leaf = document.createElement("img"); leaf.className = "leaf " + (fwd ? "out" : "in"); leaf.alt = ""; leaf.draggable = false;
      leaf.src = fwd ? oldSrc : newSrc;
      if (fwd) im.src = newSrc;
      page.appendChild(leaf);
      var done = function () { if (!busy) return; if (!fwd) im.src = newSrc; if (leaf.parentNode) leaf.parentNode.removeChild(leaf); busy = false; };
      leaf.addEventListener("animationend", done); setTimeout(done, 900);
      sync();
    }
    prev.addEventListener("click", function () { go(cur - 1); });
    next.addEventListener("click", function () { go(cur + 1); });
    ths.forEach(function (t, i) { t.addEventListener("click", function () { go(i); }); });
    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
      if (e.key === "Home") { e.preventDefault(); go(0); }
      if (e.key === "End") { e.preventDefault(); go(bk.n - 1); }
    });
    var sx = null, sy = null;
    stage.addEventListener("pointerdown", function (e) { if (e.target.closest("button")) return; sx = e.clientX; sy = e.clientY; });
    stage.addEventListener("pointerup", function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(cur + (dx < 0 ? 1 : -1));
      else if (Math.abs(dx) < 6 && Math.abs(dy) < 6) { var r = stage.getBoundingClientRect(); go(cur + (e.clientX - r.left > r.width / 2 ? 1 : -1)); }
    });
    stage.addEventListener("pointercancel", function () { sx = null; });
    /* full screen: the browser's own where it exists, otherwise a fixed overlay */
    var fsb = el.querySelector("[data-fs]");
    function isFs() { return document.fullscreenElement === el || document.webkitFullscreenElement === el || el.classList.contains("max"); }
    function setLabel() { fsb.textContent = isFs() ? "Exit full screen" : "Full screen"; }
    fsb.addEventListener("click", function () {
      if (isFs()) {
        if (el.classList.contains("max")) { el.classList.remove("max"); document.body.classList.remove("locked"); }
        else if (document.exitFullscreen) document.exitFullscreen(); else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      } else {
        var rq = el.requestFullscreen || el.webkitRequestFullscreen;
        var fallback = function () { el.classList.add("max"); document.body.classList.add("locked"); setLabel(); };
        if (rq) { try { var pr = rq.call(el); if (pr && pr.catch) pr.catch(fallback); } catch (err) { fallback(); } } else fallback();
      }
      setLabel(); stage.focus({ preventScroll: true });
    });
    document.addEventListener("fullscreenchange", setLabel); document.addEventListener("webkitfullscreenchange", setLabel);
    el.addEventListener("keydown", function (e) { if (e.key === "Escape" && el.classList.contains("max")) { el.classList.remove("max"); document.body.classList.remove("locked"); setLabel(); } });
    preload(1);
  });

  /* ---------- lightbox ---------- */
  var lb = document.getElementById("lb"), li = document.getElementById("lbimg"), lt2 = document.getElementById("lbt"),
      ld = document.getElementById("lbd"), lc = document.getElementById("lbc");
  var set = MAINSET, pos = 0, last = null;
  function show(first) {
    var n = set[pos];
    function apply() {
      li.src = src(n); li.alt = D[n][1]; li.className = D[n][3] ? "light" : "";
      lt2.textContent = D[n][1]; ld.textContent = D[n][2]; lc.textContent = fn(n) + "  ·  " + (pos + 1) + " of " + set.length;
    }
    if (first || reduce) { apply(); return; }
    li.classList.add("swap");
    setTimeout(function () { apply(); requestAnimationFrame(function () { li.classList.remove("swap"); }); }, 180);
  }
  function open(n, setName) {
    last = document.activeElement;
    set = [SETS[setName], MAINSET, ALL, CATS, HOME].filter(function (x) { return x && x.indexOf(n) > -1; })[0] || [n];
    pos = set.indexOf(n);
    lb.hidden = false; show(true);
    requestAnimationFrame(function () { lb.classList.add("show"); });
    document.body.classList.add("locked");
    document.getElementById("lbx").focus();
  }
  function close() {
    lb.classList.remove("show"); document.body.classList.remove("locked");
    setTimeout(function () { lb.hidden = true; }, reduce ? 0 : 250);
    if (last && last.focus) last.focus();
  }
  function step(d) { pos = (pos + d + set.length) % set.length; show(false); }
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-open]") : null;
    if (!t || lb.contains(t)) return;
    if (dragMoved) { e.preventDefault(); return; }
    open(t.getAttribute("data-open"), t.getAttribute("data-set"));
  });
  document.addEventListener("keydown", function (e) {
    if (!lb.hidden) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab") {
        var f = [document.getElementById("lbx"), document.getElementById("lbp"), document.getElementById("lbn")];
        var i = f.indexOf(document.activeElement);
        e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
      }
      return;
    }
    if ((e.key === "Enter" || e.key === " ") && document.activeElement && document.activeElement.hasAttribute("data-open")) {
      e.preventDefault(); var a = document.activeElement; open(a.getAttribute("data-open"), a.getAttribute("data-set"));
    }
  });
  document.getElementById("lbx").addEventListener("click", close);
  document.getElementById("lbp").addEventListener("click", function () { step(-1); });
  document.getElementById("lbn").addEventListener("click", function () { step(1); });
  document.getElementById("lbstage").addEventListener("click", function (e) { if (e.target === this) close(); });
  var tx = null, ty = null;
  lb.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    tx = null;
  });
})();
