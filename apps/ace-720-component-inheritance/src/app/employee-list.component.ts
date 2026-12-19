import { Component, signal } from '@angular/core';

import { EmployeeComponent } from './employee.component';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
})
export class EmployeeListComponent extends EmployeeComponent {
  protected override readonly heading = signal('Employee List');
}
