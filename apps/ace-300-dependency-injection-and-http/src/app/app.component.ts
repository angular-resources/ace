import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';

import { HttpClient } from '@angular/common/http';

const apiUrl = '/api';

interface Employee {
  id: number;
  firstName: string;
  lastName: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private readonly employees = signal<Employee[]>([]);
  private readonly loading = signal(true);

  constructor() {
    const http = inject(HttpClient);

    http.get<Employee[]>(apiUrl + '/employees').subscribe(employees => {
      this.loading.set(false);
      this.employees.set(employees);
    });
  }
}
