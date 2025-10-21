document.addEventListener("DOMContentLoaded", () => {
  /* === CONTACT FORM VALIDATION (only runs if form exists) === */
  const form = document.getElementById("contactForm");
  const successMsg = document.querySelector("[data-testid='test-contact-success']");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      const fields = ["name", "email", "subject", "message"];
      fields.forEach((field) => {
        const input = document.querySelector(`[data-testid='test-contact-${field}']`);
        const error = document.querySelector(`[data-testid='test-contact-error-${field}']`);
        if (!input || !error) return; // safety check

        error.textContent = "";

        // Required check
        if (!input.value.trim()) {
          error.textContent = `${field.charAt(0).toUpperCase() + field.slice(1)} is required.`;
          isValid = false;
        }

        // Email format check
        if (field === "email" && input.value.trim()) {
          const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
          if (!emailRegex.test(input.value)) {
            error.textContent = "Please enter a valid email.";
            isValid = false;
          }
        }

        // Message length check
        if (field === "message" && input.value.trim().length < 10) {
          error.textContent = "Message must be at least 10 characters.";
          isValid = false;
        }
      });

      if (isValid) {
        successMsg.textContent = "Message sent successfully!";
        form.reset();
        setTimeout(() => (successMsg.textContent = ""), 3000);
      }
    });
  }

  /* === NAVBAR ACTIVE LINK === */
  const currentPath = window.location.pathname.split("/").pop();
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
  const linkPath = link.getAttribute("href").split("/").pop();
  if (linkPath === currentPath) {
    link.classList.add("active");
  } else {
    link.classList.remove("active");
  }
});

  /* === HAMBURGER MENU === */
  const hamMenu = document.querySelector(".ham-menu");
  const offScreenMenu = document.querySelector(".off-screen-menu");

  if (hamMenu && offScreenMenu) {
    hamMenu.addEventListener("click", () => {
      hamMenu.classList.toggle("active");
      offScreenMenu.classList.toggle("active");
    });
  }

  function updateTime() {
        const now = Date.now();
        document.getElementById("current-time").textContent = now;
        document.getElementById("current-time").setAttribute("data-value", now);
      }
      updateTime();
      setInterval(updateTime, 1000); // updates every second
});
