import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Import your custom pipe (IMPORTANT: exact path)
 */
import { CapitalizePipe } from '../../shared/pipes/capitalize-pipe';

@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  imports: [CommonModule, CapitalizePipe],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css'
})
export class PipesDemo {

  /**
   * Sample data
   */
  name: string = 'aasik';
  today: Date = new Date();
  price: number = 1500;

}