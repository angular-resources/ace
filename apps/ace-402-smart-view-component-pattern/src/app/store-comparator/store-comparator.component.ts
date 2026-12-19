import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { AsyncPipe } from '@angular/common';

import { tap } from 'rxjs';

import { EmployeeComparisonComponent } from '../employee-comparison/employee-comparison.component';
import { EmployeeExplorerComponent } from '../employee-explorer/employee-explorer.component';
import { Employee, EmployeeLoader } from '../employee-loader.service';

@Component({
  selector: 'app-store-comparator',
  templateUrl: './store-comparator.component.html',
  styleUrl: './store-comparator.component.scss',
  imports: [
    EmployeeComparisonComponent,
    EmployeeExplorerComponent,
    AsyncPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class StoreComparatorComponent {
  private readonly el = inject(EmployeeLoader);

  private readonly easternEmployeeList = this.el
    .getEasternStoreEmployees()
    .pipe(
      tap(list => {
        this.easternEmployee = list[0];
      }),
    );

  private readonly westernEmployeeList = this.el
    .getWesternStoreEmployees()
    .pipe(
      tap(list => {
        this.westernEmployee = list[0];
      }),
    );

  private easternEmployee: Employee | undefined;
  private westernEmployee: Employee | undefined;

  private setLeftEmployee(emp: Employee) {
    this.easternEmployee = emp;
  }

  private setRightEmployee(emp: Employee) {
    this.westernEmployee = emp;
  }
}
