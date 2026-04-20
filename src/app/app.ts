import { Component } from '@angular/core';
import { Users } from './features/users/users';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Users],
  templateUrl: './app.html'
})
export class App {}