// Notes app that imitates the three layers of a full stack application.
// Everything runs in the browser: there is no real server or database.
"use strict";

const NOTES_KEY = "portfolio-notes";
const noteForm = document.querySelector("#note-form");
const noteList = document.querySelector("#note-list");
const noteStatus = document.querySelector("#note-status");
const noteLog = document.querySelector("#note-log");

// ---------- Data layer (stands in for a database) ----------

let notes = readNotes();

function readNotes() {
  try {
    const saved = JSON.parse(localStorage.getItem(NOTES_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function writeNotes() {
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch (error) {
    // Storage is blocked: notes last until the page is closed
  }
}

// ---------- Logic layer (stands in for the back end) ----------

function addNote(input) {
  const title = input.title.trim();
  const text = input.text.trim();

  if (!title || title.length > 30) {
    return { ok: false, message: "Title must be 1 to 30 characters." };
  }
  if (!text || text.length > 200) {
    return { ok: false, message: "Note must be 1 to 200 characters." };
  }

  notes.push({ title: title, text: text });
  writeNotes();
  return { ok: true, message: "Note saved." };
}

function deleteNote(index) {
  notes.splice(index, 1);
  writeNotes();
}

// ---------- Presentation layer (front end) ----------

function showSteps(steps) {
  noteLog.innerHTML = "";
  for (const step of steps) {
    const item = document.createElement("li");
    item.textContent = step;
    noteLog.append(item);
  }
}

function renderNotes() {
  noteList.innerHTML = "";

  notes.forEach((note, index) => {
    const item = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = `${note.title}: ${note.text}`;

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "link-button";
    remove.textContent = "Delete";
    remove.addEventListener("click", () => {
      deleteNote(index);
      renderNotes();
      noteStatus.textContent = "Note deleted.";
      noteStatus.classList.remove("error");
      showSteps(["Front end: Delete was clicked.", "Logic: removed the note.", "Data: saved the shorter list."]);
    });

    item.append(text, remove);
    noteList.append(item);
  });
}

noteForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const result = addNote({
    title: noteForm.elements.title.value,
    text: noteForm.elements.text.value
  });

  noteStatus.textContent = result.message;
  noteStatus.classList.toggle("error", !result.ok);

  if (result.ok) {
    noteForm.reset();
    renderNotes();
    showSteps(["Front end: collected the form values.", "Logic: checked them and accepted the note.", "Data: saved the list in localStorage."]);
  } else {
    showSteps(["Front end: collected the form values.", "Logic: rejected the note.", "Data: nothing was changed."]);
  }
});

renderNotes();
