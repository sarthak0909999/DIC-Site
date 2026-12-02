/* language: JavaScript, file: js/main.js, target: browser, dependencies: content.js, components.js
 * Mounts the active page from the shared config, then wires navigation, reveal,
 * quick-enquiry handoff and honest frontend-only form validation.
 */
(function () {
  "use strict";

  var c = window.SITE_CONTENT;
  var components = window.SITE_COMPONENTS;
  var app = document.getElementById("app");
  if (!c || !components || !app) return;

  var page = document.body.getAttribute("data-page") || "home";
  app.innerHTML = components.shell(page, c);

  /* Footer year is the only derived value; the config keeps the token visible. */
  var copyright = app.querySelector(".footer-bottom p");
  if (copyright) {
    copyright.textContent = copyright.textContent.replace("[YEAR]", String(new Date().getFullYear()));
  }

  /* ---------------- Navigation ---------------- */
  var header = app.querySelector("#site-header");
  var toggle = app.querySelector("#nav-toggle");
  var nav = app.querySelector("#site-nav");

  function setNav(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNav(false);
    });
  }

  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- Quick enquiry handoff ---------------- */
  var quickSelect = app.querySelector("#quick-course");
  var quickLink = app.querySelector("#quick-enquiry-link");
  if (quickSelect && quickLink) {
    quickSelect.addEventListener("change", function () {
      var base = "contact.html#enquiry";
      quickLink.href = quickSelect.value ? base + "?course=" + encodeURIComponent(quickSelect.value) : base;
    });
  }

  /* Content stays visible at all times. Only the dedicated author intro animates on entry. */
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var authorIntro = app.querySelector(".author-intro");
  if (authorIntro && !reducedMotion && "IntersectionObserver" in window) {
    var authorObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-entered");
        authorObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    authorObserver.observe(authorIntro);
  }

  /* ---------------- Enquiry form: validate, send, honest fallback ---------------- */
  var form = app.querySelector("#enquiry-form");
  if (!form) return;

  var status = app.querySelector("#form-status");
  var controls = Array.prototype.slice.call(form.querySelectorAll("input:not([type=hidden]), select, textarea"));

  function messageFor(control) {
    var name = control.getAttribute("name");
    if (!control.value.trim()) return "This field is required.";
    if (control.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(control.value.trim())) {
      return "Enter a valid email address.";
    }
    if (control.type === "tel") {
      var pattern = control.getAttribute("pattern");
      if (pattern && !new RegExp(pattern).test(control.value.trim())) {
        return app.querySelector("#field-" + name + "-hint")
          ? app.querySelector("#field-" + name + "-hint").textContent
          : "Enter a valid phone number.";
      }
    }
    return "";
  }

  function showError(control, message) {
    var error = app.querySelector("#field-" + control.getAttribute("name") + "-error");
    if (error) error.textContent = message;
    if (message) control.setAttribute("aria-invalid", "true");
    else control.removeAttribute("aria-invalid");
  }

  controls.forEach(function (control) {
    control.addEventListener("input", function () {
      if (control.getAttribute("aria-invalid") === "true") showError(control, messageFor(control));
    });
    control.addEventListener("change", function () {
      if (control.getAttribute("aria-invalid") === "true") showError(control, messageFor(control));
    });
  });

  /* Preselect the course carried over from the homepage quick-enquiry strip. */
  var preset = new URLSearchParams(window.location.search).get("course");
  var courseField = form.elements.course;
  if (preset && courseField && Array.prototype.some.call(courseField.options, function (o) { return o.value === preset; })) {
    courseField.value = preset;
  }

  function setStatus(message, cls, linkHref, linkText) {
    status.textContent = message;
    status.className = "form-status" + (cls ? " " + cls : "");
    if (linkHref) {
      status.appendChild(document.createTextNode(" "));
      var link = document.createElement("a");
      link.href = linkHref;
      link.textContent = linkText;
      if (linkHref.indexOf("http") === 0) {
        link.target = "_blank";
        link.rel = "noopener";
      }
      status.appendChild(link);
    }
  }

  function mailtoFallback() {
    var lines = controls.map(function (control) {
      var label = form.querySelector('label[for="' + control.id + '"]');
      var name = label ? label.textContent.replace("*", "").trim() : control.name;
      return name + ": " + control.value.trim();
    });
    var subject = c.contact.form.subject + " — " + (form.elements.studentName.value.trim() || "New enquiry");
    return "mailto:" + c.contact.form.recipient +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\n"));
  }

  var submitButton = form.querySelector('button[type="submit"]');
  var buttonHTML = submitButton ? submitButton.innerHTML : "";

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var firstInvalid = null;

    controls.forEach(function (control) {
      var message = messageFor(control);
      showError(control, message);
      if (message && !firstInvalid) firstInvalid = control;
    });

    if (firstInvalid) {
      setStatus("Please check the highlighted fields.", "is-error");
      firstInvalid.focus();
      return;
    }

    var messages = c.contact.form.messages;
    var payload = {};
    controls.forEach(function (control) {
      payload[control.getAttribute("name")] = control.value.trim();
    });
    payload._subject = c.contact.form.subject + " — " + (payload.studentName || "New enquiry");
    payload._captcha = "false";
    payload._template = "table";

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = messages.sending;
    }
    setStatus("", "");

    // FormSubmit regularly takes 20–90s to answer. Tell the visitor it is still
    // working, and never leave the button disabled if the request never returns.
    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var slowNote = setTimeout(function () {
      setStatus(messages.sendingSlow || "Still sending — please wait…", "");
    }, 12000);
    var deadline = setTimeout(function () {
      if (controller) controller.abort();
    }, 90000);

    function clearTimers() {
      clearTimeout(slowNote);
      clearTimeout(deadline);
    }

    // FormSubmit's AJAX route answers {"success":"true"} only after the recipient
    // activates the address. Anything else is a failed delivery, never a sent enquiry.
    fetch(c.contact.form.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller ? controller.signal : undefined,
    })
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then(function (result) {
        if (!result || result.success !== "true") {
          var detail = result && result.message ? ": " + result.message : "";
          throw new Error("Delivery rejected" + detail);
        }
        setStatus(messages.success, "is-ok");
        form.reset();
      })
      .catch(function (error) {
        if (window.console && console.warn) console.warn("Enquiry delivery failed:", error);
        setStatus(messages.failure, "is-error", mailtoFallback(), messages.emailLink);
      })
      .finally(function () {
        clearTimers();
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = buttonHTML;
        }
      });
  });
})();
