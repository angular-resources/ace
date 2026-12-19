import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { AsyncPipe } from '@angular/common';

import { Store } from '@ngrx/store';

import {
  homeTaskActions,
  selectDoneHome,
  selectTodoHome,
} from '../../home-task.state';
import { TodoListComponent } from '../../todo-list/todo-list.component';
import { Task } from '../../types';

// Components now pass and receive information between themselves
// and the store.

@Component({
  selector: 'app-home-task-list',
  templateUrl: './home-task-list.component.html',
  imports: [TodoListComponent, AsyncPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeTaskListComponent {
  private readonly store = inject(Store);

  private readonly done = this.store.select(selectDoneHome);
  private readonly todo = this.store.select(selectTodoHome);

  private taskCompleted(task: Task) {
    this.store.dispatch(homeTaskActions.taskCompleted({ task }));
  }

  private taskReset(task: Task) {
    this.store.dispatch(homeTaskActions.taskReset({ task }));
  }
}
