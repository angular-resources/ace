import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';

import { JsonPipe } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [ReactiveFormsModule, JsonPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  // Consider using NonNullableFormBuilder if you never set or want to
  // reset any of your controls to a `null` value. Learn more here:
  // <https://angular.dev/guide/forms/typed-forms#nullability>

  private readonly details = inject(FormBuilder).group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    middleInitial: ['', Validators.maxLength(1)],
    position: ['Sales', Validators.minLength(3)],
    department: [''],
    immediateSupervisor: [''],
    phoneNumber: ['', Validators.pattern(/^\d{3}-\d{3}-\d{4}$/)],
    email: ['', [Validators.email, Validators.required]],
    status: ['Active', Validators.required],
  });

  private readonly departments = signal(['HR', 'Payroll']);

  private saveEmployeeDetails(): void {
    console.log('Form Submitted', this.details.value);
  }

  private logTheForm(): void {
    console.log('form: ', this.details);
  }
}
