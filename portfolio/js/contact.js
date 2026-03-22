/**
 * contact.js
 * Handles contact form validation and localStorage submission.
 * All submitted messages are saved to localStorage under "portfolio_messages".
 */

"use strict";

// ─── Validation rules ─────────────────────────────────────────────────────────
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RULES = {
  fname:   { min: 2,  msg: "First name must be at least 2 characters." },
  lname:   { min: 2,  msg: "Last name must be at least 2 characters." },
  email:   { regex: EMAIL_REGEX, msg: "Please enter a valid email address." },
  subject: { min: 3,  msg: "Subject must be at least 3 characters." },
  message: { min: 10, msg: "Message must be at least 10 characters." },
};

// ─── Validation helpers ───────────────────────────────────────────────────────
function validateField(id) {
  const el    = document.getElementById(id);
  const errEl = document.getElementById(`${id}-err`);
  const rule  = RULES[id];
  const value = el.value.trim();

  let valid = true;

  if (rule.regex) {
    valid = rule.regex.test(value);
  } else if (rule.min !== undefined) {
    valid = value.length >= rule.min;
  }

  el.classList.toggle("error", !valid);
  errEl.textContent = valid ? "" : rule.msg;
  return valid;
}

function clearField(id) {
  const el    = document.getElementById(id);
  const errEl = document.getElementById(`${id}-err`);
  el.classList.remove("error");
  errEl.textContent = "";
}

// Live validation: remove error on input
Object.keys(RULES).forEach((id) => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener("input", () => {
      if (el.classList.contains("error")) validateField(id);
    });
  }
});

// ─── Form submission ──────────────────────────────────────────────────────────
function submitContact(e) {
  e.preventDefault();

  // Validate all fields
  const allValid = Object.keys(RULES)
    .map((id) => validateField(id))
    .every(Boolean);

  if (!allValid) return;

  // Build message object
  const message = {
    id:      Date.now().toString(36) + Math.random().toString(36).slice(2),
    fname:   document.getElementById("fname").value.trim(),
    lname:   document.getElementById("lname").value.trim(),
    email:   document.getElementById("email").value.trim(),
    subject: document.getElementById("subject").value.trim(),
    message: document.getElementById("message").value.trim(),
    date:    new Date().toISOString(),
  };

  // Save to localStorage
  const existing = (() => {
    try { return JSON.parse(localStorage.getItem("portfolio_messages")) || []; }
    catch { return []; }
  })();
  existing.push(message);
  localStorage.setItem("portfolio_messages", JSON.stringify(existing));

  // Reset form
  document.getElementById("contactForm").reset();
  Object.keys(RULES).forEach((id) => clearField(id));

  // Show success
  const success = document.getElementById("formSuccess");
  success.classList.add("show");
  setTimeout(() => success.classList.remove("show"), 5000);
}

// ─── Expose global for inline onsubmit ───────────────────────────────────────
window.submitContact = submitContact;
