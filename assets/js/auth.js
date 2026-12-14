/**
 * Manajemen Sesi Pengguna & Proteksi Hak Akses Sisi Klien
 */
const Auth = {
  saveSession(sessionData) {
    localStorage.setItem(APP_CONFIG.SESSION_KEY, JSON.stringify(sessionData));
  },

  getSession() {
    try {
      const raw = localStorage.getItem(APP_CONFIG.SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  },

  getToken() {
    const s = this.getSession();
    return s && s.token ? s.token : "";
  },

  getUser() {
    const s = this.getSession();
    return s && s.user ? s.user : null;
  },

  logout(redirectTo = "login.html") {
    localStorage.removeItem(APP_CONFIG.SESSION_KEY);
    window.location.href = redirectTo;
  },

  redirectByRole(roleId) {
    switch (roleId) {
      case "PERAN_ADMIN":
        window.location.href = "dashboard-admin.html";
        break;
      case "PERAN_PETUGAS":
        window.location.href = "dashboard-petugas.html";
        break;
      case "PERAN_KADIS":
        window.location.href = "dashboard-kepala-dinas.html";
        break;
      case "PERAN_MASYARAKAT":
      default:
        window.location.href = "dashboard-masyarakat.html";
        break;
    }
  },

  requireAuth(allowedRoles = []) {
    const user = this.getUser();
    const token = this.getToken();
    if (!user || !token) {
      window.location.href = "login.html";
      return null;
    }
    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role_id)) {
      alert("Anda tidak memiliki hak akses ke halaman ini.");
      this.redirectByRole(user.role_id);
      return null;
    }
    return user;
  }
};
