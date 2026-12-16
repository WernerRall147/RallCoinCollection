"use strict";

const byId = id => document.getElementById(id);
const entries = byId("entries");
const filters = document.querySelectorAll("[data-kind]");
const query = byId("query");
const edition = byId("edition");
const order = byId("order");
const viewer = byId("viewer");
const magnify = byId("magnify");
const studyImage = byId("study-image");
const catalogue = [...photographs, ...studies];
const storageKey = "rall.savedStudies";
let category = "";
let savedOnly = false;
let selected;
let featured = 0;
let flipped = false;
let zoomed = false;
let zoomX = 50;
let zoomY = 50;

function notify(message) {
  const notice = byId("notice");
  (viewer.open ? viewer : document.body).append(notice);
  notice.textContent = message;
  setTimeout(() => { notice.textContent = ""; }, 5000);
}

function loadSaved() {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    if (!Array.isArray(ids)) throw new SyntaxError("Invalid saved list");
    return new Set(ids.filter(id => catalogue.some(study => study.id === id)));
  } catch (error) {
    if (error instanceof SyntaxError) {
      notify("The saved list could not be read. Save a plate to start a new list.");
    } else if (error.name === "SecurityError") {
      notify("Browser storage is off. Saved plates will only last for this visit.");
    } else {
      throw error;
    }
    return new Set();
  }
}

const saved = loadSaved();

function syncSaveButton(button, study) {
  const active = saved.has(study.id);
  button.setAttribute("aria-pressed", active);
  button.title = active ? `Remove ${study.title} from saved` : `Save ${study.title}`;
  button.setAttribute("aria-label", button.title);
  if (button === byId("save-study")) button.querySelector("span").textContent = active ? "Saved" : "Save plate";
}

function toggleSave(study) {
  if (saved.has(study.id)) saved.delete(study.id);
  else saved.add(study.id);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...saved]));
  } catch (error) {
    if (!["SecurityError", "QuotaExceededError"].includes(error.name)) throw error;
    notify("Could not save to this browser. Your change only applies to this visit.");
  }
  byId("saved-count").textContent = saved.size;
  if (viewer.open) syncSaveButton(byId("save-study"), study);
  if (savedOnly) {
    render();
    if (!viewer.open) (entries.querySelector(".save") ?? byId("reset")).focus();
  } else {
    const button = byId(`save-${study.id}`);
    if (button) syncSaveButton(button, study);
  }
}

function plateNumber(study) {
  return String(catalogue.indexOf(study) + 1).padStart(2, "0");
}

function views(study) {
  return study.views ?? (study.kind === "Coin" ? ["Obverse", "Reverse"] : ["Front", "Back"]);
}

function credit(element, study) {
  const label = photographs.includes(study) ? study.credit : "Design illustration";
  element.hidden = !label;
  element.textContent = label ?? "";
}

function showArtwork(image, study, reverse = false) {
  const photo = photographs.includes(study);
  const view = study.back ? views(study)[reverse ? 1 : 0] : "";
  image.alt = [study.title, view, !photo && reverse ? "Rall monogram" : study.motif].filter(Boolean).join(" · ");
  image.classList.toggle("reduced", Boolean(study.reduced));
  image.onerror = () => notify(`Image unavailable: ${study.title}`);
  image.src = `./${photo ? "photos" : "plates"}/${reverse ? study.back : study.id}.webp`;
}

function showFeature(step) {
  featured = (featured + step + photographs.length) % photographs.length;
  const study = photographs[featured];
  flipped = step === 0 && Boolean(study.back) && !flipped;
  const image = byId("feature-image");
  showArtwork(image, study, flipped);
  byId("inspect-feature").setAttribute("aria-label", `Inspect ${study.title}`);
  byId("turn").hidden = !study.back;
  byId("turn").setAttribute("aria-pressed", flipped);
  byId("feature-label").firstElementChild.textContent = study.country;
  byId("feature-title").textContent = study.title;
  credit(byId("feature-label").querySelector(".credit"), study);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const from = step ? `translateX(${step * 18}px)` : "perspective(900px) rotateY(80deg)";
    image.animate([{ transform: from, opacity: 0.25 }, { transform: "none", opacity: 1 }], 320);
  }
}

byId("previous").onclick = () => showFeature(-1);
byId("next").onclick = () => showFeature(1);
byId("turn").onclick = () => showFeature(0);
byId("inspect-feature").onclick = byId("feature-label").onclick = () => inspect(photographs[featured], flipped);

function makeCard(study) {
  const card = byId("card").content.firstElementChild.cloneNode(true);
  const save = card.querySelector(".save");
  const image = card.querySelector("img");
  card.querySelector(".number").textContent = `No. ${plateNumber(study)}`;
  showArtwork(image, study);
  image.alt = "";
  card.querySelector(".eyebrow").textContent = `${study.country} · ${study.kind}`;
  card.querySelector(".card-title").textContent = study.title;
  credit(card.querySelector(".credit"), study);
  card.querySelector(".motif").textContent = study.motif;
  card.querySelector(".inspect").onclick = () => inspect(study);
  save.id = `save-${study.id}`;
  save.onclick = () => toggleSave(study);
  syncSaveButton(save, study);
  return card;
}

function render() {
  const term = query.value.trim().toLowerCase();
  const source = edition.value === "all" ? catalogue : edition.value === "photos" ? photographs : studies;
  const matches = source.filter(study =>
    (!savedOnly || saved.has(study.id)) &&
    [study.title, study.country, study.kind, study.motif, study.note, study.credit ?? ""]
      .some(text => text.toLowerCase().includes(term))
  );
  for (const filter of filters) {
    const kind = filter.dataset.kind;
    filter.setAttribute("aria-pressed", category === kind);
    filter.querySelector("sup").textContent = matches.filter(study => !kind || study.kind === kind).length;
  }
  const results = matches.filter(study => !category || study.kind === category);
  const sortKey = order.value;
  if (sortKey !== "number") results.sort((a, b) => a[sortKey].localeCompare(b[sortKey], "en"));
  entries.replaceChildren(...results.map(makeCard));
  byId("result-count").textContent = `${results.length} ${results.length === 1 ? "plate" : "plates"} shown`;
  const empty = byId("empty");
  empty.hidden = results.length > 0;
  if (!results.length) {
    const noSaved = savedOnly && !saved.size;
    empty.querySelector("h3").textContent = noSaved ? "No saved plates yet" : "No matching plates";
    empty.querySelector("p").textContent = noSaved
      ? "Select the bookmark on a plate to keep it here on this device."
      : "Try a different name, country, type or edition.";
    byId("reset").textContent = noSaved ? "Explore catalogue" : "Clear filters";
  }
}

function resetCatalogue(onlySaved) {
  savedOnly = onlySaved;
  category = "";
  query.value = "";
  edition.value = onlySaved ? "all" : "photos";
  order.value = "number";
  byId("saved").setAttribute("aria-pressed", savedOnly);
  byId("catalogue-title").textContent = savedOnly ? "Saved plates" : "The catalogue";
  byId("show-all").hidden = !savedOnly;
  render();
}

for (const filter of filters) {
  filter.onclick = () => {
    category = filter.dataset.kind;
    render();
  };
}
query.oninput = order.onchange = edition.onchange = render;
byId("list-view").onclick = () => setListView(true);
byId("grid-view").onclick = () => setListView(false);
function setListView(list) {
  entries.classList.toggle("list", list);
  byId("grid-view").setAttribute("aria-pressed", !list);
  byId("list-view").setAttribute("aria-pressed", list);
}
byId("saved").onclick = () => {
  resetCatalogue(!savedOnly);
  byId("catalogue").focus({ preventScroll: true });
  byId("catalogue").scrollIntoView();
};
byId("find").onclick = () => {
  resetCatalogue(false);
  query.focus({ preventScroll: true });
  byId("catalogue").scrollIntoView();
};
byId("reset").onclick = () => resetCatalogue(savedOnly && saved.size > 0);
byId("show-all").onclick = byId("catalogue-link").onclick = byId("explore").onclick = () => resetCatalogue(false);

function inspect(study, reverse = false) {
  selected = study;
  const medium = photographs.includes(study) ? "Photograph" : "Illustration";
  byId("study-number").textContent = `${medium} · Plate ${plateNumber(study)}`;
  byId("study-title").textContent = study.title;
  byId("study-note").textContent = study.note;
  byId("study-kind").textContent = study.kind;
  byId("study-country").textContent = study.country;
  byId("study-motif").textContent = study.motif;
  credit(byId("study-credit"), study);
  byId("front").parentElement.hidden = !study.back;
  [byId("front").textContent, byId("back").textContent] = views(study);
  magnify.disabled = Boolean(study.reduced);
  byId("zoom-hint").parentElement.hidden = magnify.disabled;
  syncSaveButton(byId("save-study"), study);
  setFace(reverse);
  viewer.showModal();
  viewer.scrollTop = 0;
}

function setFace(reverse) {
  setZoom(false);
  showArtwork(studyImage, selected, reverse);
  byId("front").setAttribute("aria-pressed", !reverse);
  byId("back").setAttribute("aria-pressed", reverse);
}

function setZoom(active) {
  zoomed = active;
  magnify.setAttribute("aria-pressed", active);
  setOrigin(50, 50);
  byId("zoom-hint").textContent = active ? "Move or use arrow keys · Select to reset" : "Select image to magnify";
}

function setOrigin(x, y) {
  zoomX = Math.min(100, Math.max(0, x));
  zoomY = Math.min(100, Math.max(0, y));
  studyImage.style.transformOrigin = `${zoomX}% ${zoomY}%`;
}

function pan(event) {
  if (!zoomed) return;
  const rect = magnify.getBoundingClientRect();
  setOrigin(100 * (event.clientX - rect.left) / rect.width, 100 * (event.clientY - rect.top) / rect.height);
}

magnify.onpointermove = pan;
magnify.onkeydown = event => {
  if (!zoomed) return;
  const moves = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, -15], ArrowDown: [0, 15] };
  const move = moves[event.key];
  if (!move) return;
  event.preventDefault();
  setOrigin(zoomX + move[0], zoomY + move[1]);
};
magnify.onclick = event => {
  setZoom(!zoomed);
  if (event.detail) pan(event);
};
byId("front").onclick = () => setFace(false);
byId("back").onclick = () => setFace(true);
byId("save-study").onclick = () => toggleSave(selected);
byId("close-viewer").onclick = () => viewer.close();
viewer.onclose = () => {
  if (savedOnly && document.activeElement === document.body) {
    (entries.querySelector(".inspect") ?? byId("reset")).focus();
  }
};
viewer.onkeydown = event => {
  if (event.key === "Escape") viewer.close();
};
viewer.onclick = event => {
  if (event.target === viewer) viewer.close();
};
byId("saved-count").textContent = saved.size;
render();
