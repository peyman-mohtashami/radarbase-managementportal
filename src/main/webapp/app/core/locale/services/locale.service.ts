import {inject, Injectable} from '@angular/core';
import {Observable} from "rxjs";
import {map, take, tap} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { DateAdapter } from '@angular/material/core';

import { LocaleActions } from '../store/action.types';
import { LocaleStorageItem } from '../enums/locale-storage-item';
import {locale} from "../store/locale.selectors";
import {localeConfig} from "../../config/store/config.selectors";
import {registerLocaleData} from "@angular/common";

import {Language} from '../../../shared/models/locale.model';
import {Locale} from 'date-fns';

@Injectable({providedIn: 'root'})
export class localeService {
  private readonly store = inject(Store);
  private readonly translate = inject(TranslateService);
  private readonly dateAdapter = inject(DateAdapter<string>);

  /**
   * Observable for current locale (from the store).
   */
  readonly locale$ = this.store.pipe(select(locale));

  /**
   * Decide which Angular locale module to load for a given localeId.
   * This is dynamic in the sense that it's resolved at runtime,
   * but the paths in import() remain static (so bundling works).
   */
  private getAngularLocaleLoader(localeId: string): (() => Promise<{ default: any }>) | undefined {
    switch (localeId) {
      case 'en':
        return () => import('@angular/common/locales/en');
      case 'en-GB':
        return () => import('@angular/common/locales/en-GB');
      case 'nl':
        return () => import('@angular/common/locales/nl');
      case 'fr':
        return () => import('@angular/common/locales/fr');
      default:
        return undefined;
    }
  }

  /**
   * Decide which date-fns locale module to load for a given localeId.
   */
  private getDateFnsLocaleLoader(localeId: string): (() => Promise<Locale>) | undefined {
    switch (localeId) {
      case 'en':
      case 'en-GB':
        return () =>
          import('date-fns/locale/en-GB').then(m => m.enGB);
      case 'nl':
        return () =>
          import('date-fns/locale/nl').then(m => m.nl);
      case 'fr':
        return () =>
          import('date-fns/locale/fr').then(m => m.fr);
      default:
        return undefined;
    }
  }

  /**
   * Initializes available locales and sets the app's default locale.
   * Uses `localeConfig` from the store and initializes culture settings.
   */
  init(): Observable<Language[]> {
    return this.store.select(localeConfig).pipe(
      take(1),
      tap((languages) => {
        this.initLocales(languages)
      })
    );
  }

  /**
   * Initializes translations, directionality, and dispatches initial locale state.
   * @param languages Supported languages
   */
  private initLocales(languages: Language[]) {
    const browserLanguage = this.getBrowserLanguage(languages);
    document.dir = browserLanguage.direction || 'ltr';
    this.registerCulture(browserLanguage);
    this.store.dispatch(LocaleActions.initLocales({ languages, currentLanguage: browserLanguage }));
  }

  /**
   * Detects and returns the most appropriate language from browser or localStorage.
   * @param languages Supported language list
   */
  private getBrowserLanguage(languages: Language[]) {
    const availableCodes = languages.map(lang => lang.code);
    this.translate.addLangs(availableCodes);

    const browserLang = this.translate.getBrowserLang();
    const storedLang = localStorage.getItem(LocaleStorageItem.LOCALE);

    const selectedLang = storedLang ?? (
      browserLang && availableCodes.includes(browserLang)
        ? browserLang
        : availableCodes[0]
    );

    // Set to localStorage if not already stored
    if (!storedLang) {
      localStorage.setItem(LocaleStorageItem.LOCALE, selectedLang);
      this.translate.addLangs([selectedLang]);
      this.translate.use(selectedLang);
    }

    return languages.find(lang => lang.code === selectedLang) || languages[0];
  }

  /**
   * Stores the selected language code in localStorage.
   * @param languageCode Code to store
   */
  storeLocale(languageCode: string): void {
    localStorage.setItem(LocaleStorageItem.LOCALE, languageCode);
  }

  /**
   * Dispatches language switch action to the store.
   * @param language The language switched to
   */
  private languageSwitched(language: Language): void {
    this.store.dispatch(LocaleActions.languageSwitched({ currentLanguage: language }));
  }

  registerCulture(language: Language): void {
    const localeCode = language.locale;
    if (!localeCode) return;

    const angularLocaleId =
      localeCode === 'en-GB' ? 'en-GB' : localeCode.substring(0, 2);

    this.localeInitializer(angularLocaleId)
      .then(() => this.switchLanguage(language).subscribe())
      .catch(err => console.warn('Error initializing locale', angularLocaleId, err));
  }

  private async localeInitializer(localeId: string): Promise<void> {
    // Angular i18n locale
    const angularLoader = this.getAngularLocaleLoader(localeId);
    if (angularLoader) {
      try {
        const module = await angularLoader();
        registerLocaleData(module.default);
      } catch (e) {
        console.warn(`Failed to load Angular locale data for ${localeId}`, e);
      }
    } else {
      console.warn(`Angular locale loader for ${localeId} not found`);
    }

    // date-fns locale
    const dateFnsLoader = this.getDateFnsLocaleLoader(localeId);
    if (dateFnsLoader) {
      try {
        const locale = await dateFnsLoader();
        this.dateAdapter.setLocale(locale);
      } catch (e) {
        console.warn(`Failed to load date-fns locale for ${localeId}`, e);
      }
    } else {
      console.warn(`date-fns locale loader for ${localeId} not found`);
    }
  }

  /**
   * Switches language using ngx-translate and updates the store.
   * @param language Language to switch to
   */
  private switchLanguage(language: Language): Observable<Language> {
    this.storeLocale(language.code);

    return this.translate.use(language.code).pipe(
      tap(() => this.languageSwitched(language)),
      map(() => language)
    );
  }
}
