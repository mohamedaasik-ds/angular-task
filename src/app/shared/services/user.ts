import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  /**
   * Shared data (single source of truth)
   */
  private users: string[] = ['Mohamed', 'Aasik'];

  /**
   * Return users list
   */
  getUsers(): string[] {
    return this.users;
  }
}