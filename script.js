const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
  siteNav.classList.toggle("is-open", !expanded);
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    siteNav.classList.remove("is-open");
  });
});

const filterButtons = document.querySelectorAll(".filter-button");
const workCards = document.querySelectorAll(".work-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    workCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const workDialog = document.querySelector(".work-dialog");
const dialogImage = workDialog.querySelector(".dialog-image");
const dialogTitle = workDialog.querySelector("#dialog-title");
const dialogDescription = workDialog.querySelector(".dialog-description");

workCards.forEach((card) => {
  card.addEventListener("click", () => {
    const image = card.querySelector("img");
    dialogImage.src = card.dataset.image;
    dialogImage.alt = image.alt;
    dialogTitle.textContent = card.dataset.title;
    dialogDescription.textContent = card.dataset.description;
    workDialog.showModal();
  });
});

workDialog.querySelector(".dialog-close").addEventListener("click", () => {
  workDialog.close();
});

workDialog.addEventListener("click", (event) => {
  if (event.target === workDialog) workDialog.close();
});

const enquiryForm = document.querySelector("#enquiry-form");
const formFeedback = document.querySelector("#form-feedback");

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!enquiryForm.reportValidity()) return;

  const fields = new FormData(enquiryForm);
  const subject = `Project enquiry — ${fields.get("name")}`;
  const message = [
    `Name: ${fields.get("name")}`,
    `Email: ${fields.get("email")}`,
    `Contact number: ${fields.get("phone") || "Not provided"}`,
    `Company / brand: ${fields.get("company") || "Not provided"}`,
    `Service required: ${fields.get("service")}`,
    `Estimated budget: ${fields.get("budget") || "Not provided"}`,
    `Project timeline: ${fields.get("timeline") || "Not provided"}`,
    `Reference link: ${fields.get("reference") || "Not provided"}`,
    "",
    "Project description:",
    fields.get("description"),
  ].join("\n");
  const mailto = `mailto:alexaristo0@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  formFeedback.textContent = "Your email app should open with the enquiry prepared. It has not been sent yet — review the message and press Send in your email app.";
  window.location.href = mailto;
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealTargets = document.querySelectorAll(
    ".about-layout, .principles, .section-heading-row, .service-item, .work-card, .process-list li, .impact-list, .contact-layout"
  );
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((target) => {
    target.setAttribute("data-reveal", "");
    revealObserver.observe(target);
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  siteNav.classList.remove("is-open");
});
