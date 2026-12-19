import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private readonly employee = signal('John Doe');
  private readonly daysWorked = signal(81);
  private readonly company = signal({ name: 'Acme, Inc.' });
  private readonly employeeOfTheWeek = signal({
    name: 'Jane Smith',
    picture: 'assets/avatar.png',
  });
}
