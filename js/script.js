if (document.body.classList.contains("need-login")) {
  if (!sessionStorage.getItem("isLoggedIn")) {
    alert("Silakan login terlebih dahulu!");
    window.location.href = "login.html";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const loginBtn = document.getElementById("login-btn");
  const signupBtn = document.getElementById("signup-btn");
  const logoutBtn = document.getElementById("logout-btn");
  const welcomeUser = document.getElementById("welcome-user");

  function updateAuthUI() {
    if (user && sessionStorage.getItem("isLoggedIn")) {
      if (loginBtn) loginBtn.style.display = "none";
      if (signupBtn) signupBtn.style.display = "none";
      if (logoutBtn) logoutBtn.style.display = "inline-block";
      if (welcomeUser) {
        welcomeUser.style.display = "inline-block";
        welcomeUser.textContent = "Hi, " + user.name;
        welcomeUser.style.color = "white";
        welcomeUser.style.fontWeight = "bold";
      }
    } else {
      if (loginBtn) loginBtn.style.display = "inline-block";
      if (signupBtn) signupBtn.style.display = "inline-block";
      if (logoutBtn) logoutBtn.style.display = "none";
      if (welcomeUser) welcomeUser.style.display = "none";
    }
  }

  updateAuthUI();

  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      sessionStorage.removeItem("isLoggedIn");
      alert("Anda berhasil logout!");
      window.location.href = "index.html";
    });
  }

  const signupForm = document.getElementById("signup-form");
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirm-password").value;

      if (!/^[a-zA-Z\s]{3,32}$/.test(name)) {
        return alert("Nama lengkap harus 3-32 karakter dan hanya huruf!");
      }
      if (!/^08[0-9]{8,13}$/.test(phone)) {
        return alert("Nomor HP harus diawali 08 dan panjang 10-16 digit!");
      }
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        return alert("Format email tidak valid!");
      }
      if (password.length < 8) {
        return alert("Password minimal 8 karakter!");
      }
      if (password !== confirmPassword) {
        return alert("Konfirmasi password tidak sesuai!");
      }

      const userData = { name, phone, email, password };
      localStorage.setItem("user", JSON.stringify(userData));
      alert("Signup berhasil! Selamat datang, " + name);
      window.location.href = "login.html";
    });
  }

  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
      const savedUser = JSON.parse(localStorage.getItem("user"));

      if (
        savedUser &&
        (savedUser.email === email || savedUser.phone === email) &&
        savedUser.password === password
      ) {
        alert("Login berhasil! Selamat datang, " + savedUser.name);
        sessionStorage.setItem("isLoggedIn", "true");
        window.location.href = "index.html";
      } else {
        alert("Email/No HP atau password salah!");
      }
    });
  }

  const fotoMobil = document.getElementById("fotoMobil");
  if (fotoMobil) {
    fotoMobil.addEventListener("change", function () {
      const preview = document.getElementById("previewFoto");
      preview.innerHTML = "";

      Array.from(this.files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = function (e) {
          const img = document.createElement("img");
          img.src = e.target.result;
          img.style.width = "120px";
          img.style.height = "90px";
          img.style.objectFit = "cover";
          img.style.borderRadius = "8px";
          img.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";
          preview.appendChild(img);
        };
        reader.readAsDataURL(file);
      });
    });
  }

  const checkoutDetail = document.getElementById("checkoutDetail");
  const checkoutPremi = document.getElementById("checkoutPremi");

  if (checkoutDetail && checkoutPremi) {
    const type = localStorage.getItem("produkType");
    const premi = localStorage.getItem("premiTotal");
    const detail = JSON.parse(localStorage.getItem("detailProduk") || "{}");

    let detailHtml = "";

    if (type === "mobil") {
      detailHtml = `
        <p><strong>Tahun Mobil:</strong> ${detail.tahun}</p>
        <p><strong>Umur Mobil:</strong> ${detail.umur} tahun</p>
        <p><strong>Harga Mobil:</strong> Rp${Number(detail.harga).toLocaleString("id-ID")}</p>
      `;
    } else if (type === "jiwa") {
      detailHtml = `
        <p><strong>Usia:</strong> ${detail.usia} tahun</p>
        <p><strong>Uang Pertanggungan:</strong> Rp${Number(detail.uangPertanggungan).toLocaleString("id-ID")}</p>
      `;
    } else if (type === "kesehatan") {
      detailHtml = `
        <p><strong>Usia:</strong> ${detail.usia} tahun</p>
        <p><strong>Kelas Rawat:</strong> ${detail.kelas}</p>
      `;
    } else {
      detailHtml = `<p>Tidak ada data produk.</p>`;
    }

    checkoutDetail.innerHTML = detailHtml;
    checkoutPremi.innerText = premi ? Number(premi).toLocaleString("id-ID") : "0";
  }
});

function hitungPremiMobil() {
  const tahun = parseInt(document.getElementById("tahun").value);
  const harga = parseFloat(document.getElementById("harga").value);
  const tahunSekarang = new Date().getFullYear();
  const umur = tahunSekarang - tahun;

  let premi = 0;

  if (umur <= 3) {
    premi = 0.025 * harga;
  } else if (umur > 3 && umur <= 5) {
    premi = harga < 200000000 ? 0.04 * harga : 0.03 * harga;
  } else if (umur > 5) {
    premi = 0.05 * harga;
  }

  localStorage.setItem("produkType", "mobil");
  localStorage.setItem("premiTotal", premi);
  localStorage.setItem("detailProduk", JSON.stringify({ tahun, umur, harga }));

  document.getElementById("hasilPremi").style.display = "block";
  document.getElementById("premiText").innerText =
    `Umur mobil: ${umur} tahun\nHarga mobil: Rp${harga.toLocaleString("id-ID")}\nPremi Asuransi: Rp${premi.toLocaleString("id-ID")} per tahun`;
}

function hitungPremiKesehatan() {
  const nama = document.getElementById("nama").value.trim();
  const tglLahir = document.getElementById("tglLahir").value;
  const pekerjaan = document.getElementById("pekerjaan").value.trim();
  const k1 = parseInt(document.getElementById("merokok").value);
  const k2 = parseInt(document.getElementById("hipertensi").value);
  const k3 = parseInt(document.getElementById("diabetes").value);

  if (!nama || !tglLahir || !pekerjaan || isNaN(k1) || isNaN(k2) || isNaN(k3)) {
    alert("Lengkapi semua data terlebih dahulu!");
    return;
  }

  const today = new Date();
  const birthDate = new Date(tglLahir);
  let usia = today.getFullYear() - birthDate.getFullYear();
  const mDiff = today.getMonth() - birthDate.getMonth();
  if (mDiff < 0 || (mDiff === 0 && today.getDate() < birthDate.getDate())) {
    usia--;
  }

  const P = 2000000;
  let m = 0;
  if (usia <= 20) m = 0.1;
  else if (usia <= 35) m = 0.2;
  else if (usia <= 50) m = 0.25;
  else m = 0.4;

  const premi = P + (m * P) + (k1 * 0.5 * P) + (k2 * 0.4 * P) + (k3 * 0.5 * P);

  localStorage.setItem("produkType", "kesehatan");
  localStorage.setItem("premiTotal", premi);
  localStorage.setItem("detailProduk", JSON.stringify({ nama, tglLahir, pekerjaan, usia, k1, k2, k3 }));

  document.getElementById("hasilPremi").style.display = "block";
  document.getElementById("premiText").innerText =
    `Nama: ${nama}\nUsia: ${usia} tahun\nPremi Asuransi Kesehatan: Rp${premi.toLocaleString("id-ID")} per tahun`;
}

function hitungPremiJiwa() {
  const nama = document.getElementById("nama").value.trim();
  const tglLahir = document.getElementById("tglLahir").value;
  const pertanggungan = parseInt(document.getElementById("pertanggungan").value);

  if (!nama || !tglLahir || isNaN(pertanggungan)) {
    alert("Lengkapi semua data terlebih dahulu!");
    return;
  }

  const today = new Date();
  const birthDate = new Date(tglLahir);
  let usia = today.getFullYear() - birthDate.getFullYear();
  const mDiff = today.getMonth() - birthDate.getMonth();
  if (mDiff < 0 || (mDiff === 0 && today.getDate() < birthDate.getDate())) {
    usia--;
  }

  let m = 0;
  if (usia <= 30) m = 0.002;
  else if (usia <= 50) m = 0.004;
  else m = 0.01;

  const premi = m * pertanggungan;

  localStorage.setItem("produkType", "jiwa");
  localStorage.setItem("premiTotal", premi);
  localStorage.setItem("detailProduk", JSON.stringify({ nama, usia, uangPertanggungan: pertanggungan }));

  document.getElementById("hasilPremi").style.display = "block";
  document.getElementById("premiText").innerText =
    `Nama: ${nama}\nUsia: ${usia} tahun\nPremi Asuransi Jiwa: Rp${premi.toLocaleString("id-ID")} per bulan`;
}

function bayar() {
  const metode = document.getElementById("metode").value;
  if (!metode) {
    alert("Silakan pilih metode pembayaran!");
    return;
  }

  const type = localStorage.getItem("produkType");
  const premi = localStorage.getItem("premiTotal");
  const detail = JSON.parse(localStorage.getItem("detailProduk") || "{}");

  if (!type || !premi) {
    alert("Tidak ada produk yang sedang dibayar. Silakan hitung premi dulu.");
    return;
  }

  const history = JSON.parse(localStorage.getItem("history") || "[]");

  const newHistory = {
    namaProduk: `Asuransi ${type}`,
    jenis: type,
    tanggal: new Date().toLocaleDateString("id-ID"),
    harga: premi,
    status: "Lunas",
    metode: metode,
    detail: detail
  };

  history.push(newHistory);
  localStorage.setItem("history", JSON.stringify(history));

  alert("Pembayaran berhasil! Data masuk ke history.");
  window.location.href = "history.html";
}

function loadHistory() {
  const container = document.getElementById("historyList");
  if (!container) return;

  const history = JSON.parse(localStorage.getItem("history") || "[]");

  if (history.length === 0) {
    container.innerHTML = "<p>Belum ada riwayat pembayaran.</p>";
    return;
  }

  let html = "<table class='table'>";
  html += `
    <thead>
      <tr>
        <th>No</th>
        <th>Produk</th>
        <th>Jenis</th>
        <th>Tanggal</th>
        <th>Metode</th>
        <th>Harga</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
  `;

  history.forEach((item, index) => {
    html += `
      <tr>
        <td>${index + 1}</td>
        <td>${item.namaProduk}</td>
        <td>${item.jenis}</td>
        <td>${item.tanggal}</td>
        <td>${item.metode}</td>
        <td>Rp${Number(item.harga).toLocaleString("id-ID")}</td>
        <td>${item.status}</td>
      </tr>
    `;
  });

  html += "</tbody></table>";
  container.innerHTML = html;
}

document.addEventListener("DOMContentLoaded", loadHistory);
