import { Service, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  hoursWorked: number;
  hourlyWage: number;
}

const apiUrl = '/api';

const pageSize = 10;

@Service()
export class EmployeeService {
  private readonly http = inject(HttpClient);

  loadEmployees(pageIndex: number) {
    const params = {
      _start: pageIndex * pageSize,
      _limit: pageSize,
    };

    return this.http.get<Employee[]>(apiUrl + '/employees/', {
      params,
    });
  }
}
