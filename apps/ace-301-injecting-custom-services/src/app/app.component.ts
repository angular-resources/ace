import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  inject,
  signal,
} from '@angular/core';

import {
  Employee,
  EmployeeLoaderService,
} from './employee-loader.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnDestroy {
  private readonly employees = signal<Employee[]>([]);
  private readonly loading = signal(true);

  private readonly subscription = inject(EmployeeLoaderService)
    .loadEmployees()
    .subscribe(employees => {
      this.loading.set(false);
      this.employees.set(employees);
    });

  // Since this component doesn't know the "source" of the observable,
  // it's good practice to perform clean-up via the OnDestroy hook.
  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
