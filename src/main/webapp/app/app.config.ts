import {
  ApplicationConfig,
  importProvidersFrom,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {provideAnimations} from '@angular/platform-browser/animations';
import {provideHttpClient, withInterceptorsFromDi, withJsonpSupport} from '@angular/common/http';
import {provideTranslateService} from '@ngx-translate/core';
import {provideStore} from '@ngrx/store';
import {provideEffects} from '@ngrx/effects';
import {provideEntityData} from '@ngrx/data';
import {LoggerModule, NgxLoggerLevel} from 'ngx-logger';
import {provideCore} from './core/provideCore';
import {provideTranslateHttpLoader} from '@ngx-translate/http-loader';
import {metaReducers, reducers} from './store/reducers';
import {provideMonacoEditor} from "ngx-monaco-editor-v2";

// Build an absolute i18n prefix based on the current document base URI so that
// translation files are always requested under the deployed subpath (e.g., /managementportal/),
// avoiding accidental requests to the domain root.
// const I18N_PREFIX = (typeof document !== 'undefined'
//   ? new URL('assets/i18n/', (document as any).baseURI).href
//   : 'assets/i18n/');

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    // provideAnimations(),
    provideHttpClient(
      // DI-based interceptors must be explicitly enabled.
      withInterceptorsFromDi(),
    ),
    // provideHttpClient(withJsonpSupport()),
    // provideHttpClient(
    //   withInterceptorsFromDi(),
    // ),

    // provideTranslateService({
    //   lang: 'en',
    //   fallbackLang: 'en',
    //   loader: provideTranslateHttpLoader({
    //     prefix: I18N_PREFIX,
    //     suffix: '.json'
    //   })
    // }),
    provideStore(reducers, {
      metaReducers,
      runtimeChecks: {
        strictStateImmutability: true,
        strictActionImmutability: true,
      }
    }),
    provideEffects([]),
    provideEntityData({
    }),
    importProvidersFrom(
      //     StoreDevtoolsModule.instrument({ maxAge: 25, logOnly: environment.production , connectInZone: true}),
      LoggerModule.forRoot({
        // serverLoggingUrl: '/api/logs',
        level: NgxLoggerLevel.DEBUG,
        // serverLogLevel: NgxLoggerLevel.ERROR
      }),
    ),
    provideMonacoEditor({ baseUrl: '/assets/monaco/min/vs' }),
    // provideMonacoEditor(),
    provideCore(),
    provideRouter(routes)
  ]
};
