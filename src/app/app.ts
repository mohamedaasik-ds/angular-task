import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html'
})
export class App {

  title = "Data Binding Demo";

  name = "Mohamed";        
  inputValue = "";         

  sayHello() {
    console.log("Hello " + this.name);
  }

  
  onInput(event: any) {
    this.inputValue = event.target.value;
  }

  
  submitForm() {
    console.log("Form submitted:", this.name);
  }

}