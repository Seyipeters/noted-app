const API_BASE_URL = 'http://localhost:3000'; // Change this to your deployed backend URL

const noteContent = document.getElementById('noteContent');
const addNoteBtn = document.getElementById('addNoteBtn');
const notesList = document.getElementById('notesList');

addNoteBtn.addEventListener('click', addNote);

async function addNote() {
    const content = noteContent.value.trim();
    if (!content) return;

    try {
        const response = await fetch(`${API_BASE_URL}/notes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ content }),
        });

        if (response.ok) {
            noteContent.value = '';
            loadNotes();
        } else {
            console.error('Failed to add note');
        }
    } catch (error) {
        console.error('Error adding note:', error);
    }
}

async function loadNotes() {
    try {
        const response = await fetch(`${API_BASE_URL}/notes`);
        const notes = await response.json();
        displayNotes(notes);
    } catch (error) {
        console.error('Error loading notes:', error);
    }
}

function displayNotes(notes) {
    notesList.innerHTML = '';
    notes.forEach(note => {
        const noteElement = document.createElement('div');
        noteElement.className = 'note';
        noteElement.innerHTML = `
            <div class="note-content">${note.content}</div>
            <button class="delete-btn" data-id="${note.id}">Delete</button>
        `;
        notesList.appendChild(noteElement);
    });

    // Add event listeners to delete buttons
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', deleteNote);
    });
}

async function deleteNote(event) {
    const id = event.target.dataset.id;
    try {
        const response = await fetch(`${API_BASE_URL}/notes/${id}`, {
            method: 'DELETE',
        });

        if (response.ok) {
            loadNotes();
        } else {
            console.error('Failed to delete note');
        }
    } catch (error) {
        console.error('Error deleting note:', error);
    }
}

// Load notes on page load
loadNotes();