import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

import {
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private readonly name = new FormControl('', Validators.required);
  private readonly outputValue = signal('');

  private setValue() {
    this.name.setValue('Set from code');
  }

  private useValue() {
    this.outputValue.set('testing 123 - ' + this.name.value);
  }
}
