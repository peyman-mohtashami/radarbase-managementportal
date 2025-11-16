import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {TranslateLoader} from '@ngx-translate/core';
import {filter, from, Observable} from 'rxjs';
import {Store} from '@ngrx/store';
import {ConfigState} from '../config/models/config.model';
import {instanceConfig} from '../config/store/config.selectors';
import {switchMap, take} from 'rxjs/operators';

@Injectable({providedIn: 'root'})
export class RuntimeConfigTranslateLoader implements TranslateLoader {
  constructor(private http: HttpClient, private store: Store) {}

  getTranslation(lang: string): Observable<any> {
    return this.store.select(instanceConfig).pipe(
      // Wait until config is actually loaded
      filter((cfg: ConfigState | undefined): cfg is ConfigState => !!cfg),
      take(1),
      switchMap((cfg: ConfigState) => {
        const base = (cfg as any).translationsBaseUrl || this.defaultBase();
        const url = this.joinUrl(base, `${lang}.json`);
        return from(
          fetch(url, {
            method: 'GET',
          })
        ).pipe(
          switchMap(response => {
            if (!response.ok) {
              throw new Error(`Translation request failed with status ${response.status}`);
            }
            return response.json(); // Promise -> Observable via switchMap
          })
        );
      })
    );
  }

  private defaultBase(): string {
    // Use document.baseURI when available to build absolute URL under the deployed subpath
    if (typeof document !== 'undefined' && (document as any).baseURI) {
      try {
        return new URL('assets/i18n/', (document as any).baseURI).href;
      } catch {
        return 'assets/i18n/';
      }
    }
    return 'assets/i18n/';
  }

  private joinUrl(base: string, path: string): string {
    if (!base) return path;
    // Ensure exactly one slash between parts
    return base.replace(/\/+$/, '') + '/' + path.replace(/^\/+/, '');
  }
}
