import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { ToDoListComponent } from '../../todo-list/todo-list.component';
import { Task } from '../../types';

import { WorkTaskListService } from './work-task-list.service';

// Components now send and receive information via services.

@Component({
  selector: 'app-work-task-list',
  templateUrl: './work-task-list.component.html',
  imports: [ToDoListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkTaskListComponent {
  private readonly workTaskListService = inject(WorkTaskListService);

  private readonly done = toSignal(this.workTaskListService.done, {
    initialValue: [],
  });
  private readonly todo = toSignal(this.workTaskListService.todo, {
    initialValue: [],
  });

  private setStatus(task: Task, complete: boolean) {
    this.workTaskListService.setTaskStatus(task, complete);
  }
}
