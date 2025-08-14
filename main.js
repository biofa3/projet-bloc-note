function addNote() {
  const input = document.getElementById('inputfield');
  const noteText = input.value.trim();
  
  if (noteText !== "") {
    const note = document.createElement('p');
    note.textContent = noteText;
    document.getElementById('notesContainer').appendChild(note);
    input.value = ""; // Réinitialiser la zone
  } else {
    alert("Veuillez écrire quelque chose avant de valider !");
  }
}
