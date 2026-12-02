/* language: JavaScript, file: js/components.js, target: browser
 * Reusable render functions. Every page is composed from these pieces so that
 * navigation, footer, media slots, cards and buttons stay identical across the site.
 */
(function () {
  "use strict";

  var ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return ENTITIES[ch];
    });
  }

  /* A real <img> once the client supplies src; a labelled, aspect-ratio frame until then. */
  function mediaSlot(slot, extraClass) {
    slot = slot || {};
    var cls = "media-slot" + (extraClass ? " " + extraClass : "");
    if (slot.src) {
      var isHero = String(extraClass || "").indexOf("hero") !== -1;
      return (
        '<img class="media-img ' + esc(extraClass || "") + '" src="' + esc(slot.src) + '" alt="' +
        esc(slot.alt || slot.label || "") + '" loading="' + (isHero ? "eager" : "lazy") +
        '" decoding="async"' + (isHero ? ' fetchpriority="high"' : "") + " />"
      );
    }
    return (
      '<div class="' + esc(cls) + '" role="img" aria-label="' + esc(slot.label || "Image placeholder") + '">' +
      '<span class="media-slot__label">' + esc(slot.label || "[IMAGE PLACEHOLDER]") + "</span>" +
      '<span class="media-slot__corner" aria-hidden="true"></span>' +
      "</div>"
    );
  }

  function linkButton(item, variant) {
    if (!item) return "";
    return (
      '<a class="btn ' + esc(variant || "btn--primary") + '" href="' + esc(item.href || "#") + '">' +
      esc(item.label || "[LINK LABEL]") +
      '<span class="btn__arrow" aria-hidden="true">&rarr;</span></a>'
    );
  }

  function externalButton(item, href, variant) {
    if (!item || !href) return "";
    return (
      '<a class="btn ' + esc(variant || "btn--primary") + '" href="' + esc(href) +
      '" target="_blank" rel="noopener">' + esc(item.label || "[LINK LABEL]") +
      '<span class="btn__arrow" aria-hidden="true">&rarr;</span></a>'
    );
  }

  function sectionHead(eyebrow, title, description) {
    return (
      '<div class="section-head">' +
      '<p class="eyebrow">' + esc(eyebrow) + "</p>" +
      "<h2>" + esc(title) + "</h2>" +
      (description ? '<p class="section-head__note">' + esc(description) + "</p>" : "") +
      "</div>"
    );
  }

  function note(text) {
    return text ? '<p class="placeholder-note">' + esc(text) + "</p>" : "";
  }

  /* Supplied logo, background made transparent. Explicit dimensions prevent layout shift. */
  function brandLogo(name, extraClass) {
    return (
      '<img class="brand__logo ' + esc(extraClass || "") + '" src="assets/logo.png" ' +
      'width="393" height="207" alt="' + esc(name) + '" />'
    );
  }

  function header(c, active) {
    var items = c.nav.map(function (item) {
      var isActive = item.href === active || (active === "home" && item.href === "index.html");
      return (
        '<li><a class="nav-link' + (isActive ? " is-active" : "") + '" href="' + esc(item.href) + '"' +
        (isActive ? ' aria-current="page"' : "") + ">" + esc(item.label) + "</a></li>"
      );
    }).join("");

    return (
      '<header class="site-header" id="site-header">' +
      '<div class="container header-row">' +
      '<a class="brand" href="index.html" aria-label="' + esc(c.brand.name + " home") + '">' +
      brandLogo(c.brand.name, "brand__logo--header") + "</a>" +
      '<nav class="site-nav" id="site-nav" aria-label="Primary navigation">' +
      '<ul class="nav-list">' + items + "</ul></nav>" +
      '<div class="header-actions">' +
      linkButton(c.admissionButton, "btn btn--small") +
      '<button class="nav-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open navigation">' +
      '<span></span><span></span><span></span></button>' +
      "</div></div></header>"
    );
  }

  function footer(c) {
    var groups = c.footer.groups.map(function (group) {
      var links = group.links.map(function (item) {
        return '<li><a href="' + esc(item.href) + '">' + esc(item.label) + "</a></li>";
      }).join("");
      return '<div class="footer-col"><h3>' + esc(group.title) + '</h3><ul class="footer-list">' + links + "</ul></div>";
    }).join("");

    var details = c.footer.contact.items.map(function (item) {
      var value = esc(item.value);
      if (item.href) {
        value = '<a href="' + esc(item.href) + '"' +
          (item.href.indexOf("http") === 0 ? ' target="_blank" rel="noopener"' : "") +
          ">" + value + "</a>";
      }
      return "<li><span>" + esc(item.label) + ":</span> " + value + "</li>";
    }).join("");

    var social = (c.footer.social || []).map(function (item) {
      return '<span class="social-token">' + esc(item) + "</span>";
    }).join("");
    var socialRow = social ? '<div class="social-row" aria-label="Social media links">' + social + "</div>" : "";

    return (
      '<footer class="site-footer">' +
      '<div class="container footer-grid">' +
      '<div class="footer-col footer-brand">' +
      '<a class="brand" href="index.html" aria-label="' + esc(c.footer.name + " home") + '">' +
      brandLogo(c.footer.name, "brand__logo--footer") + "</a>" +
      "<p>" + esc(c.footer.intro) + "</p>" + socialRow +
      "</div>" +
      groups +
      '<div class="footer-col"><h3>' + esc(c.footer.contact.title) + '</h3><ul class="footer-list footer-details">' + details + "</ul></div>" +
      "</div>" +
      '<div class="container footer-bottom"><p>' + esc(c.footer.copyright) + "</p></div>" +
      "</footer>"
    );
  }

  function homePage(c) {
    var h = c.home;

    var quickOptions = h.courses.items.map(function (course) {
      return '<option value="' + esc(course.title) + '">' + esc(course.title) + "</option>";
    }).join("");

    var courses = h.courses.items.map(function (course) {
      return (
        '<article class="course-row">' +
        (course.iconSrc
          ? '<img class="course-row__icon-img" src="' + esc(course.iconSrc) + '" alt="" loading="lazy" />'
          : '<div class="course-row__icon" aria-hidden="true">' + esc(course.icon) + "</div>") +
        '<div class="course-row__body">' +
        '<p class="course-row__meta">' + esc(course.meta) + "</p>" +
        "<h3>" + esc(course.title) + "</h3>" +
        "<p>" + esc(course.description) + "</p>" +
        '<details class="course-detail"><summary>Learn More<span aria-hidden="true"> +</span></summary>' +
        "<p>" + esc(course.detail) + "</p></details>" +
        "</div></article>"
      );
    }).join("");

    var features = h.why.items.map(function (item, index) {
      return (
        '<article class="feature">' +
        '<span class="feature__index" aria-hidden="true">' + String(index + 1).padStart(2, "0") + "</span>" +
        "<h3>" + esc(item.title) + "</h3><p>" + esc(item.body) + "</p></article>"
      );
    }).join("");

    var stats = h.stats.items.map(function (item) {
      return (
        '<div class="stat"><p class="stat__value">' + esc(item.value) + "</p>" +
        '<p class="stat__label">' + esc(item.label) + "</p></div>"
      );
    }).join("");

    var achievements = h.achievements.items.map(function (item) {
      return (
        '<article class="achievement-card">' +
        mediaSlot(item.image, "media-slot--achievement") +
        '<div class="achievement-card__body">' +
        '<h3>' + esc(item.title) + "</h3><p>" + esc(item.caption) + "</p></div>" +
        "</article>"
      );
    }).join("");

    var reviews = h.reviews.items.map(function (item) {
      var rating = Math.max(0, Math.min(5, Number(item.rating) || 5));
      return (
        '<article class="review-card">' +
        '<div class="review-card__stars" role="img" aria-label="' + rating + ' out of 5 stars">' +
        "★★★★★".slice(0, rating) + "</div>" +
        '<p class="review-card__quote">' + esc(item.quote) + "</p>" +
        '<div class="review-card__by"><strong>' + esc(item.name) + "</strong><span>" +
        esc(item.source || "Google review") + (item.date ? " · " + esc(item.date) : "") +
        "</span></div></article>"
      );
    }).join("");

    return (
      '<section class="hero" id="home">' +
      '<div class="container hero-grid">' +
      '<div class="hero-copy">' +
      '<p class="eyebrow">' + esc(h.hero.eyebrow) + "</p>" +
      "<h1>" + esc(h.hero.title) + "</h1>" +
      '<p class="hero-lead">' + esc(h.hero.description) + "</p>" +
      '<div class="button-row">' + linkButton(h.hero.primary) + linkButton(h.hero.secondary, "btn btn--ghost") + "</div>" +
      "</div>" +
      '<div class="hero-media">' + mediaSlot(h.hero.image, "media-slot--hero-team") + "</div>" +
      "</div></section>" +

      '<section class="quick-enquiry" aria-label="Quick admission enquiry">' +
      '<div class="container quick-enquiry__row">' +
      '<span class="quick-enquiry__label">' + esc(h.quickEnquiry.label) + "</span>" +
      '<label class="visually-hidden" for="quick-course">' + esc(h.quickEnquiry.selectLabel) + "</label>" +
      '<select id="quick-course" class="quick-enquiry__select">' +
      '<option value="">' + esc(h.quickEnquiry.placeholder) + "</option>" + quickOptions + "</select>" +
      '<a id="quick-enquiry-link" class="btn btn--primary btn--small" href="contact.html#enquiry">' +
      esc(h.quickEnquiry.button) + '<span class="btn__arrow" aria-hidden="true">&rarr;</span></a>' +
      '<span class="quick-enquiry__note">' + esc(h.quickEnquiry.note) + "</span>" +
      "</div></section>" +

      '<section class="section intro" id="intro"><div class="container intro-grid">' +
      '<div class="intro-media">' + mediaSlot(h.intro.image, "media-slot--team") + "</div>" +
      '<div class="intro-copy">' +
      sectionHead(h.intro.eyebrow, h.intro.title) +
      "<p>" + esc(h.intro.body) + "</p>" +
      '<ul class="tick-list">' + h.intro.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" +
      linkButton(h.intro.cta, "btn btn--text") +
      "</div></div></section>" +

      '<section class="section section--tint" id="courses"><div class="container">' +
      sectionHead(h.courses.eyebrow, h.courses.title, h.courses.description) +
      '<div class="course-list">' + courses + "</div></div></section>" +

      '<section class="section" id="why"><div class="container">' +
      sectionHead(h.why.eyebrow, h.why.title) +
      '<div class="feature-grid">' + features + "</div></div></section>" +

      '<section class="section section--tint" id="stats"><div class="container">' +
      sectionHead(h.stats.eyebrow, h.stats.title) +
      note(h.stats.note) +
      '<div class="stat-grid">' + stats + "</div></div></section>" +

      '<section class="section" id="achievements"><div class="container">' +
      sectionHead(h.achievements.eyebrow, h.achievements.title, h.achievements.description) +
      '<div class="achievement-card-grid">' + achievements + "</div></div></section>" +

      '<section class="section section--tint" id="reviews"><div class="container">' +
      sectionHead(h.reviews.eyebrow, h.reviews.title, h.reviews.description) +
      note(h.reviews.note) +
      '<div class="review-grid">' + reviews + "</div>" +
      '<div class="review-actions">' +
      externalButton(h.reviews.button, h.reviews.googleReviewsUrl, "btn btn--primary") +
      externalButton(h.reviews.writeReviewButton, h.reviews.writeReviewUrl, "btn btn--text") +
      "</div></div></section>" +

      '<section class="admission-cta"><div class="container admission-cta__inner">' +
      '<div><p class="eyebrow eyebrow--light">' + esc(h.cta.eyebrow) + "</p>" +
      "<h2>" + esc(h.cta.title) + "</h2><p>" + esc(h.cta.body) + "</p></div>" +
      linkButton(h.cta.button, "btn btn--light") +
      "</div></section>"
    );
  }

  function aboutPage(c) {
    var a = c.about;
    var programCards = a.programsAdmissions.items.map(function (item) {
      return (
        '<article class="program-card">' + mediaSlot(item.image, "media-slot--program") +
        '<div class="program-card__body"><h3>' + esc(item.title) + "</h3><p>" +
        esc(item.caption) + "</p></div></article>"
      );
    }).join("");

    var facilities = a.infrastructure.items.map(function (item) {
      return (
        '<article class="facility-card">' + mediaSlot(item.image, "media-slot--facility") +
        "<h3>" + esc(item.title) + "</h3><p>" + esc(item.body) + "</p></article>"
      );
    }).join("");

    return (
      '<section class="page-hero"><div class="container page-hero__grid">' +
      '<div><p class="eyebrow">' + esc(a.hero.eyebrow) + "</p>" +
      "<h1>" + esc(a.hero.title) + '</h1><p class="page-hero__lead">' + esc(a.hero.lead) + "</p></div>" +
      mediaSlot(a.hero.image, "media-slot--hero-portrait") +
      "</div></section>" +

      '<section class="section"><div class="container split">' +
      '<div class="split__media">' + mediaSlot(a.introduction.image, "media-slot--wide") + "</div>" +
      '<div class="split__copy">' + sectionHead(a.introduction.eyebrow, a.introduction.title) +
      "<p>" + esc(a.introduction.body) + "</p><p>" + esc(a.introduction.bodySecondary) + "</p></div>" +
      "</div></section>" +

      '<section class="section section--tint"><div class="container two-col">' +
      sectionHead(a.visionMission.eyebrow, "Vision & Mission") +
      '<div class="two-col__grid">' +
      '<article class="prose-card"><span class="prose-card__index">01</span><h3>' + esc(a.visionMission.vision.title) +
      "</h3><p>" + esc(a.visionMission.vision.body) + "</p></article>" +
      '<article class="prose-card"><span class="prose-card__index">02</span><h3>' + esc(a.visionMission.mission.title) +
      "</h3><p>" + esc(a.visionMission.mission.body) + "</p></article>" +
      "</div></div></section>" +

      '<section class="section"><div class="container">' +
      sectionHead(a.philosophy.eyebrow, a.philosophy.title) +
      '<p class="measure">' + esc(a.philosophy.body) + "</p>" +
      '<ul class="tick-list tick-list--wide">' + a.philosophy.points.map(function (p) {
        return "<li>" + esc(p) + "</li>";
      }).join("") + "</ul></div></section>" +

      '<section class="section section--tint"><div class="container">' +
      sectionHead(a.achievements.eyebrow, a.achievements.title) +
      '<div class="achievement">' +
      '<div class="achievement__figure"><strong>' + esc(a.achievements.highlight) + "</strong><span>" +
      esc(a.achievements.label) + "</span></div>" +
      "<p>" + esc(a.achievements.body) + "</p>" +
      "</div>" + note(a.achievements.note) +
      "</div></section>" +

      '<section class="section"><div class="container">' +
      sectionHead(a.programsAdmissions.eyebrow, a.programsAdmissions.title, a.programsAdmissions.description) +
      '<div class="program-card-grid">' + programCards + "</div></div></section>" +

      '<section class="section section--tint"><div class="container">' +
      sectionHead(a.infrastructure.eyebrow, a.infrastructure.title) + note(a.infrastructure.note) +
      '<div class="facility-grid">' + facilities + "</div></div></section>" +

      '<section class="admission-cta"><div class="container admission-cta__inner">' +
      '<div><h2>' + esc(a.cta.title) + "</h2><p>" + esc(a.cta.body) + "</p></div>" +
      linkButton(a.cta.button, "btn btn--light") + "</div></section>"
    );
  }

  function renderField(field) {
    var id = "field-" + field.name;
    var required = field.required ? " required" : "";
    var attrs = 'id="' + esc(id) + '" name="' + esc(field.name) + '"' + required;
    var control;

    if (field.type === "select") {
      var options = '<option value="">' + esc(field.placeholder || "Select an option") + "</option>";
      options += field.options.map(function (o) {
        return '<option value="' + esc(o) + '">' + esc(o) + "</option>";
      }).join("");
      control = '<select class="field-control"' + attrs + ">" + options + "</select>";
    } else if (field.type === "textarea") {
      control = '<textarea class="field-control" rows="5" placeholder="' + esc(field.placeholder) + '"' + attrs + "></textarea>";
    } else {
      var extra = field.autocomplete ? ' autocomplete="' + esc(field.autocomplete) + '"' : "";
      var pattern = field.pattern ? ' pattern="' + esc(field.pattern) + '"' : "";
      control = '<input class="field-control" type="' + esc(field.type) + '" placeholder="' +
        esc(field.placeholder || "") + '"' + attrs + extra + pattern + " />";
    }

    return (
      '<div class="field">' +
      '<label for="' + esc(id) + '">' + esc(field.label) + (field.required ? ' <span aria-hidden="true">*</span>' : "") + "</label>" +
      control +
      '<p class="field__error" id="' + esc(id) + '-error" role="alert"></p>' +
      (field.patternMessage ? '<p class="field__hint" id="' + esc(id) + '-hint">' + esc(field.patternMessage) + "</p>" : "") +
      "</div>"
    );
  }

  function contactPage(c) {
    var k = c.contact;
    var details = k.details.items.map(function (item) {
      var value = esc(item.value);
      if (item.href) {
        value = '<a href="' + esc(item.href) + '"' +
          (item.href.indexOf("http") === 0 ? ' target="_blank" rel="noopener"' : "") +
          ">" + value + "</a>";
      }
      return (
        '<div class="detail-row"><span class="detail-row__label">' + esc(item.label) +
        '</span><span class="detail-row__value">' + value + "</span></div>"
      );
    }).join("");

    var fields = k.form.fields.map(renderField).join("");

    return (
      '<section class="page-hero page-hero--compact"><div class="container">' +
      '<p class="eyebrow">' + esc(k.hero.eyebrow) + "</p>" +
      "<h1>" + esc(k.hero.title) + "</h1>" +
      '<p class="page-hero__lead">' + esc(k.hero.lead) + "</p></div></section>" +

      '<section class="section" id="contact-details"><div class="container two-col">' +
      sectionHead(k.details.eyebrow, k.details.title) +
      '<div class="detail-list">' + details + "</div></div></section>" +

      '<section class="section section--tint" id="location"><div class="container">' +
      sectionHead(k.map.eyebrow, k.map.title) +
      note(k.map.note) +
      '<div class="map-frame">' +
      (k.map.imageSrc
        ? '<img class="map-frame__image" src="' + esc(k.map.imageSrc) + '" alt="Map of the institute location" loading="lazy" />'
        : '<iframe class="map-frame__embed" src="' + esc(k.map.embedSrc) +
          '" title="Satellite map of the institute location" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>') +
      '<a class="map-frame__overlay" href="' + esc(k.map.href) + '" target="_blank" rel="noopener" ' +
      'aria-label="' + esc(k.map.label + " (opens in a new tab)") + '">' +
      '<span class="map-frame__label">' + esc(k.map.label) + " &rarr;</span></a>" +
      "</div>" +
      "</div></section>" +

      '<section class="section" id="enquiry"><div class="container enquiry-grid">' +
      '<div class="enquiry-intro">' + sectionHead(k.form.eyebrow, k.form.title) +
      note(k.form.note) + "</div>" +
      '<form class="enquiry-form" id="enquiry-form" action="' + esc(k.form.htmlEndpoint) +
      '" method="POST" novalidate>' +
      '<input type="hidden" name="_subject" value="' + esc(k.form.subject) + '" />' +
      '<input type="hidden" name="_captcha" value="false" />' +
      '<input type="hidden" name="_template" value="table" />' + fields +
      '<div class="form-status" id="form-status" role="status" aria-live="polite"></div>' +
      '<button class="btn btn--primary" type="submit">' + esc(k.form.submit) +
      '<span class="btn__arrow" aria-hidden="true">&rarr;</span></button>' +
      "</form></div></section>"
    );
  }

  function publicationsPage(c) {
    var p = c.publications;

    function bookMeta(book) {
      return (
        '<dl class="book-meta">' +
        "<div><dt>Author</dt><dd>" + esc(book.author || "[AUTHOR]") + "</dd></div>" +
        "<div><dt>Publisher</dt><dd>" + esc(book.publisher || "[PUBLISHER]") + "</dd></div>" +
        "<div><dt>Subject</dt><dd>" + esc(book.subject || "[SUBJECT]") + "</dd></div>" +
        "</dl>"
      );
    }

    function bookPurchase(book, variant) {
      return book.purchaseUrl ? externalButton({ label: "View Book" }, book.purchaseUrl, variant) : "";
    }

    var featured = p.books.filter(function (book) { return book.id === p.featuredId; })[0] || p.books[0];
    var collection = p.books.filter(function (book) { return book.id !== featured.id; });

    var cards = collection.map(function (book) {
      return (
        '<article class="book-card">' + mediaSlot(book.image, "book-cover") +
        '<div class="book-card__body">' +
        '<p class="book-card__subject">' + esc(book.subject || "[SUBJECT]") + "</p>" +
        "<h3>" + esc(book.title || "[BOOK TITLE]") + "</h3>" +
        bookMeta(book) +
        "<p>" + esc(book.description || "[DESCRIPTION]") + "</p>" +
        bookPurchase(book, "btn btn--text") +
        "</div></article>"
      );
    }).join("");

    return (
      '<section class="page-hero page-hero--compact"><div class="container">' +
      '<p class="eyebrow">' + esc(p.hero.eyebrow) + "</p>" +
      "<h1>" + esc(p.hero.title) + "</h1>" +
      '<p class="page-hero__lead">' + esc(p.hero.lead) + "</p></div></section>" +

      '<section class="section"><div class="container">' +
      '<p class="eyebrow">' + esc(p.featuredLabel) + "</p>" +
      '<article class="featured-book">' +
      '<div class="featured-book__cover">' + mediaSlot(featured.image, "book-cover") + "</div>" +
      '<div class="featured-book__body">' +
      "<h2>" + esc(featured.title || "[BOOK TITLE]") + "</h2>" +
      bookMeta(featured) +
      "<p>" + esc(featured.description || "[DESCRIPTION]") + "</p>" +
      bookPurchase(featured, "btn btn--primary") +
      "</div></article></div></section>" +

      '<section class="section section--tint"><div class="container">' +
      sectionHead(p.collectionEyebrow, p.collectionTitle) +
      note(p.collectionNote) +
      '<div class="book-grid">' + cards + "</div></div></section>" +

      '<section class="section author-intro"><div class="container split author-intro__inner">' +
      '<div class="split__media">' + mediaSlot(p.author.image, "media-slot--portrait") + "</div>" +
      '<div class="split__copy">' +
      sectionHead(p.author.eyebrow, p.author.name) +
      '<p class="author-role">' + esc(p.author.role) + "</p>" +
      p.author.bio.map(function (paragraph) { return "<p>" + esc(paragraph) + "</p>"; }).join("") +
      "</div></div></section>" +

      '<section class="admission-cta"><div class="container admission-cta__inner">' +
      '<div><h2>' + esc(p.cta.title) + "</h2><p>" + esc(p.cta.body) + "</p></div>" +
      linkButton(p.cta.button, "btn btn--light") + "</div></section>"
    );
  }

  var PAGES = { home: homePage, about: aboutPage, publications: publicationsPage, contact: contactPage };

  function shell(page, c) {
    var render = PAGES[page] || homePage;
    var pageTitle = page === "home" ? c.meta.title : page.charAt(0).toUpperCase() + page.slice(1) + " — " + c.brand.name;
    return (
      '<a class="skip-link" href="#main">Skip to content</a>' +
      header(c, page === "home" ? "index.html" : page + ".html") +
      '<main id="main" tabindex="-1">' + render(c) + "</main>" +
      footer(c) +
      "<script>document.title=" + JSON.stringify(pageTitle) + ";</script>"
    );
  }

  window.SITE_COMPONENTS = {
    esc: esc,
    mediaSlot: mediaSlot,
    header: header,
    footer: footer,
    home: homePage,
    about: aboutPage,
    contact: contactPage,
    shell: shell,
  };
})();
