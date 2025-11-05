import {inject, Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  AppQuestionnaire,
  RadarQuestionnaire,
} from "../models/questionnaire";
import {Observable, of} from "rxjs";
import {map} from "rxjs/operators";
import {mockQuestionnaires} from "../mock/questionnaire-2";
import {RadarProtocol} from "../../protocol/models/protocol";

@Injectable({providedIn: 'root'})
export class QuestionnaireService {
  private http = inject(HttpClient);

  private readonly resourceUrl = 'api/organizations';

  toAppModel(entity: RadarQuestionnaire): AppQuestionnaire {
    return {
      ...entity,
      id: entity.name,
      _name: entity.name,
      _search: `${entity.name}`,
      _languages: this.extractLanguages(entity)
    };
  }

  toRadarModel(entity: AppQuestionnaire): RadarQuestionnaire {
    const radarOrganization: RadarQuestionnaire = {...entity, _name: undefined};
    return { ...radarOrganization };
  }

  getAll(): Observable<AppQuestionnaire[]> {
    return of(mockQuestionnaires.map(q => this.toAppModel(q)))

    // return this.http.get<RadarProtocol[]>(this.resourceUrl)
    //   .pipe(
    //     map((entities) =>
    //       entities.map((entity) => this.toAppModel(entity))
    //     )
    //   );
  }

  getByKey(key: number | string): Observable<AppQuestionnaire> {
    return this.http.get<RadarQuestionnaire>(`${this.resourceUrl}/${encodeURIComponent(key)}`)
      .pipe(map((entity) => this.toAppModel(entity)));
  }

  add(entity: AppQuestionnaire): Observable<AppQuestionnaire> {
    return this.http.post<RadarQuestionnaire>(this.resourceUrl, this.toRadarModel(entity))
      .pipe(map((entity) => this.toAppModel(entity)));
  }

  update(update: AppQuestionnaire): Observable<AppQuestionnaire> {
    return this.http.put<RadarQuestionnaire>(this.resourceUrl, this.toRadarModel(update))
      .pipe(map((entity) => this.toAppModel(entity)));
  }

  delete(entity: AppQuestionnaire): Observable<void> {
    return this.http.delete<void>(
      `${this.resourceUrl}/${entity.id}`
    );
  }

  private extractLanguages(entity: RadarQuestionnaire) {
    return Object.keys(entity.translations);
    // return [];
  }
}
