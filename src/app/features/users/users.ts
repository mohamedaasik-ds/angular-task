import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../shared/services/user';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users {

  users: string[] = [];

  constructor(private userService: UserService) {
    /**
     * Get data from service
     */
    this.users = this.userService.getUsers();
  }
}