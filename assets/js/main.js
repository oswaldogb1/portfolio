/* Oswaldo Guimarães — portfólio online. JavaScript sem dependências. */
(function () {
  "use strict";

  /* topo: borda ao rolar + menu móvel */
  var top = document.querySelector(".top");
  var onScroll = function () { top.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.querySelector(".nav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  /* revelação suave ao rolar */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  document.querySelectorAll(".reveal").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });

  /* link ativo na navegação */
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav a[href^='#']"));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  if ("IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var i = secs.indexOf(en.target);
          links.forEach(function (l, j) { l.classList.toggle("on", j === i); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(function (s) { if (s) so.observe(s); });
  }

  /* lightbox */
  var lb = document.querySelector(".lb");
  var img = lb.querySelector(".stage img");
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-full]"));
  var cur = 0, lastFocus = null;

  function fill(i) {
    cur = (i + items.length) % items.length;
    var d = items[cur].dataset;
    img.classList.add("loading");
    var pre = new Image();
    pre.onload = function () { img.src = d.full; img.alt = d.alt || ""; img.classList.remove("loading"); };
    pre.src = d.full;
    lb.querySelector(".ser").textContent = d.serie || "";
    lb.querySelector(".t").textContent = d.titulo || "";
    lb.querySelector(".y").textContent = d.ano || "";
    lb.querySelector(".m").innerHTML = (d.meta || "").split("|").filter(Boolean).join("<br>");
    lb.querySelector(".bar").style.background = d.cor || "var(--red)";
    lb.querySelector(".count").textContent = String(cur + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0");
    // pré-carrega a próxima
    var nx = items[(cur + 1) % items.length]; if (nx) { var p2 = new Image(); p2.src = nx.dataset.full; }
  }
  function open(i) {
    lastFocus = document.activeElement;
    fill(i);
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lb.querySelector(".close").focus();
  }
  function close() {
    lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  items.forEach(function (el, i) {
    el.setAttribute("tabindex", "0"); el.setAttribute("role", "button");
    el.addEventListener("click", function () { open(i); });
    el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); } });
  });
  lb.querySelector(".close").addEventListener("click", close);
  lb.querySelector(".prev").addEventListener("click", function () { fill(cur - 1); });
  lb.querySelector(".next").addEventListener("click", function () { fill(cur + 1); });
  lb.querySelector(".stage").addEventListener("click", function (e) { if (e.target === this) close(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") fill(cur + 1);
    if (e.key === "ArrowLeft") fill(cur - 1);
  });
  var sx = null;
  lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) fill(cur + (dx < 0 ? 1 : -1));
    sx = null;
  });
})();
