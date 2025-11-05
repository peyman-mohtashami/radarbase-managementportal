import {Component, input} from '@angular/core';
import {DialogMode} from "../../../../enums/dialog";
import {TableElement} from "../../../../models/table.model";
import {DetailType} from "../../../../enums/detail-type";
import {ENTITY_NAME} from "../../../../enums/entities";
import {AppQuestionnaire} from "../../models/questionnaire";

@Component({
    selector: 'rb-questionnaire-details',
    templateUrl: './questionnaire-details.component.html',
})
export class QuestionnaireDetailsComponent {
  protected readonly DetailType = DetailType;
  protected readonly ENTITY_NAME = ENTITY_NAME;

  entity$ = input.required<AppQuestionnaire>();
  mode$ = input<DialogMode>();
  type$ = input<DetailType>();
  tableFields$ = input.required<TableElement[]>();
}
