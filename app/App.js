export class App {
  constructor(authService,vaultService,cliMenu) {
    this.authService=authService;
    this.vaultService=vaultService;
    this.cliMenu=cliMenu;
    this.currentUser=null;
  }

  run(){
    while(true){
      if(!this.currentUser) this.runGuest();
      else this.runLogged();
    }
  }

  runGuest(){
    const c=this.cliMenu.showGuestMenu();
    try{
      if(c==='1'){
        const u=this.cliMenu.askUsername();
        const p=this.cliMenu.askPassword();
        this.authService.register(u,p);
        this.cliMenu.printMessage('Registered');
      } else if(c==='2'){
        const u=this.cliMenu.askUsername();
        const p=this.cliMenu.askPassword();
        const user=this.authService.login(u,p);
        this.currentUser={username:user.username};
        this.cliMenu.printMessage('Logged in');
      } else if(c==='3'){
        process.exit(0);
      }
    } catch(e){
      this.cliMenu.printMessage(e.message);
    }
  }

  runLogged(){
    const c=this.cliMenu.showLoggedInMenu(this.currentUser.username);
    try{
      if(c==='1'){
        const t=this.cliMenu.askNoteText();
        this.vaultService.addNote(this.currentUser.username,t);
        this.cliMenu.printMessage('Note added');
      } else if(c==='2'){
        const list=this.vaultService.listNotes(this.currentUser.username);
        this.cliMenu.printNotes(list);
      } else if(c==='3'){
        const id=this.cliMenu.askNoteId();
        this.vaultService.deleteNote(this.currentUser.username,id);
        this.cliMenu.printMessage('Note deleted');
      } else if(c==='4'){
        this.currentUser=null;
      }
    } catch(e){
      this.cliMenu.printMessage(e.message);
    }
  }
}