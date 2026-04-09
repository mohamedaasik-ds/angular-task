import { Component } from '@angular/core';
import { ViewChildDemo } from './features/view-child-demo/view-child-demo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ViewChildDemo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}