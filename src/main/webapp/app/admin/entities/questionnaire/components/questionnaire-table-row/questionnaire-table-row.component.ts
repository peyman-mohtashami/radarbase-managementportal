import {Component, effect, inject, input, signal} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {AsyncPipe, JsonPipe, KeyValuePipe} from "@angular/common";
import {MatCard} from "@angular/material/card";
import {MatIconButton} from "@angular/material/button";

import {DetailType} from "../../../../enums/detail-type";
import {ROLES} from "../../../../enums/entities";
import {DialogMode} from "../../../../enums/dialog";
// import {TABLE_ANIMATION} from "../../../../animation";
import {RbPermissionDirective} from "../../../../../core/auth/directives/ng-permission.directive";
import {MatMenu, MatMenuItem, MatMenuTrigger} from "@angular/material/menu";
import {TranslatePipe} from "@ngx-translate/core";
import {AppProtocol} from "../../../protocol/models/protocol";
import {UpdateTrigger} from "../../../protocol/services/protocol-dialog.service";
import {TableElement} from "../../../../models/table.model";
import {AppQuestionnaire} from "../../models/questionnaire";
import {ProtocolDetailsComponent} from "../../../protocol/components/protocol-details/protocol-details.component";
import {QuestionnaireDetailsComponent} from "../questionnaire-details/questionnaire-details.component";
import {ActionsComponent} from "../actions/actions.component";

@Component({
  selector: 'rb-questionnaire-table-row',
  templateUrl: './questionnaire-table-row.component.html',
  // animations: TABLE_ANIMATION,
  imports: [
    MatCard,
    MatIconButton,
    RbPermissionDirective,
    AsyncPipe,
    MatMenuTrigger,
    MatMenu,
    MatMenuItem,
    TranslatePipe,
    ActionsComponent,
    ProtocolDetailsComponent,
    QuestionnaireDetailsComponent,
    ActionsComponent,
    JsonPipe,
  ]
})
export class QuestionnaireTableRowComponent {
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);

  protected readonly DialogMode = DialogMode;
  protected readonly DetailType = DetailType;
  protected readonly ROLES = ROLES;

  entity$ = input.required<AppQuestionnaire>();
  entityUpdateTrigger$= input<UpdateTrigger>();
  tableFields$ = input.required<TableElement[]>();
  configFields$ = input.required<Record<string, boolean>>();
  extensionClass$ = input<string>();

  expanded$ = signal(false);
  updated$ = signal(false);
  gridView = input<boolean>(false);

  constructor() {
    effect(() => {
      const updateTrigger = this.entityUpdateTrigger$();
      if (!updateTrigger) return;

      const {mode, entity} = updateTrigger;
      if (entity?._name !== this.entity$()._name) return;
      if (mode === DialogMode.ADD || mode === DialogMode.EDIT) {
        this.updated$.set(true);
        setTimeout(() => {
          this.updated$.set(false);
        }, 1000);
      }
    });
  }

  onExpansionClick(event: MouseEvent) {
    event.stopPropagation();
    this.expanded$.update((currentValue) => !currentValue);
  }

  onTranslationAction(mode: DialogMode, entity: AppQuestionnaire, language?: string) {
    this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParamsHandling: 'preserve',
      fragment: `/${mode}/questionnaire/${this.entity$()._name}/${language}`
    }).then()
  }
}
