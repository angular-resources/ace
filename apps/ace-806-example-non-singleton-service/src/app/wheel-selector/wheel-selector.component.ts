import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { AsyncPipe } from '@angular/common';

import { map } from 'rxjs';

import { CarStateService, wheelTypes } from '../car-state.service';

@Component({
  selector: 'app-wheel-selector',
  templateUrl: './wheel-selector.component.html',
  styleUrl: './wheel-selector.component.scss',
  imports: [AsyncPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WheelSelectorComponent {
  private readonly carStateService = inject(CarStateService);

  // If you need to combine synchronous and asynchronous data
  // in the template, do it in TypeScript.
  private readonly typesAndQtys = this.carStateService.state.pipe(
    map(carState =>
      carState.wheelQtys.map((q, index) => ({
        wt: wheelTypes[index],
        q,
      })),
    ),
  );

  private more(i: number) {
    this.carStateService.changeWheelQty(i, 1);
  }

  private less(i: number) {
    this.carStateService.changeWheelQty(i, -1);
  }
}
