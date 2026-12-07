document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  // Scroll Reveal Animations
  const revealElements = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window && revealElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  // Stay Tuned Notification Form
  const notifyForm = document.getElementById("notifyForm");
  const emailInput = document.getElementById("delegateEmail");
  const formFeedback = document.getElementById("formFeedback");

  if (notifyForm && emailInput && formFeedback) {
    notifyForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      formFeedback.classList.remove("is-success", "is-error");

      if (!emailPattern.test(email)) {
        formFeedback.textContent = "Please enter a valid email address to receive CTMUN 2027 updates.";
        formFeedback.classList.add("is-error");
        emailInput.focus();
        return;
      }

      formFeedback.textContent = `Thank you! We will notify ${email} as soon as CTMUN 2027 registrations open.`;
      formFeedback.classList.add("is-success");
      notifyForm.reset();
    });
  }
});
