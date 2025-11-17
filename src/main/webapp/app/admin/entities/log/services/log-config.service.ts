import {computed, inject, Injectable} from '@angular/core';
import {ENTITY_NAME} from '../../../enums/entities';
import {FilterItem, TableElement} from '../../../models/table.model';
import {AppCustomizationService} from "../../../../core/app-customization/services/app-customization.service";

export const TableElements: TableElement[] = [
  {name: "name", width: "w-full md:w-1/2", tableClass: "block", extensionClass: "hidden", sortable: true},
];

export const filters: FilterItem[] = []


@Injectable({providedIn: 'root'})
export class LogConfigService {
  private readonly appCustomizationService = inject(AppCustomizationService);

  config = computed(() => {
    return this.appCustomizationService.entitiesCustomization()[ENTITY_NAME.log];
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
