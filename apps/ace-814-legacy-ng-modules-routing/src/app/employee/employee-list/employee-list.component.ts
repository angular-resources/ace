/* eslint-disable @angular-eslint/prefer-standalone */
import { Component, inject } from '@angular/core';

import { EmployeeLoader } from '../employee-loader.service';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  standalone: false,
})
export class EmployeeListComponent {
  private readonly list = inject(EmployeeLoader).getList();
}
