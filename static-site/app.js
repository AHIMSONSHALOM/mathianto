// Shared navigation + interactions for the static portfolio.
const NAV = [
  { href: "index.html", label: "Home" },
  { href: "about.html", label: "About" },
  { href: "skills.html", label: "Skills" },
  { href: "resume.html", label: "Resume" },
  { href: "articles.html", label: "Articles" },
  { href: "projects.html", label: "Projects" },
  { href: "certificates.html", label: "Certificates" },
  { href: "contact.html", label: "Contact" },
];

function currentPage() {
  const path = location.pathname.split("/").pop();
  return path === "" || path === undefined ? "index.html" : path;
}

function buildChrome() {
  const page = currentPage();

  // Scroll progress
  const track = document.createElement("div");
  track.className = "progress-track";
  track.innerHTML = '<div class="progress-bar" id="progress-bar"></div>';
  document.body.prepend(track);

  // Header
  const header = document.createElement("header");
  header.className = "site-nav";
  header.innerHTML = `
    <div class="container">
      <nav class="bar glass shadow-card">
        <a href="index.html" class="brand font-display"><span class="text-gradient">Antony</span></a>
        <ul class="nav-links">
          ${NAV.map((l) => `<li><a href="${l.href}" class="${l.href === page ? "active" : ""}">${l.label}</a></li>`).join("")}
        </ul>
        <a href="assets/resume/resume.pdf" download class="btn-primary nav-cta">Resume</a>
        <button class="menu-toggle" id="menu-toggle" aria-label="Toggle menu"><span></span><span></span><span></span></button>
      </nav>
      <div class="mobile-menu glass shadow-card" id="mobile-menu">
        ${NAV.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}
        <a href="assets/resume/resume.pdf" download class="btn-primary" style="justify-content:center;margin-top:.5rem;">Download Resume</a>
      </div>
    </div>`;
  document.body.insertBefore(header, document.body.children[1] || null);

  // Back to top
  const top = document.createElement("button");
  top.className = "to-top";
  top.id = "to-top";
  top.setAttribute("aria-label", "Back to top");
  top.textContent = "↑";
  top.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
  document.body.appendChild(top);

  // Interactions
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");
  toggle.addEventListener("click", () => menu.classList.toggle("open"));

  const bar = document.getElementById("progress-bar");
  const onScroll = () => {
    const h = document.documentElement;
    const total = h.scrollHeight - h.clientHeight;
    bar.style.width = (total > 0 ? (h.scrollTop / total) * 100 : 0) + "%";
    top.classList.toggle("show", h.scrollTop > 400);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

document.addEventListener("DOMContentLoaded", buildChrome);

// ---- Home role rotator ----
function startRoleRotator() {
  const roles = document.querySelectorAll(".roles span");
  if (!roles.length) return;
  let i = 0;
  roles[0].classList.add("show");
  setInterval(() => {
    roles[i].classList.remove("show");
    i = (i + 1) % roles.length;
    roles[i].classList.add("show");
  }, 2200);
}

// ---- Modal (image / pdf) ----
function openModal(title, src, type) {
  let modal = document.getElementById("global-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "global-modal";
    modal.className = "modal";
    modal.innerHTML = `
      <div class="modal-box">
        <div class="modal-head">
          <strong id="modal-title" class="font-display"></strong>
          <button class="close-x" id="modal-close">✕</button>
        </div>
        <div class="modal-body" id="modal-body"></div>
      </div>`;
    document.body.appendChild(modal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    document.getElementById("modal-close").onclick = closeModal;
  }
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").innerHTML =
    type === "image"
      ? `<img src="${src}" alt="${title}">`
      : `<iframe src="${src}" title="${title}"></iframe>`;
  modal.classList.add("open");
}
function closeModal() {
  const m = document.getElementById("global-modal");
  if (m) { m.classList.remove("open"); document.getElementById("modal-body").innerHTML = ""; }
}
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
