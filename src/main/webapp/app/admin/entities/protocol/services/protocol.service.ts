import {inject, Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Observable, of} from "rxjs";

import { map } from "rxjs/operators";
import {AppProtocol, RadarProtocol} from "../models/protocol";
import {mockProtocols} from "../mock/protocols-2";
import {ISO_LANGUAGES, ISO_LANGUAGES_MAP} from "../../questionnaire/models/questionnaire";
import {RadarOption} from "../../../../shared/components/mat-dynamic-input/mat-dynamic-input.component";

export const DEFAULT_LANGUAGE = ISO_LANGUAGES_MAP['en'];

@Injectable({providedIn: 'root'})
export class ProtocolService {
  private http = inject(HttpClient);

  private readonly resourceUrl = 'api/organizations';

  toAppModel(entity: RadarProtocol): AppProtocol {
    return {
      ...entity,
      id: entity.name,
      _name: entity.name,
      _search: `${entity.name}`,
      _languages: this.extractLanguages(entity)
    };
  }

  toRadarModel(entity: AppProtocol): RadarProtocol {
    const radarOrganization: RadarProtocol = {...entity, _name: undefined};
    return { ...radarOrganization };
  }

  getAll(): Observable<AppProtocol[]> {
    return of(mockProtocols.map(p => this.toAppModel(p)))

    return this.http.get<RadarProtocol[]>(this.resourceUrl)
      .pipe(
        map((entities) =>
          entities.map((entity) => this.toAppModel(entity))
        )
      );
  }

  getByKey(key: number | string): Observable<AppProtocol> {
    return this.http.get<RadarProtocol>(`${this.resourceUrl}/${encodeURIComponent(key)}`)
      .pipe(map((entity) => this.toAppModel(entity)));
  }

  add(entity: AppProtocol): Observable<AppProtocol> {
    return this.http.post<RadarProtocol>(this.resourceUrl, this.toRadarModel(entity))
      .pipe(map((entity) => this.toAppModel(entity)));
  }

  update(update: AppProtocol): Observable<AppProtocol> {
    return this.http.put<RadarProtocol>(this.resourceUrl, this.toRadarModel(update))
      .pipe(map((entity) => this.toAppModel(entity)));
  }

  delete(entity: AppProtocol): Observable<void> {
    return this.http.delete<void>(
      `${this.resourceUrl}/${entity.id}`
    );
  }

  private extractLanguages(entity: RadarProtocol): RadarOption[] {
    return Object.keys(entity.startText).reduce((acc: RadarOption[], key) => {
      if (key !== DEFAULT_LANGUAGE.id && entity.startText[key]) {
        acc.push(ISO_LANGUAGES_MAP[key]);
      }
      return acc;
    }, [DEFAULT_LANGUAGE]);
  }
}


export function minutes2WDHM(minutes: number): string {
  const w = Math.floor(minutes / (60 * 24 * 7));
  const d = Math.floor((minutes % (60 * 24 * 7)) / (60 * 24));
  const h = Math.floor((minutes % (60 * 24)) / 60);
  const m = Math.floor(minutes % 60);

  const wDisplay = w > 0 ? 'W' + (w + 1) + '/' : ''; //+ (w == 1 ? " week, " : " weeks, ") : "";
  const dDisplay = d > 0 ? 'D' + (d + 1) + '/' : ''; //+ (d == 1 ? " day, " : " days, ") : "";
  const hDisplay = h < 10 ? '0' + h : h; // h > 0 ? h + (h == 1 ? " hour, " : " hours, ") : "";
  const mDisplay = m < 10 ? '0' + m : m; //m > 0 ? m + (m == 1 ? " minute, " : " minutes, ") : "";

  return wDisplay + dDisplay + hDisplay + ':' + mDisplay; //.replace(/,\s*$/, "");
}

export function WDHM2minutes(wdhm: string): number {
  let w = 0,
    d = 0,
    h = 0,
    m = 0;
  const array = wdhm.split('/');
  array.forEach((item) => {
    if (item.trim().startsWith('W')) {
      w = +item.substring(1).trim();
    } else if (item.trim().startsWith('D')) {
      d = +item.substring(1).trim();
    } else {
      h = +item.split(':')[0].trim();
      m = +item.split(':')[1].trim();
    }
  });
  return w * 7 * 24 * 60 + d * 24 * 60 + h * 60 + m;
}
