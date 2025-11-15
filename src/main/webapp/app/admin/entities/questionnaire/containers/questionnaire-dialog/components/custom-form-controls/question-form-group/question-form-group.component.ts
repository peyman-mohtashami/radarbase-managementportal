import {Component, inject, Input, input, OnDestroy, output} from '@angular/core';
import {
  ControlValueAccessor,
  FormGroup,
  FormControl,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule, Validator, NG_VALIDATORS, AbstractControl, ValidationErrors
} from '@angular/forms';
import {MatIconButton} from "@angular/material/button";
import {MatError, MatFormField} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {MatSelect, MatOption} from "@angular/material/select";
import {TranslatePipe} from "@ngx-translate/core";
import {Subscription} from "rxjs";
import {ChoicesFormArrayComponent} from "../choices-form-array/choices-form-array.component";
import {ValidatorError, Validator as CustomValidator} from "../../../../../../../../shared/utils/validators";
import {RadarOption} from "../../../../../../../../shared/components/mat-dynamic-input/mat-dynamic-input.component";
import {QuestionForm} from "../../../models/question-form";
import {AppQuestion} from "../../../../../models/questionnaire";
import {QUESTION_TYPES} from "../../../models/question-types";
import {QuestionnaireStateService} from "../../../services/questionnaire-state.service";
import {TextFormGroupComponent} from "../text-form-group/text-form-group.component";
import {AnnotationFormGroupComponent} from "../annotation-form-group/annotation-form-group.component";
import {RangeFormGroupComponent} from "../range-form-group/range-form-group.component";
// import {MatSlideToggle} from "@angular/material/slide-toggle";
// import {
//   BranchingLogicFormGroupComponent
// } from "../branching-logic-OR-form-array/branching-logic-form-group.component";

@Component({
  selector: 'app-question-form-group',
  templateUrl: './question-form-group.component.html',
  imports: [
    MatIconButton,
    ReactiveFormsModule,
    MatError,
    MatFormField,
    MatInput,
    MatOption,
    MatSelect,
    TranslatePipe,
    ChoicesFormArrayComponent,
    TextFormGroupComponent,
    AnnotationFormGroupComponent,
    RangeFormGroupComponent,
    // MatSlideToggle,
    // BranchingLogicFormGroupComponent
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: QuestionFormGroupComponent
    }, {
      provide: NG_VALIDATORS,
      multi: true,
      useExisting: QuestionFormGroupComponent
    }
  ]
})
export class QuestionFormGroupComponent implements ControlValueAccessor, Validator, OnDestroy {

  questionnaireStateService = inject(QuestionnaireStateService);

  protected readonly QUESTION_TYPES = QUESTION_TYPES;
  protected readonly ValidatorError = ValidatorError;

  languages = input.required<RadarOption[]>();
  questionIndex = input.required<number>();
  remove = output<void>();

  form = new FormGroup<Partial<QuestionForm>>({
    field_name: new FormControl('', {validators: [CustomValidator.requiredValidator], nonNullable: true}),
    field_type: new FormControl('', {validators: [CustomValidator.requiredValidator], nonNullable: true}),
    field_label: new FormControl<Record<string, string>>({}, {nonNullable: true}),
    section_header: new FormControl<Record<string, string>>({}, {nonNullable: true}),
    branching_logic: new FormControl<string>('', {nonNullable: true}),
  });

  private valueChangesSub?: Subscription;

  validate(control: AbstractControl): ValidationErrors | null {
    const errors: ValidationErrors = {};

    // Check main form controls
    Object.keys(this.form.controls).forEach(key => {
      const ctrl = this.form.get(key);
      if (ctrl?.errors) {
        errors[key] = ctrl.errors;
      }

      // Check nested form groups
      if (ctrl instanceof FormGroup) {
        Object.keys(ctrl.controls).forEach(nestedKey => {
          const nestedCtrl = ctrl.get(nestedKey);
          if (nestedCtrl?.errors) {
            errors[`${key}.${nestedKey}`] = nestedCtrl.errors;
          }

          // Handle nested form groups (like timer)
          if (nestedCtrl instanceof FormGroup) {
            Object.keys(nestedCtrl.controls).forEach(deepKey => {
              const deepCtrl = nestedCtrl.get(deepKey);
              if (deepCtrl?.errors) {
                errors[`${key}.${nestedKey}.${deepKey}`] = deepCtrl.errors;
              }
            });
          }
        });
      }
    });

    return Object.keys(errors).length > 0 ? errors : null;
  }

  // Optional: Implement registerOnValidatorChange if you need to update validation when external conditions change
  registerOnValidatorChange?(fn: () => void): void {
    this.onValidatorChange = fn;
  }

  private onValidatorChange: (() => void) | undefined;

  constructor() {
    // Notify parent about validation changes, but don't trigger updateValueAndValidity
    if (this.onValidatorChange) {
      this.onValidatorChange();
    }

    this.form.controls.field_type?.valueChanges.subscribe(type => {
      this.updateFormControls(type);
      // Notify parent about validation changes, but don't trigger updateValueAndValidity
      if (this.onValidatorChange) {
        this.onValidatorChange();
      }
    });
  }

  ngOnDestroy() {
    this.valueChangesSub?.unsubscribe();
  }

  onChange = (value: any) => {};
  onTouch = () => {};

  updateFormControls(type?: string) {
    if (!type) return;

    ['field_annotation', 'select_choices_or_calculations', 'range'].forEach(controlName => {
      if (this.form.contains(controlName)) {
        this.form.removeControl(controlName as keyof QuestionForm);
      }
    });

    if (type === 'timed') {
      this.form.addControl(
        'field_annotation' as keyof QuestionForm,
        new FormControl<{
          image: string | null;
          timer: { start: number | null; end: number | null };
          unit: string | null;
        } | null>(null)
      );
    }
    if (type === 'slider') {
      this.form.addControl(
        'range' as keyof QuestionForm,
        new FormControl<{
          min: number | null;
          max: number | null;
          step: number | null;
        } | null>(null)
      );
    }
    if (['radio', 'checkbox', 'info'].includes(type)) {
      this.form.addControl('select_choices_or_calculations' as keyof QuestionForm, new FormControl([], {validators: [CustomValidator.requiredValidator]}));
    }
  }

  writeValue(question?: AppQuestion) {
    this.updateFormControls(question?.field_type);
    if (question) {
      this.form.patchValue(question, {emitEvent: false});
    } else {
      this.form.reset();
    }
  }

  registerOnChange(fn: any) {
    this.valueChangesSub?.unsubscribe();
    this.valueChangesSub = this.form.valueChanges.subscribe(value => {
      fn(value);
    });
  }

  registerOnTouched(fn: any) {
    this.onTouch = fn;
  }

}
