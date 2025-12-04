// Key used in localStorage to store notes
const STORAGE_KEY = "user_notes";

// Get DOM references
const notesArea = document.getElementById("notesArea");
const saveBtn = document.getElementById("saveBtn");
const loadBtn = document.getElementById("loadBtn");
const clearBtn = document.getElementById("clearBtn");
const message = document.getElementById("message");

/**
 * Helper: show a status message to the user
 * @param {string} text - Message content
 * @param {'success'|'error'|undefined} type - Optional type for styling
 */
function showMessage(text, type) {
    message.textContent = text;
    message.className = "msg"; // reset
    if (type === "success") message.classList.add("success");
    if (type === "error") message.classList.add("error");
}

/**
 * On page load: check localStorage and populate textarea if notes exist
 */
function autoLoadNotes() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
        notesArea.value = saved;
        showMessage("Loaded saved notes from localStorage on page load.", "success");
    } else {
        showMessage("No saved notes found.", undefined);
    }
}

/**
 * Save notes: validate non-empty (after trimming), then store in localStorage
 */
function saveNotes() {
    const text = notesArea.value.trim();
    if (text.length === 0) {
        showMessage("Cannot save empty notes. Please type something.", "error");
        return;
    }
    localStorage.setItem(STORAGE_KEY, text);
    showMessage("Notes saved successfully.", "success");
}

/**
 * Load notes: explicitly fetch from localStorage and display in textarea
 */
function loadNotes() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
        notesArea.value = saved;
        showMessage("Notes loaded successfully.", "success");
    } else {
        showMessage("No saved notes to load.", "error");
    }
}

/**
 * Clear notes: remove from localStorage and clear textarea
 */
function clearNotes() {
    localStorage.removeItem(STORAGE_KEY);
    notesArea.value = "";
    showMessage("Notes cleared from localStorage.", "success");
}

// Wire up event listeners
saveBtn.addEventListener("click", saveNotes);
loadBtn.addEventListener("click", loadNotes);
clearBtn.addEventListener("click", clearNotes);

// Auto-load on page ready
document.addEventListener("DOMContentLoaded", autoLoadNotes);