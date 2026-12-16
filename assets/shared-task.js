// Each attempt uses a fresh sample record. No data leaves the page.
const result = document.querySelector("#sync-result");
for (const button of document.querySelectorAll(".sync-actions button")) {
  button.addEventListener("click", () => {
    const task = { id: 7, owner: "owner", done: false };
    const allowed = button.dataset.role === task.owner;
    if (allowed) task.done = true;
    result.textContent = [
      "Browser → PATCH /tasks/7 with done = true",
      allowed ? "Server → 200 OK. The owner can edit this task."
              : "Server → 403 Forbidden. Only the owner can edit this task.",
      task.done ? "Database → done = true. My phone shows a tick."
                : "Database → No change. My phone still shows an empty box."
    ].join("\n");
  });
}
