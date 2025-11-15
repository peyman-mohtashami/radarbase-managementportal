import {Component, input} from '@angular/core';
import {
  ControlValueAccessor,
  FormArray,
  FormControl,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule
} from '@angular/forms';
import {CdkDrag, CdkDragDrop, CdkDropList} from '@angular/cdk/drag-drop';
import {MatFormField} from "@angular/material/form-field";
import {MatInput, MatSuffix} from "@angular/material/input";
import {
  moveItemInFormArray
} from "../../../../../../questionnaire/containers/questionnaire-dialog/questionnaire-dialog.component";
import {TimePipe} from "../../../../../../../../shared/pipes/time.pipe";

@Component({
  selector: 'app-time-from-zero-form-array',
  templateUrl: './time-from-zero-form-array.component.html',
  imports: [
    CdkDropList,
    CdkDrag,
    ReactiveFormsModule,
    MatFormField,
    MatInput,
    MatSuffix,
    TimePipe,
  ],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    multi: true,
    useExisting: TimeFromZeroFormArrayComponent
  }]
})
export class TimeFromZeroFormArrayComponent implements ControlValueAccessor {
  unit = input<string | null>('min');

  form = new FormArray<FormControl<number | null>>([]);

  onChange = (value: any) => {};
  onTouch = () => {};

  writeValue(times: number[]) {
    if (times) {
      this.form.clear();
      times.forEach(time => this.addItem(time));
    }
  }

  registerOnChange(fn: any) {
    this.onChange = fn;
    this.form.valueChanges.subscribe(fn);
  }

  registerOnTouched(fn: any) {
    this.onTouch = fn;
  }

  addItem(time?: number) {
    this.form.push(new FormControl(time ?? null));
  }

  removeItem(index: number) {
    this.form.removeAt(index);
  }

  onDrop(event: CdkDragDrop<string[]>) {
    moveItemInFormArray(this.form, event.previousIndex, event.currentIndex);
  }
}
