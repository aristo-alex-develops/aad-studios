const sidebar = document.querySelector("#sidebar");
const mobileMenu = document.querySelector("#mobile-menu");
const promptInput = document.querySelector("#prompt");
const generateButton = document.querySelector("#generate-button");
const generationModal = document.querySelector("#generation-modal");
const generationPreview = document.querySelector("#generation-preview");
const generationStatus = document.querySelector("#generation-status");
const toast = document.querySelector("#toast");

mobileMenu.addEventListener("click", () => {
  const open = sidebar.classList.toggle("is-open");
  mobileMenu.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-item[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item[data-view]").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    const createView = document.querySelector("#create-view");
    const libraryView = document.querySelector("#library-view");
    const isCreate = button.dataset.view === "create";
    createView.hidden = !isCreate;
    libraryView.hidden = isCreate;
    sidebar.classList.remove("is-open");
  });
});

document.querySelectorAll(".mode-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".mode-tab").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
  });
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".creation-card").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.type !== filter;
    });
  });
});

document.querySelectorAll(".favorite").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("is-favorite");
    button.textContent = button.classList.contains("is-favorite") ? "♥" : "♡";
  });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelector("#enhance-button").addEventListener("click", () => {
  const current = promptInput.value.trim();
  promptInput.value = current
    ? `${current}, cinematic composition, dramatic natural light, highly detailed, 8k`
    : "A cinematic surreal world, dramatic natural light, highly detailed, 8k";
  promptInput.focus();
  showToast("Prompt enhanced");
});

document.querySelector("#attach-button").addEventListener("click", () => {
  document.querySelector("#reference-input").click();
});

document.querySelector("#reference-input").addEventListener("change", (event) => {
  if (event.target.files.length) showToast(`${event.target.files[0].name} added as reference`);
});

const options = {
  "style-button": ["Cinematic", "Photoreal", "Illustration", "3D Render"],
  "ratio-button": ["16:9", "1:1", "4:5", "9:16"],
  "quality-button": ["High", "Ultra", "Fast"],
};

Object.entries(options).forEach(([id, values]) => {
  const button = document.querySelector(`#${id}`);
  const value = button.querySelector("strong");
  button.addEventListener("click", () => {
    const current = values.indexOf(value.textContent);
    value.textContent = values[(current + 1) % values.length];
  });
});

generateButton.addEventListener("click", () => {
  const prompt = promptInput.value.trim();
  if (!prompt) {
    promptInput.focus();
    showToast("Describe an idea to begin");
    return;
  }

  generationModal.hidden = false;
  generationPreview.className = "generation-preview";
  generationPreview.innerHTML = "<span>✦</span>";
  generationStatus.textContent = "Generating...";
  generateButton.disabled = true;

  window.setTimeout(() => {
    generationPreview.className = "generation-preview is-done";
    generationPreview.style.backgroundImage = 'url("assets/cosmic-silence.svg")';
    generationStatus.textContent = "Your creation is ready";
    generateButton.disabled = false;
  }, 1800);
});

document.querySelector("#modal-close").addEventListener("click", () => {
  generationModal.hidden = true;
});

generationModal.addEventListener("click", (event) => {
  if (event.target === generationModal) generationModal.hidden = true;
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key === "Enter") generateButton.click();
  if (event.key === "Escape") {
    generationModal.hidden = true;
    sidebar.classList.remove("is-open");
  }
});

document.querySelector("#help-button").addEventListener("click", () => showToast("Help center opening soon"));
