import { Service, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { map, tap } from 'rxjs';

export interface Company {
  id?: string;
  name: string;
  phone: string;
  address: string;
}

const apiUrl = '/api';

function logWithTimestamp(messageList: unknown[]) {
  console.table(messageList);
  console.log('Messages retrieved at ' + new Date().toISOString());
}

@Service()
export class CompanyLoader {
  private readonly http = inject(HttpClient);

  loadOneCompany() {
    return this.http.get<Company[]>(apiUrl + '/companies').pipe(
      tap(companies => logWithTimestamp(companies)),
      map(companies => companies[0]),
    );
  }
}
