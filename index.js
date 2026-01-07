import { UserRepository } from './repositories/UserRepository.js';
import { NoteRepository } from './repositories/NoteRepository.js';
import { AuthService } from './services/AuthService.js';
import { VaultService } from './services/VaultService.js';
import { CliMenu } from './ui/CliMenu.js';
import { App } from './app/App.js';

const userRepository=new UserRepository();
const noteRepository=new NoteRepository();
const vaultService=new VaultService(noteRepository);
const authService=new AuthService(userRepository,vaultService);
const cliMenu=new CliMenu();
const app=new App(authService,vaultService,cliMenu);

app.run();
