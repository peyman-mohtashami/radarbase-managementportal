import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Observable, of} from "rxjs";

import { map } from "rxjs/operators";
import {AppProtocol, RadarProtocol} from "../models/protocol";
import {mockProtocols} from "../mock/protocols-2";
import {ISO_LANGUAGES_MAP} from "../../questionnaire/models/questionnaire";
import {RadarOption} from "../../../../shared/components/mat-dynamic-input/mat-dynamic-input.component";
import {AppConfig, RadarConfig, RadarConfigBundle} from "../../config/models/config";
import {environment} from "../../../../../environments/environment";

export const DEFAULT_LANGUAGE = ISO_LANGUAGES_MAP['en'];

@Injectable({providedIn: 'root'})
export class ProtocolService {

  private http = inject(HttpClient);

  private readonly resourceUrl = 'api/organizations';

  toAppModel(entity: RadarProtocol): AppProtocol {
    const languages = this.extractLanguages(entity);
    return {
      _name: entity.name,
      _search: `${entity.name}`,
      languages: languages,
      onDemand: entity.type === 'on-demand',
      name: entity.name,
      showIntroduction: entity.showIntroduction || false,
      showInCalendar: entity.showInCalendar || false,
      isDemo: entity.isDemo || false,
      order: entity.order || undefined,
      questionnaire: {
        name: entity.questionnaire.name,
        avsc: entity.questionnaire.avsc,
      },
      startText: this.extractStartText(entity.startText, languages),
      endText: this.extractStartText(entity.endText, languages),
      warn: this.extractStartText(entity.warn, languages),
      estimatedCompletionTime: entity.estimatedCompletionTime || undefined,
      protocol: entity.protocol,
    };
  }

  extractStartText(textObject: Record<string, string> | undefined, languages: RadarOption[]): Record<string, string> | undefined {
    if (!textObject) return undefined;

    const result: Record<string, string> = {};
    languages.forEach(lang => {
      if (textObject[lang.id]) {
        result[lang.id] = textObject[lang.id];
      }
    });
    if (Object.keys(result).length === 0) return undefined;
    return result;
  }

  toRadarModel(entity: AppProtocol): RadarProtocol {
    const radarOrganization: RadarProtocol = {...entity, _name: undefined};
    return { ...radarOrganization };
  }

  getAll(clientId: string, projectId?: string, subjectId?: string): Observable<AppProtocol[]> {
    clientId = 'armt-protocol';
    if (environment.production) { // server side config
      const headers = new HttpHeaders().set('Authorization', 'Bearer ' + localStorage.getItem('access_token'));
      const baseUrl = 'http://localhost/appconfig/api';

      let urlSegment = `global`;
      if (projectId) {
        urlSegment = `projects/${projectId}`;
        if (subjectId) {
          urlSegment = `${urlSegment}/users/${subjectId}`;
        }
      }

      return this.http.get<RadarConfigBundle>(`${baseUrl}/${urlSegment}/config/${clientId}`, {headers}).pipe(
        map(configBundle => {
          const superProtocol = this.getConfigsFromConfigBundle(configBundle).find(config => config.name === 'main');
          return superProtocol?.['protocols'] as AppProtocol[] || [];
            // this.getConfigsFromConfigBundle(configBundle).find(config => config.name === 'superProtocol')?.map((config) => {
            //   const superProtocol = config['superProtocol'];
            //   return superProtocol['protocols'] as AppProtocol[]
            // }),
          }
        ));

      // return this.http.get<RadarProtocol[]>(this.resourceUrl)
      //   .pipe(
      //     map((entities) =>
      //       entities.map((entity) => this.toAppModel(entity))
      //     )
      //   );
    } else {
      return of(mockProtocols.map(p => this.toAppModel(p)))
    }
  }

  getConfigsFromConfigBundle(configBundle: RadarConfigBundle): RadarConfig[] {
    const mergedDefaultsWithConfigs = configBundle.defaults?.map((defaultConfig) => {
      let _config: RadarConfig = {
        name: defaultConfig.name,
        default: defaultConfig.value,
        value: defaultConfig.value,
        scope: defaultConfig.scope,
      };
      configBundle.config.forEach((config, index, arr) => {
        if (defaultConfig.name === config.name) {
          _config = {
            name: defaultConfig.name,
            default: defaultConfig.value,
            value: config.value,
            scope: defaultConfig.scope,
          };
          arr.splice(index, 1);
        }
      });
      return _config;
    });

    let _configs = [...configBundle.config];
    if (mergedDefaultsWithConfigs) {
      _configs = [..._configs, ...mergedDefaultsWithConfigs];
    }
    return _configs;
  }

  // getByKey(key: number | string): Observable<AppProtocol> {
  //   return this.http.get<RadarProtocol>(`${this.resourceUrl}/${encodeURIComponent(key)}`)
  //     .pipe(map((entity) => this.toAppModel(entity)));
  // }

  // add(entity: AppProtocol): Observable<AppProtocol> {
  //   return this.http.post<RadarProtocol>(this.resourceUrl, this.toRadarModel(entity))
  //     .pipe(map((entity) => this.toAppModel(entity)));
  // }

  // update(update: AppProtocol): Observable<AppProtocol> {
  //   return this.http.put<RadarProtocol>(this.resourceUrl, this.toRadarModel(update))
  //     .pipe(map((entity) => this.toAppModel(entity)));
  // }
  //
  // delete(entity: AppProtocol): Observable<void> {
  //   return this.http.delete<void>(
  //     `${this.resourceUrl}/${entity._name}`
  //   );
  // }

  publish1(protocols: AppProtocol[], clientId: string, projectId?: string, subjectId?: string): Observable<AppProtocol[]>{
    clientId = 'armt-protocol';
    const headers = new HttpHeaders().set('Authorization', 'Bearer ' + localStorage.getItem('access_token'));
    const baseUrl = 'http://localhost/appconfig/api';

    let urlSegment = `global`;
    if (projectId) {
      urlSegment = `projects/${projectId}`;
      if (subjectId) {
        urlSegment = `${urlSegment}/users/${subjectId}`;
      }
    }

    // const updatedProtocols = [...protocols, protocol];

    const configs = {name: 'main', value: protocols.map(p => this.toRadarModel(p))};

    return this.http.post<RadarConfigBundle>(`${baseUrl}/${urlSegment}/config/${clientId}`,{config: configs}, {headers}).pipe(
      map(configBundle => {
          const superProtocol = this.getConfigsFromConfigBundle(configBundle).find(config => config.name === 'main');
          return superProtocol?.['protocols'] as AppProtocol[] || [];
          // this.getConfigsFromConfigBundle(configBundle).find(config => config.name === 'superProtocol')?.map((config) => {
          //   const superProtocol = config['superProtocol'];
          //   return superProtocol['protocols'] as AppProtocol[]
          // }),
        }
      )
      // map((configBundle) => this.getConfigsFromConfigBundle(configBundle)),
      // map((configs) => configs.map((config) => this.toAppModel(config))),
      // map((configs) => this.filterConfigsByCategory(configs))
    )

    // let configBundle: RadarConfigBundle;
    // if (this.client) {
    //   if (this.project) {
    //     configBundle = postProjectConfiguration(this.client.clientId, this.project.projectName, configs)
    //   } else {
    //     configBundle = postGlobalConfiguration(this.client.clientId, configs)
    //   }
    //   return (
    //     of(configBundle).pipe(
    //       map((configBundle) => this.getConfigsFromConfigBundle(configBundle)),
    //       map((configs) => configs.map((config) => this.toAppModel(config))),
    //       map((configs) => this.filterConfigsByCategory(configs))
    //     )
    //   );
    // }
    // return of([]);
  }

  private extractLanguages(entity: RadarProtocol): RadarOption[] {
    return Object.keys(entity.startText ?? {}).reduce((acc: RadarOption[], key) => {
      if (key !== DEFAULT_LANGUAGE.id && entity.startText?.[key]) {
        acc.push(ISO_LANGUAGES_MAP[key]);
      }
      return acc;
    }, [DEFAULT_LANGUAGE]);
  }
}
