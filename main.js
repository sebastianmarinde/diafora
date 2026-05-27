(function () {
  "use strict";

  /* ── Helpers ── */
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.from(document.querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var safe = function (fn, n) { try { fn(); } catch (e) { console.warn(n, e); } };
  var fineHover = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ── Data ── */
  var SERVICES = [
    {
      icon: "⬡",
      title: "Automatización de procesos",
      desc: "Eliminamos las tareas repetitivas de tu operación. Tu equipo se concentra en lo que realmente importa y genera valor.",
      tags: ["Flujos automáticos", "Notificaciones IA", "Integración total"]
    },
    {
      icon: "◈",
      title: "Sistemas de pedidos y reservas",
      desc: "Menú digital QR, pedidos en tiempo real, reservas sin intervención humana y pagos integrados. Para restaurantes, clínicas y hoteles.",
      tags: ["QR → operación", "Reservas 24/7", "Pagos integrados"]
    },
    {
      icon: "◉",
      title: "Asistentes IA y chatbots",
      desc: "Tu negocio responde en WhatsApp, web o Instagram las 24 horas, los 7 días. Sin contratar más personal.",
      tags: ["WhatsApp 24/7", "Multi-canal", "IA conversacional"]
    },
    {
      icon: "✦",
      title: "Analytics e inteligencia de negocio",
      desc: "Dashboards en tiempo real: ventas, productos más rentables, comportamiento del cliente. Datos que dan claridad para decidir mejor.",
      tags: ["Dashboard en vivo", "Reportes automáticos", "Predicción de demanda"]
    },
    {
      icon: "⬟",
      title: "Websites profesionales",
      desc: "Presencia digital que genera confianza. Diseño premium, rápido y optimizado para que tus clientes te encuentren — listo en 5 días.",
      tags: ["Diseño premium", "Móvil primero", "5 días de entrega"]
    },
    {
      icon: "⬛",
      title: "Integración con sistemas existentes",
      desc: "¿Ya tenés un software? Lo conectamos con IA sin reemplazar lo que funciona. Escalable desde el día uno.",
      tags: ["API-first", "Sin fricción", "Escalable"]
    }
  ];

  var WHY_VALUES = [
    {
      num: "01",
      title: "Soluciones a medida",
      desc: "No usamos plantillas genéricas. Cada implementación parte del problema real de tu negocio."
    },
    {
      num: "02",
      title: "Sin tecnicismos",
      desc: "No necesitás saber de tecnología. Nosotros lo construimos, lo explicamos y te enseñamos a usarlo."
    },
    {
      num: "03",
      title: "Resultados medibles",
      desc: "Cada proyecto tiene métricas claras desde el inicio. Sabés exactamente qué esperar y cuándo."
    },
    {
      num: "04",
      title: "Soporte real",
      desc: "30 días de acompañamiento incluidos. Nos quedamos hasta que el sistema funcione perfecto."
    }
  ];

  var PORTFOLIO = [
    {
      type: "Website profesional",
      name: "Consultorio Médico",
      desc: "Sitio moderno con agenda online automática y respuestas por WhatsApp 24/7. Diseño oscuro premium.",
      emoji: "🏥",
      link: "https://sebastiandme.github.io/diafora",
      color: "#10291d"
    },
    {
      type: "Sistema de pedidos QR",
      name: "Restaurante Fino",
      desc: "El cliente escanea, elige y paga. El pedido llega directo a cocina. Analytics en tiempo real para el dueño.",
      emoji: "🍽️",
      link: "https://sebastiandme.github.io/diafora",
      color: "#28121d"
    },
    {
      type: "Web + Automatización IA",
      name: "Clínica Estética",
      desc: "Reservas 24/7 sin intervención humana. WhatsApp automático con confirmaciones y recordatorios.",
      emoji: "✨",
      link: "https://sebastiandme.github.io/diafora",
      color: "#1a2e1a"
    }
  ];

  var PROCESS = [
    {
      num: "01",
      title: "Diagnóstico gratuito",
      desc: "30 minutos. Entendemos tu operación, identificamos qué puede resolver la IA y te decimos exactamente qué podemos hacer."
    },
    {
      num: "02",
      title: "Demo personalizada",
      desc: "En 48 horas te mostramos cómo quedaría la solución exactamente para tu negocio. Sin costo, sin compromiso."
    },
    {
      num: "03",
      title: "Implementación",
      desc: "Construimos e integramos el sistema sin interrumpir tu operación actual. Plazos claros desde el inicio."
    },
    {
      num: "04",
      title: "Soporte continuo",
      desc: "Capacitamos a tu equipo y damos soporte los primeros 30 días incluidos. Nos quedamos hasta que todo funcione perfecto."
    }
  ];

  /* ── Splash ── */
  function initSplash() {
    var s = $("#splash");
    if (!s) return;
    setTimeout(function () { s.classList.add("hidden"); }, 2200);
    setTimeout(function () { if (s) s.style.display = "none"; }, 3200);
  }

  /* ── Nav ── */
  function initNav() {
    var nav = $("#nav");
    if (!nav) return;
    window.addEventListener("scroll", function () {
      nav.classList.toggle("scrolled", window.scrollY > 40);
    }, { passive: true });
  }

  /* ── Cursor ── */
  function initCursor() {
    if (!fineHover) return;
    var dot = $("#cDot"), ring = $("#cRing");
    if (!dot || !ring) return;
    var mx = 0, my = 0, rx = 0, ry = 0, ready = false;
    window.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + "px"; dot.style.top = my + "px";
      if (!ready) { ready = true; rx = mx; ry = my; dot.classList.add("ready"); ring.classList.add("ready"); }
    });
    (function loop() {
      rx += (mx - rx) * 0.1; ry += (my - ry) * 0.1;
      ring.style.left = rx + "px"; ring.style.top = ry + "px";
      requestAnimationFrame(loop);
    })();
    var hSel = "a,button,.svc-card,.port-card,.proc-step";
    document.addEventListener("mouseover", function (e) { if (e.target.closest(hSel)) ring.classList.add("hov"); });
    document.addEventListener("mouseout", function (e) { if (e.target.closest(hSel)) ring.classList.remove("hov"); });
  }

  /* ── Reveals ── */
  function initReveals() {
    var els = $$(".reveal:not(.is-visible)");
    if (!els.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -36px 0px" });
    els.forEach(function (el) { io.observe(el); });
    setTimeout(function () { $$(".reveal:not(.is-visible)").forEach(function (el) { el.classList.add("is-visible"); }); }, 6000);
  }

  /* ── Smooth anchors ── */
  function initAnchors() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
    });
  }

  /* ── Mount services ── */
  function mountServices() {
    var grid = $("#svcGrid");
    if (!grid || grid.children.length > 0) return;
    grid.innerHTML = SERVICES.map(function (s, i) {
      return '<div class="svc-card">' +
        '<span class="svc-icon">' + esc(s.icon) + '</span>' +
        '<h3 class="svc-title">' + esc(s.title) + '</h3>' +
        '<p class="svc-desc">' + esc(s.desc) + '</p>' +
        '<div class="svc-tags">' + s.tags.map(function (t) { return '<span class="svc-tag">' + esc(t) + '</span>'; }).join("") + '</div>' +
        '<div class="svc-num">0' + (i + 1) + '</div>' +
        '</div>';
    }).join("");
  }

  /* ── Mount why values ── */
  function mountWhy() {
    var wrap = $("#whyValues");
    if (!wrap || wrap.children.length > 0) return;
    wrap.innerHTML = WHY_VALUES.map(function (v) {
      return '<div class="why-val">' +
        '<div class="why-val-num">' + esc(v.num) + '</div>' +
        '<div><div class="why-val-title">' + esc(v.title) + '</div><div class="why-val-desc">' + esc(v.desc) + '</div></div>' +
        '</div>';
    }).join("");
    // Reveal why vals
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.06 });
    $$(".why-val").forEach(function (el, i) {
      el.style.transitionDelay = (i * 0.12) + "s";
      io.observe(el);
    });
    setTimeout(function () { $$(".why-val:not(.is-visible)").forEach(function (el) { el.classList.add("is-visible"); }); }, 8000);
  }

  /* ── Mount portfolio ── */
  function mountPortfolio() {
    var grid = $("#portGrid");
    if (!grid || grid.children.length > 0) return;
    grid.innerHTML = PORTFOLIO.map(function (p) {
      return '<div class="port-card">' +
        '<div class="port-visual">' +
        '<div class="port-visual-placeholder" style="background:linear-gradient(135deg,' + p.color + ',#1d1d1b);">' + p.emoji + '</div>' +
        '</div>' +
        '<div class="port-info">' +
        '<div class="port-type">' + esc(p.type) + '</div>' +
        '<h3 class="port-name">' + esc(p.name) + '</h3>' +
        '<p class="port-desc">' + esc(p.desc) + '</p>' +
        '<a href="' + esc(p.link) + '" class="port-link" target="_blank" rel="noopener">Ver demo →</a>' +
        '</div></div>';
    }).join("");
    // Reveal cards
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.05 });
    $$(".port-card").forEach(function (el, i) {
      el.style.transitionDelay = (i * 0.1) + "s";
      io.observe(el);
    });
  }

  /* ── Mount process ── */
  function mountProcess() {
    var wrap = $("#procSteps");
    if (!wrap || wrap.children.length > 0) return;
    wrap.innerHTML = PROCESS.map(function (p) {
      return '<div class="proc-step">' +
        '<div class="proc-num">' + esc(p.num) + '</div>' +
        '<div><div class="proc-title">' + esc(p.title) + '</div><div class="proc-desc">' + esc(p.desc) + '</div></div>' +
        '</div>';
    }).join("");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.06 });
    $$(".proc-step").forEach(function (el, i) {
      el.style.transitionDelay = (i * 0.13) + "s";
      io.observe(el);
    });
    setTimeout(function () { $$(".proc-step:not(.is-visible)").forEach(function (el) { el.classList.add("is-visible"); }); }, 8000);
  }

  /* ── Mount charts ── */
  function mountCharts() {
    ["dashChart", "dashChart2"].forEach(function (id) {
      var chart = $("#" + id);
      if (!chart) return;
      var vals = [22, 38, 55, 71, 88, 76, 95, 82, 64, 49, 73, 61];
      var max = Math.max.apply(null, vals);
      chart.innerHTML = vals.map(function (v) {
        return '<div class="dash-bar" style="height:' + Math.round((v / max) * 100) + '%;opacity:' + (0.35 + (v / max) * 0.65).toFixed(2) + ';"></div>';
      }).join("");
    });
  }

  /* ── Boot ── */
  function boot() {
    safe(mountServices, "svc");
    safe(mountWhy, "why");
    safe(mountPortfolio, "port");
    safe(mountProcess, "proc");
    safe(mountCharts, "charts");
    safe(initSplash, "splash");
    safe(initNav, "nav");
    safe(initCursor, "cursor");
    safe(initReveals, "reveals");
    safe(initAnchors, "anchors");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
