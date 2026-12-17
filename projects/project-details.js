const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const params = new URLSearchParams(window.location.search);
const requestedSlug = params.get("project");

const setText = (id, text) => {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = text;
  }
};

async function loadProject() {
  if (!requestedSlug) {
    setText("project-title", "Project not specified");
    setText("project-summary", "Return to the portfolio and select a project.");
    return;
  }

  try {
    const response = await fetch("../portfolio.html");
    if (!response.ok) {
      throw new Error("Could not load portfolio project data.");
    }

    const html = await response.text();
    const documentFragment = new DOMParser().parseFromString(html, "text/html");
    const cards = [...documentFragment.querySelectorAll(".projects-grid .project-card")];
    const card = cards.find((candidate) => {
      const title = candidate.querySelector("h3")?.textContent.trim() || "";
      return slugify(title) === requestedSlug;
    });

    if (!card) {
      setText("project-title", "Project not found");
      setText("project-summary", "The selected project could not be found.");
      return;
    }

    const title = card.querySelector("h3")?.textContent.trim() || "Project";
    const summary = card.querySelector("p")?.textContent.trim().replace(/\s+/g, " ") || "";
    const image = card.querySelector("img");
    const imageSource = image?.getAttribute("src") || "";
    const tags = [...card.querySelectorAll(".tag-list li")].map((tag) => tag.textContent.trim());

    setText("project-title", title);
    setText("project-summary", summary);
    setText("project-overview", summary);
    setText("project-scope", `The project scope shown on the portfolio card covers ${summary}`);
    document.title = `${title} | Hossam Mamdouh`;

    const category = tags.length ? tags.slice(0, 2).join(" · ") : "Engineering Project";
    setText("project-category", category);

    const projectImage = document.getElementById("project-image");
    projectImage.src = `../${imageSource}`;
    projectImage.alt = image?.alt || title;

    const tagsContainer = document.getElementById("project-tags");
    tagsContainer.replaceChildren();
    tags.forEach((tag) => {
      const item = document.createElement("li");
      item.textContent = tag;
      tagsContainer.appendChild(item);
    });

    const toolsContainer = document.getElementById("project-tools");
    toolsContainer.replaceChildren();
    tags.forEach((tag) => {
      const item = document.createElement("li");
      item.textContent = tag;
      toolsContainer.appendChild(item);
    });
  } catch (error) {
    setText("project-title", "Unable to load project");
    setText("project-summary", error.message);
  }
}

loadProject();
