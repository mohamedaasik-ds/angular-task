import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-structural-directives',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './structural-directives.html',
  styleUrl: './structural-directives.css'
})
export class StructuralDirectives {

  // for ngIf
  isLoggedIn: boolean = true;

  // for ngFor
  users: string[] = ['Mohamed', 'Aasik'];

  // for ngSwitch
  role: string = 'admin';
}