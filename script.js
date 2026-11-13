/* =========================================================
   Welsolved — landing page behaviour
   ========================================================= */
(() => {
  "use strict";

  /* ---------------------------------------------------------
     SETTINGS — the only things you should ever need to change
     --------------------------------------------------------- */
  const CONFIG = {
    // Form submissions are emailed here (via formsubmit.co)…
    formEmail: "tharun@welsolved.com",
    // …and a copy goes here. Separate several addresses with commas.
    formCc: "welsolved@gmail.com",
    // WhatsApp number: country code + number, digits only.
    whatsapp: "919488329318",
    // Where an unfinished form is remembered in the visitor's browser.
    draftKey: "welsolved-brief-draft",
    // Example ideas typed into the big box at the top of the page.
    ideas: [
      "a booking app for my clinic",
      "a SaaS tool for small gyms",
      "a dashboard for my sales team",
      "an app my customers can order from",
    ],
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollMode = reducedMotion ? "auto" : "smooth";

  /* ---------- Navigation ---------- */
  const nav = $("#nav");
  const navToggle = $("#nav-toggle");

  const onScroll = () => nav.classList.toggle("is-stuck", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  navToggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  $$("#nav-links a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  document.addEventListener("click", (e) => { if (!nav.contains(e.target)) setMenu(false); });

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Footer year ---------- */
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- "How it works" tabs: click to pick, or let them play ---------- */
  const flow = $("[data-flow]");
  if (flow) {
    const tabs = $$(".flow-tab", flow);
    const panels = $$(".flow-panel", flow);
    const hold = { hover: false, focus: false, offscreen: false };
    let active = 0;

    const select = (index, focus = false) => {
      active = (index + tabs.length) % tabs.length;
      tabs.forEach((tab, n) => {
        const on = n === active;
        tab.classList.toggle("is-active", on);
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
      });
      panels.forEach((panel, n) => { panel.hidden = n !== active; });
      if (focus) tabs[active].focus();
    };
    const syncHold = () => flow.classList.toggle("is-paused", hold.hover || hold.focus || hold.offscreen);

    tabs.forEach((tab, n) => {
      tab.addEventListener("click", () => select(n));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); select(active + 1, true); }
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); select(active - 1, true); }
      });
    });
    // When a tab's progress line fills up, move to the next one.
    flow.addEventListener("animationend", (e) => { if (e.animationName === "fill") select(active + 1); });
    flow.addEventListener("mouseenter", () => { hold.hover = true; syncHold(); });
    flow.addEventListener("mouseleave", () => { hold.hover = false; syncHold(); });
    flow.addEventListener("focusin", () => { hold.focus = true; syncHold(); });
    flow.addEventListener("focusout", () => { hold.focus = false; syncHold(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => { hold.offscreen = !entry.isIntersecting; syncHold(); }, { threshold: 0.25 }).observe(flow);
    }
    if (reducedMotion) flow.classList.add("is-static");
  }

  /* ---------- "Why us" list: one item open at a time ---------- */
  $$("[data-accordion]").forEach((accordion) => {
    const items = $$(".acc-item", accordion);
    items.forEach((item) => {
      $(".acc-head", item).addEventListener("click", () => {
        const willOpen = !item.classList.contains("is-open");
        items.forEach((other) => {
          const open = other === item && willOpen;
          other.classList.toggle("is-open", open);
          $(".acc-head", other).setAttribute("aria-expanded", String(open));
        });
      });
    });
  });

  /* =========================================================
     REQUIREMENTS FORM (3 steps)
     ========================================================= */
  const form = $("#brief");
  if (!form) return;

  const startSection = $("#start");
  const wizard = $("#wizard");
  const steps = $$(".wz-step", form);
  const stepTabs = $$(".wz-steps li", form);
  const bar = $(".wz-bar", form);
  const fill = $("#wz-fill");
  const live = $("#wz-live");
  const btnBack = $("#wz-back");
  const btnNext = $("#wz-next");
  const btnSend = $("#wz-send");
  const sendLabel = $(".send-label", btnSend);
  const failBox = $("#wz-fail");
  const success = $("#wz-success");
  const desc = $("#f-desc");
  const descCount = $("#desc-count");
  const needBoxes = $$('input[name="needs"]', form);
  const radios = $$('.pill input[type="radio"]', form);
  let current = 0;

  /* ----- Reading the form ----- */
  const collect = () => {
    const fd = new FormData(form);
    const text = (name) => String(fd.get(name) || "").trim();
    return {
      needs: fd.getAll("needs").map(String),
      stage: text("stage"),
      description: text("description"),
      budget: text("budget"),
      timeline: text("timeline"),
      name: text("name"),
      email: text("email"),
      phone: text("phone"),
      company: text("company"),
      updates: fd.get("updates") === "on",
      honey: text("_honey"),
    };
  };

  /* ----- Remember an unfinished form on this device ----- */
  const saveDraft = () => {
    try {
      const { honey, ...draft } = collect();
      localStorage.setItem(CONFIG.draftKey, JSON.stringify(draft));
    } catch (_) { /* storage unavailable — the form still works */ }
  };
  const clearDraft = () => { try { localStorage.removeItem(CONFIG.draftKey); } catch (_) {} };
  const syncRadioState = () => radios.forEach((r) => { r.dataset.on = r.checked ? "1" : "0"; });
  const updateCount = () => { descCount.textContent = `${desc.value.length} / ${desc.maxLength}`; };

  const loadDraft = () => {
    let draft;
    try { draft = JSON.parse(localStorage.getItem(CONFIG.draftKey) || "null"); } catch (_) { draft = null; }
    if (!draft || typeof draft !== "object") return;
    needBoxes.forEach((box) => { box.checked = Array.isArray(draft.needs) && draft.needs.includes(box.value); });
    ["stage", "budget", "timeline"].forEach((name) => {
      $$(`input[name="${name}"]`, form).forEach((radio) => { radio.checked = radio.value === draft[name]; });
    });
    ["description", "name", "email", "phone", "company"].forEach((name) => {
      if (typeof draft[name] === "string") form.elements[name].value = draft[name];
    });
    form.elements.updates.checked = draft.updates === true;
  };

  /* ----- Errors ----- */
  const setError = (id, message, field) => {
    const el = document.getElementById(id);
    el.textContent = message || "";
    el.hidden = !message;
    if (field) {
      if (message) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
    }
  };

  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Each validator returns the first field that needs attention, or null.
  const validators = [
    () => {
      const { description } = collect();
      let message = "";
      if (!description) message = "Tell us a little about what you want to build.";
      else if (description.length < 20) message = "A bit more detail, please. A sentence or two is enough.";
      setError("err-desc", message, desc);
      return message ? desc : null;
    },
    () => null, // step 2 is entirely optional
    () => {
      const d = collect();
      const f = form.elements;
      let first = null;

      const nameMsg = d.name.length < 2 ? "Please tell us your name." : "";
      setError("err-name", nameMsg, f.name);
      if (nameMsg) first = first || f.name;

      const emailMsg = !d.email ? "We need your email to reply."
        : !EMAIL.test(d.email) ? "That email doesn't look right. Please check it." : "";
      setError("err-email", emailMsg, f.email);
      if (emailMsg) first = first || f.email;

      const digits = d.phone.replace(/\D/g, "");
      const phoneMsg = d.phone && (digits.length < 7 || digits.length > 15 || /[^\d\s()+.-]/.test(d.phone))
        ? "Please check this number, or leave it empty." : "";
      setError("err-phone", phoneMsg, f.phone);
      if (phoneMsg) first = first || f.phone;

      return first;
    },
  ];

  const validate = (index) => {
    const bad = validators[index]();
    if (bad) bad.focus();
    return !bad;
  };

  /* ----- Moving between steps ----- */
  const show = (index, { focus = false } = {}) => {
    current = index;
    steps.forEach((step, n) => { step.hidden = n !== index; });
    stepTabs.forEach((tab, n) => {
      tab.classList.toggle("is-active", n === index);
      tab.classList.toggle("is-done", n < index);
    });
    fill.style.width = `${((index + 1) / steps.length) * 100}%`;
    bar.setAttribute("aria-valuenow", String(index + 1));
    btnBack.hidden = index === 0;
    btnNext.hidden = index === steps.length - 1;
    btnSend.hidden = index !== steps.length - 1;
    live.textContent = `Step ${index + 1} of ${steps.length}: ${steps[index].dataset.title}`;

    if (focus) {
      // Keep the top of the card in view on small screens before moving focus.
      const top = wizard.getBoundingClientRect().top;
      if (top < 72 || top > window.innerHeight * 0.6) {
        wizard.scrollIntoView({ behavior: scrollMode, block: "start" });
      }
      $("h3", steps[index]).focus({ preventScroll: true });
    }
  };

  const next = () => { if (validate(current)) show(current + 1, { focus: true }); };
  btnNext.addEventListener("click", next);
  btnBack.addEventListener("click", () => show(current - 1, { focus: true }));

  const backToForm = () => {
    if (success.hidden) return;
    success.hidden = true;
    form.hidden = false;
    failBox.hidden = true;
  };

  /* ----- Messages for the WhatsApp / email fallbacks ----- */
  const summary = (d) => [
    "Hi Welsolved! Here are my project requirements.",
    "",
    `Name: ${d.name}`,
    d.company ? `Company: ${d.company}` : null,
    `Email: ${d.email}`,
    d.phone ? `Phone: ${d.phone}` : null,
    "",
    d.needs.length ? `Type of project: ${d.needs.join(", ")}` : null,
    d.stage ? `Stage: ${d.stage}` : null,
    d.budget ? `Budget: ${d.budget}` : null,
    d.timeline ? `Timeline: ${d.timeline}` : null,
    "",
    "About the project:",
    d.description,
  ].filter((line) => line !== null).join("\n");

  const whatsappLink = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
  const mailLink = (d) => {
    const subject = `Project brief from ${d.name}`;
    return `mailto:${CONFIG.formEmail}?cc=${encodeURIComponent(CONFIG.formCc)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary(d))}`;
  };

  /* ----- Sending ----- */
  const send = async (d) => {
    const payload = {
      _subject: `New project brief from ${d.name}`,
      _template: "table",
      _captcha: "false",
      _cc: CONFIG.formCc,
      Name: d.name,
      email: d.email,
      Phone: d.phone || "Not given",
      Company: d.company || "Not given",
      "Project description": d.description,
      "Type of project": d.needs.join(", ") || "Not given",
      "Project stage": d.stage || "Not given",
      Budget: d.budget || "Not given",
      Timeline: d.timeline || "Not given",
      "Wants product updates": d.updates ? "Yes" : "No",
    };

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONFIG.formEmail}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result || String(result.success) !== "true") {
        throw new Error((result && result.message) || `Form service replied with ${response.status}`);
      }
    } finally {
      clearTimeout(timer);
    }
  };

  const setLoading = (loading) => {
    btnSend.disabled = loading;
    btnBack.disabled = loading;
    btnSend.classList.toggle("is-loading", loading);
    sendLabel.textContent = loading ? "Sending…" : "Send my requirements";
  };

  const celebrate = () => {
    if (reducedMotion) return;
    const colours = ["#0A2CF7", "#1208D6", "#3304CF", "#8A1EFB", "#0A0A3C"];
    for (let i = 0; i < 28; i += 1) {
      const piece = document.createElement("i");
      piece.className = "confetti";
      piece.style.background = colours[i % colours.length];
      piece.style.setProperty("--x", `${(Math.random() * 2 - 1) * 230}px`);
      piece.style.setProperty("--y", `${-70 + Math.random() * 300}px`);
      piece.style.setProperty("--r", `${Math.random() * 900 - 450}deg`);
      piece.style.animationDelay = `${Math.random() * 0.15}s`;
      success.appendChild(piece);
      setTimeout(() => piece.remove(), 2000);
    }
  };

  const showSuccess = (d) => {
    $("#ok-name").textContent = d.name.split(/\s+/)[0] || "friend";
    $("#ok-email").textContent = d.email;
    form.hidden = true;
    success.hidden = false;
    wizard.scrollIntoView({ behavior: scrollMode, block: "center" });
    success.focus({ preventScroll: true });
    celebrate();
    clearDraft();
    form.reset();
    syncRadioState();
    updateCount();
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (current < steps.length - 1) { next(); return; }
    if (btnSend.disabled || !validate(current)) return;

    const data = collect();
    failBox.hidden = true;

    // Spam bots fill the hidden field; real people can't. Pretend it worked.
    if (data.honey) { showSuccess(data); return; }

    setLoading(true);
    try {
      await send(data);
      showSuccess(data);
    } catch (error) {
      console.error("Welsolved form: could not send.", error);
      $("#fail-wa").href = whatsappLink(summary(data));
      $("#fail-mail").href = mailLink(data);
      failBox.hidden = false;
      failBox.scrollIntoView({ behavior: scrollMode, block: "nearest" });
    } finally {
      setLoading(false);
    }
  });

  $("#wz-again").addEventListener("click", () => { backToForm(); show(0, { focus: true }); });

  /* ----- Small comforts ----- */
  // Clear an error as soon as the visitor starts fixing it.
  form.addEventListener("input", (event) => {
    const target = event.target;
    if (target === desc) { updateCount(); if (desc.value.trim().length >= 20) setError("err-desc", "", desc); }
    if (target.name === "name" && target.value.trim().length >= 2) setError("err-name", "", target);
    if (target.name === "email" && EMAIL.test(target.value.trim())) setError("err-email", "", target);
    if (target.name === "phone") setError("err-phone", "", target);
    saveDraft();
  });
  form.addEventListener("change", saveDraft);

  // Single-choice pills can be un-picked by clicking them again.
  radios.forEach((radio) => {
    radio.addEventListener("click", () => {
      if (radio.dataset.on === "1") {
        radio.checked = false;
        radio.dataset.on = "0";
        saveDraft();
      } else {
        $$(`input[name="${radio.name}"]`, form).forEach((other) => { other.dataset.on = "0"; });
        radio.dataset.on = "1";
      }
    });
  });

  /* ----- Carrying an idea from elsewhere on the page into the form ----- */
  const prefill = ({ text = "", need = "", early = false } = {}) => {
    backToForm();
    if (text) {
      desc.value = text.slice(0, desc.maxLength);
      updateCount();
      setError("err-desc", "", desc);
    }
    if (need) {
      const box = needBoxes.find((el) => el.value === need);
      if (box) box.checked = true;
    }
    if (early) form.elements.updates.checked = true;
    saveDraft();
    show(0);
  };

  // Arrow buttons on the service cards and the "early access" button are plain
  // links to the form; they just tick the matching option on the way.
  $$("a[data-need]").forEach((link) => link.addEventListener("click", () => prefill({ need: link.dataset.need })));
  $$("a[data-early]").forEach((link) => link.addEventListener("click", () => prefill({ early: true })));

  // The big "I want to build…" boxes hand their text to step 1 of the form.
  const goToForm = () => {
    startSection.scrollIntoView({ behavior: scrollMode, block: "start" });
    desc.focus({ preventScroll: true });
    desc.setSelectionRange(desc.value.length, desc.value.length);
  };

  const askBoxes = $$("[data-ask]");
  askBoxes.forEach((box) => {
    const input = $("textarea", box);
    const sync = () => {
      box.classList.toggle("has-text", input.value.trim().length > 0);
      input.style.height = "auto";
      input.style.height = `${Math.min(input.scrollHeight, 220)}px`;
    };
    input.addEventListener("input", sync);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); box.requestSubmit(); }
    });
    box.addEventListener("submit", (e) => {
      e.preventDefault();
      prefill({ text: input.value.trim() });
      input.value = "";
      sync();
      goToForm();
    });
  });

  const heroInput = $("#ask-hero");
  $$(".ask-chips button").forEach((chip) => {
    chip.addEventListener("click", () => {
      prefill({ text: heroInput.value.trim(), need: chip.dataset.need });
      heroInput.value = "";
      heroInput.dispatchEvent(new Event("input"));
      goToForm();
    });
  });

  // Type example ideas into the empty boxes.
  const inputs = askBoxes.map((box) => $("textarea", box));
  const setHint = (text) => inputs.forEach((el) => { el.placeholder = text; });
  const lead = "I want to build ";
  if (reducedMotion || !CONFIG.ideas.length) {
    setHint(`${lead}${CONFIG.ideas[0] || ""}…`);
  } else {
    let idea = 0;
    let shown = 0;
    let erasing = false;
    const tick = () => {
      const full = CONFIG.ideas[idea];
      shown += erasing ? -1 : 1;
      setHint(`${lead}${full.slice(0, shown)}${shown === full.length ? "…" : ""}`);
      let wait = erasing ? 24 : 52;
      if (!erasing && shown === full.length) { erasing = true; wait = 1900; }
      else if (erasing && shown === 0) { erasing = false; idea = (idea + 1) % CONFIG.ideas.length; wait = 350; }
      setTimeout(tick, wait);
    };
    setHint(lead);
    setTimeout(tick, 900);
  }

  /* ---------- Hide the WhatsApp bubble while the form is on screen ---------- */
  const fab = $(".fab");
  if (fab && "IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      fab.classList.toggle("is-hidden", entry.isIntersecting);
    }, { threshold: 0.15 }).observe(startSection);
  }

  /* ----- Start ----- */
  loadDraft();
  syncRadioState();
  updateCount();
  show(0);
})();
