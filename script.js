"use strict";
const items = [
  {
    "file": "HUB - Original Version.png",
    "title": "HUB — original interface"
  },
  {
    "file": "HUB - Restyle.png",
    "title": "HUB — restyle"
  },
  {
    "file": "Timesheets - Original Version.png",
    "title": "Timesheets — original interface"
  },
  {
    "file": "redesign 1.png",
    "title": "Timesheets — redesign concept 1"
  },
  {
    "file": "redesign 2.png",
    "title": "Timesheets — redesign concept 2"
  },
  {
    "file": "redesign 3.png",
    "title": "Timesheets — redesign concept 3"
  },
  {
    "file": "redesign 4.png",
    "title": "Timesheets — redesign concept 4"
  },
  {
    "file": "redesign 5.png",
    "title": "Timesheets — redesign concept 5"
  },
  {
    "file": "redesign 6.png",
    "title": "Timesheets — redesign concept 6"
  },
  {
    "file": "redesign 7.png",
    "title": "Timesheets — redesign concept 7"
  },
  {
    "file": "redesign 8.png",
    "title": "Timesheets — redesign concept 8"
  },
  {
    "file": "redesign 9.png",
    "title": "Timesheets — redesign concept 9"
  }
];
const stage = document.querySelector(".slideshow");
const slideImage = document.getElementById("slide-image");
const slideTitle = document.getElementById("slide-title");
const slideCount = document.getElementById("slide-count");
const slideLink = document.getElementById("slide-link");
const thumbs = document.getElementById("slide-thumbs");
let current = 0;
const buttons = items.map((item, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", `Show image ${index+1}: ${item.title}`);
  const img = document.createElement("img");
  img.src = item.file;
  img.alt = "";
  img.loading = "lazy";
  button.appendChild(img);
  button.addEventListener("click", () => show(index));
  thumbs.appendChild(button);
  return button;
});
function show(index){
  current = (index + items.length) % items.length;
  const item = items[current];
  slideImage.src = item.file;
  slideImage.alt = item.title;
  slideLink.setAttribute("aria-label", `Enlarge image: ${item.title}`);
  slideTitle.textContent = item.title;
  slideCount.textContent = `${String(current+1).padStart(2,'0')} / ${items.length}`;
  buttons.forEach((btn,i) => btn.setAttribute("aria-current", String(i===current)));
  buttons[current].scrollIntoView({block:"nearest",inline:"nearest",behavior:"auto"});
}
document.getElementById("slide-prev").addEventListener("click", () => show(current-1));
document.getElementById("slide-next").addEventListener("click", () => show(current+1));
stage.addEventListener("keydown", event => {
  if(event.key === "ArrowLeft" || event.key === "ArrowRight"){
    event.preventDefault();show(current + (event.key === "ArrowRight" ? 1 : -1));
  }
});
show(0);

// Slideshow / tiled-grid view switch. Images are local; no network is needed.
const grid = document.getElementById("ux-grid");
const slideshowButton = document.getElementById("gallery-slideshow-btn");
const gridButton = document.getElementById("gallery-grid-btn");
for (const item of items) {
  const tile = document.createElement("figure");
  tile.className = "ux-tile";
  const link = document.createElement("button");
  link.type = "button";
  link.className = "ux-tile-open";
  link.setAttribute("aria-label", `Enlarge image: ${item.title}`);
  link.addEventListener("click", () => openLightbox(items.indexOf(item)));
  const img = document.createElement("img");
  img.src = item.file;
  img.alt = item.title;
  img.loading = "lazy";
  link.appendChild(img);
  const caption = document.createElement("figcaption");
  caption.textContent = item.title;
  tile.append(link, caption);
  grid.appendChild(tile);
}
function setGalleryView(view) {
  const isGrid = view === "grid";
  stage.hidden = isGrid;
  grid.hidden = !isGrid;
  slideshowButton.classList.toggle("is-active", !isGrid);
  gridButton.classList.toggle("is-active", isGrid);
  slideshowButton.setAttribute("aria-pressed", String(!isGrid));
  gridButton.setAttribute("aria-pressed", String(isGrid));
}
slideshowButton.addEventListener("click", () => setGalleryView("slideshow"));
gridButton.addEventListener("click", () => setGalleryView("grid"));
setGalleryView("slideshow");

// Revision 07: one accessible pop-up viewer for both slideshow and tile grid.
const lightbox = document.getElementById("ux-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxCount = document.getElementById("lightbox-count");
let enlargedIndex = 0;
let previouslyFocused = null;
function showEnlarged(index) {
  enlargedIndex = (index + items.length) % items.length;
  const item = items[enlargedIndex];
  lightboxImage.src = item.file;
  lightboxImage.alt = item.title;
  lightboxTitle.textContent = item.title;
  lightboxCount.textContent = `${String(enlargedIndex + 1).padStart(2, "0")} / ${items.length}`;
}
function openLightbox(index) {
  previouslyFocused = document.activeElement;
  showEnlarged(index);
  if (!lightbox.open) lightbox.showModal();
  document.getElementById("lightbox-close").focus();
}
document.getElementById("slide-link").addEventListener("click", () => openLightbox(current));
document.getElementById("lightbox-close").addEventListener("click", () => lightbox.close());
document.getElementById("lightbox-prev").addEventListener("click", () => showEnlarged(enlargedIndex - 1));
document.getElementById("lightbox-next").addEventListener("click", () => showEnlarged(enlargedIndex + 1));
lightbox.addEventListener("click", (event) => { if (event.target === lightbox) lightbox.close(); });
lightbox.addEventListener("close", () => { if (previouslyFocused?.isConnected) previouslyFocused.focus(); });
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    event.preventDefault();
    event.stopPropagation();
    showEnlarged(enlargedIndex + (event.key === "ArrowRight" ? 1 : -1));
  }
});