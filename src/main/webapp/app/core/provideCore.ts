import {inject, makeEnvironmentProviders, provideAppInitializer} from "@angular/core";
import {ConfigService} from "./config/services/config.service";
import {ThemeService} from "./theme/services/theme.service";
import {firstValueFrom} from "rxjs";
import {provideStore} from "@ngrx/store";
import {provideEffects} from "@ngrx/effects";
import {provideAuth} from "./auth/provideAuth";
import {uiReducer} from "./store/reducers";
import {UiEffects} from "./store/ui.effects";
import {provideConfig} from "./config/provideConfig";
import {provideError} from "./error/provideError";
import {provideLocale} from "./locale/provideLocale";
import {map} from "rxjs/operators";
import {provideTranslateService, TranslateLoader} from "@ngx-translate/core";
import {localeService} from "./locale/services/locale.service";
import {RuntimeConfigTranslateLoader} from "./locale/runtime-config-translate.loader";


function configInitializerFn(configService: ConfigService, themeService: ThemeService, localeService: localeService) {
  console.log('!!!Class: configInitializerFn, Function: configInitializerFn, Line 20 ' , );
  return async () => {
    console.log('!!!Class: configInitializerFn, Function: , Line 22 ' , );
    await firstValueFrom(configService.init());
    console.log('!!!Class: configInitializerFn, Function: , Line 24 ' , );
    await firstValueFrom(themeService.init());
    console.log('!!!Class: configInitializerFn, Function: , Line 26 ' , );
    return localeService.init().pipe(map(() => true));
  };
}

// function configInitializerFn(configService: ConfigService, themeService: ThemeService, localeService: localeService) {
//   return async () => {
//     await firstValueFrom(configService.init());
//     await firstValueFrom(themeService.init());
//     return localeService.init().pipe(map(() => true));
//   };
// }


// const localeInitializerFn = (localeService: localeService) => {
//   return () => localeService.init().pipe(map(() => true));
// };

export function provideCore() {
  return makeEnvironmentProviders([
    provideStore({}),
    provideEffects([]),
    provideAuth(),
    provideConfig(),
    provideError(),
    provideLocale(),
    provideTranslateService({
      lang: 'en',
      fallbackLang: 'en'
    }),
    { provide: TranslateLoader, useClass: RuntimeConfigTranslateLoader },

    provideAppInitializer(() => {
      console.log('!!!Class: provideCore, Function: , Line 55 ' , );
      const initializerFn = configInitializerFn(
        inject(ConfigService),
        inject(ThemeService),
        inject(localeService)
      );
      return initializerFn();
    }),

    provideStore({ ui: uiReducer }),
    provideEffects([UiEffects]),
  ]);
}
