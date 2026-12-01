(function () {
  const nav = document.querySelector(".primary-nav");
  const toggle = document.querySelector(".nav-toggle");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll(".nav-btn").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      const li = btn.closest("li");
      const willOpen = !li.classList.contains("is-open");
      document.querySelectorAll(".primary-nav li.is-open").forEach(function (other) {
        if (other !== li) {
          other.classList.remove("is-open");
          const b = other.querySelector(".nav-btn");
          if (b) b.setAttribute("aria-expanded", "false");
        }
      });
      li.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".primary-nav li.is-open").forEach(function (li) {
        li.classList.remove("is-open");
        const b = li.querySelector(".nav-btn");
        if (b) b.setAttribute("aria-expanded", "false");
      });
      if (nav) nav.classList.remove("is-open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    }
  });

  // Contact form — prototype only; does not submit to a server
  const form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const status = form.querySelector("[data-form-status]");
      const hp = form.querySelector(".honeypot input");
      if (hp && hp.value) return;
      const required = form.querySelectorAll("[required]");
      let ok = true;
      required.forEach(function (el) {
        if (!el.value.trim()) ok = false;
        if (el.type === "email" && el.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value)) ok = false;
      });
      if (!ok) {
        status.hidden = false;
        status.className = "form-error";
        status.textContent = "Please complete all required fields with a valid email address.";
        return;
      }
      status.hidden = false;
      status.className = "form-success";
      status.innerHTML =
        "This redesign is a static preview, so the form is not connected yet. Please email <a href=\"mailto:info@psychplus.com\">info@psychplus.com</a> or use the live contact form at <a href=\"https://psychplus.com/contact-us/\">psychplus.com/contact-us</a>.";
    });
  }

  // Newsletter — same prototype note
  const news = document.querySelector("[data-newsletter-form]");
  if (news) {
    news.addEventListener("submit", function (e) {
      e.preventDefault();
      const status = news.querySelector("[data-form-status]");
      status.hidden = false;
      status.className = "form-success";
      status.innerHTML =
        "This preview cannot subscribe emails yet. Please use the form on <a href=\"https://psychplus.com/\">psychplus.com</a> to stay informed.";
    });
  }

  function norm(s) {
    return (s || "").toLowerCase();
  }

  // Location filter
  const locSearch = document.querySelector("[data-loc-search]");
  const locState = document.querySelector("[data-loc-state]");
  const locCards = document.querySelectorAll("[data-loc-card]");
  const locEmpty = document.querySelector("[data-loc-empty]");
  const locCount = document.querySelector("[data-loc-count]");
  function filterLocs() {
    if (!locCards.length) return;
    const q = norm(locSearch && locSearch.value);
    const st = locState && locState.value;
    let n = 0;
    locCards.forEach(function (card) {
      const hay = card.getAttribute("data-search") || "";
      const matchQ = !q || hay.indexOf(q) !== -1;
      const matchS = !st || card.getAttribute("data-state") === st;
      const show = matchQ && matchS;
      card.hidden = !show;
      if (show) n++;
    });
    if (locEmpty) locEmpty.hidden = n !== 0;
    if (locCount) locCount.textContent = n + " location" + (n === 1 ? "" : "s");
  }
  if (locSearch) locSearch.addEventListener("input", filterLocs);
  if (locState) locState.addEventListener("change", filterLocs);
  filterLocs();

  // Provider filter
  const provSearch = document.querySelector("[data-prov-search]");
  const provRole = document.querySelector("[data-prov-role]");
  const provItems = document.querySelectorAll("[data-prov-item]");
  const provCount = document.querySelector("[data-prov-count]");
  const provEmpty = document.querySelector("[data-prov-empty]");
  function filterProvs() {
    if (!provItems.length) return;
    const q = norm(provSearch && provSearch.value);
    const role = provRole && provRole.value;
    let n = 0;
    provItems.forEach(function (item) {
      const hay = item.getAttribute("data-search") || "";
      const r = item.getAttribute("data-role") || "";
      const show = (!q || hay.indexOf(q) !== -1) && (!role || r === role);
      item.hidden = !show;
      if (show) n++;
    });
    if (provCount) provCount.textContent = n + " provider" + (n === 1 ? "" : "s");
    if (provEmpty) provEmpty.hidden = n !== 0;
  }
  if (provSearch) provSearch.addEventListener("input", filterProvs);
  if (provRole) provRole.addEventListener("change", filterProvs);
  filterProvs();
})();
