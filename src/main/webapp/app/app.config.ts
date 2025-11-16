import {
  ApplicationConfig,
  importProvidersFrom,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {provideHttpClient, withInterceptorsFromDi} from '@angular/common/http';
import {provideStore} from '@ngrx/store';
import {provideEffects} from '@ngrx/effects';
import {provideEntityData} from '@ngrx/data';
import {LoggerModule, NgxLoggerLevel} from 'ngx-logger';
import {provideCore} from './core/provideCore';
import {metaReducers, reducers} from './store/reducers';
import {provideMonacoEditor} from "ngx-monaco-editor-v2";

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideHttpClient(
      // DI-based interceptors must be explicitly enabled.
      withInterceptorsFromDi(),
    ),
    provideStore(reducers, {
      metaReducers,
      runtimeChecks: {
        strictStateImmutability: true,
        strictActionImmutability: true,
      }
    }),
    provideEffects([]),
    provideEntityData({}),
    importProvidersFrom(
      //     StoreDevtoolsModule.instrument({ maxAge: 25, logOnly: environment.production , connectInZone: true}),
      LoggerModule.forRoot({
        // serverLoggingUrl: '/api/logs',
        level: NgxLoggerLevel.DEBUG,
        // serverLogLevel: NgxLoggerLevel.ERROR
      }),
    ),
    provideMonacoEditor({ baseUrl: '/assets/monaco/min/vs' }), //TODO only for protocol questionnaire builder
    provideCore(),
    provideRouter(routes)
  ]
};
