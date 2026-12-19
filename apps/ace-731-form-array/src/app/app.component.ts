import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';

import {
  FormArray,
  FormControl,
  FormGroup,
  NonNullableFormBuilder,
  ReactiveFormsModule,
} from '@angular/forms';

import { FormSelectComponent } from './form-select/form-select.component';
import { FormToppingsComponent } from './form-toppings/form-toppings.component';

type PizzaFormGroup = FormGroup<{
  size: FormControl<string>;
  crust: FormControl<string>;
  sauceType: FormControl<string>;
  sauceAmount: FormControl<string>;
  cheeseType: FormControl<string>;
  cheeseAmount: FormControl<string>;
  toppings: FormArray<FormControl<string>>;
}>;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [
    ReactiveFormsModule,
    FormSelectComponent,
    FormToppingsComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private readonly fb = inject(NonNullableFormBuilder);

  private pizzasFormArray = this.fb.array<PizzaFormGroup>([]);
  private activePizza = 0;

  private readonly sizes = signal([
    'Extra Small',
    'Small',
    'Medium',
    'Large',
    'Extra Large',
  ]);
  private readonly crusts = signal([
    'Original',
    'Thin',
    'Cheese Filled',
    'Gluten-Free',
  ]);
  private readonly sauceTypes = signal([
    'None',
    'Original',
    'White Sauce',
    'BBQ',
    'Ranch',
  ]);
  private readonly sauceAmounts = signal(['Normal', 'Light', 'Extra']);
  private readonly cheeseTypes = signal([
    'None',
    'Original',
    '3-Cheese Blend',
    'Parmesan',
  ]);
  private readonly cheeseAmounts = signal(['Normal', 'Light', 'Extra']);

  constructor() {
    this.addNewPizza();
  }

  private logForm() {
    console.log(this.pizzasFormArray.value);
  }

  private addNewPizza() {
    this.pizzasFormArray.push(
      this.fb.group({
        size: this.fb.control(''),
        crust: this.fb.control(''),
        sauceType: this.fb.control(''),
        sauceAmount: this.fb.control(''),
        cheeseType: this.fb.control(''),
        cheeseAmount: this.fb.control(''),
        toppings: this.fb.array([this.fb.control('')]),
      }),
    );
    this.activePizza = this.pizzasFormArray.length - 1;
  }

  private removePizza(index: number) {
    this.pizzasFormArray.removeAt(index);
    this.activePizza = -1;
  }

  private setActivePizzaForm(index: number) {
    if (this.activePizza === index) {
      this.activePizza = -1;
    } else {
      this.activePizza = index;
    }
  }
}
