import { Component, signal } from '@angular/core';

import { CurrencyPipe, DatePipe } from '@angular/common';

import { upcomingSessions } from './sessions';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [CurrencyPipe, DatePipe],
})
export class AppComponent {
  private readonly sessions = signal(upcomingSessions);
}
