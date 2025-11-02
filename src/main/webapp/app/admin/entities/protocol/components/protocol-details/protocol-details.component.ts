import {Component, input} from '@angular/core';
import {TranslatePipe} from "@ngx-translate/core";
import {LocalDateComponent} from "../../../../../core/locale/components/local-date/local-date.component";
import {DialogMode} from "../../../../enums/dialog";
import {TableElement} from "../../../../models/table.model";
import {DetailType} from "../../../../enums/detail-type";
import {ENTITY_NAME} from "../../../../enums/entities";
import {AppProtocol} from "../../models/protocol";
import {DetailsComponent} from "../../../../components/details/details.component";

@Component({
  selector: 'rb-protocol-details',
  templateUrl: './protocol-details.component.html',
  imports: [
    TranslatePipe,
    LocalDateComponent,
    DetailsComponent,
  ]
})
export class ProtocolDetailsComponent {
  protected readonly DetailType = DetailType;
  protected readonly ENTITY_NAME = ENTITY_NAME;

  entity$ = input.required<AppProtocol>();
  mode$ = input<DialogMode>();
  type$ = input<DetailType>();
  tableFields$ = input.required<TableElement[]>();
}
