import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import {
  simpleAsyncValidator,
  slowAsyncValidator,
  westernZipValidatorFactory,
} from './asyncValidators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [ReactiveFormsModule, JsonPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private readonly inputFormGroup = inject(NonNullableFormBuilder).group({
    input: ['', Validators.nullValidator, simpleAsyncValidator],
    zip: [
      '',
      [
        Validators.minLength(5),
        Validators.maxLength(5),
        Validators.required,
      ],
      [slowAsyncValidator, westernZipValidatorFactory(inject(HttpClient))],
    ],
  });

  private onFormSubmit(): void {
    console.log('submitted', this.inputFormGroup.value);
  }

  private logTheForm(): void {
    console.log('form', this.inputFormGroup);
  }
}
