import { Service, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable, map } from 'rxjs';

import { Employee } from './employee';

const apiUrl = '/api';

@Service()
export class EmployeeLoader {
  private readonly http = inject(HttpClient);

  getList(): Observable<Employee[]> {
    return this.http
      .get<Employee[]>(apiUrl + '/employees')
      .pipe(map(longList => longList.slice(0, 9)));
  }

  getDetails(employeeId: number): Observable<Employee> {
    return this.http.get<Employee>(`${apiUrl}/employees/${employeeId}`);
  }
}
