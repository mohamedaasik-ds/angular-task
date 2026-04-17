import { Component } from '@angular/core';
import { StructuralDirectives } from './features/structural-directives/structural-directives';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StructuralDirectives],
  templateUrl: './app.html'
})
export class App {}