import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

import { CarOrderComponent } from './car-order/car-order.component';

// import { CarStateService } from './car-state.service';

interface Car {
  id: number;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [CarOrderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // providers: [CarStateService],
})
export class AppComponent {
  private readonly cars = signal<Car[]>([]);

  private addOne() {
    this.cars.update(arr => [...arr, { id: arr.length + 1 }]);
  }
}
