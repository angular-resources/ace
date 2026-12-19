import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';

const meetings = [
  {
    description: 'Standup',
    participants: ['John', 'Paul', 'Ringo', 'George'],
  },
  {
    description: 'Meet with the Bills',
    participants: ['Bill', 'Bill', 'Peter'],
  },
  { description: 'Working lunch', participants: ['Joe', 'Jane'] },
];

const todoList = [
  { label: 'Attach cover letter to TPS report' },
  { label: 'Double check decimal places' },
  { label: 'Jump to conclusions' },
];

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class UserDashboardComponent {
  private readonly showProfile = signal(true);
  private readonly nextMeetings = signal(meetings);
  private readonly todos = signal(todoList);

  private readonly showHideProfileMessage = computed(
    () => (this.showProfile() ? 'Hide' : 'Show') + ' Profile',
  );

  private addTodo() {
    this.todos.update(list => [
      { label: `Task ${list.length + 1}` },
      ...list,
    ]);
  }
}
