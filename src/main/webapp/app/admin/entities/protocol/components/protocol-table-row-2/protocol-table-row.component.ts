import {Component, effect, input, signal, untracked} from "@angular/core";
import {MatCard} from "@angular/material/card";
import {MatIconButton} from "@angular/material/button";

import {DetailType} from "../../../../enums/detail-type";
import {ROLES} from "../../../../enums/entities";
import {DialogMode} from "../../../../enums/dialog";
import {AppProtocol} from "../../models/protocol";
import {TableElement} from "../../../../models/table.model";
import {UpdateTrigger} from "../../services/protocol-dialog.service";
import {ProtocolDetailsComponent} from "../protocol-details/protocol-details.component";
import {ActionsComponent} from "../actions/actions.component";

@Component({
  selector: 'rb-protocol-table-row',
  templateUrl: './protocol-table-row.component.html',
  imports: [
    MatCard,
    MatIconButton,
    ActionsComponent,
    ProtocolDetailsComponent,
    ActionsComponent,
  ]
})
export class ProtocolTableRowComponent {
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

      untracked(() => {
        const {mode, entity} = updateTrigger;
        if (!entity) this.updated$.set(false);
        if (entity?.name !== this.entity$()._name) return;
        if (mode === DialogMode.ADD || mode === DialogMode.EDIT) {
          this.updated$.set(true);
        } else if (mode === "publish" || mode === "discard") {
          this.updated$.set(false);
        }
      });
      // const {mode, entity} = updateTrigger;
      // if (entity?._name !== this.entity$()._name) return;
      // if (mode === DialogMode.ADD || mode === DialogMode.EDIT) {
      //   this.updated$.set(true);
      //   setTimeout(() => {
      //     this.updated$.set(false);
      //   }, 1000);
      // }
    });
  }

  onExpansionClick(event: MouseEvent) {
    event.stopPropagation();
    this.expanded$.update((currentValue) => !currentValue);
  }

  // onAction(mode: DialogMode) {
  //   this.router.navigate([], {
  //     relativeTo: this.activatedRoute,
  //     queryParamsHandling: 'preserve',
  //     fragment: `/${mode}/config/${this.entity$().id}`
  //   }).then()
  // }
}
