import readlineSync from "readline-sync";

export class CliMenu {
  showGuestMenu() {
    console.log("\n=== Mini Vault ===");
    console.log("1. Register");
    console.log("2. Login");
    console.log("3. Exit");
    return readlineSync.question("Choose: ");
  }
  showLoggedInMenu(username) {
    console.log(`\n=== Welcome ${username} ===`);
    console.log("1. Add note");
    console.log("2. List notes");
    console.log("3. Delete note");
    console.log("4. Logout");
    return readlineSync.question("Choose: ");
  }
  askUsername(){return readlineSync.question("Username: ");}
  askPassword(){return readlineSync.question("Password: ",{hideEchoBack:true});}
  askNoteText(){return readlineSync.question("Note text: ");}
  askNoteId(){return readlineSync.question("Note id: ");}
  printMessage(m){console.log(m);}
  printNotes(notes){
    if(!notes.length) return console.log("No notes.");
    notes.forEach(n=>console.log(`(${n.id}) ${n.text}`));
  }
}