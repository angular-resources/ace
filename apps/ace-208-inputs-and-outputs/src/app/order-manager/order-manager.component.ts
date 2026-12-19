import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

import { Order, mockData } from '../api-types';
import { OrderDetailsComponent } from '../order-details/order-details.component';
import { OrderListComponent } from '../order-list/order-list.component';

@Component({
  selector: 'app-order-manager',
  templateUrl: './order-manager.component.html',
  imports: [OrderListComponent, OrderDetailsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderManagerComponent {
  private readonly orderList = signal(mockData);
  private readonly selectedOrder = signal<Order | undefined>(undefined);

  private setOrder(order: Order) {
    this.selectedOrder.set(order);
  }
}
