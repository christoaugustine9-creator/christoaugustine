/* Portfolio interactivity - plain JavaScript */

// Shortcuts for selecting elements
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* 1. Mobile hamburger menu
   (smooth scrolling is done in CSS with scroll-behavior: smooth) */
const menuButton = $("#menu-toggle");
const navLinks = $("#nav-links");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuButton.textContent = open ? "✕" : "☰";
}
menuButton.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.addEventListener("click", (event) => {
  if (event.target.tagName === "A") setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

/* 2. Dark / light mode (the choice is remembered if the browser allows it) */
const themeButton = $("#theme-toggle");

function setTheme(theme) {
  const dark = theme === "dark";
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = dark ? "☀" : "☾";
  themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}
let savedTheme = "dark";
try { savedTheme = localStorage.getItem("theme") || "dark"; } catch (e) {}
setTheme(savedTheme);

themeButton.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

/* 3. Typing animation. Edit these phrases. */
const phrases = ["learning to code", "building small projects", "exploring web development", "a curious problem solver"];
const typing = $("#typing");
let phraseIndex = 0;
let letterCount = 0;
let deleting = false;

function type() {
  const phrase = phrases[phraseIndex];
  letterCount += deleting ? -1 : 1;
  typing.textContent = phrase.slice(0, letterCount);

  let delay = deleting ? 45 : 90;
  if (!deleting && letterCount === phrase.length) {
    deleting = true;
    delay = 1500;                       // pause on the full phrase
  } else if (deleting && letterCount === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
  }
  setTimeout(type, delay);
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typing.textContent = "";
  type();
}

/* 4. Reveal elements as they scroll into view */
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  $$(".reveal").forEach((element) => observer.observe(element));
}

/* 5. Active navigation link and back-to-top button */
const toTop = $("#to-top");
const links = $$(".nav-links a");

function onScroll() {
  let current = "home";
  links.forEach((link) => {
    const section = $(link.getAttribute("href"));
    if (section.getBoundingClientRect().top <= 150) current = section.id;
  });
  // The last section may be too short to reach the top of the screen
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) current = "contact";

  links.forEach((link) => {
    const active = link.getAttribute("href") === "#" + current;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
  toTop.classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll);
onScroll();
toTop.addEventListener("click", () => window.scrollTo({ top: 0 }));

/* 6. Achievement filters */
$$(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    $$(".filter").forEach((other) => {
      other.classList.toggle("active", other === button);
      other.setAttribute("aria-pressed", other === button);
    });
    $$(".achievement").forEach((card) => {
      const filter = button.dataset.filter;
      card.hidden = filter !== "all" && card.dataset.category !== filter;
      card.classList.add("visible");
    });
  });
});

/* 7. Project cards: click to highlight */
$$(".project").forEach((card) => {
  card.addEventListener("click", () => {
    const wasSelected = card.classList.contains("selected");
    $$(".project").forEach((other) => other.classList.remove("selected"));
    if (!wasSelected) card.classList.add("selected");
  });
});

/* 8. Placeholder links: show a reminder until a real href is added */
let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}
$$("[data-placeholder]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      showToast("Coming soon: add the " + link.dataset.placeholder + " in index.html");
    }
  });
});

/* 9. Certificate and proof preview popup */
const modal = $("#modal");
$$(".preview").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    $("#modal-title").textContent = button.dataset.title;
    $("#modal-image").src = button.dataset.image || image.getAttribute("src");
    $("#modal-image").alt = button.dataset.title + " preview";
    modal.showModal();
  });
});
$("#modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();   // click on the dark background
});

/* 10. Contact form validation. Nothing is sent: there is no server. */
const form = $("#contact-form");
const mailLink = $("#mail-link");

// Each rule returns an error message, or "" when the value is fine
const rules = {
  name: (value) => value.length < 2 ? "Please enter your name." : "",
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Please enter a valid email address.",
  subject: (value) => value.length < 3 ? "Subject needs at least 3 characters." : "",
  message: (value) => value.length < 10 ? "Message needs at least 10 characters." : ""
};

function validateField(field) {
  const error = rules[field.id](field.value.trim());
  $("#" + field.id + "-error").textContent = error;
  field.classList.toggle("invalid", error !== "");
  field.setAttribute("aria-invalid", error !== "");
  return error === "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [...form.querySelectorAll("input, textarea")];
  const results = fields.map(validateField);   // check every field
  const valid = results.every(Boolean);

  $("#form-status").textContent = valid
    ? "Your message looks good, but it has NOT been sent. Use the link below to send it by email."
    : "Please fix the fields marked above.";
  mailLink.hidden = !valid;

  if (valid) {
    const to = "your.email@example.com";       // change to your email
    const body = form.elements.message.value + "\n\nFrom: " + form.elements.name.value + " (" + form.elements.email.value + ")";
    mailLink.href = "mailto:" + to + "?subject=" + encodeURIComponent(form.elements.subject.value) + "&body=" + encodeURIComponent(body);
  } else {
    fields[results.indexOf(false)].focus();
  }
});
form.addEventListener("input", (event) => {
  mailLink.hidden = true;
  $("#form-status").textContent = "";
  if (event.target.classList.contains("invalid")) validateField(event.target);
});

/* 11. Current year in the footer */
$("#year").textContent = new Date().getFullYear();
