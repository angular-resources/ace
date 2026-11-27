import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { AsyncPipe } from '@angular/common';

import { ClickService } from '../click.service';

@Component({
  selector: 'app-local-click',
  template: `
    <button (click)="increment()">&#x1F42E;</button>
    <h4># of Clicks: {{ totalClicks | async }}</h4>
  `,
  styleUrl: './click.component.scss',
  imports: [AsyncPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClickComponent {
  private readonly service = inject(ClickService);

  protected readonly totalClicks = this.service.clickCount;

  protected increment() {
    this.service.increment().catch(err => console.log(err));
  }
}
