import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
} from '@angular/forms';

import { FormDeactivateCheck } from './form-deactivate.guard';

@Component({
  selector: 'app-big-form',
  templateUrl: './big-form.component.html',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BigFormComponent implements FormDeactivateCheck {
  private readonly bigFormGroup = inject(NonNullableFormBuilder).group({
    importantInfo: ['This is important information!'],
  });

  private savedFormValue = this.bigFormGroup.value;

  public hasUnsavedChanges() {
    return this.bigFormGroup.dirty;
  }

  private saveChanges() {
    this.savedFormValue = this.bigFormGroup.value;
    this.bigFormGroup.reset(this.bigFormGroup.value);
  }

  private discardChanges() {
    this.bigFormGroup.reset(this.savedFormValue);
  }
}
