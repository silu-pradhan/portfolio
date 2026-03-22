# santanu pradhan — Personal Portfolio Website

A fully responsive personal portfolio website with an admin dashboard.
Built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** — no frameworks or build tools required.

---

## 📁 Folder Structure

```
portfolio/
│
├── index.html                 # Main entry point
│
├── css/
│   ├── variables.css          # CSS custom properties (design tokens)
│   ├── reset.css              # Normalize & base element resets
│   ├── layout.css             # Shared layout, typography, utilities, buttons
│   ├── navbar.css             # Navigation bar & mobile menu
│   ├── hero.css               # Hero section & entrance animations
│   ├── sections.css           # About, Skills, Projects, Contact, Footer
│   └── admin.css              # Admin login modal & admin dashboard panel
│
├── js/
│   ├── main.js                # Navbar scroll, mobile menu, reveal, skill bars
│   ├── contact.js             # Contact form validation & localStorage save
│   └── admin.js               # Admin auth, dashboard render, message CRUD
│
├── assets/
│   └── images/                # (Add your images here)
│
└── README.md                  # This file
```

---

## 🚀 How to Run

Just open `index.html` in any modern browser — no server or build step needed.

```bash
# Option 1: Direct open
open portfolio/index.html

# Option 2: VS Code Live Server
# Right-click index.html → "Open with Live Server"

# Option 3: Python simple server
cd portfolio
python -m http.server 3000
# Then visit http://localhost:3000
```

---

## 🔒 Admin Access

| Field    | Value        |
|----------|--------------|
| Username | `admin`      |
| Password | `Admin@2025` |

> Credentials are **hardcoded** in `js/admin.js`. No database is used.

### How it works
1. Click the **🔒 Admin** button in the navbar
2. Enter the credentials above
3. The **Admin Dashboard** opens showing:
   - Stats (total messages, today's count, unique senders, last message date)
   - Full message table with delete per-row or "Clear All"
4. All data is read from and written to **`localStorage`**

---

## 📬 Contact Form

- All fields are **client-side validated** (required, email format, min length)
- Valid submissions are saved to **`localStorage`** under the key `portfolio_messages`
- Messages persist across sessions and appear instantly in the Admin Dashboard
- A green success banner appears on submission

---

## 🎨 Features

| Feature | Detail |
|---|---|
| **Responsive** | Mobile, tablet, desktop — fluid grid + hamburger menu |
| **Dark luxury UI** | Gold accent palette, noise texture, radial gradients |
| **Scroll animations** | IntersectionObserver-powered reveal on all sections |
| **Animated skill bars** | Triggered when scrolled into view |
| **Admin modal** | Backdrop blur login with shake-on-error animation |
| **Admin dashboard** | Stats cards + sortable messages table |
| **No dependencies** | Pure HTML/CSS/JS, zero npm packages |

---

## 🛠 Technologies

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Grid, Flexbox, Animations, Backdrop-filter
- **JavaScript (ES6+)** — IntersectionObserver, localStorage, DOM manipulation
- **Google Fonts** — Playfair Display, DM Sans, JetBrains Mono

---

## 📝 Customisation

1. **Personal info** — Edit name, bio, email, location in `index.html`
2. **Projects** — Update the `.project-card` blocks in `index.html`
3. **Skills** — Change `data-w` percentages and labels in the skill cards
4. **Admin credentials** — Edit `ADMIN_CREDS` in `js/admin.js`
5. **Colors** — Tweak CSS variables in `css/variables.css`
