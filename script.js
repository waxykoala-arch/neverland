const editBtn = document.getElementById("editBtn");
let editing = false;

const savePanel = document.createElement("div");
savePanel.className = "save-panel";
savePanel.innerHTML = `
  <button id="saveBtn">Save</button>
  <button id="resetBtn">Reset</button>
`;
document.body.appendChild(savePanel);

function loadSavedContent() {
  document.querySelectorAll("[data-edit]").forEach(el => {
    const key = el.dataset.edit;
    const saved = localStorage.getItem("rustsite_" + key);

    if (saved !== null) {
      if (el.tagName === "A" && key.toLowerCase().includes("link")) {
        el.href = saved;
      } else {
        el.textContent = saved;
      }
    }
  });
}

function setEditing(on) {
  editing = on;
  document.body.classList.toggle("editing", editing);
  editBtn.textContent = editing ? "Exit Edit Mode" : "Edit Mode";

  document.querySelectorAll("[data-edit]").forEach(el => {
    const isLink = el.tagName === "A" && el.dataset.edit.toLowerCase().includes("link");

    if (editing) {
      if (isLink) {
        const newUrl = prompt(`Edit link for ${el.dataset.edit}:`, el.href);
        if (newUrl) el.href = newUrl;
      } else {
        el.contentEditable = "true";
      }
    } else {
      el.contentEditable = "false";
    }
  });
}

editBtn.addEventListener("click", () => setEditing(!editing));

document.getElementById("saveBtn").addEventListener("click", () => {
  document.querySelectorAll("[data-edit]").forEach(el => {
    const key = el.dataset.edit;
    if (el.tagName === "A" && key.toLowerCase().includes("link")) {
      localStorage.setItem("rustsite_" + key, el.href);
    } else {
      localStorage.setItem("rustsite_" + key, el.textContent.trim());
    }
  });

  alert("Saved on this browser.");
  setEditing(false);
});

document.getElementById("resetBtn").addEventListener("click", () => {
  if (confirm("Reset all saved edits?")) {
    Object.keys(localStorage)
      .filter(key => key.startsWith("rustsite_"))
      .forEach(key => localStorage.removeItem(key));

    location.reload();
  }
});

loadSavedContent();
