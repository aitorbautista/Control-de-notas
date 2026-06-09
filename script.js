const notesGrid = document.getElementById('notesGrid');
const createNoteBtn = document.getElementById('createNoteBtn');
const noteTemplate = document.getElementById('noteTemplate');

const STORAGE_KEY = 'gestor-notas-app';

function loadNotes() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function formatDate(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

function createNoteElement(note) {
  const noteNode = noteTemplate.content.cloneNode(true);
  const card = noteNode.querySelector('.note-card');
  const textarea = noteNode.querySelector('.note-textarea');
  const dateLabel = noteNode.querySelector('.note-date');
  const deleteBtn = noteNode.querySelector('.delete-btn');

  textarea.value = note.content;
  dateLabel.textContent = `Creada: ${formatDate(note.createdAt)}`;
  card.dataset.id = note.id;
  card.dataset.createdAt = note.createdAt;

  textarea.addEventListener('input', () => {
    note.content = textarea.value;
    updateNotes();
  });

  deleteBtn.addEventListener('click', () => {
    removeNote(note.id);
  });

  return card;
}

function renderNotes() {
  const notes = loadNotes();
  notesGrid.innerHTML = '';

  if (notes.length === 0) {
    notesGrid.innerHTML = '<p class="empty-state">No hay notas aún. Crea una nueva nota para empezar.</p>';
    return;
  }

  notes.forEach(note => {
    const noteElement = createNoteElement(note);
    notesGrid.appendChild(noteElement);
  });
}

function updateNotes() {
  const cards = Array.from(notesGrid.querySelectorAll('.note-card'));
  const notes = cards.map(card => {
    const textarea = card.querySelector('.note-textarea');
    const dateLabel = card.querySelector('.note-date').textContent;
    const id = card.dataset.id;
    return {
      id,
      content: textarea.value,
      createdAt: Number(card.dataset.createdAt)
    };
  });
  saveNotes(notes);
}

function addNote() {
  const notes = loadNotes();
  const newNote = {
    id: String(Date.now()),
    content: '',
    createdAt: Date.now()
  };
  notes.unshift(newNote);
  saveNotes(notes);
  renderNotes();
}

function removeNote(id) {
  const notes = loadNotes().filter(note => note.id !== id);
  saveNotes(notes);
  renderNotes();
}

createNoteBtn.addEventListener('click', () => {
  addNote();
});

window.addEventListener('DOMContentLoaded', () => {
  renderNotes();
});
