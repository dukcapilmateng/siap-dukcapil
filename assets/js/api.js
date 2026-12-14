/**
 * Pusat Komunikasi Frontend GitHub Pages ke Backend Google Apps Script
 * Menggunakan Content-Type text/plain agar terhindar dari CORS preflight (OPTIONS)
 * yang tidak didukung Google Apps Script Web App, sekaligus mengikuti 302 redirect otomatis.
 */
const ApiClient = {
  async post(action, payload = {}, token = "") {
    if (!APP_CONFIG.API_URL || APP_CONFIG.API_URL.includes("URL_WEB_APP")) {
      throw new Error("URL Web App Google Apps Script belum dikonfigurasi pada assets/js/config.js.");
    }

    try {
      const response = await fetch(APP_CONFIG.API_URL, {
        method: "POST",
        redirect: "follow",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify({
          action: action,
          token: token,
          payload: payload
        })
      });

      if (!response.ok) {
        throw new Error("Gagal terhubung ke server (HTTP " + response.status + ").");
      }

      const text = await response.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (e) {
        throw new Error("Respons server tidak valid. Pastikan deployment Web App mengizinkan akses dan mengembalikan JSON.");
      }

      if (!data.success) {
        throw new Error(data.message || "Terjadi kesalahan saat memproses permintaan.");
      }

      return data;
    } catch (err) {
      if (err.message.includes("Failed to fetch") || err.message.includes("NetworkError")) {
        throw new Error("Koneksi ke server backend gagal. Periksa jaringan internet atau status deployment Google Apps Script.");
      }
      throw err;
    }
  },

  async get(action, params = {}) {
    const url = new URL(APP_CONFIG.API_URL);
    url.searchParams.set("action", action);
    Object.keys(params).forEach((key) => {
      if (params[key] !== undefined && params[key] !== null && params[key] !== "") {
        url.searchParams.set(key, params[key]);
      }
    });

    const response = await fetch(url.toString(), {
      method: "GET",
      redirect: "follow"
    });

    if (!response.ok) {
      throw new Error("Gagal mengambil data dari server (HTTP " + response.status + ").");
    }

    const data = await response.json();
    if (!data.success) {
      throw new Error(data.message || "Permintaan GET gagal.");
    }
    return data;
  }
};
