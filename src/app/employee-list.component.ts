import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.html'
})
export class EmployeeListComponent {

  @Input()
  employees: string[] = [];

  @Output()
  deleteEvent = new EventEmitter<string>();

  remove(emp: string) {
    this.deleteEvent.emit(emp);
  }

}