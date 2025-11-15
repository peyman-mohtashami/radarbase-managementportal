import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {TranslateLoader} from '@ngx-translate/core';
import {filter, Observable} from 'rxjs';
import {Store} from '@ngrx/store';
import {ConfigState} from '../config/models/config.model';
import {instanceConfig} from '../config/store/config.selectors';
import {switchMap, take} from 'rxjs/operators';

@Injectable({providedIn: 'root'})
export class RuntimeConfigTranslateLoader implements TranslateLoader {
  constructor(private http: HttpClient, private store: Store) {
  }

  getTranslation(lang: string): Observable<any> {
    console.log('Class: RuntimeConfigTranslateLoader, Function: getTranslation, Line 15 ',);
    return this.store.select(instanceConfig).pipe(
      // Wait until config is actually loaded
      filter((cfg: ConfigState | undefined): cfg is ConfigState => !!cfg),
      take(1),
      switchMap((cfg: ConfigState) => {
        console.log('Class: RuntimeConfigTranslateLoader, Function: cfg, Line 19 cfg', cfg);
        const base = (cfg as any).translationsBaseUrl || this.defaultBase();
        console.log('Class: RuntimeConfigTranslateLoader, Function: base, Line 21 base', base);
        const url = this.joinUrl(base, `${lang}.json`);
        console.log('Class: RuntimeConfigTranslateLoader, Function: , Line 23 url', url);
        return this.http.get(url);
      })
    );
  }
  //
  // getTranslation(lang: string): Observable<any> {
  //   console.log('Class: RuntimeConfigTranslateLoader, Function: getTranslation, Line 15 ',);
  //   return this.store.select(instanceConfig).pipe(
  //     take(1),
  //     switchMap((cfg: ConfigState | undefined) => {
  //       console.log('Class: RuntimeConfigTranslateLoader, Function: cfg, Line 19 cfg', cfg);
  //       const base = (cfg && (cfg as any).translationsBaseUrl) ? (cfg as any).translationsBaseUrl : this.defaultBase();
  //       console.log('Class: RuntimeConfigTranslateLoader, Function: base, Line 21 base', base);
  //       const url = this.joinUrl(base, `${lang}.json`);
  //       console.log('Class: RuntimeConfigTranslateLoader, Function: , Line 23 url', url);
  //       return this.http.get(url);
  //     })
  //   );
  // }

  private defaultBase(): string {
    console.log('Class: RuntimeConfigTranslateLoader, Function: defaultBase, Line 27 ',);
    // Use document.baseURI when available to build absolute URL under the deployed subpath
    if (typeof document !== 'undefined' && (document as any).baseURI) {
      console.log('Class: RuntimeConfigTranslateLoader, Function: defaultBase, Line 30 ',);
      try {
        console.log('Class: RuntimeConfigTranslateLoader, Function: defaultBase, Line 32 ',);
        return new URL('assets/i18n/', (document as any).baseURI).href;
      } catch {
        console.log('Class: RuntimeConfigTranslateLoader, Function: defaultBase, Line 35 ',);
        return 'assets/i18n/';
      }
    }
    console.log('Class: RuntimeConfigTranslateLoader, Function: defaultBase, Line 39 ',);
    return 'assets/i18n/';
  }

  private joinUrl(base: string, path: string): string {
    console.log('Class: RuntimeConfigTranslateLoader, Function: joinUrl, Line 44 ',);
    if (!base) return path;
    // Ensure exactly one slash between parts
    return base.replace(/\/+$/, '') + '/' + path.replace(/^\/+/, '');
  }
}

const t = {
  "theme": {
    "__light": {
      "primary": "#e91e63",
      "on-primary": "#ffffff",
      "accent": "#673ab7",
      "on-accent": "#ffffff",
      "tertiary": "#673ab7",
      "on-tertiary": "#ffffff"
    },
    "___light": {
      "primary": "#004F6E",
      "on-primary": "#ffffff",
      "accent": "#22A2C9",
      "on-accent": "#ffffff",
      "tertiary": "#4F6E00",
      "on-tertiary": "#ffffff"
    },
    "light": {
      "primary": "#004F6E",
      "on-primary": "#ffffff",
      "accent": "#22A2C9",
      "on-accent": "#ffffff",
      "tertiary": "#004F6E",
      "on-tertiary": "#ffffff"
    },
    "_light": {
      "primary": "#22A2C9",
      "on-primary": "#ffffff",
      "accent": "#004F6E",
      "on-accent": "#ffffff",
      "tertiary": "#4F6E00",
      "on-tertiary": "#ffffff"
    },
    "_dark": {
      "primary": "#22A2C9",
      "on-primary": "#ffffff",
      "accent": "#22A2C9",
      "on-accent": "#ffffff",
      "tertiary": "#004F6E",
      "on-tertiary": "#ffffff"
    },
    "dark": {
      "primary": "#22A2C9",
      "on-primary": "#ffffff",
      "accent": "#22A2C9",
      "on-accent": "#ffffff",
      "tertiary": "#004F6E",
      "on-tertiary": "#ffffff"
    },
    "colorHints": {
      "amber": "#ffc107",
      "deepPurple": "#673ab7",
      "pink": "#ff4081",
      "indigo": "#3f51b5",
      "blueGrey": "#607d8b",
      "pinkDark": "#e91e63",
      "green": "#4caf50",
      "purple": "#9c27b0",
      "rb-dark-blue": "#004F6E",
      "rb-light-blue": "#22A2C9",
      "rb-gray": "#858785"
    }
  },
  "translationsBaseUrl": "/assets/i18n/",
  "locale": [{
    "code": "en",
    "locale": "en-GB",
    "label": "English",
    "shortLabel": "EN",
    "dateFormat": "dd/mm/yyyy"
  }, {"code": "nl", "locale": "nl-NL", "label": "Nederlands", "dateFormat": "dd-mm-yyyy"}],
  "title": "RADAR-base Console",
  "logo": "assets/images/rb-logo-full-white.svg",
  "logo2": "https://www.thehyve.nl/static/img/logos/the-hyve_logo.png",
  "branding": {
    "title": "Welcome to RADAR-base Console",
    "description": "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
  },
  "entities": {
    "organization": {"fields": {"location": true, "description": true, "projects": true}},
    "project": {
      "fields": {
        "location": true,
        "description": true,
        "startDate": true,
        "endDate": true,
        "projectStatus": true,
        "sourceTypes": true,
        "humanReadableProjectName": true,
        "attributes": true,
        "attributes.Privacy-policy-url": true,
        "attributes.Work-package": true,
        "attributes.Phase": true,
        "attributes.External-project-url": true,
        "attributes.External-project-id": true
      }
    },
    "client": {
      "fields": {
        "resourceIds": true,
        "authorizedGrantTypes": true,
        "dynamic_registration": true,
        "accessTokenValiditySeconds": true,
        "refreshTokenValiditySeconds": true,
        "scope": true,
        "autoApproveScopes": true,
        "registeredRedirectUri": true
      }
    },
    "subject": {
      "fields": {
        "personName": true,
        "externalId": true,
        "externalLink": true,
        "dateOfBirth": true,
        "group": true,
        "status": true,
        "sources": true,
        "attributes": true,
        "attributes.participant_group": true,
        "attributes.humanReadableIdentifier": true,
        "enrollmentDate": true,
        "createdBy": true,
        "createdDate": true,
        "lastModifiedBy": true,
        "lastModifiedDate": true
      },
      "extraFields": [{"name": "email", "type": "text", "validators": {}}, {
        "name": "lastInjectionDate",
        "type": "date",
        "validators": {},
        "minDate": "01-01-2023",
        "maxDate": "01-01-2026"
      }]
    },
    "_subject": {
      "fields": {
        "personName": false,
        "externalId": true,
        "externalLink": false,
        "dateOfBirth": false,
        "attributes": true,
        "group": false
      },
      "extraFields": [{"name": "email", "type": "text", "validators": {}}, {
        "name": "lastInjectionDate",
        "type": "date",
        "validators": {},
        "minDate": "01-01-2023",
        "maxDate": "01-01-2026"
      }]
    },
    "__subject": {
      "fields": {
        "personName": {"enabled": false},
        "externalId": {"enabled": true, "required": true},
        "externalLink": {"enabled": false},
        "dateOfBirth": {"enabled": false}
      },
      "extraFields": {
        "email": {"type": "text", "required": true, "validators": {}},
        "lastInjectionDate": {
          "type": "date",
          "required": false,
          "validators": {},
          "minDate": "01-01-2023",
          "maxDate": "01-01-2026"
        }
      }
    },
    "___subject": {
      "fields": [{"name": "personName", "enabled": false}, {
        "name": "externalId",
        "enabled": false,
        "required": true
      }, {"name": "externalLink", "enabled": false}, {
        "name": "dateOfBirth",
        "enabled": false
      }, {"name": "attributes.humanReadableIdentifier", "enabled": false}, {
        "name": "attributes.participant_group",
        "enabled": false
      }],
      "extraFields": [{
        "name": "email",
        "type": "text",
        "required": true,
        "validators": {}
      }, {
        "name": "lastInjectionDate",
        "type": "date",
        "required": false,
        "validators": {},
        "minDate": "01-01-2023",
        "maxDate": "01-01-2026"
      }]
    },
    "user": {
      "fields": {
        "firstName": true,
        "lastName": true,
        "createdBy": true,
        "createdDate": true,
        "lastModifiedBy": true,
        "lastModifiedDate": true,
        "langKey": false
      }
    },
    "_project": {
      "fields": [{"name": "humanReadableProjectName", "enabled": false}, {
        "name": "startDate",
        "enabled": false
      }, {"name": "endDate", "enabled": false}, {
        "name": "projectStatus",
        "enabled": false
      }, {"name": "organizationName", "enabled": false}, {
        "name": "attributes",
        "enabled": false
      }, {"name": "attributes.Work-package", "enabled": false}, {
        "name": "attributes.Phase",
        "enabled": false
      }, {"name": "attributes.External-project-url", "enabled": false}, {
        "name": "attributes.External-project-id",
        "enabled": false
      }, {"name": "attributes.Privacy-policy-url", "enabled": false}],
      "extraFields": [{
        "name": "midDate",
        "type": "date",
        "validators": {},
        "minDate": "01-01-2023",
        "maxDate": "01-01-2026"
      }, {
        "name": "projectState",
        "type": "simpleSelect",
        "validators": {},
        "options": [{"value": "active", "label": "Active"}, {
          "value": "inactive",
          "label": "Inactive"
        }, {"value": "archived", "label": "Archived"}]
      }]
    },
    "sourceType": {
      "fields": {
        "description": true,
        "appProvider": true,
        "assessmentType": true,
        "name": true,
        "sourceTypeScope": true,
        "canRegisterDynamically": true,
        "sourceData": true
      }
    },
    "sourceData": {
      "fields": {
        "topic": true,
        "processingState": true,
        "keySchema": true,
        "valueSchema": true,
        "frequency": true,
        "unit": true
      }
    },
    "source": {"fields": {"expectedSourceName": true, "attributes": true, "attributes.External-identifier": true}}
  }
}
