(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme toggle
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const saved = localStorage.getItem("portfolio-theme");
  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }

  const syncThemeLabel = () => {
    if (!toggleBtn) return;
    const isDark = root.getAttribute("data-theme") !== "light";
    toggleBtn.textContent = isDark ? "Light" : "Dark";
  };
  syncThemeLabel();

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
      syncThemeLabel();
    });
  }

  // Profile image fallback to SG monogram if ./images/profile.jpg is absent locally
  const profileImg = document.getElementById("profile-photo");
  if (profileImg) {
    const markFallback = () => profileImg.parentElement?.classList.add("no-img");
    profileImg.addEventListener("error", markFallback);
    if (profileImg.complete && profileImg.naturalWidth === 0) {
      markFallback();
    }
  }

  // Copy email with clipboard fallback
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "shivanshgour1999@gmail.com";
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
          copied = true;
        }
      } catch (_) {
        copied = false;
      }

      if (!copied) {
        const input = document.createElement("textarea");
        input.value = email;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        copied = document.execCommand("copy");
        document.body.removeChild(input);
      }

      copyBtn.textContent = copied ? "Copied!" : email;
      setTimeout(() => {
        copyBtn.textContent = "Copy Email";
      }, 2000);
    });
  }

  // Community Hero architecture tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      tabBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });
      tabPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.id === `tab-${target}`);
      });
    });
  });

  // Verified Community Hero FastAPI routes
  const endpoints = [
    { method: "POST", path: "/api/auth/register", note: "Citizen / authority account creation" },
    { method: "POST", path: "/api/auth/login", note: "Role-verified login & session check" },
    { method: "POST", path: "/api/ai/analyze-complaint", note: "Gemini Flash multimodal triage" },
    { method: "POST", path: "/api/duplicates/check", note: "Scikit-Learn TF-IDF + Haversine check" },
    { method: "POST", path: "/api/complaints", note: "Submit civic issue with photo & GPS" },
    { method: "GET", path: "/api/complaints/map", note: "Public Leaflet map complaint markers" },
    { method: "PATCH", path: "/api/complaints/{id}/authority-update", note: "Authority status & worker assignment" },
    { method: "POST", path: "/api/repairs/{id}/submit", note: "Field worker after-repair photo proof" },
    { method: "POST", path: "/api/sla/scan-overdue", note: "SLA breach detection & escalation alert" },
    { method: "POST", path: "/api/rti/draft/{id}", note: "Manual RTI Act 2005 draft generator" },
    { method: "POST", path: "/api/whatsapp/webhook", note: "Meta WhatsApp Business webhook handler" },
    { method: "GET", path: "/api/stats/public", note: "Live database complaint resolution stats" }
  ];

  const endpointList = document.getElementById("endpoint-list");
  const endpointFilter = document.getElementById("endpoint-filter");

  const renderEndpoints = (query = "") => {
    if (!endpointList) return;
    const q = query.trim().toLowerCase();
    const filtered = endpoints.filter(
      (e) => e.path.toLowerCase().includes(q) || e.note.toLowerCase().includes(q) || e.method.toLowerCase().includes(q)
    );
    endpointList.innerHTML = filtered
      .map(
        (e) => `<div class="endpoint-row">
          <span class="endpoint-method">${e.method}</span><span>${e.path}</span>
          <span class="endpoint-note">${e.note}</span>
        </div>`
      )
      .join("");
  };
  renderEndpoints();

  if (endpointFilter) {
    endpointFilter.addEventListener("input", (ev) => {
      renderEndpoints(ev.target.value);
    });
  }

  // Technical stack category filter
  const skillBtns = document.querySelectorAll("[data-skill-filter]");
  const skillCards = document.querySelectorAll(".skill-card");
  skillBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-skill-filter");
      skillBtns.forEach((b) => b.classList.toggle("active", b === btn));
      skillCards.forEach((card) => {
        const show = cat === "all" || card.getAttribute("data-category") === cat;
        card.classList.toggle("hidden", !show);
      });
    });
  });
})();
