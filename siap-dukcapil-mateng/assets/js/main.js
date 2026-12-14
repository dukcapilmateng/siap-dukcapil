/**
 * Utilitas UI Bersama, Navigasi Dinamis, Loader, & Formatter
 */
const UI = {
  showLoader(text = "Memproses data...") {
    let el = document.getElementById("globalLoader");
    if (!el) {
      el = document.createElement("div");
      el.id = "globalLoader";
      el.className = "loader-overlay";
      el.innerHTML = `<div class="loader-box" id="loaderText">${text}</div>`;
      document.body.appendChild(el);
    } else {
      document.getElementById("loaderText").textContent = text;
    }
    el.style.display = "flex";
  },

  hideLoader() {
    const el = document.getElementById("globalLoader");
    if (el) el.style.display = "none";
  },

  showAlert(elementId, message, type = "error") {
    const box = document.getElementById(elementId);
    if (!box) return;
    box.className = "alert " + (type === "success" ? "alert-success" : "alert-error");
    box.textContent = message;
    box.style.display = "block";
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  },

  hideAlert(elementId) {
    const box = document.getElementById(elementId);
    if (box) box.style.display = "none";
  },

  renderNavbar() {
    const navContainer = document.getElementById("navbarContainer");
    if (!navContainer) return;

    const user = Auth.getUser();
    let roleLinks = "";

    if (!user) {
      roleLinks = `
        <a href="index.html">Beranda</a>
        <a href="layanan.html">Layanan & Syarat</a>
        <a href="status.html">Cek Status</a>
        <a href="register.html">Daftar Akun</a>
        <a href="login.html" class="active">Masuk</a>
      `;
    } else {
      let dashLink = `<a href="dashboard-masyarakat.html">Dashboard Saya</a>`;
      if (user.role_id === "ROLE_STAFF") dashLink = `<a href="dashboard-petugas.html">Dashboard Petugas</a>`;
      if (user.role_id === "ROLE_ADMIN") dashLink = `<a href="dashboard-admin.html">Dashboard Admin</a>`;
      if (user.role_id === "ROLE_KADIS") dashLink = `<a href="dashboard-kepala-dinas.html">Dashboard Kadis</a>`;

      const extraUserLinks = user.role_id === "ROLE_USER"
        ? `<a href="pengajuan.html">Ajukan Layanan</a>`
        : `<a href="status.html">Cek Status</a>`;

      roleLinks = `
        <a href="index.html">Beranda</a>
        <a href="layanan.html">Layanan</a>
        ${dashLink}
        ${extraUserLinks}
        <button type="button" id="btnLogoutNav">Keluar (${user.nama.split(" ")[0]})</button>
      `;
    }

    navContainer.innerHTML = `
      <nav class="navbar">
        <div class="nav-inner">
          <a href="index.html" class="brand">
            <span class="brand-badge">MATENG</span>
            <div>
              <div class="brand-title">${APP_CONFIG.APP_NAME}</div>
              <div class="brand-sub">${APP_CONFIG.INSTANSI}</div>
            </div>
          </a>
          <button type="button" class="nav-toggle" id="btnNavToggle">☰ Menu</button>
          <div class="nav-links" id="navLinks">${roleLinks}</div>
        </div>
      </nav>
    `;

    const toggle = document.getElementById("btnNavToggle");
    const links = document.getElementById("navLinks");
    if (toggle && links) {
      toggle.addEventListener("click", () => links.classList.toggle("open"));
    }

    const logoutBtn = document.getElementById("btnLogoutNav");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => Auth.logout("login.html"));
    }
  },

  renderFooter() {
    const footerContainer = document.getElementById("footerContainer");
    if (!footerContainer) return;
    footerContainer.innerHTML = `
      <footer class="footer">
        <div class="footer-inner">
          <div>
            <strong>${APP_CONFIG.APP_NAME}</strong> — ${APP_CONFIG.APP_FULL_NAME}<br>
            <span>${APP_CONFIG.INSTANSI}</span>
          </div>
          <div>
            <span>Slogan: <strong>${APP_CONFIG.SLOGAN}</strong></span><br>
            <span>© 2026 Pemerintah Kabupaten Mamuju Tengah</span>
          </div>
        </div>
      </footer>
    `;
  },

  statusBadge(status) {
    const s = String(status || "");
    if (s.includes("selesai") || s.includes("siap")) return `<span class="badge badge-success">${s}</span>`;
    if (s.includes("diperbaiki") || s.includes("ditolak")) return `<span class="badge badge-danger">${s}</span>`;
    if (s.includes("diverifikasi") || s.includes("diproses") || s.includes("dipanggil")) {
      return `<span class="badge badge-warning">${s}</span>`;
    }
    return `<span class="badge badge-info">${s}</span>`;
  }
};

document.addEventListener("DOMContentLoaded", () => {
  UI.renderNavbar();
  UI.renderFooter();
});
