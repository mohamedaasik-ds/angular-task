import { Component } from '@angular/core';
import { Directives } from './features/directives/directives';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Directives],
  templateUrl: './app.html'
})
export class App {}