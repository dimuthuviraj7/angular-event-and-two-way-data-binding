import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  buttonClicked() {
    console.log('Button clicked!');
  }

  // ==============================

  inputEvent(event: KeyboardEvent) {
    console.log('Input event:', event);
    console.log('Input event key:', event.key);
    console.log('Input event key code:', event.keyCode);

    if (event.key == 'Enter') {
      console.log('Enter key was pressed!');
    } else {
      console.log('Another key was pressed.');
    }
  }

  keyDownClicked() {
    console.log('Key down event triggered!');
  }

  // Template Variable
  keyPressedOne(input: HTMLInputElement) {
    console.log(input.value);
  }

  keyPressedTwo(input: HTMLInputElement) {
    console.log(input.id);
  }

  /* task one
  show the input value inthe h1 tag when the user clicks the button
  */

  inputValue: string = '';

  keyPressedThree(input: HTMLInputElement) {
    this.inputValue = input.value;
  }

  // Two-Way Data Binding
  inputValueTwoW: string = '';
}
