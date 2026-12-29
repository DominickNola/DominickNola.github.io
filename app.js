/**
 * Live Performance Stack — Data & Interactive Controls
 *
 * To swap a screenshot later, replace assets/<id>.jpg with your new image.
 * To add a new repo, append an entry to PROJECTS below.
 */
const PROJECTS = [
  {
    id: "orbital-crate-miner",
    index: "01",
    stage: "prep",
    stageLabel: "PREP",
    accent: "teal",
    name: "Orbital Crate Miner",
    description:
      "Deterministic Loopmasters & MIDI groove extractor, sound/rhythm pill verifier, and Pioneer DJS-1000 24-bit WAV scene kit builder for Orbital.",
    tags: ["DJS-1000", "TB-03", "DSP / WAV", "SMF MIDI"],
    image: "assets/orbital-crate-miner.jpg",
    liveUrl: "https://dominicknola.github.io/orbital-crate-miner/",
    repoUrl: "https://github.com/DominickNola/orbital-crate-miner",
  },
  {
    id: "spaceprint",
    index: "02",
    stage: "prep",
    stageLabel: "PREP",
    accent: "teal",
    name: "Spaceprint",
    description:
      "Tactile iPad impulse response field recorder and Ableton Live 12 / Max for Live wireless convolution receiver for capturing real architectural spaces.",
    tags: ["IPAD / IOS", "ABLETON M4L", "IR CAPTURE", "LAN SYNC"],
    image: "assets/spaceprint.jpg",
    liveUrl: "https://dominicknola.github.io/spaceprint/",
    repoUrl: "https://github.com/DominickNola/spaceprint",
  },
  {
    id: "inessa-harmonic-workstation",
    index: "03",
    stage: "perform",
    stageLabel: "PERFORM",
    accent: "orange",
    name: "Inessa Harmonic Workstation",
    description:
      "O(1) 3D harmonic corridor, 16-glyph modulation matrix, zero-crossing Salamander Grand Piano, and WebMIDI Ch 1–6 functional-harmony engine.",
    tags: ["WEBMIDI", "3D CORRIDOR", "O(1) HARMONY", "SALAMANDER"],
    image: "assets/inessa-harmonic-workstation.jpg",
    liveUrl: "https://dominicknola.github.io/inessa-harmonic-workstation/",
    repoUrl: "https://github.com/DominickNola/inessa-harmonic-workstation",
  },
  {
    id: "djs-orbital-controller",
    index: "04",
    stage: "perform",
    stageLabel: "PERFORM",
    accent: "orange",
    name: "Orbital Console",
    description:
      "CDJ-3000 Pro DJ Link synced touchscreen arranger and 16-channel polyphonic DSP macro hub driving Pioneer DJS-1000, Roland TB-03, and Hydrasynth Deluxe.",
    tags: ["PRO DJ LINK", "DJS-1000", "TB-03", "HYDRASYNTH"],
    image: "assets/djs-orbital-controller.jpg",
    liveUrl: "https://dominicknola.github.io/djs-orbital-controller/",
    repoUrl: "https://github.com/DominickNola/djs-orbital-controller",
  },
  {
    id: "prolink-stage",
    index: "05",
    stage: "stage",
    stageLabel: "STAGE",
    accent: "ink",
    name: "Prolink Stage",
    description:
      "Live Pioneer CDJ-3000 & DJS-1000 Pro DJ Link 2-deck video mixer, RMX GPU stage FX rack, set cue crate, and 4-corner WebGL2 projection mapper.",
    tags: ["PRO DJ LINK", "WEBGL2", "2-DECK VJ", "MACOS"],
    image: "assets/prolink-stage.jpg",
    liveUrl: "https://dominicknola.github.io/prolink-stage/",
    repoUrl: "https://github.com/DominickNola/prolink-stage",
  },
  {
    id: "miami-night-out",
    index: "06",
    stage: "stage",
    stageLabel: "STAGE",
    accent: "ink",
    name: "Sulu — Miami Night Out",
    description:
      "Sound and motion machine — modular p5.js stage engine with deterministic beat clock, 10-move IK dancer crew, blueprint scenes, and live cue hooks.",
    tags: ["P5.JS", "2D IK RIG", "BEAT CLOCK", "STAGE"],
    image: "assets/miami-night-out.jpg",
    liveUrl: "https://dominicknola.github.io/miami-night-out/",
    repoUrl: "https://github.com/DominickNola/miami-night-out",
  },
];

const gridEl = document.getElementById("stack-grid");
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const chainGroups = Array.from(document.querySelectorAll(".chain-group"));
const chainNodes = Array.from(document.querySelectorAll(".chain-node"));

const lightbox = document.getElementById("lightbox");
const lightboxBackdrop = document.getElementById("lightbox-backdrop");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxStage = document.getElementById("lightbox-stage");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxDesc = document.getElementById("lightbox-desc");
const lightboxLaunch = document.getElementById("lightbox-launch");
const lightboxRepo = document.getElementById("lightbox-repo");

let activeStage = "all";
let highlightedId = null;

function createCard(project) {
  const article = document.createElement("article");
  article.className = "project-card";
  article.id = `card-${project.id}`;
  article.dataset.id = project.id;
  article.dataset.stage = project.stage;

  const dotClass =
    project.accent === "orange"
      ? "dot-orange"
      : project.accent === "teal"
        ? "dot-teal"
        : "dot-ink";

  const tagsMarkup = project.tags
    .map((tag) => `<span class="tag-pill">${tag}</span>`)
    .join("");

  article.innerHTML = `
    <div class="card-topbar">
      <div class="card-stage-label">
        <span class="dot ${dotClass}" aria-hidden="true"></span>
        <span>${project.stageLabel} // ${project.index}</span>
      </div>
      <button
        type="button"
        class="card-expand-btn"
        data-expand="${project.id}"
        aria-label="Inspect ${project.name} screenshot"
      >
        INSPECT &#8599;
      </button>
    </div>

    <div class="card-screen-wrap">
      <button
        type="button"
        class="card-screen-trigger"
        data-expand="${project.id}"
        aria-label="Open full-size preview of ${project.name}"
      >
        <div class="card-screen-viewport">
          <img
            src="${project.image}"
            alt="${project.name} interface screenshot"
            loading="lazy"
            decoding="async"
          />
        </div>
      </button>
    </div>

    <div class="card-body">
      <div class="card-title-row">
        <h2 class="card-title">${project.name}</h2>
      </div>
      <p class="card-desc">${project.description}</p>
      <div class="card-tags">${tagsMarkup}</div>
    </div>

    <div class="card-footer">
      <div class="vent-mark" aria-hidden="true">
        <span class="vent-bars"><i></i><i></i><i></i><i></i><i></i><i></i></span>
        <span class="dot ${dotClass}"></span>
      </div>
      <div class="card-actions">
        <a
          class="btn-launch"
          href="${project.liveUrl}"
          target="_blank"
          rel="noopener noreferrer"
          id="launch-${project.id}"
        >
          LAUNCH APP <span aria-hidden="true">&#8599;</span>
        </a>
        <a
          class="btn-repo"
          href="${project.repoUrl}"
          target="_blank"
          rel="noopener noreferrer"
          id="repo-${project.id}"
        >
          REPO
        </a>
      </div>
    </div>
  `;

  const img = article.querySelector("img");
  img.addEventListener("error", () => {
    const viewport = article.querySelector(".card-screen-viewport");
    viewport.innerHTML = `
      <div class="screen-fallback">
        <span>${project.name.toUpperCase()}</span>
        <span>DROP assets/${project.id}.jpg</span>
      </div>
    `;
  });

  article.querySelectorAll("[data-expand]").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(project));
  });

  return article;
}

function renderGrid() {
  gridEl.innerHTML = "";
  PROJECTS.forEach((project) => {
    gridEl.appendChild(createCard(project));
  });
}

function applyStageFilter(stage) {
  activeStage = stage;

  filterButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.stage === stage);
  });

  chainGroups.forEach((group) => {
    const matches = stage === "all" || group.dataset.stageGroup === stage;
    group.classList.toggle("is-dimmed", !matches);
  });

  const cards = gridEl.querySelectorAll(".project-card");
  cards.forEach((card) => {
    const matches = stage === "all" || card.dataset.stage === stage;
    card.classList.toggle("is-hidden", !matches);
  });

  if (highlightedId) {
    const activeProject = PROJECTS.find((p) => p.id === highlightedId);
    if (activeProject && stage !== "all" && activeProject.stage !== stage) {
      setHighlighted(null);
    }
  }
}

function setHighlighted(id, shouldScroll = false) {
  highlightedId = id;

  chainNodes.forEach((node) => {
    node.classList.toggle("is-active", node.dataset.target === id);
  });

  gridEl.querySelectorAll(".project-card").forEach((card) => {
    card.classList.toggle("is-highlighted", card.dataset.id === id);
  });

  if (id && shouldScroll) {
    const targetCard = document.getElementById(`card-${id}`);
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
}

function openLightbox(project) {
  lightboxStage.textContent = `${project.stageLabel} // ${project.index}`;
  lightboxTitle.textContent = project.name;
  lightboxImg.src = project.image;
  lightboxImg.alt = `${project.name} full-size interface preview`;
  lightboxDesc.textContent = project.description;
  lightboxLaunch.href = project.liveUrl;
  lightboxRepo.href = project.repoUrl;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

/* Bind filter controls */
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    applyStageFilter(btn.dataset.stage);
  });
});

/* Bind signal chain nodes */
chainNodes.forEach((node) => {
  const targetId = node.dataset.target;

  node.addEventListener("mouseenter", () => {
    if (!highlightedId) {
      const card = document.getElementById(`card-${targetId}`);
      if (card) card.classList.add("is-highlighted");
    }
  });

  node.addEventListener("mouseleave", () => {
    if (!highlightedId) {
      const card = document.getElementById(`card-${targetId}`);
      if (card) card.classList.remove("is-highlighted");
    }
  });

  node.addEventListener("click", () => {
    const project = PROJECTS.find((p) => p.id === targetId);
    if (!project) return;

    if (activeStage !== "all" && activeStage !== project.stage) {
      applyStageFilter("all");
    }

    if (highlightedId === targetId) {
      setHighlighted(null);
    } else {
      setHighlighted(targetId, true);
    }
  });
});

/* Bind lightbox dismissal */
lightboxBackdrop.addEventListener("click", closeLightbox);
lightboxClose.addEventListener("click", closeLightbox);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !lightbox.hidden) {
    closeLightbox();
  }
});

renderGrid();
