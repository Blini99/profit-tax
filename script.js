// ========================
// MENU (3 VIJAT)
// ========================
const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav-menu");

if (toggle && nav) {
  toggle.onclick = () => {
    nav.classList.toggle("active");
  };
}

// ========================
// DARK MODE
// ========================
const darkBtn = document.getElementById("dark-toggle");

if (darkBtn) {
  darkBtn.onclick = () => {
    document.body.classList.toggle("dark");

    localStorage.setItem(
      "theme",
      document.body.classList.contains("dark") ? "dark" : "light"
    );
  };
}

// load dark mode
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

// ========================
// LANGUAGE (REAL SWITCH)
// ========================
const langSelect = document.getElementById("lang-toggle");

function setLanguage(lang) {
  const elements = document.querySelectorAll("[data-sq]");

  elements.forEach(el => {
    const text = el.getAttribute("data-" + lang);
    if (text) {
      el.textContent = text;
    }
  });

  localStorage.setItem("lang", lang);
}

if (langSelect) {
  langSelect.addEventListener("change", () => {
    setLanguage(langSelect.value);
  });
}

// load language
const savedLang = localStorage.getItem("lang") || "sq";
setLanguage(savedLang);

if (langSelect) {
  langSelect.value = savedLang;
}

// ========================
// CONTACT FORM
// ========================
const form = document.getElementById("contact-form");
const msg = document.getElementById("success-msg");

if (form && msg) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    msg.style.display = "block";
    form.reset();

    setTimeout(() => {
      msg.style.display = "none";
    }, 3000);
  });
}