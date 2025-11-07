import {Component, effect, inject, input, signal} from "@angular/core";
import { KeyValuePipe} from "@angular/common";
import {MatCard} from "@angular/material/card";
import {MatIconButton} from "@angular/material/button";

import {DetailType} from "../../../../enums/detail-type";
import {ROLES} from "../../../../enums/entities";
import {DialogMode} from "../../../../enums/dialog";
// import {TABLE_ANIMATION} from "../../../../animation";
import {MatMenu, MatMenuItem, MatMenuTrigger} from "@angular/material/menu";
import {TranslatePipe} from "@ngx-translate/core";
import {AppProtocol} from "../../models/protocol";
import {TableElement} from "../../../../models/table.model";
// import {
//   OrganizationDetailsComponent
// } from "../../../organization/components/organization-details/organization-details.component";
// import {ActionsComponent} from "../../../user/components/actions/actions.component";
import {UpdateTrigger} from "../../services/protocol-dialog.service";
import {ProtocolDetailsComponent} from "../protocol-details/protocol-details.component";
import {ActionsComponent} from "../actions/actions.component";
import {ActivatedRoute, Router} from "@angular/router";

@Component({
  selector: 'rb-protocol-table-row',
  templateUrl: './protocol-table-row.component.html',
  // animations: TABLE_ANIMATION,
  imports: [
    MatCard,
    MatIconButton,
    // KeyValuePipe,
    MatMenuTrigger,
    MatMenu,
    MatMenuItem,
    TranslatePipe,
    ActionsComponent,
    ProtocolDetailsComponent,
    ActionsComponent,
    // ActionsComponent,
    // OrganizationDetailsComponent,
  ]
})
export class ProtocolTableRowComponent {
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);

  protected readonly DialogMode = DialogMode;
  protected readonly DetailType = DetailType;
  protected readonly ROLES = ROLES;

  entity$ = input.required<AppProtocol>();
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
      if (entity.id !== this.entity$().id) return;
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

  onTranslationAction(mode: DialogMode, entity: AppProtocol, language?: string) {
    this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParamsHandling: 'preserve',
      fragment: `/${mode}/protocol/${this.entity$().id}/${language}`
    }).then()
  }
}
