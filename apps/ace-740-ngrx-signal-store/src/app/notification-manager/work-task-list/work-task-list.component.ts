import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { TodoListComponent } from '../../todo-list/todo-list.component';
import { Task } from '../../types';
import { WorkTaskStore } from '../../work-tasks.state';

@Component({
  selector: 'app-work-task-list',
  templateUrl: './work-task-list.component.html',
  imports: [TodoListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkTaskListComponent {
  private readonly store = inject(WorkTaskStore);

  private readonly done = this.store.doneWork;
  private readonly todo = this.store.todoWork;

  private workTask(task: Task, complete: boolean) {
    this.store.setWorkState(task, complete);
  }
}
