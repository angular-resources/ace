import { Service, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

export interface WorkTask {
  id: number;
  title: string;
  description: string;
  responsibleParty: string;
  estimatedTime: number;
  priority: number;
}

const apiUrl = '/api';

@Service()
export class WorkTaskLoader {
  private readonly http = inject(HttpClient);

  getList(): Observable<WorkTask[]> {
    return this.http.get<WorkTask[]>(apiUrl + '/worktasks');
  }
}
