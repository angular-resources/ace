import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

const schedule: Record<string, string> = {
  M: '9:00 - 5:00',
  T: '9:00 - 4:30',
  W: '9:00 - 3:00',
  R: '9:00 - 3:30',
  F: '9:00 - 5:00',
};

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private readonly name = signal('John Doe');
  private readonly message = signal('Please Clock In');
  private readonly currentSchedule = signal(
    'Hover to see selected work times',
  );

  private clockIn(ev: PointerEvent) {
    this.message.set(
      'Clocked in as ' + (ev.shiftKey ? 'manager' : 'employee'),
    );
  }

  private clockOut() {
    this.message.set('Have a nice day!');
  }

  private showSchedule(day: string) {
    this.currentSchedule.set(schedule[day]);
  }

  private clearSchedule() {
    this.currentSchedule.set('Hover to see selected work times');
  }
}
