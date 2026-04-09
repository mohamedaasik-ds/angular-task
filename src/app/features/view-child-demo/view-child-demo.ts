import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-view-child-demo',
  standalone: true,
  templateUrl: './view-child-demo.html',
  styleUrl: './view-child-demo.css'
})
export class ViewChildDemo implements AfterViewInit {

  /**
   * Access input element from template using template reference variable
   */
  @ViewChild('userInput')
  inputRef!: ElementRef<HTMLInputElement>;

  /**
   * Lifecycle hook ensures view is initialized before accessing ViewChild
   */
  ngAfterViewInit(): void {
    console.log('Input element available:', this.inputRef);
  }

  /**
   * Focus input programmatically using native DOM
   */
  focusInput(): void {
    this.inputRef.nativeElement.focus();
  }

  /**
   * Read current value directly from DOM
   */
  logInputValue(): void {
    const value = this.inputRef.nativeElement.value;
    console.log('Current Input Value:', value);
  }
}