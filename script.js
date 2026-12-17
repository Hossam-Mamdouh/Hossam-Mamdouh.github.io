const revealElements = document.querySelectorAll(".reveal");
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

if (!("IntersectionObserver" in window)) {
  revealElements.forEach((element) => {
    element.classList.add("is-visible");
  });
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
}

const projectFilters = document.querySelectorAll(".project-filter-button");
const projectCards = document.querySelectorAll(".projects-grid .project-card");

if (projectFilters.length && projectCards.length) {
  projectCards.forEach((card) => {
    const cardText = card.textContent.toLowerCase();
    const categories = ["all"];

    if (cardText.includes("pcb design")) {
      categories.push("pcb");
    }

    if (
      !cardText.includes("pcb") &&
      (
        cardText.includes("embedded systems") ||
        cardText.includes("arduino") ||
        cardText.includes("esp32") ||
        cardText.includes("stm32") ||
        cardText.includes("iot") ||
        cardText.includes("automation") ||
        cardText.includes("sensor")
      )
    ) {
      categories.push("embedded");
    }

    card.dataset.categories = categories.join(" ");
  });

  projectFilters.forEach((filterButton) => {
    filterButton.addEventListener("click", () => {
      const selectedFilter = filterButton.dataset.filter;

      projectFilters.forEach((button) => {
        const isActive = button === filterButton;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });

      projectCards.forEach((card) => {
        card.hidden = !card.dataset.categories.split(" ").includes(selectedFilter);
      });
    });
  });
}

projectCards.forEach((card) => {
  const title = card.querySelector("h3")?.textContent.trim() || "";
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  if (!card.dataset.projectUrl) {
    card.dataset.projectUrl = title === "STM32-based Industrial Motor Controller"
      ? "projects/stm32-industrial-motor-controller.html"
      : `projects/project-detail.html?project=${slug}`;
  }

  card.classList.add("project-card-link");
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "link");
  card.setAttribute("aria-label", `View complete details for ${title}`);

  if (!card.querySelector(".project-detail-link")) {
    const detailLink = document.createElement("span");
    detailLink.className = "project-detail-link";
    detailLink.innerHTML = 'View project details <span aria-hidden="true">→</span>';
    card.appendChild(detailLink);
  }

  const openProject = () => {
    window.location.href = card.dataset.projectUrl;
  };

  card.addEventListener("click", openProject);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject();
    }
  });
});
