/**
 * admin.js
 * Handles admin authentication (hardcoded credentials)
 * and admin dashboard with localStorage message management.
 *
 * HARDCODED CREDENTIALS (no database):
 *   Username : admin
 *   Password : Admin@2025
 */

"use strict";

// ─── Constants ────────────────────────────────────────────────────────────────
const ADMIN_CREDS = {
  username: "admin",
  password: "Admin@2025",
};

const LS_KEY = "portfolio_messages"; // localStorage key

// ─── DOM refs ─────────────────────────────────────────────────────────────────
const loginModal    = document.getElementById("adminLoginModal");
const adminPanel    = document.getElementById("admin-panel");
const loginError    = document.getElementById("loginError");
const adminUserEl   = document.getElementById("adminUser");
const adminPassEl   = document.getElementById("adminPass");
const adminStatsEl  = document.getElementById("adminStats");
const messagesBody  = document.getElementById("messagesBody");

// ─── LocalStorage helpers ─────────────────────────────────────────────────────
function getMessages() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveMessages(msgs) {
  localStorage.setItem(LS_KEY, JSON.stringify(msgs));
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

// ─── Modal helpers ────────────────────────────────────────────────────────────
function openAdminLogin(e) {
  e && e.preventDefault();
  loginModal.classList.add("open");
  setTimeout(() => adminUserEl.focus(), 300);
}

function closeAdminLogin() {
  loginModal.classList.remove("open");
  loginError.classList.remove("show");
  adminUserEl.value = "";
  adminPassEl.value = "";
}

function togglePw() {
  adminPassEl.type = adminPassEl.type === "password" ? "text" : "password";
  document.getElementById("pwToggleIcon").textContent =
    adminPassEl.type === "password" ? "👁" : "🙈";
}

// ─── Authentication ───────────────────────────────────────────────────────────
function attemptLogin() {
  const u = adminUserEl.value.trim();
  const p = adminPassEl.value;

  if (u === ADMIN_CREDS.username && p === ADMIN_CREDS.password) {
    closeAdminLogin();
    openAdminPanel();
  } else {
    loginError.classList.add("show");
    adminPassEl.value = "";
    adminPassEl.focus();
    // clear error after 3s
    setTimeout(() => loginError.classList.remove("show"), 3000);
  }
}

// Enter key triggers login
adminPassEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") attemptLogin();
});
adminUserEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") adminPassEl.focus();
});

// Close modal on backdrop click
loginModal.addEventListener("click", (e) => {
  if (e.target === loginModal) closeAdminLogin();
});

// ─── Admin Panel ──────────────────────────────────────────────────────────────
function openAdminPanel() {
  document.body.style.overflow = "hidden";
  adminPanel.classList.add("open");
  renderAdminPanel();
}

function adminLogout() {
  document.body.style.overflow = "";
  adminPanel.classList.remove("open");
}

// ─── Render Dashboard ─────────────────────────────────────────────────────────
function renderAdminPanel() {
  const msgs  = getMessages();
  renderStats(msgs);
  renderMessages(msgs);
}

function renderStats(msgs) {
  const today      = new Date().toDateString();
  const todayCount = msgs.filter((m) => new Date(m.date).toDateString() === today).length;
  const uniqueSet  = new Set(msgs.map((m) => m.email));
  const lastDate   = msgs.length
    ? new Date(msgs[msgs.length - 1].date).toLocaleDateString("en-US", {
        month: "short", day: "numeric",
      })
    : "—";

  adminStatsEl.innerHTML = `
    <div class="admin-stat-card">
      <div class="s-icon">📬</div>
      <div class="s-num">${msgs.length}</div>
      <div class="s-lbl">Total Messages</div>
    </div>
    <div class="admin-stat-card">
      <div class="s-icon">🆕</div>
      <div class="s-num">${todayCount}</div>
      <div class="s-lbl">Today</div>
    </div>
    <div class="admin-stat-card">
      <div class="s-icon">👥</div>
      <div class="s-num">${uniqueSet.size}</div>
      <div class="s-lbl">Unique Senders</div>
    </div>
    <div class="admin-stat-card">
      <div class="s-icon">📅</div>
      <div class="s-num" style="font-size:1.4rem">${lastDate}</div>
      <div class="s-lbl">Last Message</div>
    </div>
  `;
}

function renderMessages(msgs) {
  if (!msgs.length) {
    messagesBody.innerHTML = `
      <tr>
        <td colspan="7">
          <div class="empty-state">
            <div class="e-icon">📭</div>
            <div class="e-title">No messages yet</div>
            <div class="e-sub">Contact form submissions will appear here.</div>
          </div>
        </td>
      </tr>`;
    return;
  }

  // Newest first
  messagesBody.innerHTML = [...msgs]
    .reverse()
    .map((msg, i) => {
      const num  = msgs.length - i;
      const date = new Date(msg.date).toLocaleString("en-US", {
        month: "short", day: "numeric",
        hour: "2-digit", minute: "2-digit",
      });
      return `
        <tr>
          <td><span class="msg-num">#${num}</span></td>
          <td>
            <div class="msg-name">${esc(msg.fname)} ${esc(msg.lname)}</div>
            <div class="msg-email">${esc(msg.email)}</div>
          </td>
          <td><div class="msg-subject">${esc(msg.subject)}</div></td>
          <td><div class="msg-body">${esc(msg.message)}</div></td>
          <td><div class="msg-date">${date}</div></td>
          <td>
            <button class="msg-delete" onclick="deleteMessage('${msg.id}')">
              🗑 Delete
            </button>
          </td>
        </tr>`;
    })
    .join("");
}

// ─── Message Actions ──────────────────────────────────────────────────────────
function deleteMessage(id) {
  const updated = getMessages().filter((m) => m.id !== id);
  saveMessages(updated);
  renderAdminPanel();
}

function clearAllMessages() {
  if (confirm("⚠️ Delete ALL messages? This cannot be undone.")) {
    saveMessages([]);
    renderAdminPanel();
  }
}

// ─── Escape helper ────────────────────────────────────────────────────────────
function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ─── Expose globals needed by inline HTML handlers ────────────────────────────
window.openAdminLogin   = openAdminLogin;
window.closeAdminLogin  = closeAdminLogin;
window.togglePw         = togglePw;
window.attemptLogin     = attemptLogin;
window.adminLogout      = adminLogout;
window.deleteMessage    = deleteMessage;
window.clearAllMessages = clearAllMessages;
