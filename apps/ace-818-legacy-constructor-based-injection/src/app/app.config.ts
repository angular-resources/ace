import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';

import { provideRouter, withComponentInputBinding } from '@angular/router';

import { appRoutes } from './app.routes';
import { CONSTELLATION_LOADER_CONFIG } from './types';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(appRoutes, withComponentInputBinding()),
    {
      provide: CONSTELLATION_LOADER_CONFIG,
      useValue: {
        endpoint: '/api/constellations',
      },
    },
  ],
};
