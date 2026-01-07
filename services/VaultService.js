import { Note } from "../models/Note.js";
import { randomUUID } from "crypto";

export class VaultService {
  constructor(noteRepository) {
    this.noteRepository = noteRepository;
  }

  addNote(ownerUsername,text) {
    const t=(text||"" ).trim();
    if(!ownerUsername) throw new Error("Owner username is required");
    if(!t) throw new Error("Note text is required");
    if(t.length>120) throw new Error("Note text must be at most 120 characters");
    const note=new Note(randomUUID(),ownerUsername,t,new Date().toISOString());
    return this.noteRepository.add(note);
  }

  listNotes(ownerUsername) {
    return this.noteRepository.listByOwner(ownerUsername);
  }

  deleteNote(ownerUsername,noteId) {
    const ok=this.noteRepository.deleteById(ownerUsername,noteId);
    if(!ok) throw new Error("Note not found");
    return true;
  }
}