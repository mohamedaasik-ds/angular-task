import { Component } from '@angular/core';
import { TwoWayBinding } from './two-way-binding/two-way-binding';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TwoWayBinding],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}