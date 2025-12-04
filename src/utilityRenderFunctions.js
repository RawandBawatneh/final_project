
/**
 * utilityRenderFunctions.js
 * Small helper functions for the minimal Study Night app.
 * Keep functions simple and well documented.
 */

export function initNavigation() {
  document.getElementById("nav-home").addEventListener("click", (e) => {
    e.preventDefault();
    showPage("home");
  });
  document.getElementById("nav-cardset").addEventListener("click", (e) => {
    e.preventDefault();
    showPage("cardsets");
  });
  document.getElementById("nav-about").addEventListener("click", (e) => {
    e.preventDefault();
    showPage("about");
  });

  // create-set form toggling
  const createBtn = document.getElementById("create-set-btn");
  const createForm = document.getElementById("create-set-form");
  createBtn.addEventListener("click", () => {
    createForm.classList.toggle("hidden");
  });

  createForm.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const titleInput = createForm.querySelector("[name=title]");
    const error = createForm.querySelector(".error");
    if (!titleInput.value.trim()) {
      error.hidden = false;
      return;
    }
    error.hidden = true;
    // For demo: append set to list
    const list = document.getElementById("sets-list");
    const div = document.createElement("div");
    div.textContent = `Set: ${titleInput.value.trim()}`;
    list.appendChild(div);
    titleInput.value = "";
    createForm.classList.add("hidden");
  });
}

export function showPage(pageId) {
  const pages = document.querySelectorAll(".page");
  pages.forEach((p) => p.classList.add("hidden"));
  const target = document.getElementById(pageId);
  if (target) target.classList.remove("hidden");
}
