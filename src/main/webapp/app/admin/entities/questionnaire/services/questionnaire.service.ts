import {inject, Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  AppQuestion,
  AppQuestionnaire, ISO_LANGUAGES_MAP, RadarQuestion,
  RadarQuestionnaire,
} from "../models/questionnaire";
import {Observable, of} from "rxjs";
import {map} from "rxjs/operators";
import {mockQuestionnaires} from "../mock/questionnaire-2";
import {RadarOption} from "../../../../shared/components/mat-dynamic-input/mat-dynamic-input.component";
import {DEFAULT_LANGUAGE} from "../../protocol/services/protocol.service";

@Injectable({providedIn: 'root'})
export class QuestionnaireService {
  private http = inject(HttpClient);

  private readonly resourceUrl = 'api/organizations';

  toAppModel(entity: RadarQuestionnaire): AppQuestionnaire {
    return {
      _name: entity.name,
      _search: entity.name,
      _languages: this.extractLanguages(entity),
      questions: this.toQuestionAppModel(entity.questions),
    };
  }

  toRadarModel(entity: AppQuestionnaire): RadarQuestionnaire {
    // const radarOrganization: RadarQuestionnaire = {...entity, _name: undefined};
    // return { ...radarOrganization };
    return {name: "", questions: {}}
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
      `${this.resourceUrl}/${entity._name}`
    );
  }

  // private extractLanguages(entity: RadarQuestionnaire) {
  //   return Object.keys(entity.questions);
  //   // return [];
  // }

  private extractLanguages(entity: RadarQuestionnaire): RadarOption[] {
    return Object.keys(entity.questions).reduce((acc: RadarOption[], key) => {
      if (key !== DEFAULT_LANGUAGE.id) {
        acc.push(ISO_LANGUAGES_MAP[key]);
      }
      return acc;
    }, [DEFAULT_LANGUAGE]);
  }

  // private transformQuestions<T extends { name: string; id: number }>(
  //   source: Record<string, T[]>
  // ): Array<{ name: Record<string, string>; id: number }> {
  //   const languages = Object.keys(source);
  //   const firstLang = languages[0];
  //
  //   return source[firstLang].map((item) => {
  //     const name = languages.reduce((acc, lang) => {
  //       const matchingItem = source[lang].find(x => x.id === item.id);
  //       acc[lang] = matchingItem?.name || '';
  //       return acc;
  //     }, {} as Record<string, string>);
  //
  //     return {
  //       name,
  //       id: item.id
  //     };
  //   });
  // }

  private toQuestionAppModel(source:  Record<string, RadarQuestion[]>): AppQuestion[] {
    const languages = Object.keys(source);
    const firstLang = languages[0];

    return source[firstLang].map((item) => {
      return {
        field_name: item.field_name,
        field_type: item.field_type,
        section_header: this.customReducer('section_header', source, item),
        field_label: this.customReducer('field_label', source, item),
        select_choices_or_calculations: item.select_choices_or_calculations.map(c => {
          return {code: c.code, label: this.customReducer2(source, item, c)}
        }),
        // field_note: item.field_note || undefined,
        text_validation_type_or_show_slider_number: item.text_validation_type_or_show_slider_number || undefined,
        text_validation_min: item.text_validation_min || undefined,
        text_validation_max: item.text_validation_max || undefined,
        branching_logic: item.branching_logic || undefined,
        required_field: item.required_field || undefined,
        matrix_group_name: item.field_type === 'matrix_radio' ? item.matrix_group_name || undefined : undefined,
        // matrix_ranking: item.matrix_ranking || undefined,
        field_annotation: item.field_type === 'timed' ? item.field_annotation ? {
          image: item.field_annotation.image,
          timer: {
            start: item.field_annotation.timer?.start,
            end: item.field_annotation.timer?.end,
          },
          unit: item.field_annotation.unit
        } : undefined : undefined,
        range: item.field_type === 'slider' ? item.range || undefined : undefined,
      }
    });
  }

  // customReducer2(source: Record<string, RadarQuestion[]>, item: RadarQuestion) {
  //   const languages = Object.keys(source);
  //   return languages.reduce((acc, lang) => {
  //     const matchingItem = source[lang].find(x => x.field_name === item.field_name);
  //     const choices = matchingItem?.select_choices_or_calculations;
  //     acc[lang] = {choices.codematchingItem?.select_choices_or_calculations || '';
  //     return acc;
  //   }, {} as Record<string, string>);
  // }
  //
  //
  // transformChoices(source: Record<string, RadarQuestion[]>, choices: {code: string; label: string;}[]): {code: string; label: Record<string, string>;}[] {
  //   const languages = Object.keys(source);
  //   const firstLang = languages[0];
  // }

  customReducer2(source: Record<string, RadarQuestion[]>, item: RadarQuestion, choice: {code: string; label: string;}): Record<string, string> {
    const languages = Object.keys(source);
    return languages.reduce((acc, lang) => {
      const matchingItem = source[lang].find(x => x.field_name === item.field_name);
      const matchingChoice: {code: string; label: string;} | undefined = matchingItem?.select_choices_or_calculations.find(c => c.code === choice.code);
      acc[lang] = matchingChoice?.label || "";//matchingItem?.select_choices_or_calculations?.[key] || '';
      return acc;
    }, {} as Record<string, string>);
  }

  customReducer(key: string, source: Record<string, RadarQuestion[]>, item: RadarQuestion) {
    const languages = Object.keys(source);
    return languages.reduce((acc, lang) => {
      const matchingItem = source[lang].find(x => x.field_name === item.field_name);
      acc[lang] = matchingItem?.[key] || '';
      return acc;
    }, {} as Record<string, string>);
  }


  // private toQuestionAppModel(questions: Record<string, RadarQuestion[]>): AppQuestion[] {
  //   const defaultQuestions = questions['en'];
  //   const languages = Object.keys(entity.questions);
  //
  //   let result = [];
  //   languages.forEach(lang => {
  //     const w = questions[lang].map(q => {
  //       const qu: AppQuestion = {
  //         ...q,
  //         section_header: {en: q.section_header},
  //         field_label: {en: q.field_label},
  //         select_choices_or_calculations: q.select_choices_or_calculations.map((c) => {
  //           return {
  //             code: c.code,
  //             label: {en: c.label},
  //           }
  //         }),
  //       };
  //       return qu;
  //     });
  //     result = w;
  //   //   questions[lang].forEach(q => {
  //   //     result
  //   //   });
  //   })
  //
  //   const source = {
  //     en: [{name: 'Question 1', id: 1}, {name: 'Question 2', id: 2}, {name: 'Question 3', id: 3}],
  //     nl: [{name: 'Vraag 1', id: 1}, {name: 'Vraag 2', id: 2}, {name: 'Vraag 3', id: 3}]
  //   }
  //
  //   const res = [
  //     {name: {en: 'Question 1', nl: 'Vraag 1'}, id: 1},
  //     {name: {en: 'Question 2', nl: 'Vraag 2'}, id: 2},
  //     {name: {en: 'Question 3', nl: 'Vraag 3'}, id: 3},
  //   ]


  //   const defaultAppQuestions: AppQuestion[] = defaultQuestions.map((q, i) => {
  //     return {
  //       ...q,
  //       section_header: {en: q.section_header},
  //       field_label: {en: q.field_label},
  //       select_choices_or_calculations: q.select_choices_or_calculations.map((c) => {
  //         return {
  //           code: c.code,
  //           label: {en: c.label},
  //         }
  //       }),
  //     }
  //   });
  //
  //   languages.reduce((acc, curr) => {
  //     const q =
  //   }, defaultAppQuestions);
  //
  //
  //   Object.keys(questions).forEach(key => {
  //
  //
  //   })
  //   return
  // }
}
