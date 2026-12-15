const sketches = [
  ["Last light", "A vermilion sun beside a snow ridge and dark green pines"],
  ["Blue hour", "A pale gold sky above a blue mountain and layers of firs"],
  ["Clay hills", "A red sun above a warm brown valley"],
];
let current = 0;
function changeSketch(step) {
  current = (current + step + sketches.length) % sketches.length;
  const [title, description] = sketches[current];
  const image = document.querySelector("#landscape");
  image.src = "assets/ridge" + current + ".svg";
  image.alt = description;
  document.querySelector("#sketch-name").textContent = "0" + (current + 1) + " / 03 · " + title;
}
document.querySelector("#previous").onclick = () => changeSketch(-1);
document.querySelector("#next").onclick = () => changeSketch(1);
