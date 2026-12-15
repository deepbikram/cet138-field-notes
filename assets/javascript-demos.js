"use strict";

function counterDemo() {
  const count = document.getElementById("count");
  const note = document.getElementById("count-note");
  let n = 0;
  function show(value) {
    n = value;
    count.textContent = n;
    note.textContent = "Count: " + n;
  }
  document.getElementById("count-inc").onclick = () => show(n + 1);
  document.getElementById("count-dec").onclick = () => show(n - 1);
  document.getElementById("count-reset").onclick = () => show(0);
  show(0);
}

function revealDemo() {
  const btn = document.getElementById("reveal-btn");
  const panel = document.getElementById("reveal-panel");
  btn.addEventListener("click", function () {
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    panel.hidden = open;
  });
}

function formDemo() {
  const form = document.getElementById("signup-form");
  const field = form.querySelector("#email");
  const msg = document.getElementById("email-msg");
  const out = document.getElementById("signup-out");

  function validate() {
    const value = field.value.trim();
    let error = "";
    if (value === "") {
      error = "Please enter an email address.";
    } else if (field.validity.typeMismatch || !/^[^\s@.]+(?:\.[^\s@.]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9\-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/.test(value)) {
      error = "That does not look like an email. Try name@example.com.";
    }
    field.setAttribute("aria-invalid", String(Boolean(error)));
    msg.textContent = error;
    msg.dataset.state = error ? "error" : "ok";
    return !error;
  }

  field.addEventListener("blur", validate);
  field.addEventListener("input", function () {
    if (field.getAttribute("aria-invalid") === "true") validate();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (validate()) {
      out.textContent = "Accepted: " + field.value.trim();
      out.dataset.state = "ok";
      form.reset();
      field.setAttribute("aria-invalid", "false");
      msg.textContent = "";
    } else {
      out.textContent = "Not submitted - fix the field above.";
      out.dataset.state = "error";
      field.focus();
    }
  });
}

function todoDemo() {
  const form = document.getElementById("todo-form");
  const input = document.getElementById("todo-input");
  const list = document.getElementById("todo-list");
  const empty = document.getElementById("todo-empty");
  const KEY = "cet138.todos";

  let items = [];
  try {
    const stored = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(stored))
      items = stored.filter(
        (item) => item && typeof item.text === "string" && typeof item.done === "boolean"
      );
  } catch (e) {
    items = [];
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch (e) {
      document.querySelector("#storage-warning").textContent =
        "Storage unavailable. Changes may be lost on reload.";
    }
  }

  function render() {
    document.querySelector("#task-json").textContent = JSON.stringify(items, null, 2);
    list.textContent = "";
    items.forEach(function (item, index) {
      const li = document.createElement("li");
      li.className = "todo-item";

      const label = document.createElement("label");
      label.className = "todo-label";

      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = item.done;
      box.dataset.index = String(index);

      const text = document.createElement("span");
      text.textContent = item.text;
      if (item.done) text.className = "is-done";

      label.append(box, text);

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "todo-remove";
      remove.dataset.index = String(index);
      remove.setAttribute("aria-label", "Delete: " + item.text);
      remove.textContent = "×";

      li.append(label, remove);
      list.append(li);
    });
    empty.hidden = items.length > 0;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    items.push({ text: text, done: false });
    input.value = "";
    save();
    render();
    input.focus();
  });

  /* One listener on the list handles every row: event delegation. */
  list.addEventListener("change", function (event) {
    const box = event.target.closest('input[type="checkbox"]');
    if (!box) return;
    const index = Number(box.dataset.index);
    items[index].done = box.checked;
    save();
    render();
    list.querySelectorAll('input[type="checkbox"]')[index].focus();
  });

  list.addEventListener("click", function (event) {
    const btn = event.target.closest(".todo-remove");
    if (!btn) return;
    const index = Number(btn.dataset.index);
    items.splice(index, 1);
    save();
    render();
    const buttons = list.querySelectorAll(".todo-remove");
    (buttons[index] || buttons[index - 1] || input).focus();
  });

  render();
}

function filterDemo() {
  const search = document.getElementById("filter-input");
  const rows = Array.from(document.querySelectorAll("#filter-list li"));
  const count = document.getElementById("filter-count");

  search.addEventListener("input", function () {
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    rows.forEach(function (row) {
      const match = row.textContent.toLowerCase().includes(q);
      row.hidden = !match;
      if (match) shown += 1;
    });
    count.textContent =
      q === "" ? rows.length + " technologies" : shown + " of " + rows.length + " match";
  });
}

counterDemo();
revealDemo();
formDemo();
todoDemo();
filterDemo();

