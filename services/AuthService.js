import { User } from "../models/User.js";
import { Note } from "../models/Note.js";
import { randomUUID } from "crypto";

export class AuthService {
  constructor(userRepository, vaultService) {
    this.userRepository = userRepository;
    this.vaultService = vaultService;
  }

  register(username, password) {
    const u=(username||"" ).trim();
    const p=(password||"" ).trim();
    if(!u) throw new Error("Username is required");
    if(u.length<3) throw new Error("Username must be at least 3 characters");
    if(!p) throw new Error("Password is required");
    if(p.length<6) throw new Error("Password must be at least 6 characters");
    if(this.userRepository.exists(u)) throw new Error("Username already exists");

    const user=new User(randomUUID(),u,p,new Date().toISOString());
    this.userRepository.add(user);

    this.vaultService.addNote(u,"Welcome to Mini Vault");
    this.vaultService.addNote(u,"This is your second note");

    return user;
  }

  login(username,password) {
    const u=(username||"" ).trim();
    const p=(password||"" ).trim();
    if(!u||!p) throw new Error("Username and password are required");
    const user=this.userRepository.findByUsername(u);
    if(!user||user.password!==p) throw new Error("Invalid username or password");
    return user;
  }
}