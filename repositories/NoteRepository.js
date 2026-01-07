import { notes } from "../data/notes.js";

export class NoteRepository {
  add(note) {
    notes.push(note);
    return note;
  }
  listByOwner(username) {
    return notes.filter(n => n.ownerUsername === username);
  }
  deleteById(ownerUsername, noteId) {
    const i = notes.findIndex(n => n.ownerUsername===ownerUsername && n.id===noteId);
    if (i===-1) return false;
    notes.splice(i,1);
    return true;
  }
}