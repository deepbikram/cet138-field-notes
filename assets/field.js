const controls = [...document.querySelectorAll("[data-save]")];
const summary = document.querySelector("#saved");
const key = "field.saved";
let saved = new Set();
let persistent = true;
try {
  const ids = JSON.parse(localStorage.getItem(key) || "[]");
  saved = new Set(controls.map((b) => b.dataset.save).filter((id) => ids.includes(id)));
} catch {
  persistent = false;
}

function paint() {
  for (const button of controls) {
    const active = saved.has(button.dataset.save);
    const title = button.closest("article").querySelector("h2").textContent;
    button.textContent = active ? "Saved ✓" : "Save";
    button.setAttribute("aria-label", "Save " + title);
    button.setAttribute("aria-pressed", String(active));
  }
  summary.textContent =
    saved.size +
    " of 3 saved" +
    (persistent ? " on this device." : " for this visit only. Storage is unavailable.");
}
controls.forEach((button) =>
  button.addEventListener("click", () => {
    const id = button.dataset.save;
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    try {
      localStorage.setItem(key, JSON.stringify([...saved]));
    } catch {
      persistent = false;
    }
    paint();
  })
);
paint();

document.querySelector("#detail")?.addEventListener("show.bs.modal", (event) => {
  const card = event.relatedTarget.closest("article");
  document.querySelector("#sketch-title").textContent = card.querySelector("h2").textContent;
  document.querySelector(".modal-body").replaceChildren(card.querySelector("img").cloneNode(true));
});
