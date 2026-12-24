"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const themeToggle = document.querySelector(".theme-toggle");
  const backToTop = document.querySelector(".back-to-top");
  const typedRole = document.querySelector("#typed-role");
  const form = document.querySelector("#contact-form");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const updateScrollState = () => {
    const scrollPosition = window.scrollY + 120;
    header.classList.toggle("scrolled", window.scrollY > 20);
    backToTop.classList.toggle("visible", window.scrollY > 500);

    let activeSection = "home";
    document.querySelectorAll("main section[id]").forEach((section) => {
      if (section.offsetTop <= scrollPosition) activeSection = section.id;
    });
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${activeSection}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  window.addEventListener("scroll", updateScrollState, { passive: true });
  window.addEventListener("resize", updateScrollState);
  updateScrollState();

  const closeMenu = () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    menuToggle.innerHTML = `<i class="fa-solid fa-${isOpen ? "xmark" : "bars"}" aria-hidden="true"></i>`;
    navMenu.classList.toggle("open", isOpen);
  });
  navLinks.forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const savedTheme = localStorage.getItem("monika-portfolio-theme");
  if (savedTheme === "light") document.documentElement.dataset.theme = "light";
  const updateThemeButton = () => {
    const isLight = document.documentElement.dataset.theme === "light";
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
    themeToggle.innerHTML = `<i class="fa-regular fa-${isLight ? "moon" : "sun"}" aria-hidden="true"></i>`;
  };
  updateThemeButton();
  themeToggle.addEventListener("click", () => {
    const isLight = document.documentElement.dataset.theme === "light";
    if (isLight) delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = "light";
    localStorage.setItem("monika-portfolio-theme", isLight ? "dark" : "light");
    updateThemeButton();
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const roles = ["Aspiring Data Analyst", "Python Enthusiast", "Data Visualization Enthusiast"];
  if (typedRole && !reducedMotion) {
    let roleIndex = 0;
    let characterIndex = roles[0].length;
    let deleting = false;
    const typeNext = () => {
      const role = roles[roleIndex];
      typedRole.textContent = role.slice(0, characterIndex);
      if (!deleting && characterIndex === role.length) {
        deleting = true;
        window.setTimeout(typeNext, 1600);
        return;
      }
      if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
      characterIndex += deleting ? -1 : 1;
      window.setTimeout(typeNext, deleting ? 45 : 75);
    };
    window.setTimeout(() => {
      deleting = true;
      typeNext();
    }, 2200);
  }

  document.querySelector("#copyright-year").textContent = String(new Date().getFullYear());

  const fieldRules = {
    name: { element: document.querySelector("#contact-name"), error: document.querySelector("#name-error"), message: "Please enter at least 2 characters." },
    email: { element: document.querySelector("#contact-email"), error: document.querySelector("#email-error"), message: "Please enter a valid email address." },
    subject: { element: document.querySelector("#contact-subject"), error: document.querySelector("#subject-error"), message: "Please enter a subject (at least 3 characters)." },
    message: { element: document.querySelector("#contact-message"), error: document.querySelector("#message-error"), message: "Please enter a message (at least 10 characters)." }
  };
  const formStatus = document.querySelector("#form-status");

  Object.values(fieldRules).forEach(({ element, error, message }) => {
    element.addEventListener("input", () => {
      if (element.validity.valid) {
        element.removeAttribute("aria-invalid");
        error.textContent = "";
      } else if (element.value) {
        element.setAttribute("aria-invalid", "true");
        error.textContent = message;
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalidField = null;
    Object.values(fieldRules).forEach(({ element, error, message }) => {
      const valid = element.validity.valid;
      element.setAttribute("aria-invalid", String(!valid));
      error.textContent = valid ? "" : message;
      if (!valid && !firstInvalidField) firstInvalidField = element;
    });

    if (firstInvalidField) {
      formStatus.textContent = "Please correct the highlighted fields.";
      firstInvalidField.focus();
      return;
    }

    formStatus.textContent = "Your details look good. No message was sent; please use the email link to contact Monika.";
  });
});
