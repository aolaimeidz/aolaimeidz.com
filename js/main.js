/* ==========================================================================
   Aolaimei Electronics Co., Limited — Global Corporate Site
   [复用-B] Single source of truth for all behaviour.
   Every page loads exactly this file: <script src="js/main.js" defer></script>
   No inline <script> logic is permitted in any HTML file.
   ========================================================================== */
(function () {
  "use strict";

  /* ----------------------------------------------------------------------
     0. SITE CONFIG — single source for every repeated company value
     ---------------------------------------------------------------------- */
  var SITE = {
    company: "Aolaimei Electronics Co., Limited",
    address: "Rm C3327 18/F BEST-O-BEST COML CTR 32-36 FERRY ST, Jordan, HK",
    website: "aolaimeidz.com",
    url: "https://aolaimeidz.com",
    emailSupport: "support@aolaimeidz.com",
    emailAccount: "chengcheng@aolaimeidz.com",
    scope:
      "Wholesale, retail and import & export of electronic products, electronic spare parts, " +
      "digital products and communication accessories; technical consultation for electronic " +
      "products; goods agency; general trade."
  };

  var NAV = [
    { label: "Home", href: "/", id: "home" },
    { label: "Services", href: "/services.html", id: "services" },
    { label: "Culture", href: "/culture.html", id: "culture" },
    { label: "News", href: "/news.html", id: "news" },
    { label: "Contact", href: "/contact.html", id: "contact" }
  ];

  /* ----------------------------------------------------------------------
     1. HELPERS
     ---------------------------------------------------------------------- */
  function el(tag, attrs, html) {
    var node = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
        if (k === "class") node.className = attrs[k];
        else if (k === "href") node.setAttribute("href", attrs[k]);
        else node.setAttribute(k, attrs[k]);
      }
    }
    if (html != null) node.innerHTML = html;
    return node;
  }

  function icon(id, cls) {
    return (
      '<svg class="ico ' + (cls || "") + '" aria-hidden="true" focusable="false">' +
      '<use href="#' + id + '"></use></svg>'
    );
  }

  function esc(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ----------------------------------------------------------------------
     2. [复用-C] SHARED HEADER
     ---------------------------------------------------------------------- */
  function buildHeader() {
    var host = document.getElementById("site-header");
    if (!host) return;

    var activeKey = currentNavKey();

    var brand =
      '<a class="nav-brand" href="/" aria-label="' + esc(SITE.company) + ' home">' +
      '<span class="logo-mark">' + icon("logo") + "</span>" +
      '<span class="brand-text">' +
      '<span class="brand-name">Aolaimei</span>' +
      '<span class="brand-sub">Electronics</span>' +
      "</span></a>";

    var links = NAV.map(function (item) {
      var cls = item.id === activeKey ? ' class="nav-link is-active"' : ' class="nav-link"';
      return '<li><a' + cls + ' href="' + item.href + '" data-nav="' + item.id + '">' + item.label + "</a></li>";
    }).join("");

    var head =
      '<header class="site-header" id="site-header">' +
      '<div class="header-inner">' +
      brand +
      '<nav class="nav" aria-label="Primary"><ul class="nav-menu">' +
      links +
      '<li><a class="nav-cta" href="/contact.html">Talk to Us</a></li>' +
      "</ul></nav>" +
      '<button class="nav-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Toggle navigation">' +
      icon("menu", "ico-menu") + icon("close", "ico-close") +
      "</button>" +
      "</div></header>";

    var drawer =
      '<div class="mobile-menu" id="mobile-menu">' +
      '<ul>' +
      NAV.map(function (item) {
        var cls = item.id === activeKey ? ' class="is-active"' : "";
        return (
          "<li><a" + cls + ' href="' + item.href + '" data-nav="' + item.id + '">' +
          item.label + icon("arrow-right", "ico-arrow-right") + "</a></li>"
        );
      }).join("") +
      "</ul>" +
      '<a class="btn btn-primary" href="/contact.html">Talk to Us' + icon("arrow-right") + "</a>" +
      "</div>";

    host.outerHTML = head + drawer;
    document.body.style.paddingTop = "";
  }

  /* ----------------------------------------------------------------------
     3. [复用-D] SHARED FOOTER
     ---------------------------------------------------------------------- */
  function buildFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;

    var year = new Date().getFullYear();

    var foot =
      '<footer class="site-footer" id="site-footer">' +
      '<div class="container">' +
      '<div class="footer-grid">' +
      '<div class="footer-col">' +
      '<a class="footer-brand" href="/">' +
      '<span class="logo-mark">' + icon("logo") + "</span>" +
      "<span>Aolaimei</span></a>" +
      '<p class="footer-about">' + esc(SITE.scope) + "</p>" +
      "</div>" +
      '<div class="footer-col">' +
      "<h4>Explore</h4><ul>" +
      NAV.map(function (item) {
        return '<li><a href="' + item.href + '">' + item.label + "</a></li>";
      }).join("") +
      "</ul></div>" +
      '<div class="footer-col">' +
      "<h4>Legal</h4><ul>" +
      '<li><a href="/privacy.html">Privacy Policy</a></li>' +
      '<li><a href="/terms.html">Terms of Service</a></li>' +
      '<li><a href="/news.html">Newsroom</a></li>' +
      '<li><a href="/services.html">Mobile App</a></li>' +
      "</ul></div>" +
      '<div class="footer-col">' +
      "<h4>Contact</h4><ul class=\"footer-contact\">" +
      "<li>" + icon("map-pin") + "<span>" + esc(SITE.address) + "</span></li>" +
      '<li>' + icon("mail") + '<a href="mailto:' + SITE.emailSupport + '">' + SITE.emailSupport + "</a></li>" +
      '<li>' + icon("users") + '<a href="mailto:' + SITE.emailAccount + '">' + SITE.emailAccount + "</a></li>" +
      '<li>' + icon("globe") + '<a href="https://' + SITE.website + '">' + SITE.website + "</a></li>" +
      "</ul></div>" +
      "</div>" +
      '<div class="footer-bottom">' +
      "<span>&copy; " + year + " " + esc(SITE.company) + ". All rights reserved.</span>" +
      '<span class="footer-legal-links">' +
      '<a href="/privacy.html">Privacy Policy</a><span class="sep">|</span>' +
      '<a href="/terms.html">Terms of Service</a><span class="sep">|</span>' +
      '<a href="mailto:' + SITE.emailSupport + '">Business Support</a>' +
      "</span>" +
      "</div></div></footer>";

    host.outerHTML = foot;
  }

  /* ----------------------------------------------------------------------
     4. [复用-F] SEO CONFIG + JSON-LD
     ---------------------------------------------------------------------- */
  var SEO = {
    "/": {
      title: "Aolaimei Electronics Co., Limited — Global Electronics Trade & Mobile Management App",
      description:
        "Wholesale, retail and import & export of electronic products, electronic spare parts, " +
        "digital products and communication accessories. Technical consultation, goods agency and " +
        "general trade from Hong Kong, with a mobile management app for every line of business.",
      canonical: "https://aolaimeidz.com/",
      ogImage: "https://aolaimeidz.com/images/hero.png"
    },
    "/services.html": {
      title: "Services & Mobile Management App — Aolaimei Electronics Co., Limited",
      description:
        "Eight integrated business lines covering wholesale and retail, import and export of " +
        "electronic products and spare parts, digital products, communication accessories, " +
        "technical consultation, goods agency and general trade — all managed from one mobile app.",
      canonical: "https://aolaimeidz.com/services.html",
      ogImage: "https://aolaimeidz.com/images/app-phone.png"
    },
    "/culture.html": {
      title: "Our Culture, Mission & Milestones — Aolaimei Electronics Co., Limited",
      description:
        "The mission, vision and values behind Aolaimei Electronics Co., Limited, our growth " +
        "milestones, team spirit and approach to global compliance and corporate social responsibility.",
      canonical: "https://aolaimeidz.com/culture.html",
      ogImage: "https://aolaimeidz.com/images/news-5.png"
    },
    "/news.html": {
      title: "Newsroom — Aolaimei Electronics Co., Limited",
      description:
        "Company announcements, market briefings and product news from Aolaimei Electronics Co., " +
        "Limited on global electronics trade, supply chain and digital products.",
      canonical: "https://aolaimeidz.com/news.html",
      ogImage: "https://aolaimeidz.com/images/news-1.png"
    },
    "/contact.html": {
      title: "Contact Us — Aolaimei Electronics Co., Limited",
      description:
        "Reach Aolaimei Electronics Co., Limited for business support and key account enquiries. " +
        "Office: Rm C3327 18/F BEST-O-BEST COML CTR 32-36 FERRY ST, Jordan, HK.",
      canonical: "https://aolaimeidz.com/contact.html",
      ogImage: "https://aolaimeidz.com/images/map.png"
    },
    "/privacy.html": {
      title: "Privacy Policy — Aolaimei Electronics Co., Limited",
      description:
        "How Aolaimei Electronics Co., Limited collects, uses, shares and protects personal data " +
        "across our website and our mobile applications on the App Store and Google Play, " +
        "including advertising and your regional privacy rights.",
      canonical: "https://aolaimeidz.com/privacy.html",
      ogImage: "https://aolaimeidz.com/images/hero.png"
    },
    "/terms.html": {
      title: "Terms of Service — Aolaimei Electronics Co., Limited",
      description:
        "Terms governing your use of the Aolaimei Electronics website and mobile applications, " +
        "including account obligations, acceptable use, purchases, advertising and dispute " +
        "resolution under the laws of the Hong Kong Special Administrative Region.",
      canonical: "https://aolaimeidz.com/terms.html",
      ogImage: "https://aolaimeidz.com/images/hero.png"
    }
  };

  function currentPath() {
    var p = window.location.pathname;
    if (!p) p = "/";
    if (p.length > 1 && p.charAt(p.length - 1) === "/") p = p.slice(0, -1);
    if (p === "" ) p = "/";
    if (/\/index\.html$/i.test(p)) p = p.replace(/\/index\.html$/i, "") || "/";
    return p.toLowerCase();
  }

  function currentNavKey() {
    var p = currentPath();
    for (var i = 0; i < NAV.length; i++) {
      if (NAV[i].href.toLowerCase() === p) return NAV[i].id;
    }
    return p === "/" ? "home" : "";
  }

  function injectJsonLd() {
    var jsonLd = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE.company,
      legalName: SITE.company,
      url: SITE.url,
      logo: SITE.url + "/images/favicon.svg",
      description: SITE.scope,
      email: SITE.emailSupport,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rm C3327 18/F BEST-O-BEST COML CTR 32-36 FERRY ST",
        addressLocality: "Jordan",
        addressRegion: "Hong Kong",
        addressCountry: "HK"
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: SITE.emailSupport,
          availableLanguage: ["English", "Chinese"]
        },
        {
          "@type": "ContactPoint",
          contactType: "key accounts",
          email: SITE.emailAccount
        }
      ],
      sameAs: ["https://" + SITE.website]
    };

    var script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);
  }

  function applySEO() {
    /* Structured data is emitted on every page, including the error page. */
    injectJsonLd();

    var cfg = SEO[currentPath()];
    if (!cfg) return;

    function set(selector, attr, value) {
      var node = document.querySelector(selector);
      if (node) node.setAttribute(attr, value);
    }

    document.title = cfg.title;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", cfg.description);

    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", cfg.canonical);

    set('meta[property="og:title"]', "content", cfg.title);
    set('meta[property="og:description"]', "content", cfg.description);
    set('meta[property="og:url"]', "content", cfg.canonical);
    set('meta[property="og:site_name"]', "content", SITE.company);
    set('meta[property="og:image"]', "content", cfg.ogImage);

    set('meta[name="twitter:title"]', "content", cfg.title);
    set('meta[name="twitter:description"]', "content", cfg.description);
    set('meta[name="twitter:image"]', "content", cfg.ogImage);
  }

  /* ----------------------------------------------------------------------
     5. [复用-E] SVG SPRITE LOADER + MASCOT RESOLUTION
     ---------------------------------------------------------------------- */
  var SPRITE_URL = "images/sprite.svg";
  var spriteLoaded = false;

  function loadSprite() {
    if (spriteLoaded) return Promise.resolve(false);
    return fetch(SPRITE_URL, { cache: "force-cache" })
      .then(function (res) {
        if (!res.ok) throw new Error("sprite " + res.status);
        return res.text();
      })
      .then(function (text) {
        var holder = document.createElement("div");
        holder.setAttribute("aria-hidden", "true");
        holder.style.display = "none";
        holder.innerHTML = text;
        var svg = holder.querySelector("svg");
        if (!svg) throw new Error("no svg root");
        svg.setAttribute("style", "position:absolute;width:0;height:0;overflow:hidden");
        document.body.insertBefore(svg, document.body.firstChild);
        spriteLoaded = true;
        resolveMascots();
        return true;
      })
      .catch(function () {
        return false;
      });
  }

  function resolveMascots() {
    var nodes = document.querySelectorAll("[data-mascot]");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var id = node.getAttribute("data-mascot");
      if (!id) continue;
      if (node.querySelector("svg")) continue;
      node.innerHTML =
        '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">' +
        '<use href="#' + id + '"></use></svg>';
    }
  }

  /* ----------------------------------------------------------------------
     6. [复用-G] SCROLL REVEAL — IntersectionObserver
     ---------------------------------------------------------------------- */
  function initReveal() {
    var reduced = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var targets = document.querySelectorAll(".reveal, .fade-up, .fade-in, .slide-left, .slide-right, .zoom-in, .stagger");

    if (reduced || !("IntersectionObserver" in window)) {
      for (var i = 0; i < targets.length; i++) targets[i].classList.add("in");
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    for (var j = 0; j < targets.length; j++) io.observe(targets[j]);
  }

  /* ----------------------------------------------------------------------
     7. NAVIGATION — mobile drawer, active state, smooth scroll
     ---------------------------------------------------------------------- */
  function initNav() {
    var toggle = document.getElementById("nav-toggle");
    var menu = document.getElementById("mobile-menu");

    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        var open = menu.classList.toggle("is-open");
        toggle.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        document.body.classList.toggle("is-locked", open);
      });

      menu.addEventListener("click", function (e) {
        if (e.target.closest("a")) {
          menu.classList.remove("is-open");
          toggle.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          document.body.classList.remove("is-locked");
        }
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && menu.classList.contains("is-open")) {
          menu.classList.remove("is-open");
          toggle.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          document.body.classList.remove("is-locked");
        }
      });
    }

    /* sticky header shadow state */
    var header = document.querySelector(".site-header");
    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 24);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    /* smooth in-page anchors */
    document.addEventListener("click", function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      var id = link.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: top, behavior: "smooth" });
    });

    /* mark the active nav link for every page, including sub-routes */
    var key = currentNavKey();
    if (key) {
      var links = document.querySelectorAll("[data-nav]");
      for (var i = 0; i < links.length; i++) {
        if (links[i].getAttribute("data-nav") === key) links[i].classList.add("is-active");
      }
    }
  }

  /* ----------------------------------------------------------------------
     8. BACK TO TOP
     ---------------------------------------------------------------------- */
  function initBackToTop() {
    var btn = el("button", {
      class: "back-to-top",
      type: "button",
      id: "back-to-top",
      "aria-label": "Back to top"
    }, icon("arrow-up"));
    document.body.appendChild(btn);

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    var onScroll = function () {
      btn.classList.toggle("is-visible", window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ----------------------------------------------------------------------
     9. NEWS FILTER
     ---------------------------------------------------------------------- */
  function initNewsFilter() {
    var buttons = document.querySelectorAll("[data-filter]");
    if (!buttons.length) return;

    var cards = document.querySelectorAll("[data-category]");
    var empty = document.getElementById("news-empty");

    function apply(filter) {
      var shown = 0;
      for (var i = 0; i < cards.length; i++) {
        var cat = cards[i].getAttribute("data-category");
        var match = filter === "all" || cat === filter;
        cards[i].classList.toggle("is-hidden", !match);
        if (match) shown++;
      }
      if (empty) empty.classList.toggle("is-visible", shown === 0);
    }

    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var filter = this.getAttribute("data-filter");
        for (var j = 0; j < buttons.length; j++) buttons[j].classList.remove("is-active");
        this.classList.add("is-active");
        apply(filter);
      });
    }

    apply("all");
  }

  /* ----------------------------------------------------------------------
     10. CONTACT FORM VALIDATION
     ---------------------------------------------------------------------- */
  function initForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    var success = document.getElementById("form-success");
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function fieldError(field) {
      var input = field.querySelector("input, textarea");
      var box = field.querySelector(".form-error");
      var value = input ? String(input.value || "").trim() : "";
      var message = "";

      if (!input) return "";
      if (input.type === "checkbox") {
        if (!input.checked) message = "Please tick to continue.";
      } else if (input.required && !value) {
        message = "This field is required.";
      } else if (input.type === "email" && value && !emailRe.test(value)) {
        message = "Please enter a valid email address.";
      } else if (input.name === "message" && value && value.length < 10) {
        message = "Please add a little more detail (10+ characters).";
      }

      if (box) box.textContent = message;
      field.classList.toggle("has-error", !!message);
      return message;
    }

    function validateField(field) {
      var input = field.querySelector("input, textarea");
      if (!input) return true;
      if (input.type === "checkbox") {
        var ok = fieldError(field) === "";
        return ok;
      }
      return fieldError(field) === "";
    }

    var fields = form.querySelectorAll(".field");

    for (var i = 0; i < fields.length; i++) {
      (function (field) {
        var input = field.querySelector("input, textarea");
        if (!input) return;
        input.addEventListener("blur", function () {
          if (input.type === "checkbox") return;
          validateField(field);
        });
        input.addEventListener("input", function () {
          if (field.classList.contains("has-error")) validateField(field);
        });
      })(fields[i]);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      var firstBad = null;

      for (var j = 0; j < fields.length; j++) {
        if (!validateField(fields[j])) {
          valid = false;
          if (!firstBad) firstBad = fields[j].querySelector("input, textarea");
        }
      }

      if (!valid) {
        if (success) success.classList.remove("is-visible");
        if (firstBad && firstBad.focus) firstBad.focus();
        return;
      }

      if (success) {
        success.classList.add("is-visible");
        success.textContent =
          "Thanks — your message has been recorded. Our business support team will reply to " +
          "you within one business day.";
      }
      form.reset();
      for (var k = 0; k < fields.length; k++) fields[k].classList.remove("has-error");
    });
  }

  /* ----------------------------------------------------------------------
     11. BOOT
     ---------------------------------------------------------------------- */
  function boot() {
    applySEO();
    buildHeader();
    buildFooter();
    initReveal();
    initNav();
    initBackToTop();
    initNewsFilter();
    initForm();
    loadSprite();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
