import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  submitted = false;

  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Feedback submitted:', form.value);
      this.submitted = true;
      form.reset();
      setTimeout(() => this.submitted = false, 3000);
    }
  }
}
