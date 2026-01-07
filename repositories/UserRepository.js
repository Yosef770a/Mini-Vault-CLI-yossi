import { users } from "../data/users.js";

export class UserRepository {
  findByUsername(username) {
    return users.find(u => u.username === username) || null;
  }
  exists(username) {
    return users.some(u => u.username === username);
  }
  add(user) {
    users.push(user);
    return user;
  }
}