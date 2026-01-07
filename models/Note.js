export class Note {
  constructor(id, ownerUsername, text, createdAt) {
    this.id = id;
    this.ownerUsername = ownerUsername;
    this.text = text;
    this.createdAt = createdAt;
  }
}