import {inject, Injectable} from '@angular/core';
import {Resolve} from '@angular/router';
import {Observable} from "rxjs";
import {QuestionnaireService} from "./questionnaire.service";
import {AppQuestionnaire} from "../models/questionnaire";

@Injectable({providedIn: 'root'})
export class QuestionnairesResolver implements Resolve<AppQuestionnaire[]> {
  private entityService = inject(QuestionnaireService);

  resolve(): Observable<AppQuestionnaire[]> {
    return this.entityService.getAll();
  }
}
