import { Service, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable, map } from 'rxjs';

const apiUrl = '/api';

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
}

@Service()
export class EmployeeLoaderService {
  private readonly http = inject(HttpClient);

  public loadEmployees(): Observable<Employee[]> {
    return this.http
      .get<Employee[]>(apiUrl + '/employees')
      .pipe(map(employees => employees.slice(0, 5)));
  }
}
