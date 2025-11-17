import {computed, inject, Injectable} from '@angular/core';
import {ENTITY_NAME} from '../../../enums/entities';
import {FilterItem, TableElement} from '../../../models/table.model';
import {FormFieldType} from '../../../models/dialog.model';
import {AppCustomizationService} from "../../../../core/app-customization/services/app-customization.service";

export const TableElements: TableElement[] = [
  {name: "id", width: "w-16", tableClass:"hidden sm:block", extensionClass: "block sm:hidden", sortable: true, editable: false },
  {name: "name", tableClass:"block", extensionClass: "hidden", sortable: true, editable: false },
  {name: "actions", width: "w-14", tableClass: "flex", extensionClass: "hidden"},
];

export const filters: FilterItem[] = [
  {
    name: 'name',
    label: 'ADMIN.group.name.tableLabel',
    type: FormFieldType.INPUT,
  },
]


@Injectable({providedIn: 'root'})
export class GroupConfigService {
  private readonly appCustomizationService = inject(AppCustomizationService);

  config = computed(() => {
    return this.appCustomizationService.entitiesCustomization()[ENTITY_NAME.group];
  })

  getFormFields(): Record<string, boolean> {
    return this.config();
  }

  getTableFields() {
    return TableElements.filter(e => {
      if (e.editable) {
        return this.config()?.[e.name] !== false;
      } else {
        return true;
      }
    });
  }

  getTableFilters() {
    return filters.filter(f => this.config()?.[f.name] !== false);
  }
}
