"use strict";
const profile = document.querySelector("#profile-example");
if (profile) {
  profile.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = profile.querySelector(":invalid");
    profile.querySelectorAll("input[required]").forEach((input) => {
      const valid = input.validity.valid;
      input.classList.toggle("is-invalid", !valid);
      if (input.id === "bsUrl") input.closest(".form-floating").classList.toggle("is-invalid", !valid);
      input.classList.toggle("is-valid", valid);
      input.setAttribute("aria-invalid", String(!valid));
    });
    document.querySelector("#profile-result").textContent = invalid
      ? "Check the highlighted fields. " + invalid.validationMessage
      : "All fields passed. This demonstration sends no data.";
    if (invalid) invalid.focus();
  });
}

const toast = new bootstrap.Toast(document.getElementById("demoToast"), { delay: 2600 });
document.getElementById("toast-btn").onclick = () => toast.show();
