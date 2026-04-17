import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HighlightDirective } from '../../shared/directives/highlight';

@Component({
  selector: 'app-directives',
  standalone: true,
  imports: [CommonModule, HighlightDirective],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {

  isVisible = true;

  items = ['Angular', 'React', 'Vue'];
}