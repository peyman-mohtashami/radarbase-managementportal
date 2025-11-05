import {Component, input, OnDestroy, OnInit} from '@angular/core';
import {
  AbstractControl,
  ControlValueAccessor,
  FormArray,
  FormControl,
  FormGroup,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR, ReactiveFormsModule, Validator,
} from "@angular/forms";
import { Subscription } from 'rxjs';
import {CdkDrag, CdkDragDrop, CdkDropList} from '@angular/cdk/drag-drop';
import { ValidatorError, Validator as CustomValidator } from "../../../../../shared/utils/validators";
import {MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle} from "@angular/material/expansion";
import {TranslatePipe} from "@ngx-translate/core";
import {MatFormField, MatInput} from "@angular/material/input";
import {MatButton} from "@angular/material/button";
import {MatIcon} from "@angular/material/icon";
import {MatLabel, MatOption, MatSelect} from "@angular/material/select";
import {MatError} from "@angular/material/form-field";
import {AppQuestionnaire, RadarQuestion} from "../../models/questionnaire";
import {BranchingLogicComponent} from "../branching-logic/branching-logic.component";

@Component({
  selector: 'rb-question',
  templateUrl: './question.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: QuestionComponent,
    },
    {
      provide: NG_VALIDATORS,
      multi: true,
      useExisting: QuestionComponent,
    },
  ],
  imports: [
    ReactiveFormsModule,
    MatButton,
    MatIcon,
    CdkDropList,
    MatExpansionPanel,
    MatExpansionPanelTitle,
    MatFormField,
    MatLabel,
    MatError,
    TranslatePipe,
    MatInput,
    MatSelect,
    MatOption,
    MatExpansionPanelHeader,
    CdkDrag,
    BranchingLogicComponent,
  ]
})
export class QuestionComponent
  implements OnInit, OnDestroy, ControlValueAccessor, Validator {

  protected readonly ValidatorError = ValidatorError;

  questionTypes = [
    { name: 'radio', label: 'Radio' },
    { name: 'checkbox', label: 'Checkbox' },
    { name: 'text', label: 'Text Input' },
    { name: 'range', label: 'Range' },
    { name: 'slider', label: 'Slider' },
    { name: 'info', label: 'Info' },
    { name: 'audio', label: 'Audio' },
    { name: 'timed', label: 'Timed' },
    { name: 'range-info', label: 'Range Info' },
    { name: 'radio-matrix', label: 'Radio-Matrix' },
    { name: 'datepicker', label: 'Date Input' },
  ];

  questionsOptions?: any;

  entity = input.required<AppQuestionnaire>();
  language = input.required<string>();
  disabled = input<boolean>(false);

  form: FormGroup = new FormGroup({
    questions: new FormArray<any>([])
  });

  private readonly _questions: FormArray<FormGroup<{
    field_name: FormControl<string | null>
    section_header: FormControl<string | null | undefined>
    field_type: FormControl<string | null | undefined>
    field_label:  FormControl<string | null | undefined>
    select_choices_or_calculations: FormControl<any>
    field_annotation:  FormGroup<{
      image: FormControl<any>
      timer: FormGroup<{
        start: FormControl<any>
        end: FormControl<any>
      }>
      unit: FormControl<any>
    }>
    range: FormGroup<{
      min: FormControl<any>
      max: FormControl<any>
      step: FormControl<any>
    }>
    branching_logic: FormControl<string | null | undefined>
  }>>;

  constructor() {
    this._questions = this.form.get('questions') as FormArray<FormGroup<{
      field_name: FormControl<string | null>
      section_header: FormControl<string | null | undefined>
      field_type: FormControl<string | null | undefined>
      field_label:  FormControl<string | null | undefined>
      select_choices_or_calculations: FormControl<any>
      field_annotation:  FormGroup<{
        image: FormControl<any>
        timer: FormGroup<{
          start: FormControl<any>
          end: FormControl<any>
        }>
        unit: FormControl<any>
      }>
      range: FormGroup<{
        min: FormControl<any>
        max: FormControl<any>
        step: FormControl<any>
      }>
      branching_logic: FormControl<string | null | undefined>
    }>>;
  }

  onChangeSubs: Subscription[] = [];

  onTouched = () => {};

  ngOnInit() {
    console.log('Class: QuestionComponent, Function: ngOnInit, Line 92 ' , );
    this.questionsOptions = this.entity()?.translations?.[this.language()]?.reduce(
      (obj: any, item: RadarQuestion) => {
        obj[item.field_name] = item.select_choices_or_calculations;
        return obj;
      },
      {}
    );
  }

  ngOnDestroy() {
    console.log('Class: QuestionComponent, Function: ngOnDestroy, Line 103 ' , );
    for (const sub of this.onChangeSubs) {
      sub.unsubscribe();
    }
  }

  registerOnChange(onChange: any) {
    console.log('Class: QuestionComponent, Function: registerOnChange, Line 110 onChange' , onChange);
    const sub = this.form.valueChanges.subscribe(onChange);
    this.onChangeSubs.push(sub);
  }

  registerOnTouched(onTouched: any) {
    console.log('Class: QuestionComponent, Function: registerOnTouched, Line 116 onTouched' , onTouched);
    this.onTouched = onTouched;
  }

  setDisabledState(disabled: boolean) {
    console.log('Class: QuestionComponent, Function: setDisabledState, Line 121 disabled' , disabled);
    if (disabled) {
      this.form.disable();
    } else {
      this.form.enable();
    }
  }

  writeValue(value: RadarQuestion[]) {
    console.log('Class: QuestionComponent, Function: writeValue, Line 130 value' , value);
    console.log(value)
    if (value) {
      value?.forEach((q) => this.addQuestion(q));
    }
    this.form.get('questions')?.patchValue(value, { emitEvent: false });
  }

  validate(control: AbstractControl) {
    console.log('Class: QuestionComponent, Function: validate, Line 139 control' , control);
    if (this.form.valid) {
      return null;
    }
    const errors: any = {};
    return errors;
  }

  addControlErrors(allErrors: any, controlName: string) {
    console.log('Class: QuestionComponent, Function: addControlErrors, Line 148 allErrors, controlName' , allErrors, controlName);
    const errors = { ...allErrors };

    const controlErrors = this.form.controls[controlName].errors;

    if (controlErrors) {
      errors[controlName] = controlErrors;
    }
    return errors;
  }

  get questions() {
    return this._questions;
  }

  newQuestion(q?: RadarQuestion) {
    console.log('Class: QuestionComponent, Function: newQuestion, Line 185 q' , q);
    const choicesString = (q?.select_choices_or_calculations as any)
      ?.map((c: any) => `${c.code}: ${c.label}`)
      .join('\n');
    const fieldType =
      q?.field_type === 'text' &&
      q.text_validation_type_or_show_slider_number === 'date_dmy'
        ? 'datepicker'
        : q?.field_type;
    return new FormGroup<{
      field_name: FormControl<string | null>
      section_header: FormControl<string | null | undefined>
      field_type: FormControl<string | null | undefined>
      field_label:  FormControl<string | null | undefined>
      select_choices_or_calculations: FormControl<any>
      field_annotation:  FormGroup<{
        image: FormControl<any>
        timer: FormGroup<{
          start: FormControl<any>
          end: FormControl<any>
        }>
        unit: FormControl<any>
      }>
      range: FormGroup<{
        min: FormControl<any>
        max: FormControl<any>
        step: FormControl<any>
      }>
      branching_logic: FormControl<string | null | undefined>
    }>({
      field_name: new FormControl({value: q?.field_name || "", disabled: false}, {validators: [CustomValidator.requiredValidator]}),
      section_header: new FormControl(q?.section_header),
      field_type: new FormControl({value: fieldType, disabled: false}, [CustomValidator.requiredValidator]),
      field_label: new FormControl(q?.field_label, [CustomValidator.requiredValidator]),
      select_choices_or_calculations: new FormControl(choicesString),
      // select_choices_or_calculations: new FormControl(q?.select_choices_or_calculations),
      field_annotation: new FormGroup({ //this.fb.group({
        image: new FormControl((q?.field_annotation as any)?.image),
        timer: new FormGroup({ //this.fb.group({
          start: new FormControl((q?.field_annotation as any)?.timer?.start),
          end: new FormControl((q?.field_annotation as any)?.timer?.end),
        }),
        unit: new FormControl((q?.field_annotation as any)?.unit),
      }),
      range: new FormGroup({
        min: new FormControl((q?.range as any)?.min),
        max: new FormControl((q?.range as any)?.max),
        step: new FormControl((q?.range as any)?.step),
      }),
      // has_branching_logic: [null],
      branching_logic: new FormControl(q?.branching_logic ? q.branching_logic : undefined), //this.fb.array([]),
    });
  }

  addQuestion(q?: RadarQuestion) {
    console.log('Class: QuestionComponent, Function: addQuestion, Line 240 q' , q);
    this.questions.push(this.newQuestion(q));
  }

  removeQuestion(i: number) {
    console.log('Class: QuestionComponent, Function: removeQuestion, Line 245 i' , i);
    this.questions.removeAt(i);
  }
  //
  // getPreviousQuestionsName(index: number) {
  //   console.log('prev questions');
  //   const result = [];
  //   for (let i = 0; i < index; i++) {
  //     result.push({
  //       value: this.questions.at(i).get('field_name')?.value?.toString(),
  //       label: this.questions.at(i).get('field_name')?.value?.toString(),
  //     });
  //   }
  //   return result;
  // }
  //
  // branchingLogics(question: AbstractControl): FormArray {
  //   // console.log('questions');
  //   return question.get('branching_logic') as FormArray;
  // }
  //
  // newBranchingLogic(c?: RadarCondition): FormGroup {
  //   return this.fb.group({
  //     condition_field: [null],
  //     condition_operator: [null],
  //     condition_value: [null],
  //   });
  // }
  //
  // addBranchingLogic(question: AbstractControl, c?: RadarCondition) {
  //   this.branchingLogics(question).push(this.newBranchingLogic(c));
  // }
  //
  // removeBranchingLogic(question: AbstractControl, i: number) {
  //   this.branchingLogics(question).removeAt(i);
  // }

  drop(event: CdkDragDrop<string[]>) {
    console.log('Class: QuestionComponent, Function: drop, Line 283 event' , event);
    // console.log('Class: QuestionComponent, Function: drop, Line 271 event' , event);
    // moveItemInFormArray(
    //   this.questions,
    //   event.previousIndex,
    //   event.currentIndex
    // );
  }
}
