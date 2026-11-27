import { Service, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { Employee } from './employee';

const apiUrl = '/api';

@Service()
export class EmployeeLoaderService {
  private readonly http = inject(HttpClient);

  getList(searchText: string): Observable<Employee[]> {
    const params = { q: searchText, _limit: '20' };

    return this.http.get<Employee[]>(apiUrl + '/employees', {
      params,
    });
  }

  getDetails(employeeId: string | number): Observable<Employee> {
    return this.http.get<Employee>(`${apiUrl}/employees/${employeeId}`);
  }
}
