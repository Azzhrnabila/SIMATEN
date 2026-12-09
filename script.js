/* =====================================================
   SIMATEN
   Sistem Informasi Manajemen Tenaga Medis
   ===================================================== */

/* ---------- 1. PENGATURAN DASAR ---------- */

const STORAGE = {
  staff: "simaten_staff_v1",
  schedules: "simaten_schedules_v1",
  attendance: "simaten_attendance_v1",
  session: "simaten_session_v1",
  admin: "simaten_admin_v1"
};

const $ = (id) => document.getElementById(id);

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const currentMonth = () => today().slice(0, 7);

const makeId = (prefix = "ID") =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

const escapeHTML = (value) =>
  String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const saveStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const formatDate = (date) => {
  if (!date) return "-";
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
};

const formatMonth = (monthValue) => {
  if (!monthValue) return "-";
  const [year, month] = monthValue.split("-");
  return new Date(Number(year), Number(month) - 1, 1)
    .toLocaleDateString("id-ID", {
      month: "long",
      year: "numeric"
    });
};

const professionGroups = [
  "Dokter Umum",
  "Dokter Anak",
  "Dokter Gigi",
  "Perawat",
  "Bidan",
  "Staff"
];

/* Kategori diagram pie:
   Perawat dan Bidan digabung dalam satu kategori.
   Profesi asli tetap disimpan terpisah di data tenaga medis.
*/

const chartGroups = [
  {
    profession: "Dokter",
    professions: ["Dokter Umum", "Dokter Anak", "Dokter Gigi"],
    color: "#39896d"
  },
  {
    profession: "Perawat & Bidan",
    professions: ["Perawat", "Bidan"],
    color: "#79b99a"
  },
  {
    profession: "Staff",
    professions: ["Staff"],
    color: "#8b9fbd"
  }
];


/* ---------- 2. DATA AWAL ---------- */

function createInitialStaff() {
  const records = [];

  const people = [
    {
      name: "Nolan Notama M.Kes",
      email: "nolan@simaten.info",
      profession: "Dokter Umum",
      unit: "Poli Umum",
      position: "Kepala UPTD Puskesmas"
    },
    {
      name: "Zaheera Ruhina Sp.A",
      email: "zaheera@simaten.info",
      profession: "Dokter Anak",
      unit: "KIA"
    },
    {
      name: "Dr. Budi Santoso",
      email: "dokter3@simaten.info",
      profession: "Dokter Gigi",
      unit: "Poli Gigi"
    },
    {
      name: "Diajeng Rahayu S.Keb",
      profession: "Bidan",
      unit: "KIA"
    },
    {
      name: "Maharani Aliyah A.Md.Kep",
      profession: "Perawat",
      unit: "IGD"
    },
    {
      name: "Siti Nurhaliza",
      profession: "Bidan",
      unit: "KIA"
    },
    {
      name: "Dewi Anggraini",
      profession: "Perawat",
      unit: "Ruang Pelayanan"
    },
    {
      name: "Nur Aisyah",
      profession: "Bidan",
      unit: "KIA"
    },
    {
      name: "Rina Amelia",
      profession: "Perawat",
      unit: "IGD"
    },
    {
      name: "Fitri Handayani",
      profession: "Bidan",
      unit: "KIA"
    },
    {
      name: "Maya Sari",
      profession: "Perawat",
      unit: "Ruang Pelayanan"
    },
    {
      name: "Lina Marlina",
      profession: "Bidan",
      unit: "KIA"
    },
    {
      name: "Putri Lestari",
      profession: "Perawat",
      unit: "IGD"
    },
    {
      name: "Nadia Safitri",
      profession: "Bidan",
      unit: "KIA"
    },
    {
      name: "Dian Puspita",
      profession: "Perawat",
      unit: "Ruang Pelayanan"
    },
    {
      name: "Rani Oktavia",
      profession: "Bidan",
      unit: "KIA"
    },
    {
      name: "Wulan Sari",
      profession: "Perawat",
      unit: "IGD"
    },
    {
      name: "Tika Aprilia",
      profession: "Bidan",
      unit: "KIA"
    }
  ];

  people.forEach(person => {
    const email = person.email ||
      person.name.toLowerCase()
        .replace(/\s+/g, ".")
        .replace(/[^a-z0-9.]/g, "") + "@simaten.info";

    records.push({
      id: `MED-${String(records.length + 1).padStart(3, "0")}`,
      ...person,
      email,
      password: "medis123",
      phone: "081200000002",
      status: "Aktif",
      photo: ""
    });
  });

  const staffs = [
    "Ahmad Fauzi",
    "Dedi Kurniawan",
    "Rudi Hartono",
    "Yuni Kartika",
    "Sari Wulandari",
    "Agus Setiawan",
    "Nina Amelia",
    "Taufik Hidayat",
    "Eka Purnama",
    "Hendra Gunawan",
    "Rika Apriani",
    "Maman Suherman",
    "Lilis Suryani",
    "Dani Ramadhan",
    "Mira Aprilia",
    "Fajar Nugraha",
    "Novi Yanti"
  ];

  staffs.forEach((name, index) => {
    records.push({
      id: `MED-${String(records.length + 1).padStart(3, "0")}`,
      name,
      email: `staff${index + 1}@simaten.info`,
      password: "medis123",
      profession: "Staff",
      unit: "Administrasi",
      phone: "081200000003",
      status: "Aktif",
      photo: ""
    });
  });

  return records;
}

function createInitialSchedules(staff) {
  const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

  return staff.slice(0, 12).map((person, index) => ({
    id: makeId("JAD"),
    staffId: person.id,
    name: person.name,
    profession: person.profession,
    day: days[index % days.length],
    start: "08:00",
    end: "14:00",
    unit: person.unit
  }));
}

function createInitialAttendance(staff) {
  const records = [];
  const date = new Date();
  const year = date.getFullYear();
  const month = date.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const lastDay = Math.min(daysInMonth, Math.max(date.getDate(), 1));

  const sampleStatuses = [
    "Hadir", "Hadir", "Hadir", "Hadir",
    "Sakit", "Hadir", "Izin", "Hadir",
    "Hadir", "Tanpa Keterangan"
  ];

  for (let day = 1; day <= lastDay; day++) {
    const dateValue =
      `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    staff.slice(0, 10).forEach((person, index) => {
      if (new Date(year, month, day).getDay() === 0) return;

      records.push({
        id: makeId("ABS"),
        staffId: person.id,
        name: person.name,
        date: dateValue,
        status: sampleStatuses[(day + index) % sampleStatuses.length],
        note: ""
      });
    });
  }

  return records;
}


/* ---------- 3. MEMUAT DAN MENYESUAIKAN DATA ---------- */

let staff = readStorage(STORAGE.staff, null);

if (!Array.isArray(staff)) {
  staff = createInitialStaff();
  saveStorage(STORAGE.staff, staff);
}

function migrateStaffData() {
  const migrations = {
    "Dr. Andi Saputra": {
      name: "Nolan Notama M.Kes",
      email: "nolan@simaten.info",
      profession: "Dokter Umum",
      unit: "Poli Umum"
    },
    "Dr. Rina Marlina": {
      name: "Zaheera Ruhina Sp.A",
      email: "zaheera@simaten.info",
      profession: "Dokter Anak",
      unit: "KIA"
    }
  };

  staff.forEach(person => {
    const migration = migrations[person.name];

    if (migration) {
      Object.assign(person, migration);
    }

    if (person.profession === "Perawat dan Bidan") {
      person.profession = "Perawat";
    }

    if (typeof person.photo !== "string") {
      person.photo = "";
    }

    if (!person.phone) {
      person.phone = "-";
    }

    if (
      person.name === "Nolan Notama M.Kes" ||
      person.email === "nolan@simaten.info"
    ) {
      person.profession = "Dokter Umum";
      person.position = "Kepala UPTD Puskesmas";
    }
  });

  saveStorage(STORAGE.staff, staff);
}

migrateStaffData();

let schedules = readStorage(STORAGE.schedules, null);

if (!Array.isArray(schedules)) {
  schedules = createInitialSchedules(staff);
  saveStorage(STORAGE.schedules, schedules);
}

let attendance = readStorage(STORAGE.attendance, null);

if (!Array.isArray(attendance)) {
  attendance = createInitialAttendance(staff);
  saveStorage(STORAGE.attendance, attendance);
}

let adminAccount = readStorage(STORAGE.admin, null);

if (!adminAccount) {
  adminAccount = {
    name: "Administrator",
    email: "admin@simaten.info",
    password: "admin123",
    profession: "Admin",
    unit: "Puskesmas Kresek",
    photo: ""
  };
  saveStorage(STORAGE.admin, adminAccount);
}

if (typeof adminAccount.photo !== "string") {
  adminAccount.photo = "";
}


/* ---------- 4. SESSION PENGGUNA ---------- */

let currentUser = readStorage(STORAGE.session, null);
let currentPage = "dashboard";
let currentStaffPage = 1;
let dashboardCategoryFilter = "all";
const staffPerPage = 10;

function isAdmin() {
  return currentUser?.role === "admin";
}

function isMedical() {
  return currentUser?.role === "medical";
}

function getCurrentStaff() {
  if (!currentUser || !isMedical()) return null;
  return staff.find(person => person.id === currentUser.staffId) || null;
}

function getUserName() {
  if (isAdmin()) return adminAccount.name;
  return getCurrentStaff()?.name || "Tenaga Medis";
}

function persistAll() {
  saveStorage(STORAGE.staff, staff);
  saveStorage(STORAGE.schedules, schedules);
  saveStorage(STORAGE.attendance, attendance);
  saveStorage(STORAGE.admin, adminAccount);
}

function persistSession() {
  saveStorage(STORAGE.session, currentUser);
}


/* ---------- 5. NOTIFIKASI ---------- */

let toastTimer;

function showToast(message) {
  const toast = $("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}


/* ---------- 6. LOGIN DAN LOGOUT ---------- */

function login(email, password) {
  const normalizedEmail = email.trim().toLowerCase();

  if (
    normalizedEmail === adminAccount.email.toLowerCase() &&
    password === adminAccount.password
  ) {
    currentUser = { role: "admin" };
    persistSession();
    enterApplication();
    return true;
  }

  const person = staff.find(item =>
    item.email.toLowerCase() === normalizedEmail &&
    item.password === password &&
    item.status === "Aktif"
  );

  if (person) {
    currentUser = {
      role: "medical",
      staffId: person.id
    };
    persistSession();
    enterApplication();
    return true;
  }

  return false;
}

function logout() {
  currentUser = null;
  localStorage.removeItem(STORAGE.session);

  $("app").classList.add("hidden");
  $("loginPage").classList.remove("hidden");
  $("loginForm").reset();
  $("loginError").textContent = "";
}

$("loginForm").addEventListener("submit", event => {
  event.preventDefault();

  const success = login(
    $("loginEmail").value,
    $("loginPassword").value
  );

  if (!success) {
    $("loginError").textContent =
      "Email atau password tidak sesuai, atau akun tidak aktif.";
  }
});

$("togglePassword").addEventListener("click", () => {
  const input = $("loginPassword");
  input.type = input.type === "password" ? "text" : "password";
});

$("logoutBtn").addEventListener("click", logout);


/* ---------- 7. MASUK KE APLIKASI ---------- */

function enterApplication() {
  if (!currentUser) return;

  if (isMedical() && !getCurrentStaff()) {
    logout();
    return;
  }

  $("loginPage").classList.add("hidden");
  $("app").classList.remove("hidden");

  applyRoleAccess();

  $("headerName").textContent = getUserName();
  renderProfile();

  currentPage = isAdmin() ? "dashboard" : "absensi";
  showPage(currentPage);
  refreshAll();
}

function applyRoleAccess() {
  const allowedPages = isAdmin()
    ? ["dashboard", "data", "jadwal", "absensi", "laporan", "profile"]
    : ["jadwal", "absensi", "profile"];

  document.querySelectorAll(".admin-only").forEach(element => {
    element.classList.toggle("hidden", !isAdmin());
  });

  document.querySelectorAll(".nav-item").forEach(button => {
    const page = button.dataset.page;
    button.classList.toggle("hidden", !allowedPages.includes(page));
  });
}


/* ---------- 8. NAVIGASI HALAMAN ---------- */

function showPage(pageId) {
  const allowedPages = isAdmin()
    ? ["dashboard", "data", "jadwal", "absensi", "laporan", "profile"]
    : ["jadwal", "absensi", "profile"];

  if (!allowedPages.includes(pageId)) {
    showToast("Halaman tersebut tidak dapat diakses oleh akun ini.");
    return;
  }

  const target = $(pageId);
  if (!target) return;

  currentPage = pageId;

  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  target.classList.add("active");

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.page === pageId);
  });

  if (pageId === "dashboard") renderDashboard();
  if (pageId === "data") renderStaff();
  if (pageId === "laporan") renderReports();
  if (pageId === "profile") renderProfile();
  if (pageId === "absensi") renderAttendance();
  if (pageId === "jadwal") renderSchedules();
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.go));
});


/* ---------- 9. MODAL ---------- */

function openModal(title, html) {
  $("modalTitle").textContent = title;
  $("modalForm").removeAttribute("data-edit-id");
  $("modalForm").removeAttribute("data-form-type");
  $("modalForm").innerHTML = html;
  $("modalOverlay").classList.add("show");
}

function closeModal() {
  $("modalOverlay").classList.remove("show");
  $("modalForm").innerHTML = "";
}

function openDetail(title, html) {
  $("detailTitle").textContent = title;
  $("detailContent").innerHTML = html;
  $("detailOverlay").classList.add("show");
}

function closeDetail() {
  $("detailOverlay").classList.remove("show");
  $("detailContent").innerHTML = "";
}

$("closeModal").addEventListener("click", closeModal);
$("closeDetail").addEventListener("click", closeDetail);

$("modalOverlay").addEventListener("click", event => {
  if (event.target === $("modalOverlay")) closeModal();
});

$("detailOverlay").addEventListener("click", event => {
  if (event.target === $("detailOverlay")) closeDetail();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
    closeDetail();
  }
});


/* ---------- 10. DASHBOARD ---------- */

function renderDashboard() {
  if (!isAdmin()) return;

  $("totalStaff").textContent = staff.length;

  $("totalDoctor").textContent = staff.filter(person =>
    ["Dokter Umum", "Dokter Anak", "Dokter Gigi"].includes(person.profession)
  ).length;

  $("totalNurse").textContent = staff.filter(person =>
    ["Perawat", "Bidan"].includes(person.profession)
  ).length;

  $("totalOther").textContent =
    staff.filter(person => person.profession === "Staff").length;

  const date = today();
  const dateObject = new Date(`${date}T00:00:00`);

  $("dashboardDate").textContent =
    dateObject.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

  const todayAttendance = attendance.filter(item => item.date === date);

  $("dashboardAttendance").innerHTML =
    todayAttendance.length
      ? todayAttendance.slice(0, 8).map(item => `
          <div class="dashboard-row">
            <span>${escapeHTML(item.name)}</span>
            ${statusBadge(item.status)}
          </div>
        `).join("")
      : "Belum ada data absensi hari ini.";

  const dayName = dateObject.toLocaleDateString("id-ID", {
    weekday: "long"
  });

  const daySchedules = schedules.filter(item =>
    item.day.toLowerCase() === dayName.toLowerCase()
  );

  $("dashboardSchedule").innerHTML =
    daySchedules.length
      ? daySchedules.map(item => `
          <div class="dashboard-row">
            <span>${escapeHTML(item.name)}</span>
            <span>${escapeHTML(item.start)} - ${escapeHTML(item.end)}</span>
          </div>
        `).join("")
      : "Belum ada jadwal pelayanan hari ini.";
}

function statusBadge(status) {
  const className = {
    "Hadir": "status-hadir",
    "Sakit": "status-sakit",
    "Izin": "status-izin",
    "Tanpa Keterangan": "status-tanpa-keterangan"
  }[status] || "";

  return `<span class="status ${className}">${escapeHTML(status)}</span>`;
}


/* ---------- 11. DATA TENAGA MEDIS ---------- */

function renderStaff() {
  if (!isAdmin()) return;

  const keyword = $("searchStaff").value.toLowerCase().trim();
  const profession = $("filterProfession").value;

  const filtered = staff.filter(person => {
    const matchesName =
      person.name.toLowerCase().includes(keyword) ||
      person.email.toLowerCase().includes(keyword);

    let matchesProfession = true;

    if (dashboardCategoryFilter === "Dokter") {
      matchesProfession = [
        "Dokter Umum",
        "Dokter Anak",
        "Dokter Gigi"
      ].includes(person.profession);
    } else if (dashboardCategoryFilter === "Perawat & Bidan") {
      matchesProfession = ["Perawat", "Bidan"].includes(person.profession);
    } else if (dashboardCategoryFilter === "Staff") {
      matchesProfession = person.profession === "Staff";
    } else if (profession) {
      matchesProfession = person.profession === profession;
    }

    return matchesName && matchesProfession;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / staffPerPage));
  currentStaffPage = Math.min(currentStaffPage, totalPages);

  const start = (currentStaffPage - 1) * staffPerPage;
  const pageData = filtered.slice(start, start + staffPerPage);

  $("staffTable").innerHTML = `
    <thead>
      <tr>
        <th>No</th>
        <th>Nama</th>
        <th>Email</th>
        <th>Profesi</th>
        <th>Unit Kerja</th>
        <th>Status</th>
        <th>Aksi</th>
      </tr>
    </thead>
    <tbody>
      ${pageData.length ? pageData.map((person, index) => `
        <tr>
          <td>${start + index + 1}</td>
          <td>${escapeHTML(person.name)}</td>
          <td>${escapeHTML(person.email)}</td>
          <td>${escapeHTML(person.profession)}</td>
          <td>${escapeHTML(person.unit)}</td>
          <td>${escapeHTML(person.status)}</td>
          <td>
            <div class="action-buttons">
              <button class="btn btn-light" data-action="detail-staff" data-id="${escapeHTML(person.id)}">Detail</button>
              <button class="btn btn-primary" data-action="edit-staff" data-id="${escapeHTML(person.id)}">Edit</button>
              <button class="btn btn-danger" data-action="delete-staff" data-id="${escapeHTML(person.id)}">Hapus</button>
            </div>
          </td>
        </tr>
      `).join("") : `
        <tr><td colspan="7">Data tenaga medis tidak ditemukan.</td></tr>
      `}
    </tbody>
  `;

  $("staffPagination").innerHTML = `
    <button class="btn btn-light" data-action="staff-prev"
      ${currentStaffPage <= 1 ? "disabled" : ""}>
      ‹ Sebelumnya
    </button>
    <span>Halaman ${currentStaffPage} dari ${totalPages}</span>
    <button class="btn btn-light" data-action="staff-next"
      ${currentStaffPage >= totalPages ? "disabled" : ""}>
      Selanjutnya ›
    </button>
  `;
}

$("searchStaff").addEventListener("input", () => {
  currentStaffPage = 1;
  renderStaff();
});

$("filterProfession").addEventListener("change", () => {
  dashboardCategoryFilter = "all";
  currentStaffPage = 1;
  renderStaff();
});

$("addStaffBtn").addEventListener("click", () => {
  if (!isAdmin()) return;

  openModal("Tambah Tenaga Medis", `
    <div class="form-group">
      <label>Nama Lengkap</label>
      <input name="name" required placeholder="Masukkan nama lengkap">
    </div>
    <div class="form-group">
      <label>Email Akun</label>
      <input name="email" type="email" required placeholder="nama@simaten.info">
    </div>
    <div class="form-group">
      <label>Password Awal</label>
      <input name="password" type="password" required minlength="6" placeholder="Minimal 6 karakter">
    </div>
    <div class="form-group">
      <label>Profesi</label>
      <select name="profession" required>
        <option value="">Pilih Profesi</option>
        ${professionGroups.map(item => `<option value="${item}">${item}</option>`).join("")}
      </select>
    </div>
    <div class="form-group">
      <label>Unit Kerja</label>
      <input name="unit" required placeholder="Masukkan unit kerja">
    </div>
    <div class="form-group">
      <label>Nomor Telepon</label>
      <input name="phone" placeholder="Nomor telepon">
    </div>
    <div class="modal-actions">
      <button type="button" class="btn btn-light" data-action="close-modal">Batal</button>
      <button type="submit" class="btn btn-primary">Simpan Data dan Akun</button>
    </div>
  `);
});

function saveNewStaff(form) {
  if (!isAdmin()) return;

  const data = new FormData(form);
  const name = data.get("name").trim();
  const email = data.get("email").trim().toLowerCase();
  const password = data.get("password");
  const profession = data.get("profession");
  const unit = data.get("unit").trim();

  if (staff.some(person => person.email.toLowerCase() === email) ||
      email === adminAccount.email.toLowerCase()) {
    showToast("Email sudah digunakan. Gunakan email lain.");
    return;
  }

  if (password.length < 6) {
    showToast("Password minimal 6 karakter.");
    return;
  }

  staff.push({
    id: makeId("MED"),
    name,
    email,
    password,
    profession,
    unit,
    phone: data.get("phone").trim(),
    status: "Aktif",
    photo: ""
  });

  persistAll();
  closeModal();
  refreshAll();
  showToast("Data dan akun tenaga medis berhasil dibuat.");
}

function showStaffDetail(id) {
  if (!isAdmin()) return;

  const person = staff.find(item => item.id === id);
  if (!person) return;

  openDetail("Detail Tenaga Medis", `
    <p><strong>Nama:</strong> ${escapeHTML(person.name)}</p>
    <p><strong>Email:</strong> ${escapeHTML(person.email)}</p>
    <p><strong>Profesi:</strong> ${escapeHTML(person.profession)}</p>
    ${person.position ? `<p><strong>Jabatan Tambahan:</strong> ${escapeHTML(person.position)}</p>` : ""}
    <p><strong>Unit Kerja:</strong> ${escapeHTML(person.unit)}</p>
    <p><strong>Nomor Telepon:</strong> ${escapeHTML(person.phone || "-")}</p>
    <p><strong>Status:</strong> ${escapeHTML(person.status)}</p>
    ${person.photo ? `<p><strong>Foto profil:</strong><br><img src="${person.photo}" alt="Foto profil" class="detail-profile-photo"></p>` : ""}
  `);
}

function editStaff(id) {
  if (!isAdmin()) return;

  const person = staff.find(item => item.id === id);
  if (!person) return;

  openModal("Edit Tenaga Medis", `
    <div class="form-group">
      <label>Nama Lengkap</label>
      <input name="name" required value="${escapeHTML(person.name)}">
    </div>
    <div class="form-group">
      <label>Email Akun</label>
      <input name="email" type="email" required value="${escapeHTML(person.email)}">
    </div>
    <div class="form-group">
      <label>Password Baru</label>
      <input name="password" type="password" placeholder="Kosongkan jika tidak diubah">
    </div>
    <div class="form-group">
      <label>Profesi</label>
      <select name="profession">
        ${professionGroups.map(item =>
          `<option value="${item}" ${item === person.profession ? "selected" : ""}>${item}</option>`
        ).join("")}
      </select>
    </div>
    <div class="form-group">
      <label>Unit Kerja</label>
      <input name="unit" required value="${escapeHTML(person.unit)}">
    </div>
    <div class="form-group">
      <label>Nomor Telepon</label>
      <input name="phone" value="${escapeHTML(person.phone || "")}">
    </div>
    <div class="form-group">
      <label>Status Akun</label>
      <select name="status">
        <option ${person.status === "Aktif" ? "selected" : ""}>Aktif</option>
        <option ${person.status === "Nonaktif" ? "selected" : ""}>Nonaktif</option>
      </select>
    </div>
    <div class="modal-actions">
      <button type="button" class="btn btn-light" data-action="close-modal">Batal</button>
      <button type="submit" class="btn btn-primary">Simpan Perubahan</button>
    </div>
  `);

  $("modalForm").dataset.editId = id;
}

function updateStaff(form, id) {
  if (!isAdmin()) return;

  const person = staff.find(item => item.id === id);
  if (!person) return;

  const data = new FormData(form);
  const email = data.get("email").trim().toLowerCase();

  const duplicate = staff.some(item =>
    item.id !== id && item.email.toLowerCase() === email
  );

  if (duplicate || email === adminAccount.email.toLowerCase()) {
    showToast("Email sudah digunakan akun lain.");
    return;
  }

  const newPassword = data.get("password");
  if (newPassword && newPassword.length < 6) {
    showToast("Password minimal 6 karakter.");
    return;
  }

  person.name = data.get("name").trim();
  person.email = email;
  person.profession = data.get("profession");
  person.unit = data.get("unit").trim();
  person.phone = (data.get("phone") || "").trim();
  person.status = data.get("status");

  schedules.forEach(item => {
    if (item.staffId === person.id) {
      item.name = person.name;
      item.profession = person.profession;
      item.unit = person.unit;
    }
  });

  attendance.forEach(item => {
    if (item.staffId === person.id) item.name = person.name;
  });

  if (newPassword) person.password = newPassword;

  persistAll();
  closeModal();
  refreshAll();
  showToast("Data tenaga medis berhasil diperbarui.");
}

function deleteStaff(id) {
  if (!isAdmin()) return;

  const person = staff.find(item => item.id === id);
  if (!person) return;

  if (!confirm(`Hapus akun dan data ${person.name}? Data jadwal serta absensinya juga akan dihapus.`)) return;

  staff = staff.filter(item => item.id !== id);
  schedules = schedules.filter(item => item.staffId !== id);
  attendance = attendance.filter(item => item.staffId !== id);

  persistAll();
  refreshAll();
  showToast("Akun dan data tenaga medis berhasil dihapus.");
}


/* ---------- 12. JADWAL PELAYANAN ---------- */

function renderSchedules() {
  const day = $("scheduleDay").value;

  let visible = schedules.filter(item => !day || item.day === day);

  if (isMedical()) {
    visible = visible.filter(item =>
      item.staffId === getCurrentStaff()?.id
    );
  }

  $("scheduleTable").innerHTML = `
    <thead>
      <tr>
        <th>No</th>
        <th>Nama Tenaga Medis</th>
        <th>Profesi</th>
        <th>Hari</th>
        <th>Jam Pelayanan</th>
        <th>Unit Kerja</th>
        ${isAdmin() ? "<th>Aksi</th>" : ""}
      </tr>
    </thead>
    <tbody>
      ${visible.length ? visible.map((item, index) => `
        <tr>
          <td>${index + 1}</td>
          <td>${escapeHTML(item.name)}</td>
          <td>${escapeHTML(item.profession)}</td>
          <td>${escapeHTML(item.day)}</td>
          <td>${escapeHTML(item.start)} - ${escapeHTML(item.end)}</td>
          <td>${escapeHTML(item.unit)}</td>
          ${isAdmin() ? `
            <td>
              <div class="action-buttons">
                <button class="btn btn-primary" data-action="edit-schedule" data-id="${escapeHTML(item.id)}">Edit</button>
                <button class="btn btn-danger" data-action="delete-schedule" data-id="${escapeHTML(item.id)}">Hapus</button>
              </div>
            </td>
          ` : ""}
        </tr>
      `).join("") : `
        <tr><td colspan="${isAdmin() ? 7 : 6}">Jadwal tidak ditemukan.</td></tr>
      `}
    </tbody>
  `;
}

$("scheduleDay").addEventListener("change", renderSchedules);

$("addScheduleBtn").addEventListener("click", () => {
  if (isAdmin()) openScheduleForm();
});

function openScheduleForm(item = null) {
  if (!isAdmin()) return;

  const options = staff.map(person => `
    <option value="${escapeHTML(person.id)}"
      ${item?.staffId === person.id ? "selected" : ""}>
      ${escapeHTML(person.name)} - ${escapeHTML(person.profession)}
    </option>
  `).join("");

  openModal(item ? "Edit Jadwal" : "Tambah Jadwal", `
    <div class="form-group">
      <label>Tenaga Medis</label>
      <select name="staffId" required>
        <option value="">Pilih Tenaga Medis</option>
        ${options}
      </select>
    </div>
    <div class="form-group">
      <label>Hari</label>
      <select name="day" required>
        ${["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"].map(day => `
          <option ${item?.day === day ? "selected" : ""}>${day}</option>
        `).join("")}
      </select>
    </div>
    <div class="form-group">
      <label>Jam Mulai</label>
      <input name="start" type="time" required value="${escapeHTML(item?.start || "08:00")}">
    </div>
    <div class="form-group">
      <label>Jam Selesai</label>
      <input name="end" type="time" required value="${escapeHTML(item?.end || "14:00")}">
    </div>
    <div class="modal-actions">
      <button type="button" class="btn btn-light" data-action="close-modal">Batal</button>
      <button type="submit" class="btn btn-primary">Simpan Jadwal</button>
    </div>
  `);

  if (item) $("modalForm").dataset.editId = item.id;
  $("modalForm").dataset.formType = "schedule";
}

function saveSchedule(form, editId = null) {
  if (!isAdmin()) return;

  const data = new FormData(form);
  const person = staff.find(item => item.id === data.get("staffId"));

  if (!person) {
    showToast("Pilih tenaga medis yang tersedia.");
    return;
  }

  if (data.get("start") >= data.get("end")) {
    showToast("Jam selesai harus setelah jam mulai.");
    return;
  }

  const scheduleData = {
    staffId: person.id,
    name: person.name,
    profession: person.profession,
    unit: person.unit,
    day: data.get("day"),
    start: data.get("start"),
    end: data.get("end")
  };

  if (editId) {
    const index = schedules.findIndex(item => item.id === editId);
    if (index >= 0) {
      schedules[index] = {
        ...schedules[index],
        ...scheduleData
      };
    }
  } else {
    schedules.push({
      id: makeId("JAD"),
      ...scheduleData
    });
  }

  persistAll();
  closeModal();
  refreshAll();
  showToast("Jadwal berhasil disimpan.");
}

function deleteSchedule(id) {
  if (!isAdmin()) return;
  if (!confirm("Hapus jadwal pelayanan ini?")) return;

  schedules = schedules.filter(item => item.id !== id);
  persistAll();
  refreshAll();
  showToast("Jadwal berhasil dihapus.");
}


/* ---------- 13. ABSENSI ---------- */

function renderAttendance() {
  const date = $("attendanceDate").value || today();
  const filter = $("attendanceFilter").value;

  let visible = attendance.filter(item => item.date === date);

  if (isMedical()) {
    visible = visible.filter(item =>
      item.staffId === getCurrentStaff()?.id
    );
  }

  if (filter) {
    visible = visible.filter(item => item.status === filter);
  }

  const allOnDate = attendance.filter(item =>
    item.date === date &&
    (isAdmin() || item.staffId === getCurrentStaff()?.id)
  );

  $("presentCount").textContent =
    allOnDate.filter(item => item.status === "Hadir").length;

  $("sickCount").textContent =
    allOnDate.filter(item => item.status === "Sakit").length;

  $("leaveCount").textContent =
    allOnDate.filter(item => item.status === "Izin").length;

  $("absentCount").textContent =
    allOnDate.filter(item => item.status === "Tanpa Keterangan").length;

  $("attendanceTable").innerHTML = `
    <thead>
      <tr>
        <th>No</th>
        <th>Nama</th>
        <th>Tanggal</th>
        <th>Status</th>
        <th>Keterangan</th>
        ${isAdmin() ? "<th>Aksi</th>" : ""}
      </tr>
    </thead>
    <tbody>
      ${visible.length ? visible.map((item, index) => `
        <tr>
          <td>${index + 1}</td>
          <td>${escapeHTML(item.name)}</td>
          <td>${formatDate(item.date)}</td>
          <td>${statusBadge(item.status)}</td>
          <td>${escapeHTML(item.note || "-")}</td>
          ${isAdmin() ? `
            <td>
              <div class="action-buttons">
                <button class="btn btn-primary" data-action="edit-attendance" data-id="${escapeHTML(item.id)}">Edit</button>
                <button class="btn btn-danger" data-action="delete-attendance" data-id="${escapeHTML(item.id)}">Hapus</button>
              </div>
            </td>
          ` : ""}
        </tr>
      `).join("") : `
        <tr><td colspan="${isAdmin() ? 6 : 5}">Belum ada data absensi pada tanggal ini.</td></tr>
      `}
    </tbody>
  `;
}

$("attendanceDate").value = today();
$("attendanceDate").addEventListener("change", renderAttendance);
$("attendanceFilter").addEventListener("change", renderAttendance);

$("addAttendanceBtn").addEventListener("click", () => {
  openAttendanceForm();
});

function openAttendanceForm(item = null) {
  const ownPerson = getCurrentStaff();
  const date = $("attendanceDate").value || today();

  if (isMedical() && !ownPerson) {
    showToast("Data akun tenaga medis tidak ditemukan.");
    return;
  }

  const personOptions = isAdmin()
    ? staff.map(person => `
        <option value="${escapeHTML(person.id)}"
          ${item?.staffId === person.id ? "selected" : ""}>
          ${escapeHTML(person.name)}
        </option>
      `).join("")
    : `<option value="${escapeHTML(ownPerson?.id || "")}">
        ${escapeHTML(ownPerson?.name || "")}
      </option>`;

  const existing = item || (
    isMedical()
      ? attendance.find(record =>
          record.staffId === ownPerson?.id &&
          record.date === date
        )
      : null
  );

  if (isMedical() && existing && existing.staffId !== ownPerson.id) {
    showToast("Anda hanya dapat mengubah absensi sendiri.");
    return;
  }

  openModal(existing ? "Perbarui Absensi" : "Isi Absensi", `
    <div class="form-group">
      <label>Nama Tenaga Medis</label>
      <select name="staffId" required ${isMedical() ? "disabled" : ""}>
        ${personOptions}
      </select>
      ${isMedical() ? `<input type="hidden" name="staffId" value="${escapeHTML(ownPerson?.id || "")}">` : ""}
    </div>
    <div class="form-group">
      <label>Tanggal Absensi</label>
      <input name="date" type="date" required value="${escapeHTML(existing?.date || date)}" ${isMedical() ? "readonly" : ""}>
    </div>
    <div class="form-group">
      <label>Status Kehadiran</label>
      <select name="status" required>
        ${["Hadir", "Sakit", "Izin", "Tanpa Keterangan"].map(status => `
          <option ${existing?.status === status ? "selected" : ""}>${status}</option>
        `).join("")}
      </select>
    </div>
    <div class="form-group">
      <label>Keterangan</label>
      <textarea name="note" rows="3" placeholder="Keterangan tambahan">${escapeHTML(existing?.note || "")}</textarea>
    </div>
    <div class="modal-actions">
      <button type="button" class="btn btn-light" data-action="close-modal">Batal</button>
      <button type="submit" class="btn btn-primary">Simpan Absensi</button>
    </div>
  `);

  if (existing) $("modalForm").dataset.editId = existing.id;
  $("modalForm").dataset.formType = "attendance";
}

function saveAttendance(form, editId = null) {
  const data = new FormData(form);
  const staffId = data.get("staffId");
  const person = staff.find(item => item.id === staffId);

  if (!person) {
    showToast("Data tenaga medis tidak ditemukan.");
    return;
  }

  if (isMedical() && staffId !== getCurrentStaff()?.id) {
    showToast("Anda hanya dapat mengisi absensi sendiri.");
    return;
  }

  if (isMedical() && editId) {
    const existingRecord = attendance.find(item => item.id === editId);
    if (!existingRecord || existingRecord.staffId !== getCurrentStaff()?.id) {
      showToast("Anda tidak dapat mengubah absensi orang lain.");
      return;
    }
  }

  const date = data.get("date");
  const duplicate = attendance.find(item =>
    item.staffId === staffId &&
    item.date === date &&
    item.id !== editId
  );

  if (duplicate) {
    showToast("Absensi untuk tanggal tersebut sudah ada.");
    return;
  }

  const record = {
    staffId,
    name: person.name,
    date,
    status: data.get("status"),
    note: (data.get("note") || "").trim()
  };

  if (editId) {
    const index = attendance.findIndex(item => item.id === editId);
    if (index >= 0) {
      attendance[index] = {
        ...attendance[index],
        ...record
      };
    }
  } else {
    attendance.push({
      id: makeId("ABS"),
      ...record
    });
  }

  persistAll();
  closeModal();
  refreshAll();
  showToast("Absensi berhasil disimpan.");
}

function deleteAttendance(id) {
  if (!isAdmin()) return;
  if (!confirm("Hapus data absensi ini?")) return;

  attendance = attendance.filter(item => item.id !== id);
  persistAll();
  refreshAll();
  showToast("Data absensi berhasil dihapus.");
}


/* ---------- 14. LAPORAN DAN DIAGRAM PIE ---------- */

function renderReports() {
  if (!isAdmin()) return;

  const month = $("reportMonth").value || currentMonth();
  $("reportMonth").value = month;

  $("reportTotalStaff").textContent = staff.length;

  renderPieChart();
  renderBarChart();
  renderAttendanceSummary(month);
}

function renderPieChart() {
  const counts = chartGroups.map(group => ({
    profession: group.profession,
    professions: group.professions,
    color: group.color,
    count: staff.filter(person =>
      group.professions.includes(person.profession)
    ).length
  }));

  const total = counts.reduce((sum, item) => sum + item.count, 0);
  const radius = 65;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  const circles = counts.map(item => {
    const percentage = total ? item.count / total : 0;
    const length = percentage * circumference;

    const circle = `
      <circle
        cx="90" cy="90" r="${radius}"
        fill="none"
        stroke="${item.color}"
        stroke-width="30"
        stroke-dasharray="${length} ${circumference - length}"
        stroke-dashoffset="${-offset}"
        transform="rotate(-90 90 90)"
        data-action="pie-profession"
        data-profession="${escapeHTML(item.profession)}"
        tabindex="0"
        role="button"
        aria-label="${escapeHTML(item.profession)} ${item.count} orang"
        style="cursor:pointer; pointer-events:stroke"
      >
        <title>${escapeHTML(item.profession)}: ${item.count} orang</title>
      </circle>
    `;

    offset += length;
    return circle;
  }).join("");

  $("pieChart").innerHTML = `
    <svg viewBox="0 0 180 180" role="group" aria-label="Diagram tenaga medis berdasarkan profesi">
      <circle cx="90" cy="90" r="${radius}" fill="none" stroke="#edf1ed" stroke-width="30"></circle>
      ${circles}
      <text x="90" y="86" text-anchor="middle" font-size="11" fill="#52675a">Total</text>
      <text x="90" y="105" text-anchor="middle" font-size="20" font-weight="bold" fill="#294d3b">${total}</text>
    </svg>
  `;

  $("pieLegend").innerHTML = counts.map(item => `
    <button class="legend-item"
      data-action="pie-profession"
      data-profession="${escapeHTML(item.profession)}"
      type="button">
      <span class="legend-color" style="background:${item.color}"></span>
      <span>${escapeHTML(item.profession)}: <strong>${item.count}</strong></span>
    </button>
  `).join("");
}

function showProfessionDetail(profession) {
  if (!isAdmin()) return;

  const selectedGroup = chartGroups.find(group =>
    group.profession === profession
  );

  if (!selectedGroup) return;

  const list = staff.filter(person =>
    selectedGroup.professions.includes(person.profession)
  );

  openDetail(`Daftar ${profession} (${list.length} orang)`, `
    <div class="table-card">
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>Profesi</th>
            <th>Unit Kerja</th>
          </tr>
        </thead>
        <tbody>
          ${list.length ? list.map((person, index) => `
            <tr>
              <td>${index + 1}</td>
              <td>${escapeHTML(person.name)}</td>
              <td>${escapeHTML(person.profession)}</td>
              <td>${escapeHTML(person.unit)}</td>
            </tr>
          `).join("") : `
            <tr><td colspan="4">Belum ada data.</td></tr>
          `}
        </tbody>
      </table>
    </div>
  `);
}


/* ---------- 15. DIAGRAM BATANG KEHADIRAN ---------- */

function renderBarChart() {
  const month = $("reportMonth").value || currentMonth();
  const mode = $("attendanceChartMode").value;

  const [year, monthNumber] = month.split("-").map(Number);
  const daysInMonth = new Date(year, monthNumber, 0).getDate();

  let groups = [];

  if (mode === "daily") {
    for (let day = 1; day <= daysInMonth; day++) {
      const date =
        `${year}-${String(monthNumber).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

      groups.push({ label: String(day), start: date, end: date });
    }
  } else {
    for (let startDay = 1; startDay <= daysInMonth; startDay += 7) {
      const endDay = Math.min(startDay + 6, daysInMonth);

      const start =
        `${year}-${String(monthNumber).padStart(2, "0")}-${String(startDay).padStart(2, "0")}`;

      const end =
        `${year}-${String(monthNumber).padStart(2, "0")}-${String(endDay).padStart(2, "0")}`;

      groups.push({
        label: `M${Math.ceil(startDay / 7)}`,
        start,
        end
      });
    }
  }

  const chartWidth = Math.max(520, groups.length * (mode === "daily" ? 28 : 75));
  const chartHeight = 260;
  const left = 42;
  const right = 15;
  const top = 18;
  const bottom = 42;
  const plotHeight = chartHeight - top - bottom;
  const plotWidth = chartWidth - left - right;

  const bars = groups.map((group, index) => {
    const records = attendance.filter(item =>
      item.date >= group.start && item.date <= group.end
    );

    const total = records.length;
    const present = records.filter(item => item.status === "Hadir").length;
    const percentage = total ? present / total * 100 : 0;

    const barWidth = Math.max(7, Math.min(22, plotWidth / groups.length * 0.55));
    const slotWidth = plotWidth / groups.length;
    const x = left + index * slotWidth + (slotWidth - barWidth) / 2;
    const height = percentage / 100 * plotHeight;
    const y = top + plotHeight - height;

    return `
      <g data-action="bar-date"
         data-start="${group.start}"
         data-end="${group.end}"
         tabindex="0"
         role="button"
         aria-label="${group.label}, tingkat kehadiran ${Math.round(percentage)} persen"
         style="cursor:pointer">
        <rect x="${x}" y="${y}"
          width="${barWidth}" height="${Math.max(height, 1)}"
          rx="3" fill="#4b9878">
          <title>${group.label}: ${present} dari ${total} absensi (${Math.round(percentage)}%)</title>
        </rect>
        <text x="${x + barWidth / 2}" y="${Math.max(top + 10, y - 5)}"
          text-anchor="middle" font-size="9" font-weight="bold"
          fill="#365b48">${total ? Math.round(percentage) + "%" : "0%"}</text>
        <text x="${x + barWidth / 2}" y="${chartHeight - 17}"
          text-anchor="middle" font-size="${mode === "daily" ? 9 : 11}"
          fill="#52675a">${group.label}</text>
      </g>
    `;
  }).join("");

  const gridLines = [0, 25, 50, 75, 100].map(value => {
    const y = top + plotHeight - value / 100 * plotHeight;

    return `
      <line x1="${left}" y1="${y}" x2="${chartWidth - right}" y2="${y}"
        stroke="#d9e6dd" stroke-width="1"/>
      <text x="${left - 8}" y="${y + 4}" text-anchor="end"
        font-size="10" fill="#52675a">${value}%</text>
    `;
  }).join("");

  $("barChart").innerHTML = `
    <svg viewBox="0 0 ${chartWidth} ${chartHeight}"
      width="${chartWidth}" height="${chartHeight}"
      role="group" aria-label="Diagram batang tingkat kehadiran">
      ${gridLines}
      <line x1="${left}" y1="${top + plotHeight}"
        x2="${chartWidth - right}" y2="${top + plotHeight}"
        stroke="#82988b"/>
      ${bars}
      <text x="${chartWidth / 2}" y="${chartHeight - 2}"
        text-anchor="middle" font-size="10" fill="#52675a">
        ${mode === "daily" ? "Tanggal dalam bulan" : "Periode mingguan"}
      </text>
    </svg>
  `;
}


/* ---------- 16. DETAIL KLIK DIAGRAM BATANG ---------- */

function showBarDetail(start, end) {
  if (!isAdmin()) return;

  const records = attendance.filter(item =>
    item.date >= start && item.date <= end
  );

  const total = records.length;
  const present = records.filter(item => item.status === "Hadir").length;
  const sick = records.filter(item => item.status === "Sakit").length;
  const leave = records.filter(item => item.status === "Izin").length;
  const absent = records.filter(item => item.status === "Tanpa Keterangan").length;

  openDetail(
    start === end
      ? `Detail Absensi ${formatDate(start)}`
      : `Detail Absensi ${formatDate(start)} sampai ${formatDate(end)}`,
    `
      <p><strong>Total data absensi:</strong> ${total}</p>
      <p><strong>Hadir:</strong> ${present}</p>
      <p><strong>Sakit:</strong> ${sick}</p>
      <p><strong>Izin:</strong> ${leave}</p>
      <p><strong>Tanpa Keterangan:</strong> ${absent}</p>
      <div class="table-card">
        <table>
          <thead>
            <tr><th>Nama</th><th>Tanggal</th><th>Status</th></tr>
          </thead>
          <tbody>
            ${records.length ? records.map(item => `
              <tr>
                <td>${escapeHTML(item.name)}</td>
                <td>${formatDate(item.date)}</td>
                <td>${statusBadge(item.status)}</td>
              </tr>
            `).join("") : `
              <tr><td colspan="3">Belum ada data absensi pada periode ini.</td></tr>
            `}
          </tbody>
        </table>
      </div>
    `
  );
}


/* ---------- 17. RINGKASAN LAPORAN ---------- */

function renderAttendanceSummary(month) {
  const records = attendance.filter(item =>
    item.date.startsWith(month)
  );

  const counts = {
    Hadir: records.filter(item => item.status === "Hadir").length,
    Sakit: records.filter(item => item.status === "Sakit").length,
    Izin: records.filter(item => item.status === "Izin").length,
    "Tanpa Keterangan": records.filter(item =>
      item.status === "Tanpa Keterangan"
    ).length
  };

  const total = records.length;
  const percentage = total
    ? Math.round(counts.Hadir / total * 100)
    : 0;

  $("attendanceReportSummary").innerHTML = `
    <div class="stat-card">
      <p>Total Absensi</p>
      <h2>${total}</h2>
    </div>
    <div class="stat-card">
      <p>Hadir</p>
      <h2>${counts.Hadir}</h2>
    </div>
    <div class="stat-card">
      <p>Sakit dan Izin</p>
      <h2>${counts.Sakit + counts.Izin}</h2>
    </div>
    <div class="stat-card">
      <p>Persentase Hadir</p>
      <h2>${percentage}%</h2>
    </div>
  `;
}

$("reportMonth").value = currentMonth();
$("reportMonth").addEventListener("change", renderReports);
$("attendanceChartMode").addEventListener("change", renderReports);


/* ---------- 18. PROFIL PENGGUNA ---------- */

function getProfileOwner() {
  return isAdmin() ? adminAccount : getCurrentStaff();
}

function renderProfile() {
  const owner = getProfileOwner();
  if (!owner) return;

  const role = isAdmin()
    ? "Administrator"
    : owner.position
      ? `${owner.profession} - ${owner.position}`
      : owner.profession;

  $("profileName").textContent = owner.name || "";
  $("profileRole").textContent = role;
  $("editName").value = owner.name || "";
  $("editEmail").value = owner.email || "";
  $("editProfession").value = isAdmin() ? "Admin" : (owner.profession || "");
  $("editUnit").value = owner.unit || "";
  $("editPassword").value = "";

  const photo = owner.photo || "";
  const image = $("profilePhoto");
  const placeholder = $("profilePhotoPlaceholder");
  const headerPhoto = $("headerPhoto");
  const headerAvatar = $("headerAvatar");

  if (image) {
    image.src = photo;
    image.classList.toggle("hidden", !photo);
  }

  if (placeholder) {
    placeholder.classList.toggle("hidden", !!photo);
  }

  if (headerPhoto) {
    headerPhoto.src = photo;
    headerPhoto.classList.toggle("hidden", !photo);
  }

  if (headerAvatar) {
    headerAvatar.classList.toggle("has-photo", !!photo);
  }
}

function resizePhotoToDataURL(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Pilih file gambar yang valid."));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Foto gagal dibaca."));

    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("File foto tidak dapat dibuka."));

      image.onload = () => {
        const maxSize = 420;
        const scale = Math.min(1, maxSize / Math.max(image.width, image.height));

        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));

        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);

        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };

      image.src = reader.result;
    };

    reader.readAsDataURL(file);
  });
}

$("profilePhotoInput").addEventListener("change", async event => {
  const file = event.target.files?.[0];
  if (!file) return;

  if (file.size > 5 * 1024 * 1024) {
    showToast("Ukuran foto maksimal 5 MB.");
    event.target.value = "";
    return;
  }

  try {
    const photo = await resizePhotoToDataURL(file);
    const owner = getProfileOwner();
    if (!owner) return;

    owner.photo = photo;
    persistAll();
    renderProfile();
    showToast("Foto profil berhasil diperbarui.");
  } catch (error) {
    showToast(error.message || "Foto gagal diperbarui.");
  } finally {
    event.target.value = "";
  }
});

$("profileForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = $("editName").value.trim();
  const email = $("editEmail").value.trim().toLowerCase();
  const unit = $("editUnit").value.trim();
  const password = $("editPassword").value;

  if (!name || !email) {
    showToast("Nama dan email wajib diisi.");
    return;
  }

  const duplicate = staff.some(person =>
    person.email.toLowerCase() === email &&
    (!isMedical() || person.id !== getCurrentStaff()?.id)
  );

  if (duplicate || (isMedical() && email === adminAccount.email.toLowerCase())) {
    showToast("Email sudah digunakan.");
    return;
  }

  if (password && password.length < 6) {
    showToast("Password minimal 6 karakter.");
    return;
  }

  if (isAdmin()) {
    if (staff.some(person => person.email.toLowerCase() === email)) {
      showToast("Email sudah digunakan akun tenaga medis.");
      return;
    }

    adminAccount.name = name;
    adminAccount.email = email;
    adminAccount.unit = unit;

    if (password) adminAccount.password = password;
  } else {
    const person = getCurrentStaff();
    if (!person) return;

    person.name = name;
    person.email = email;
    person.unit = unit;

    if (password) person.password = password;

    schedules.forEach(item => {
      if (item.staffId === person.id) {
        item.name = person.name;
        item.unit = person.unit;
      }
    });

    attendance.forEach(item => {
      if (item.staffId === person.id) item.name = person.name;
    });
  }

  persistAll();
  $("headerName").textContent = getUserName();
  renderProfile();
  refreshAll();
  showToast("Profil berhasil diperbarui.");
});


/* ---------- 19. KLIK KARTU DASHBOARD ---------- */

document.querySelectorAll("[data-dashboard-category]").forEach(card => {
  card.style.cursor = "pointer";
  card.setAttribute("title", "Klik untuk melihat daftar tenaga medis");

  card.addEventListener("click", () => {
    if (!isAdmin()) return;

    dashboardCategoryFilter = card.dataset.dashboardCategory || "all";

    $("searchStaff").value = "";
    $("filterProfession").value = "";

    currentStaffPage = 1;

    showPage("data");
    renderStaff();
  });

  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.click();
    }
  });
});


/* ---------- 20. EVENT TOMBOL DAN TABEL ---------- */

document.addEventListener("keydown", event => {
  if (
    (event.key === "Enter" || event.key === " ") &&
    event.target.closest('[data-action="pie-profession"], [data-action="bar-date"]')
  ) {
    event.preventDefault();
    event.target.closest("[data-action]")?.dispatchEvent(
      new MouseEvent("click", { bubbles: true })
    );
  }
});

document.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const action = button.dataset.action;
  const id = button.dataset.id;

  switch (action) {
    case "close-modal":
      closeModal();
      break;

    case "detail-staff":
      showStaffDetail(id);
      break;

    case "edit-staff":
      editStaff(id);
      break;

    case "delete-staff":
      deleteStaff(id);
      break;

    case "staff-prev":
      if (isAdmin() && currentStaffPage > 1) {
        currentStaffPage--;
        renderStaff();
      }
      break;

    case "staff-next": {
      if (!isAdmin()) return;

      const keyword = $("searchStaff").value.toLowerCase().trim();
      const profession = $("filterProfession").value;

      const filtered = staff.filter(person => {
        const matchesName =
          person.name.toLowerCase().includes(keyword) ||
          person.email.toLowerCase().includes(keyword);

        let matchesProfession = true;

        if (dashboardCategoryFilter === "Dokter") {
          matchesProfession = [
            "Dokter Umum",
            "Dokter Anak",
            "Dokter Gigi"
          ].includes(person.profession);
        } else if (dashboardCategoryFilter === "Perawat & Bidan") {
          matchesProfession = ["Perawat", "Bidan"].includes(person.profession);
        } else if (dashboardCategoryFilter === "Staff") {
          matchesProfession = person.profession === "Staff";
        } else if (profession) {
          matchesProfession = person.profession === profession;
        }

        return matchesName && matchesProfession;
      });

      const pages = Math.max(1, Math.ceil(filtered.length / staffPerPage));

      if (currentStaffPage < pages) {
        currentStaffPage++;
        renderStaff();
      }
      break;
    }

    case "edit-schedule": {
      if (!isAdmin()) return;
      const item = schedules.find(schedule => schedule.id === id);
      if (item) openScheduleForm(item);
      break;
    }

    case "delete-schedule":
      deleteSchedule(id);
      break;

    case "edit-attendance": {
      if (!isAdmin()) return;
      const item = attendance.find(record => record.id === id);
      if (item) openAttendanceForm(item);
      break;
    }

    case "delete-attendance":
      deleteAttendance(id);
      break;

    case "pie-profession":
      showProfessionDetail(button.dataset.profession);
      break;

    case "bar-date":
      showBarDetail(button.dataset.start, button.dataset.end);
      break;
  }
});


/* ---------- 21. SUBMIT FORM MODAL ---------- */

$("modalForm").addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;
  const editId = form.dataset.editId || null;
  const formType = form.dataset.formType || "";

  if (editId && formType === "schedule") {
    saveSchedule(form, editId);
    return;
  }

  if (editId && formType === "attendance") {
    saveAttendance(form, editId);
    return;
  }

  if (editId) {
    updateStaff(form, editId);
  } else if (formType === "schedule") {
    saveSchedule(form);
  } else if (formType === "attendance") {
    saveAttendance(form);
  } else {
    saveNewStaff(form);
  }
});


/* ---------- 22. REFRESH SEMUA TAMPILAN ---------- */

function refreshAll() {
  if (!currentUser) return;

  if (isAdmin()) {
    renderDashboard();
    renderStaff();
    renderReports();
  }

  renderSchedules();
  renderAttendance();

  if (currentPage === "profile") {
    renderProfile();
  }
}


/* ---------- 23. SINKRONISASI DATA ---------- */

function syncRelatedData() {
  /*
    Data jadwal dan absensi yang tidak memiliki pasangan
    tenaga medis tidak langsung dihapus.
    Data lama tetap dipertahankan.
  */

  schedules.forEach(item => {
    const person = staff.find(person => person.id === item.staffId);

    if (person) {
      item.name = person.name;
      item.profession = person.profession;
      item.unit = person.unit;
    }
  });

  attendance.forEach(item => {
    const person = staff.find(person => person.id === item.staffId);
    if (person) item.name = person.name;
  });

  persistAll();
}


/* ---------- 24. INISIALISASI ---------- */

syncRelatedData();

if (currentUser) {
  enterApplication();
} else {
  $("app").classList.add("hidden");
  $("loginPage").classList.remove("hidden");
}