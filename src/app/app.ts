import { Component } from '@angular/core';
import { PipesDemo } from './features/pipes-demo/pipes-demo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PipesDemo],
  templateUrl: './app.html'
})
export class App {}