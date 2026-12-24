/* ==========================================================================
   ARNUSI.STUDIO — Main Interaction & Application Logic
   Arjuna Nusantara Konstruksi
   ========================================================================== */

(function () {
  "use strict";

  const config = window.ARNUSI_CONFIG;
  if (!config) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isTouchDevice =
    window.matchMedia("(hover: none)").matches || "ontouchstart" in window;

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  const qs = (sel, ctx = document) => ctx.querySelector(sel);
  const qsa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     1. Preloader & Hero Staggered Reveal
     ------------------------------------------------------------------------ */
  function initPreloader() {
    const preloader = qs("#preloader");
    const heroItems = qsa(".hero-reveal");

    const revealHero = () => {
      heroItems.forEach((el, idx) => {
        if (prefersReducedMotion) {
          el.classList.add("is-revealed");
        } else {
          setTimeout(() => el.classList.add("is-revealed"), 110 + idx * 100);
        }
      });
    };

    if (!preloader || prefersReducedMotion) {
      preloader?.classList.add("is-done");
      document.body.classList.remove("is-loading");
      revealHero();
      return;
    }

    const done = () => {
      preloader.classList.add("is-done");
      document.body.classList.remove("is-loading");
      revealHero();
    };

    if (document.readyState === "complete") {
      setTimeout(done, 450);
    } else {
      window.addEventListener("load", () => setTimeout(done, 450), {
        once: true,
      });
      // Safety timeout so preloader never hangs on slow third-party assets
      setTimeout(done, 1500);
    }
  }

  /* ------------------------------------------------------------------------
     2. Populate Dynamic Sections from js/data.js
     ------------------------------------------------------------------------ */
  function renderContactConfig() {
    const tiktokLink = qs("#tiktokContactLink");
    const tiktokHandle = qs("#tiktokHandleText");
    const tiktokPill = qs("#tiktokSocialPill");
    const footerTiktok = qs("#footerTiktokLink");
    const officeEl = qs("#officeAddressText");

    if (tiktokLink) tiktokLink.href = config.contact.tiktokUrl;
    if (tiktokHandle) tiktokHandle.textContent = config.contact.tiktokHandle;
    if (tiktokPill) tiktokPill.href = config.contact.tiktokUrl;
    if (footerTiktok) {
      footerTiktok.href = config.contact.tiktokUrl;
      footerTiktok.textContent = `TikTok: ${config.contact.tiktokHandle}`;
    }
    if (officeEl) officeEl.textContent = config.contact.officeAddress;
  }

  function renderMetrics() {
    const strip = qs("#metricsStrip");
    if (!strip || !config.highlights) return;

    strip.innerHTML = config.highlights
      .map(
        (m) => `
      <div class="metric-item">
        <div class="metric-item__value">
          <span class="counter" data-target="${escapeHtml(m.number)}" data-suffix="${escapeHtml(m.suffix)}">0${escapeHtml(m.suffix)}</span>
        </div>
        <div class="metric-item__label">${escapeHtml(m.label)}</div>
        <div class="metric-item__sub">${escapeHtml(m.sublabel)}</div>
      </div>`
      )
      .join("");
  }

  function renderServices() {
    const grid = qs("#servicesGrid");
    if (!grid || !config.services) return;

    grid.innerHTML = config.services
      .map(
        (srv, idx) => `
      <article class="service-card reveal-up" data-delay="${idx * 90}">
        <a href="${escapeHtml(srv.pageUrl || "#")}" class="service-card__media" data-cursor="EXPLORE" aria-label="Lihat detail ${escapeHtml(srv.title)}">
          <img src="${escapeHtml(srv.image)}" alt="${escapeHtml(srv.imageAlt)}" loading="lazy" />
          <span class="service-card__num">${escapeHtml(srv.number)}</span>
          <span class="service-card__arrow" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" stroke-width="1.4" />
            </svg>
          </span>
        </a>
        <div class="service-card__body">
          <span class="service-card__subtitle">${escapeHtml(srv.subtitle)}</span>
          <h3 class="service-card__title">${escapeHtml(srv.title)}</h3>
          <p class="service-card__desc">${escapeHtml(srv.description)}</p>
          <a href="${escapeHtml(srv.pageUrl || "#")}" class="service-card__cta" data-cursor="DETAIL">
            <span>LIHAT DETAIL LAYANAN</span>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" stroke-width="1.3" />
            </svg>
          </a>
        </div>
      </article>`
      )
      .join("");
  }

  function renderServiceDetailSections() {
    const roadmapWrap = qs("#e2eRoadmapGrid");
    if (roadmapWrap && roadmapWrap.dataset.serviceId) {
      const srv = config.services.find(
        (s) => s.id === roadmapWrap.dataset.serviceId
      );
      if (srv && srv.endToEnd) {
        roadmapWrap.innerHTML = srv.endToEnd
          .map(
            (e) => `
          <div class="e2e-card reveal-up">
            <span class="e2e-card__step">${escapeHtml(e.step)}</span>
            <h4>${escapeHtml(e.title)}</h4>
            <p>${escapeHtml(e.desc)}</p>
          </div>`
          )
          .join("");
      }
    }

    const subWrap = qs("#subServicesGrid");
    if (subWrap) {
      const maintenance = config.services.find((s) => s.id === "maintenance");
      if (maintenance && maintenance.subServices) {
        subWrap.innerHTML = maintenance.subServices
          .map(
            (sub) => `
          <article class="subservice-card reveal-up">
            <span class="subservice-card__code">${escapeHtml(sub.code)}</span>
            <h3>${escapeHtml(sub.title)}</h3>
            <p>${escapeHtml(sub.desc)}</p>
            <ul>
              ${sub.items.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}
            </ul>
            ${sub.pageUrl
                ? `<a href="${escapeHtml(sub.pageUrl)}" class="subservice-card__cta">${escapeHtml(
                  sub.ctaLabel || "Lihat Detail →"
                )}</a>`
                : ""
              }
          </article>`
          )
          .join("");
      }
    }
  }

  function createProjectCardHtml(proj) {
    const gallery = proj.gallery && proj.gallery.length ? proj.gallery : [proj.image];
    const hasMulti = gallery.length > 1;
    return `
      <article class="project-card" tabindex="0" role="button" aria-label="Lihat fullscreen ${escapeHtml(proj.name)}" data-open-project="${escapeHtml(proj.id)}" data-slide-idx="0" data-cursor="FULL">
        <div class="project-card__media">
          <img src="${escapeHtml(gallery[0])}" alt="${escapeHtml(proj.name)} — ${escapeHtml(proj.category)} in ${escapeHtml(proj.location)}" loading="lazy" />
          <span class="project-card__badge">${escapeHtml(proj.statusLabel || proj.category)}</span>
          ${hasMulti ? `<span class="project-card__slides-pill">${gallery.length} FOTO</span>` : ""}
          ${hasMulti
        ? `<div class="project-card__mini-nav">
                  <button type="button" class="mini-slide-btn" data-card-prev="${escapeHtml(proj.id)}" aria-label="Foto sebelumnya">&#8249;</button>
                  <button type="button" class="mini-slide-btn" data-card-next="${escapeHtml(proj.id)}" aria-label="Foto berikutnya">&#8250;</button>
                </div>`
        : ""
      }
          <div class="project-card__overlay">
            <span class="project-card__overlay-title">${escapeHtml(proj.name)}</span>
            <span class="project-card__overlay-hint">KLIK FULLSCREEN &amp; SLIDER →</span>
          </div>
        </div>
        <div class="project-card__body">
          <div class="project-card__meta">
            <span>${escapeHtml(proj.category)}</span>
            <span>${escapeHtml(proj.location)}</span>
          </div>
          <h3 class="project-card__title">${escapeHtml(proj.name)}</h3>
          <p class="project-card__desc">${escapeHtml(proj.description)}</p>
        </div>
      </article>`;
  }

  function renderPortfolioCarousel() {
    const track = qs("#portfolioTrack");
    if (!track || !config.portfolio) return;
    track.innerHTML = config.portfolio.map(createProjectCardHtml).join("");
  }

  function renderPortfolioArchive() {
    const grid = qs("#portfolioArchiveGrid");
    if (!grid || !config.portfolio) return;

    const filterBtns = qsa("[data-filter]");
    const draw = (cat) => {
      const items =
        cat === "All"
          ? config.portfolio
          : config.portfolio.filter((p) => p.category === cat);
      grid.innerHTML = items.map(createProjectCardHtml).join("");
      bindProjectCardTriggers();
    };

    draw("All");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        draw(btn.dataset.filter);
      });
    });
  }

  function renderFieldStrip() {
    const grid = qs("#fieldStripGrid");
    if (!grid || !config.fieldDocumentation) return;

    grid.innerHTML = config.fieldDocumentation
      .map(
        (item) => `
      <figure class="field-thumb">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.caption)}" loading="lazy" />
        <figcaption>
          <span>${escapeHtml(item.tag)}</span>
          <strong>${escapeHtml(item.caption)}</strong>
        </figcaption>
      </figure>`
      )
      .join("");
  }

  function renderPartnersMarquee() {
    const track = qs("#partnersMarqueeTrack");
    if (!track || !config.partnerships) return;

    const buildItem = (p, idx) => {
      const num = String((idx % config.partnerships.length) + 1).padStart(2, "0");
      if (p.logoUrl) {
        return `
          <div class="partner-slot partner-slot--verified" title="${escapeHtml(p.name)}">
            <img src="${escapeHtml(p.logoUrl)}" alt="${escapeHtml(p.name)}" loading="lazy" />
          </div>`;
      }
      return `
        <div class="partner-slot">
          <span class="partner-slot__glyph">${num}</span>
          <div class="partner-slot__text">
            <span class="partner-slot__name">${escapeHtml(p.name)}</span>
            <span class="partner-slot__cat">${escapeHtml(p.category)}</span>
          </div>
        </div>`;
    };

    // Duplicate items seamlessly for infinite loop
    const itemsHtml = config.partnerships.map(buildItem).join("");
    track.innerHTML = itemsHtml + itemsHtml;
  }

  function renderWorkflow() {
    const grid = qs("#workflowGrid");
    const progressFill = qs("#workflowProgressFill");
    const spotNum = qs("#spotlightNum");
    const spotTitle = qs("#spotlightTitle");
    const spotDetail = qs("#spotlightDetail");
    if (!grid || !config.workflow) return;

    grid.innerHTML = config.workflow
      .map(
        (step, idx) => `
      <button type="button" class="workflow-step ${idx === 0 ? "is-active" : ""}" data-step-index="${idx}" aria-pressed="${idx === 0}">
        <span class="workflow-step__node">${escapeHtml(step.number)}</span>
        <span class="workflow-step__title">${escapeHtml(step.title)}</span>
        <span class="workflow-step__desc">${escapeHtml(step.description)}</span>
      </button>`
      )
      .join("");

    const steps = qsa(".workflow-step", grid);
    const setActive = (idx) => {
      const data = config.workflow[idx];
      if (!data) return;
      steps.forEach((el, i) => {
        el.classList.toggle("is-active", i === idx);
        el.setAttribute("aria-pressed", i === idx ? "true" : "false");
      });
      if (progressFill) {
        const pct = ((idx + 1) / config.workflow.length) * 100;
        progressFill.style.width = `${pct}%`;
      }
      if (spotNum) spotNum.textContent = data.number;
      if (spotTitle) spotTitle.textContent = data.title;
      if (spotDetail) spotDetail.textContent = data.detail;
    };

    steps.forEach((el) => {
      const idx = Number(el.dataset.stepIndex);
      el.addEventListener("click", () => setActive(idx));
      el.addEventListener("mouseenter", () => {
        if (!isTouchDevice) setActive(idx);
      });
    });
  }

  function renderTestimonials() {
    const track = qs("#testimonialsTrack");
    if (!track || !config.testimonials) return;

    track.innerHTML = config.testimonials
      .map((t) => {
        const initials = (t.clientName || "A")
          .split(" ")
          .map((w) => w[0])
          .join("")
          .slice(0, 2)
          .toUpperCase();
        const ratingHtml =
          typeof t.rating === "number" && t.rating > 0
            ? `<div class="testimonial-card__rating" aria-label="Rating ${t.rating} dari 5">${"★".repeat(
              Math.min(5, Math.round(t.rating))
            )}</div>`
            : `<span class="testimonial-card__tag">Verified Slot</span>`;
        const avatarHtml = t.photoUrl
          ? `<img src="${escapeHtml(t.photoUrl)}" alt="${escapeHtml(t.clientName)}" loading="lazy" />`
          : `<span>${escapeHtml(initials)}</span>`;

        return `
        <article class="testimonial-card ${t.isPlaceholder ? "testimonial-card--placeholder" : ""}">
          <div>
            <div class="testimonial-card__top">
              <span class="testimonial-card__quote-icon" aria-hidden="true">“</span>
              ${ratingHtml}
            </div>
            <p class="testimonial-card__quote">${escapeHtml(t.quote)}</p>
          </div>
          <div class="testimonial-card__author">
            <div class="testimonial-card__avatar">${avatarHtml}</div>
            <div>
              <div class="testimonial-card__name">${escapeHtml(t.clientName)}</div>
              <div class="testimonial-card__meta">${escapeHtml(t.projectType)}${t.location ? ` · ${escapeHtml(t.location)}` : ""}</div>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderFaqs() {
    const list = qs("#faqList");
    if (!list || !config.faqs) return;

    list.innerHTML = config.faqs
      .map(
        (faq, idx) => `
      <div class="faq-item ${idx === 0 ? "is-open" : ""}">
        <button type="button" class="faq-item__trigger" aria-expanded="${idx === 0}" aria-controls="faq-panel-${idx}">
          <span class="faq-item__num">${escapeHtml(faq.number)}</span>
          <span class="faq-item__question">${escapeHtml(faq.question)}</span>
          <span class="faq-item__icon" aria-hidden="true"></span>
        </button>
        <div class="faq-item__panel" id="faq-panel-${idx}">
          <div class="faq-item__inner">
            <p class="faq-item__answer">${escapeHtml(faq.answer)}</p>
          </div>
        </div>
      </div>`
      )
      .join("");

    qsa(".faq-item__trigger", list).forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.contains("is-open");

        qsa(".faq-item", list).forEach((other) => {
          other.classList.remove("is-open");
          qs(".faq-item__trigger", other)?.setAttribute(
            "aria-expanded",
            "false"
          );
        });

        if (!isOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Navigation, Header Scroll, Progress Bar & Active Section Tracker
     ------------------------------------------------------------------------ */
  function initHeaderAndScroll() {
    const header = qs("#siteHeader");
    const progress = qs("#scrollProgress");
    const backToTop = qs("#backToTop");
    const floatingConsult = qs("#floatingConsult");
    const isSolidHeaderPage = header?.dataset.solidHeader === "true";

    const update = () => {
      const y = window.scrollY;
      const docH =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      const pct = Math.min(1, Math.max(0, y / docH));

      if (header && !isSolidHeaderPage) {
        header.classList.toggle("is-scrolled", y > 60);
      }
      if (progress) {
        progress.style.transform = `scaleX(${pct})`;
      }
      if (backToTop) {
        backToTop.classList.toggle("is-visible", y > 480);
      }
      if (floatingConsult) {
        const contactEl = qs("#contact");
        const inContact = contactEl
          ? contactEl.getBoundingClientRect().top < window.innerHeight * 0.75
          : false;
        floatingConsult.classList.toggle("is-visible", y > 520 && !inContact);
      }
    };

    window.addEventListener("scroll", update, { passive: true });
    update();

    backToTop?.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });

    // Active section indicator via IntersectionObserver
    const sectionIds = [
      "home",
      "about",
      "services",
      "founder",
      "portfolio",
      "workflow",
      "faq",
      "contact",
    ];
    const sections = sectionIds.map((id) => qs(`#${id}`)).filter(Boolean);
    const navLinks = qsa(".site-nav__link");
    const sideItems = qsa(".floating-nav-indicator__item");

    if (sections.length && "IntersectionObserver" in window && !isSolidHeaderPage) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            sideItems.forEach((item) =>
              item.classList.toggle("is-active", item.dataset.section === id)
            );
            navLinks.forEach((link) => {
              const href = link.getAttribute("href");
              if (href && href.startsWith("#")) {
                link.classList.toggle("is-active", href === `#${id}`);
              }
            });
          });
        },
        { rootMargin: "-40% 0px -45% 0px" }
      );
      sections.forEach((s) => io.observe(s));
    }
  }

  /* ------------------------------------------------------------------------
     4. Mobile Hamburger Menu
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const btn = qs("#hamburgerBtn");
    const menu = qs("#mobileMenu");
    if (!btn || !menu) return;

    const setOpen = (open) => {
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", open ? "false" : "true");
      btn.classList.toggle("is-active", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("menu-open", open);
    };

    btn.addEventListener("click", () => {
      setOpen(!menu.classList.contains("is-open"));
    });

    qsa("[data-close-menu]", menu).forEach((el) => {
      el.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Reusable Horizontal Swipe Carousel
     ------------------------------------------------------------------------ */
  function createCarousel({
    viewportSel,
    trackSel,
    prevSel,
    nextSel,
    dotsSel,
    counterCurrentSel,
    counterTotalSel,
    getPerView,
  }) {
    const viewport = qs(viewportSel);
    const track = qs(trackSel);
    const prevBtn = qs(prevSel);
    const nextBtn = qs(nextSel);
    const dotsWrap = dotsSel ? qs(dotsSel) : null;
    const curEl = counterCurrentSel ? qs(counterCurrentSel) : null;
    const totEl = counterTotalSel ? qs(counterTotalSel) : null;
    if (!viewport || !track) return;

    const cards = Array.from(track.children);
    if (!cards.length) return;

    let index = 0;

    const getMaxIndex = () => {
      const perView = getPerView();
      return Math.max(0, cards.length - perView);
    };

    const renderDots = () => {
      if (!dotsWrap) return;
      const max = getMaxIndex();
      dotsWrap.innerHTML = "";
      for (let i = 0; i <= max; i++) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = `carousel-dot ${i === index ? "is-active" : ""}`;
        dot.setAttribute("role", "tab");
        dot.setAttribute("aria-label", `Slide ${i + 1}`);
        dot.setAttribute("aria-selected", i === index ? "true" : "false");
        dot.addEventListener("click", () => goTo(i));
        dotsWrap.appendChild(dot);
      }
    };

    const update = () => {
      const max = getMaxIndex();
      if (index > max) index = max;
      if (index < 0) index = 0;

      const cardWidth = cards[0].getBoundingClientRect().width;
      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.columnGap || style.gap) || 24;
      const offset = index * (cardWidth + gap);
      track.style.transform = `translate3d(-${offset}px, 0, 0)`;

      if (prevBtn) prevBtn.disabled = index === 0;
      if (nextBtn) nextBtn.disabled = index >= max;

      if (curEl) curEl.textContent = String(index + 1).padStart(2, "0");
      if (totEl) totEl.textContent = String(cards.length).padStart(2, "0");

      if (dotsWrap) {
        qsa(".carousel-dot", dotsWrap).forEach((d, i) => {
          d.classList.toggle("is-active", i === index);
          d.setAttribute("aria-selected", i === index ? "true" : "false");
        });
      }
    };

    const goTo = (nextIdx) => {
      index = nextIdx;
      update();
    };

    prevBtn?.addEventListener("click", () => goTo(index - 1));
    nextBtn?.addEventListener("click", () => goTo(index + 1));

    // Touch / Pointer Swipe
    let startX = 0;
    let isDragging = false;
    viewport.addEventListener(
      "touchstart",
      (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
      },
      { passive: true }
    );
    viewport.addEventListener(
      "touchend",
      (e) => {
        if (!isDragging) return;
        const diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 45) {
          goTo(diff > 0 ? index + 1 : index - 1);
        }
        isDragging = false;
      },
      { passive: true }
    );

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        renderDots();
        update();
      }, 150);
    });

    renderDots();
    update();
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Animations & Animated Counters
     ------------------------------------------------------------------------ */
  function initRevealsAndCounters() {
    const revealEls = qsa(".reveal-up");
    const counters = qsa(".counter");

    const animateCounter = (el) => {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || "";
      if (prefersReducedMotion || target <= 0) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      const duration = 1200;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const value = Math.round(eased * target);
        el.textContent = `${value}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
      counters.forEach((el) => {
        el.textContent = `${el.dataset.target}${el.dataset.suffix || ""}`;
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => entry.target.classList.add("is-revealed"), delay);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  }

  /* ------------------------------------------------------------------------
     7. Parallax Image Effect (GSAP ScrollTrigger or lightweight RAF fallback)
     ------------------------------------------------------------------------ */
  function initParallax() {
    if (prefersReducedMotion || isTouchDevice) return;
    const parallaxEls = qsa(".parallax-img");
    if (!parallaxEls.length) return;

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      parallaxEls.forEach((img) => {
        const speed = Number(img.dataset.parallaxSpeed || 0.1);
        const parent = img.parentElement;
        window.gsap.to(img, {
          yPercent: speed * 65,
          ease: "none",
          scrollTrigger: {
            trigger: parent,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
      return;
    }

    // Native RAF fallback
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const vh = window.innerHeight;
        parallaxEls.forEach((img) => {
          const rect = img.parentElement.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > vh) return;
          const speed = Number(img.dataset.parallaxSpeed || 0.1);
          const progress = (rect.top - vh * 0.5) / vh;
          img.style.transform = `translate3d(0, ${(-progress * speed * 110).toFixed(1)}px, 0) scale(1.04)`;
        });
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     8. Magnetic Buttons & Custom Desktop Cursor
     ------------------------------------------------------------------------ */
  function initCursorAndMagnetics() {
    if (isTouchDevice || prefersReducedMotion) return;

    // Magnetic hover pull
    qsa(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.2;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.2;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });

    // Custom cursor
    const cursor = qs("#customCursor");
    const dot = qs(".custom-cursor__dot");
    const ring = qs(".custom-cursor__ring");
    const label = qs("#cursorLabel");
    if (!cursor || !dot || !ring) return;

    cursor.classList.add("is-enabled");
    let mx = -100,
      my = -100,
      rx = -100,
      ry = -100;

    document.addEventListener(
      "mousemove",
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        dot.style.left = `${mx}px`;
        dot.style.top = `${my}px`;
      },
      { passive: true }
    );

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    document.addEventListener("mouseover", (e) => {
      const target = e.target.closest("[data-cursor]");
      if (target) {
        cursor.classList.add("is-hover");
        if (label) label.textContent = target.dataset.cursor || "";
      }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest("[data-cursor]")) {
        cursor.classList.remove("is-hover");
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Modals (Service, Project Lightbox, Studio, Legal)
     ------------------------------------------------------------------------ */
  let activeModal = null;

  function openModal(id) {
    const modal = qs(`#${id}`);
    if (!modal) return;
    activeModal = modal;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    const closeBtn = qs(".modal__close", modal);
    closeBtn?.focus({ preventScroll: true });
  }

  function closeModal(modal = activeModal) {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    activeModal = null;
  }

  function prefillServiceAndScroll(serviceValue) {
    const select = qs("#serviceRequired");
    if (select && serviceValue) {
      select.value = serviceValue;
    }
    const contact = qs("#contact");
    if (contact) {
      contact.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    } else {
      window.location.href = `contact.html`;
    }
  }

  function openServiceDetail(id) {
    const srv = config.services.find((s) => s.id === id);
    if (!srv) return;
    qs("#serviceModalImg").src = srv.image;
    qs("#serviceModalImg").alt = srv.imageAlt;
    qs("#serviceModalNumber").textContent = `${srv.number} — SERVICE`;
    qs("#serviceModalTitle").textContent = srv.title;
    qs("#serviceModalSubtitle").textContent = srv.subtitle;
    qs("#serviceModalDesc").textContent = srv.description;
    qs("#serviceModalScope").innerHTML = srv.scope
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    qs("#serviceModalDeliverables").textContent = srv.deliverables;

    const consultBtn = qs("#serviceModalConsultBtn");
    consultBtn.onclick = () => {
      closeModal();
      setTimeout(() => prefillServiceAndScroll(srv.serviceOptionValue), 180);
    };
    openModal("serviceModal");
  }

  function openProjectDetail(id) {
    const proj = config.portfolio.find((p) => p.id === id);
    if (!proj) return;
    const img = qs("#projectModalImg");
    img.src = proj.image;
    img.alt = proj.name;
    qs("#projectModalMeta").textContent = `${proj.category} · ${proj.statusLabel || "Showcase"} · ${proj.year}`;
    qs("#projectModalTitle").textContent = proj.name;
    qs("#projectModalLocation").textContent = proj.location;
    qs("#projectModalDesc").textContent = proj.description;
    qs("#projectModalHighlights").innerHTML = (proj.highlights || [])
      .map((h) => `<li>${escapeHtml(h)}</li>`)
      .join("");
    qs("#projectModalSpecs").innerHTML = `<strong>Estimated Area:</strong> ${escapeHtml(proj.area || "Customizable")}`;

    const inquireBtn = qs("#projectModalInquireBtn");
    inquireBtn.onclick = () => {
      closeModal();
      const desc = qs("#projectDescription");
      const typeSelect = qs("#projectType");
      if (typeSelect) {
        typeSelect.value =
          ["Residential", "Commercial", "Renovation"].includes(proj.category)
            ? proj.category
            : "Other";
      }
      if (desc && !desc.value.trim()) {
        desc.value = `Saya tertarik berdiskusi mengenai proyek serupa dengan konsep "${proj.name}" (${proj.category}).`;
      }
      setTimeout(() => {
        const contact = qs("#contact");
        if (contact) {
          contact.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
          });
        } else {
          window.location.href = `index.html#contact`;
        }
      }, 180);
    };

    openModal("projectModal");
  }

  /* ------------------------------------------------------------------------
     9b. Fullscreen Portfolio Image Lightbox Slider
     ------------------------------------------------------------------------ */
  let fsLightbox = null;
  let fsGallery = [];
  let fsIndex = 0;

  function ensureFullscreenLightbox() {
    if (fsLightbox) return fsLightbox;
    const el = document.createElement("div");
    el.className = "fs-lightbox";
    el.id = "fsLightbox";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `
      <div class="fs-lightbox__top">
        <div class="fs-lightbox__info">
          <span class="fs-lightbox__meta" id="fsMeta"></span>
          <h3 class="fs-lightbox__title" id="fsTitle"></h3>
        </div>
        <div class="fs-lightbox__actions">
          <span class="fs-lightbox__counter" id="fsCounter">01 / 01</span>
          <button type="button" class="fs-lightbox__close" id="fsClose" aria-label="Tutup fullscreen">&times;</button>
        </div>
      </div>
      <div class="fs-lightbox__stage" id="fsStage">
        <button type="button" class="fs-lightbox__nav fs-lightbox__nav--prev" id="fsPrev" aria-label="Foto sebelumnya">
          <svg width="20" height="20" viewBox="0 0 18 18" fill="none"><path d="M11 4L6 9L11 14" stroke="currentColor" stroke-width="1.6"/></svg>
        </button>
        <img class="fs-lightbox__img" id="fsImg" src="" alt="" />
        <button type="button" class="fs-lightbox__nav fs-lightbox__nav--next" id="fsNext" aria-label="Foto berikutnya">
          <svg width="20" height="20" viewBox="0 0 18 18" fill="none"><path d="M7 4L12 9L7 14" stroke="currentColor" stroke-width="1.6"/></svg>
        </button>
      </div>
      <div class="fs-lightbox__bottom">
        <p class="fs-lightbox__desc" id="fsDesc"></p>
        <div class="fs-lightbox__thumbs" id="fsThumbs"></div>
      </div>`;
    document.body.appendChild(el);
    fsLightbox = el;

    const closeFs = () => {
      el.classList.remove("is-open");
      el.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    };

    const showSlide = (idx) => {
      if (!fsGallery.length) return;
      fsIndex = (idx + fsGallery.length) % fsGallery.length;
      const imgEl = qs("#fsImg", el);
      imgEl.style.opacity = "0.25";
      imgEl.src = fsGallery[fsIndex];
      imgEl.onload = () => { imgEl.style.opacity = "1"; };
      qs("#fsCounter", el).textContent = `${String(fsIndex + 1).padStart(2, "0")} / ${String(fsGallery.length).padStart(2, "0")}`;
      qsa(".fs-lightbox__thumb", el).forEach((t, i) => t.classList.toggle("is-active", i === fsIndex));
    };

    qs("#fsClose", el).addEventListener("click", closeFs);
    qs("#fsPrev", el).addEventListener("click", () => showSlide(fsIndex - 1));
    qs("#fsNext", el).addEventListener("click", () => showSlide(fsIndex + 1));
    qs("#fsStage", el).addEventListener("click", (e) => {
      if (e.target.id === "fsStage") closeFs();
    });

    // Swipe support
    let sx = 0;
    qs("#fsStage", el).addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    qs("#fsStage", el).addEventListener("touchend", (e) => {
      const diff = sx - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) showSlide(diff > 0 ? fsIndex + 1 : fsIndex - 1);
    }, { passive: true });

    document.addEventListener("keydown", (e) => {
      if (!el.classList.contains("is-open")) return;
      if (e.key === "Escape") closeFs();
      if (e.key === "ArrowLeft") showSlide(fsIndex - 1);
      if (e.key === "ArrowRight") showSlide(fsIndex + 1);
    });

    el._showSlide = showSlide;
    return el;
  }

  function openFullscreenProject(id, startIdx = 0) {
    const proj = config.portfolio.find((p) => p.id === id);
    if (!proj) return;
    const el = ensureFullscreenLightbox();
    fsGallery = proj.gallery && proj.gallery.length ? proj.gallery : [proj.image];

    qs("#fsMeta", el).textContent = `${proj.category} · ${proj.location} · ${proj.area || proj.year}`;
    qs("#fsTitle", el).textContent = proj.name;
    qs("#fsDesc", el).textContent = proj.description || "";
    qs("#fsImg", el).alt = proj.name;

    const multi = fsGallery.length > 1;
    qs("#fsPrev", el).style.display = multi ? "inline-flex" : "none";
    qs("#fsNext", el).style.display = multi ? "inline-flex" : "none";

    const thumbs = qs("#fsThumbs", el);
    thumbs.innerHTML = multi
      ? fsGallery
        .map(
          (src, i) =>
            `<button type="button" class="fs-lightbox__thumb ${i === startIdx ? "is-active" : ""}" data-thumb="${i}" aria-label="Foto ${i + 1}"><img src="${escapeHtml(src)}" alt="${escapeHtml(proj.name)} ${i + 1}" /></button>`
        )
        .join("")
      : "";
    qsa("[data-thumb]", thumbs).forEach((btn) => {
      btn.addEventListener("click", () => el._showSlide(Number(btn.dataset.thumb)));
    });

    el._showSlide(startIdx);
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function bindProjectCardTriggers() {
    qsa("[data-open-project]").forEach((card) => {
      if (card.dataset.bound === "1") return;
      card.dataset.bound = "1";

      const projId = card.dataset.openProject;
      const proj = config.portfolio.find((p) => p.id === projId);
      const gallery = proj && proj.gallery && proj.gallery.length ? proj.gallery : proj ? [proj.image] : [];
      const imgEl = qs(".project-card__media img", card);

      const stepCard = (delta) => {
        if (gallery.length <= 1 || !imgEl) return;
        const cur = Number(card.dataset.slideIdx || 0);
        const next = (cur + delta + gallery.length) % gallery.length;
        card.dataset.slideIdx = String(next);
        imgEl.src = gallery[next];
      };

      const prevBtn = qs("[data-card-prev]", card);
      const nextBtn = qs("[data-card-next]", card);
      prevBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        stepCard(-1);
      });
      nextBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        stepCard(1);
      });

      card.addEventListener("click", () =>
        openFullscreenProject(projId, Number(card.dataset.slideIdx || 0))
      );
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openFullscreenProject(projId, Number(card.dataset.slideIdx || 0));
        }
      });
    });
  }

  function initModals() {
    qsa("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.openModal));
    });

    qsa("[data-open-service]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openServiceDetail(btn.dataset.openService);
      });
    });

    bindProjectCardTriggers();

    qsa("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => closeModal(el.closest(".modal")));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && activeModal) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. Consultation Form Validation & WhatsApp Integration
     ------------------------------------------------------------------------ */
  function initConsultationForm() {
    const form = qs("#consultationForm");
    if (!form) return;

    const submitBtn = qs("#submitConsultationBtn");
    const statusBox = qs("#formStatus");

    const setError = (field, message) => {
      const group = field.closest(".form-group");
      const errEl = group?.querySelector(".form-error");
      if (group) group.classList.toggle("has-error", Boolean(message));
      if (errEl) errEl.textContent = message || "";
    };

    const validateField = (field) => {
      const val = field.value.trim();
      const name = field.name;

      if (field.required && !val) {
        setError(field, "Field ini wajib diisi.");
        return false;
      }
      if (name === "emailAddress" && val) {
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        if (!emailOk) {
          setError(field, "Format email tidak valid.");
          return false;
        }
      }
      if (name === "waNumber" && val) {
        const digits = val.replace(/\D/g, "");
        if (digits.length < 8 || digits.length > 16) {
          setError(field, "Masukkan nomor WhatsApp yang valid.");
          return false;
        }
      }
      setError(field, "");
      return true;
    };

    const fields = qsa("input, select, textarea", form);
    fields.forEach((f) => {
      f.addEventListener("blur", () => validateField(f));
      f.addEventListener("input", () => {
        if (f.closest(".form-group")?.classList.contains("has-error")) {
          validateField(f);
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      let allValid = true;
      let firstInvalid = null;
      fields.forEach((f) => {
        const ok = validateField(f);
        if (!ok) {
          allValid = false;
          if (!firstInvalid) firstInvalid = f;
        }
      });

      if (!allValid) {
        statusBox.className = "form-status is-error";
        statusBox.textContent =
          "Mohon lengkapi seluruh field wajib dengan benar sebelum mengirim.";
        firstInvalid?.focus();
        return;
      }

      // Collect values
      const fullName = form.fullName.value.trim();
      const waNumber = form.waNumber.value.trim();
      const email = form.emailAddress.value.trim();
      const location = form.projectLocation.value.trim();
      const service = form.serviceRequired.value.trim();
      const projectType = form.projectType.value.trim();
      const budget =
        form.estimatedBudget.value.trim() || "Belum ditentukan";
      const description = form.projectDescription.value.trim();

      // Exact required WhatsApp message format
      const message = [
        "Halo ARNUSI, saya ingin melakukan konsultasi proyek.",
        "",
        `Nama: ${fullName}`,
        `Nomor WhatsApp: ${waNumber}`,
        `Email: ${email}`,
        `Lokasi Proyek: ${location}`,
        `Layanan: ${service}`,
        `Jenis Proyek: ${projectType}`,
        `Estimasi Budget: ${budget}`,
        `Deskripsi Proyek: ${description}`,
        "",
        "Mohon informasi lebih lanjut mengenai konsultasi dan tahapan pengerjaan proyek.",
        "",
        "Terima kasih.",
      ].join("\n");

      const encodedMessage = encodeURIComponent(message);
      const waUrl = `https://wa.me/${config.contact.whatsappNumberRaw}?text=${encodedMessage}`;

      // Loading feedback before opening WhatsApp
      submitBtn.classList.add("is-loading");
      submitBtn.disabled = true;
      statusBox.className = "form-status is-success";
      statusBox.innerHTML =
        "Mengarahkan ke WhatsApp resmi ARNUSI.STUDIO...";

      setTimeout(() => {
        window.open(waUrl, "_blank", "noopener,noreferrer");
        submitBtn.classList.remove("is-loading");
        submitBtn.disabled = false;
        statusBox.innerHTML = `Permintaan siap dikirim! Jika WhatsApp tidak terbuka otomatis, <a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:600;">klik di sini untuk membuka WhatsApp →</a>`;
      }, 450);
    });
  }

  /* ------------------------------------------------------------------------
     10b. Integrated Design — Auto Calculator KDB, KLB, KDH & GSB (PBG/IMB)
     ------------------------------------------------------------------------ */
  let latestPbgSummary = "";

  function initPbgCalculator() {
    const form = qs("#pbgCalculatorForm");
    if (!form) return;

    const zoningPresets = {
      "hunian-rendah": { kdb: 40, klb: 0.8, kdh: 30, label: "Hunian Kepadatan Rendah" },
      "hunian-sedang": { kdb: 60, klb: 1.2, kdh: 20, label: "Hunian Kepadatan Sedang" },
      "hunian-padat": { kdb: 70, klb: 1.8, kdh: 15, label: "Hunian Kepadatan Tinggi" },
      "komersial": { kdb: 70, klb: 2.4, kdh: 15, label: "Komersial / Ruko" },
    };

    const landEl = qs("#calcLandArea", form);
    const roadEl = qs("#calcRoadWidth", form);
    const zoneEl = qs("#calcZone", form);
    const floorsEl = qs("#calcFloors", form);
    const kdbInput = qs("#calcKdbInput", form);
    const klbInput = qs("#calcKlbInput", form);
    const kdhInput = qs("#calcKdhInput", form);

    const outKdb = qs("#outKdb");
    const outKdbArea = qs("#outKdbArea");
    const outKlb = qs("#outKlb");
    const outKlbArea = qs("#outKlbArea");
    const outKdh = qs("#outKdh");
    const outKdhArea = qs("#outKdhArea");
    const outGsb = qs("#outGsb");
    const outGsbNote = qs("#outGsbNote");
    const outMaxFloors = qs("#outMaxFloors");
    const outHeightNote = qs("#outHeightNote");

    const applyPreset = () => {
      const z = zoneEl?.value;
      if (z && zoningPresets[z]) {
        if (kdbInput) kdbInput.value = zoningPresets[z].kdb;
        if (klbInput) klbInput.value = zoningPresets[z].klb;
        if (kdhInput) kdhInput.value = zoningPresets[z].kdh;
      }
    };

    const fmt = (num) =>
      Number.isFinite(num)
        ? num.toLocaleString("id-ID", { maximumFractionDigits: 1 })
        : "0";

    const compute = () => {
      const land = Math.max(0, parseFloat(landEl?.value) || 0);
      const road = Math.max(0, parseFloat(roadEl?.value) || 0);
      const kdb = Math.min(100, Math.max(0, parseFloat(kdbInput?.value) || 0));
      const klb = Math.max(0, parseFloat(klbInput?.value) || 0);
      const kdh = Math.min(100, Math.max(0, parseFloat(kdhInput?.value) || 0));
      const targetFloors = Math.max(1, parseInt(floorsEl?.value, 10) || 1);

      const maxGround = (land * kdb) / 100;
      const maxTotalFloor = land * klb;
      const minGreen = (land * kdh) / 100;
      // Praktis estimasi GSB awal = 0.5 × lebar jalan + 1m (bila lebar jalan > 0)
      const gsb = road > 0 ? Math.max(2, road * 0.5 + 1) : 0;
      const estFloorsFromKlb = maxGround > 0 ? maxTotalFloor / maxGround : 0;
      const recFloors = Math.max(1, Math.ceil(estFloorsFromKlb));
      const estHeight = Math.min(targetFloors, recFloors) * 3.6 + 1.2;

      if (outKdb) outKdb.textContent = `${fmt(kdb)}%`;
      if (outKdbArea) outKdbArea.textContent = `Maks. tapak lantai dasar ${fmt(maxGround)} m²`;

      if (outKlb) outKlb.textContent = fmt(klb);
      if (outKlbArea) outKlbArea.textContent = `Maks. total luas lantai ${fmt(maxTotalFloor)} m²`;

      if (outKdh) outKdh.textContent = `${fmt(kdh)}%`;
      if (outKdhArea) outKdhArea.textContent = `Min. ruang hijau ${fmt(minGreen)} m²`;

      if (outGsb) outGsb.textContent = road > 0 ? `± ${fmt(gsb)} m` : "—";
      if (outGsbNote) {
        outGsbNote.textContent =
          road > 0
            ? `Estimasi dari tepi/as jalan (ROW ${fmt(road)} m)`
            : "Isi lebar jalan depan lahan";
      }

      if (outMaxFloors) outMaxFloors.textContent = `${recFloors} Lantai`;
      if (outHeightNote) {
        outHeightNote.textContent = `Rencana ${targetFloors} lantai · Est. tinggi ± ${fmt(estHeight)} m`;
      }

      const zoneLabel =
        zoningPresets[zoneEl?.value]?.label || "Custom / Sesuai RDTR";

      latestPbgSummary = [
        `Zona Lahan: ${zoneLabel}`,
        `Luas Lahan: ${fmt(land)} m² | Lebar Jalan (ROW): ${fmt(road)} m | Rencana: ${targetFloors} lantai`,
        `KDB: ${fmt(kdb)}% (maks. tapak ${fmt(maxGround)} m²)`,
        `KLB: ${fmt(klb)} (maks. total lantai ${fmt(maxTotalFloor)} m²)`,
        `KDH: ${fmt(kdh)}% (min. RTH ${fmt(minGreen)} m²)`,
        `Estimasi GSB: ± ${fmt(gsb)} m`,
      ].join("\n");
    };

    zoneEl?.addEventListener("change", () => {
      applyPreset();
      compute();
    });

    [kdbInput, klbInput, kdhInput].forEach((el) => {
      el?.addEventListener("input", () => {
        if (zoneEl && zoneEl.value !== "custom") zoneEl.value = "custom";
        compute();
      });
    });

    [landEl, roadEl, floorsEl].forEach((el) => {
      el?.addEventListener("input", compute);
      el?.addEventListener("change", compute);
    });

    applyPreset();
    compute();
  }

  /* ------------------------------------------------------------------------
     10c. Generic Page-Specific WhatsApp Forms ([data-wa-form])
     ------------------------------------------------------------------------ */
  function initGenericWaForms() {
    qsa("[data-wa-form]").forEach((form) => {
      const statusBox = qs(".form-status", form);
      const submitBtn = qs("button[type='submit']", form);
      const pageTitle = form.dataset.formTitle || document.title;

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const inputs = qsa("input, select, textarea", form);
        let valid = true;
        let firstInvalid = null;

        inputs.forEach((f) => {
          const group = f.closest(".form-group");
          const errEl = group?.querySelector(".form-error");
          const val = f.value.trim();
          let msg = "";

          if (f.required && !val) {
            msg = "Field ini wajib diisi.";
          } else if (f.type === "email" && val) {
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
              msg = "Format email tidak valid.";
            }
          }

          if (group) group.classList.toggle("has-error", Boolean(msg));
          if (errEl) errEl.textContent = msg;
          if (msg) {
            valid = false;
            if (!firstInvalid) firstInvalid = f;
          }
        });

        if (!valid) {
          if (statusBox) {
            statusBox.className = "form-status is-error";
            statusBox.textContent = "Mohon lengkapi seluruh field wajib terlebih dahulu.";
          }
          firstInvalid?.focus();
          return;
        }

        const lines = [`Halo ARNUSI, saya ingin konsultasi melalui form: ${pageTitle}.`, ""];

        inputs.forEach((f) => {
          if (f.dataset.skipWa === "true") return;
          const label = f.dataset.waLabel || f.name;
          const val = f.value.trim();
          if (val) lines.push(`${label}: ${val}`);
        });

        if (form.dataset.includePbg === "true" && latestPbgSummary) {
          lines.push("", "--- HASIL HITUNG AWAL PBG / IMB ---", latestPbgSummary);
        }

        lines.push("", "Mohon informasi lebih lanjut. Terima kasih.");

        const waUrl = `https://wa.me/${config.contact.whatsappNumberRaw}?text=${encodeURIComponent(
          lines.join("\n")
        )}`;

        if (submitBtn) {
          submitBtn.classList.add("is-loading");
          submitBtn.disabled = true;
        }
        if (statusBox) {
          statusBox.className = "form-status is-success";
          statusBox.textContent = "Mengarahkan ke WhatsApp resmi ARNUSI.STUDIO...";
        }

        setTimeout(() => {
          window.open(waUrl, "_blank", "noopener,noreferrer");
          if (submitBtn) {
            submitBtn.classList.remove("is-loading");
            submitBtn.disabled = false;
          }
          if (statusBox) {
            statusBox.innerHTML = `Data siap dikirim! Jika WhatsApp tidak terbuka otomatis, <a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:600;">klik di sini →</a>`;
          }
        }, 420);
      });
    });
  }

  /* ------------------------------------------------------------------------
     10d. Package Selector Buttons & Live Estimators (Kanopi / AC)
     ------------------------------------------------------------------------ */
  function initPackageSelectors() {
    qsa("[data-select-package]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.selectTarget;
        const val = btn.dataset.selectPackage;
        const target = targetId ? qs(`#${targetId}`) : null;
        if (target && val) {
          target.value = val;
          target.dispatchEvent(new Event("change", { bubbles: true }));
        }
        const scrollTarget = btn.dataset.scrollTo
          ? qs(`#${btn.dataset.scrollTo}`)
          : target?.closest("form");
        scrollTarget?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    });
  }

  function initKanopiEstimator() {
    const form = qs("#kanopiForm");
    if (!form) return;
    const specEl = qs("#knSpec", form);
    const lenEl = qs("#knLength", form);
    const widEl = qs("#knWidth", form);
    const outEl = qs("#knEstimateBox");
    if (!specEl || !lenEl || !widEl || !outEl) return;

    const priceMap = {
      "Baja Ringan + Spandek": [350000, 450000, ""],
      "Baja Ringan + UPVC": [450000, 500000, ""],
      "Baja Ringan + Polycarbonate": [450000, 500000, ""],
      "Galvanis + Spandek": [500000, 650000, ""],
      "Galvanis + UPVC": [650000, 800000, ""],
      "Galvanis + Polycarbonate": [750000, 0, "++"],
    };

    const fmtRp = (v) =>
      "Rp " + Math.round(v).toLocaleString("id-ID");

    const calc = () => {
      const p = Math.max(0, parseFloat(lenEl.value) || 0);
      const l = Math.max(0, parseFloat(widEl.value) || 0);
      const area = p * l;
      const entry = priceMap[specEl.value];
      if (!entry || area <= 0) {
        outEl.textContent = "Masukkan panjang & lebar untuk melihat estimasi luas dan kisaran biaya awal.";
        return;
      }
      const [minP, maxP, plus] = entry;
      const rangeStr =
        maxP > 0
          ? `${fmtRp(area * minP)} – ${fmtRp(area * maxP)}`
          : `${fmtRp(area * minP)}${plus}`;
      outEl.innerHTML = `<strong>Luas Estimasi: ${area.toLocaleString("id-ID", { maximumFractionDigits: 1 })} m²</strong> · Kisaran awal: <strong>${rangeStr}</strong> <span style="opacity:0.75;">(belum termasuk biaya survei, pondasi/pekerjaan sipil tambahan)</span>`;
    };

    [specEl, lenEl, widEl].forEach((el) => {
      el.addEventListener("input", calc);
      el.addEventListener("change", calc);
    });
    calc();
  }

  function initAcEstimator() {
    const form = qs("#acForm");
    if (!form) return;
    const pkgEl = qs("#acPackage", form);
    const qtyEl = qs("#acUnits", form);
    const outEl = qs("#acEstimateBox");
    if (!pkgEl || !qtyEl || !outEl) return;

    const unitPrices = {
      "Pembersihan AC (Mulai Rp 125.000/unit)": 125000,
      "Pengisian Freon (Mulai Rp 550.000/unit)": 550000,
      "Bongkar Pasang AC (Mulai Rp 350.000/unit)": 350000,
    };

    const calc = () => {
      const qty = Math.max(1, parseInt(qtyEl.value, 10) || 1);
      const price = unitPrices[pkgEl.value];
      if (!price) {
        outEl.textContent = "Pilih paket perawatan AC & jumlah unit untuk melihat estimasi awal.";
        return;
      }
      const total = qty * price;
      outEl.innerHTML = `<strong>${qty} unit</strong> · Estimasi mulai dari <strong>Rp ${total.toLocaleString("id-ID")}</strong> <span style="opacity:0.75;">(menyesuaikan kondisi unit &amp; jarak survei/kunjungan)</span>`;
    };

    [pkgEl, qtyEl].forEach((el) => {
      el.addEventListener("input", calc);
      el.addEventListener("change", calc);
    });
    calc();
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    renderContactConfig();
    renderMetrics();
    renderServices();
    renderServiceDetailSections();
    renderPortfolioCarousel();
    renderPortfolioArchive();
    renderFieldStrip();
    renderPartnersMarquee();
    renderWorkflow();
    renderTestimonials();
    renderFaqs();

    initPreloader();
    initHeaderAndScroll();
    initMobileMenu();
    initModals();
    initConsultationForm();
    initPbgCalculator();
    initGenericWaForms();
    initPackageSelectors();
    initKanopiEstimator();
    initAcEstimator();

    createCarousel({
      viewportSel: "#kanopiSliderViewport",
      trackSel: "#kanopiSliderTrack",
      prevSel: "#kanopiPrev",
      nextSel: "#kanopiNext",
      dotsSel: "#kanopiDots",
      counterCurrentSel: "#kanopiCurrent",
      counterTotalSel: "#kanopiTotal",
      getPerView: () => 1,
    });

    createCarousel({
      viewportSel: "#portfolioViewport",
      trackSel: "#portfolioTrack",
      prevSel: "#portfolioPrev",
      nextSel: "#portfolioNext",
      dotsSel: "#portfolioDots",
      counterCurrentSel: "#portfolioCurrent",
      counterTotalSel: "#portfolioTotal",
      getPerView: () =>
        window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1,
    });

    createCarousel({
      viewportSel: "#testimonialsViewport",
      trackSel: "#testimonialsTrack",
      prevSel: "#testimonialPrev",
      nextSel: "#testimonialNext",
      getPerView: () =>
        window.innerWidth >= 1024 ? 3 : window.innerWidth >= 680 ? 2 : 1,
    });

    initRevealsAndCounters();
    initParallax();
    initCursorAndMagnetics();
  });
})();
