import { Component, inject } from '@angular/core';

import { AsyncPipe } from '@angular/common';

import { EmployeeLoaderService } from './employee-loader.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [AsyncPipe],
})
export class AppComponent {
  private readonly employees$ = inject(
    EmployeeLoaderService,
  ).loadEmployees();
}
