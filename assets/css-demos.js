"use strict";

const box = document.querySelector("#box-demo");
const padding = document.querySelector("#box-padding");
const border = document.querySelector("#box-border");
const margin = document.querySelector("#box-margin");

function measureBox() {
  box.style.padding = padding.value + "px";
  box.style.borderWidth = border.value + "px";
  box.style.margin = margin.value + "px";
  document.querySelector("#box-readout").textContent =
    `padding ${padding.value}px · border ${border.value}px · margin ${margin.value}px → rendered width ${box.offsetWidth}px · content ${box.offsetWidth - 2 * (Number(padding.value) + Number(border.value))}px`;
}
for (const control of [padding, border, margin]) control.oninput = measureBox;
measureBox();

// Only one choice per group can be active.
function choices(selector, apply) {
  const buttons = document.querySelectorAll(selector);
  for (const button of buttons) {
    button.onclick = () => {
      for (const other of buttons) other.setAttribute("aria-pressed", String(other === button));
      apply(button.dataset);
    };
  }
}

const flex = document.querySelector("#flex-stage");
for (const prop of ["justifyContent", "alignItems"]) {
  choices(`[data-flex-prop="${prop}"]`, ({ flexValue }) => {
    flex.style[prop] = flexValue;
    document.querySelector("#flex-readout").textContent = "display: flex; " + flex.style.cssText;
  });
}
choices("[data-cols]", ({ cols }) => {
  document.querySelector("#grid-stage").style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
});
choices("button[data-variant]", ({ variant }) => {
  document.querySelector("#theme-card").dataset.variant = variant;
});

const colours = [...document.querySelectorAll("button[data-variant]")];
document.querySelector(".theme-btn").onclick = () => {
  const current = colours.findIndex(button => button.getAttribute("aria-pressed") === "true");
  colours[(current + 1) % colours.length].click();
};

// The three selectors in this lesson, from lowest to highest specificity.
const sample = document.querySelector("#spec-demo");
function readColour() {
  const selectors = ["p", ".spec-demo", "p.spec-demo:first-child"];
  const matches = selectors.filter((selector) => sample.matches(selector));
  const colour = getComputedStyle(sample).color;
  document.querySelector("#spec-readout").textContent =
    `Computed colour: ${colour}. ${matches.length} example selectors match.`;
}
readColour();
document.querySelector("#spec-refresh").addEventListener("click", readColour);
document.querySelector("[data-theme-toggle]").addEventListener("click", readColour);
