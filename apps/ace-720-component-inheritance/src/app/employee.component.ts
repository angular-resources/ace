import { Component, input, output, signal } from '@angular/core';

import { Employee } from './interfaces';

@Component({
  selector: 'app-employee-base',
  template: '',
})
export class EmployeeComponent {
  public readonly employees = input.required<Employee[]>();
  public readonly selectEmp = output<Employee>();

  protected readonly heading = signal('Employees');

  private selectEmployee(employee: Employee) {
    this.selectEmp.emit(employee);
  }
}
