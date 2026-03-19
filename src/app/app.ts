import { Component } from '@angular/core';
import { EmployeeListComponent } from './employee-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EmployeeListComponent],
  templateUrl: './app.html'
})
export class App {

  employees = ["Mohamed", "Aasik"];

  deleteEmployee(name: string) {
    this.employees = this.employees.filter(emp => emp !== name);
  }

}