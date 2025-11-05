// import {
//   AfterViewInit,
//   Component,
//   effect,
//   EventEmitter,
//   inject,
//   OnInit,
//   Output,
//   signal
// } from '@angular/core';
// import {
//   AbstractControl,
//   FormArray, FormBuilder, FormControl,
//   FormGroup, ReactiveFormsModule, Validators,
// } from "@angular/forms";
// import {MAT_DIALOG_DATA, MatDialogContent, MatDialogRef} from '@angular/material/dialog';
//
// import {Validator, ValidatorError, ValidatorHint} from '../../../../../shared/utils/validators';
// // import {MatOption} from '@angular/material/core';
// import {TranslatePipe} from "@ngx-translate/core";
// import {MatFormField, MatInput, MatLabel} from "@angular/material/input";
// // import {QuestionComponent} from "../../components/question/question.component";
// // import {MatSelect} from "@angular/material/select";
// import {ENTITY_NAME} from "../../../../enums/entities";
// // import {MatSlideToggle} from "@angular/material/slide-toggle";
// // import {AppProtocol} from "../../../protocol/models/protocol";
// import {HttpErrorResponse} from "@angular/common/http";
// import {toSignal} from "@angular/core/rxjs-interop";
// import {debounceTime} from "rxjs/operators";
// import {DialogMode} from "../../../../enums/dialog";
// import {QuestionnaireConfigService} from "../../services/questionnaire-config.service";
// import {AppQuestionnaire, RadarQuestion} from "../../models/questionnaire";
// import {
//   DialogBodyDescriptionComponent
// } from "../../../../components/dialog/dialog-body-description/dialog-body-description.component";
// import {DialogTitleComponent} from "../../../../components/dialog/dialog-title/dialog-title.component";
// import {DialogActionsComponent} from "../../../../components/dialog/dialog-actions/dialog-actions.component";
// import {CdkDrag, CdkDragDrop, CdkDropList} from "@angular/cdk/drag-drop";
// import {MatButton, MatIconButton} from "@angular/material/button";
// import {MatIcon} from "@angular/material/icon";
// import {MatSelect} from "@angular/material/select";
// import {MatOption} from "@angular/material/core";
// // import {QuestionComponent} from "../../components/question/question.component";
//
// export interface RadarCondition {
//   conditionField: string;
//   conditionOperator: string;
//   conditionValue: string;
// }
// @Component({
//   selector: 'rb-questionnaire-dialog',
//   templateUrl: './questionnaire-dialog2.component.html',
//   imports: [
//     TranslatePipe,
//     MatDialogContent,
//     ReactiveFormsModule,
//     MatFormField,
//     MatInput,
//     // MatHint,
//     // MatSelect,
//     // MatOption,
//     // QuestionComponent,
//     // MatSlideToggle,
//     DialogBodyDescriptionComponent,
//     DialogTitleComponent,
//     DialogActionsComponent,
//     MatIcon,
//     MatLabel,
//     MatSelect,
//     MatOption,
//     CdkDropList,
//     MatButton,
//     CdkDrag,
//     MatIconButton,
//   ]
// })
// export class QuestionnaireDialog2Component implements OnInit, AfterViewInit {
//   private configService = inject(QuestionnaireConfigService);
//   private dialogRef = inject(MatDialogRef<QuestionnaireDialog2Component>);
//   public dialogData = inject(MAT_DIALOG_DATA) as {
//     mode: DialogMode;
//     entity: AppQuestionnaire;
//     entities: AppQuestionnaire[];
//     language: string;
//   };
//
//   protected readonly ENTITY_NAME = ENTITY_NAME;
//   protected readonly DialogMode = DialogMode;
//   protected readonly ValidatorHint = ValidatorHint;
//   protected readonly ValidatorError = ValidatorError;
//
//   units = [
//     { name: 'min', label: 'Minute' },
//     { name: 'hour', label: 'Hour' },
//     { name: 'day', label: 'Day' },
//     { name: 'week', label: 'Week' },
//     { name: 'month', label: 'Month' },
//     { name: 'year', label: 'Year' },
//   ];
//
//   formFields = this.configService.getFormFields();
//
//   form: FormGroup;
//
//   questionTypes = ['text', 'number', 'select', 'checkbox'];
//
//   constructor(private fb: FormBuilder) {
//     this.form = this.fb.group({
//       name: ['', Validators.required],
//       questions: this.fb.array([])
//     });
//   }
//
//   get questions(): FormArray {
//     return this.form.get('questions') as FormArray;
//   }
//
//   addQuestion() {
//     const question = this.fb.group({
//       name: ['', Validators.required],
//       questionType: ['', Validators.required],
//       label: ['', Validators.required],
//     }) as FormGroup;  // explicitly cast to FormGroup
//     this.questions.push(question);
//   }
//   // addQuestion() {
//   //   const question = this.fb.group({
//   //     name: ['', Validators.required],
//   //     questionType: ['', Validators.required],
//   //     label: ['', Validators.required],
//   //   });
//   //   this.questions.push(question);
//   // }
//
//   removeQuestion(index: number) {
//     this.questions.removeAt(index);
//   }
//
//   // drop(event: CdkDragDrop<FormGroup[]>) {
//   //   const controls = this.questions.controls;
//   //   const prevIndex = event.previousIndex;
//   //   const newIndex = event.currentIndex;
//   //
//   //   // Create a new array with the reordered controls
//   //   const control = controls[prevIndex];
//   //   controls.splice(prevIndex, 1);
//   //   controls.splice(newIndex, 0, control);
//   //
//   //   // Update the FormArray with the new order
//   //   const formArray = this.form.get('questions') as FormArray;
//   //   while (formArray.length) {
//   //     formArray.removeAt(0);
//   //   }
//   //   controls.forEach(ctrl => formArray.push(ctrl));
//   // }
//
//   drop(event: CdkDragDrop<FormGroup[]>) {
//     const prev = event.previousIndex;
//     let curr = event.currentIndex;
//     if (prev === curr) return;
//
//     // Adjust target index when moving forward because removing shifts indices
//     if (prev < curr) {
//       curr = curr - 1;
//     }
//
//     const ctrl = this.questions.at(prev) as FormGroup;
//     this.questions.removeAt(prev);
//     this.questions.insert(curr, ctrl);
//
//     // Mark for change detection and validations if needed
//     this.questions.updateValueAndValidity({ onlySelf: true, emitEvent: false });
//     this.form.markAsDirty();
//   }
//
//   // drop(event: CdkDragDrop<FormGroup[]>) {
//   //   // moveItemInArray(this.questions.controls, event.previousIndex, event.currentIndex);
//   //   moveItemInFormArray(this.questions, event.previousIndex, event.currentIndex);
//   // }
//
//   onSubmit() {
//     if (this.form.valid) {
//       console.log(this.form.value);
//     } else {
//       this.form.markAllAsTouched();
//     }
//   }
//
//   // form = new FormGroup({
//   //     // id: new FormControl<string | number>({ value: "", disabled: true }),
//   //     // name: new FormControl("", [Validator.requiredValidator, Validator.stringIdValidator]),
//   //   name: new FormControl<string>({value: '', disabled: this.dialogData.language !== 'en'}, {validators: [Validator.requiredValidator, Validator.stringIdValidator], nonNullable: true}),
//   //
//   //   language: new FormControl<string>({value: '', disabled: this.dialogData.language === 'en'}, {nonNullable: true}),
//   //     // isDefault: new FormControl(false),
//   //     //defaultLanguage: new FormControl(""),
//   //     // _language: new FormControl(""),
//   //     // language: new FormControl("en"),
//   //     // questions: this.fb.array([]),
//   //     questions: new FormControl<RadarQuestion[]>([])
//   // })
//   //
//   //
//   loading$ = signal(false);
//   error$ = signal<HttpErrorResponse | null>(null);
//   //
//   @Output()
//   dialogActionEvent = new EventEmitter<{ action: DialogMode, entity?: AppQuestionnaire }>();
//   //
//   // private readonly formValueChanges = toSignal(
//   //   this.form.valueChanges.pipe(debounceTime(300)),
//   //   {initialValue: this.form.getRawValue()}
//   // );
//   //
//   // constructor() {
//   //   effect(() => {
//   //     if (this.formValueChanges?.()) {
//   //       this.error$.set(null);
//   //     }
//   //   });
//   // }
//   //
//   ngOnInit() {
//     // this.form.controls.name.addValidators(this.duplicateValidator);
//     // // const updatedEntity = {
//     // //   ...this.dialogData.entity,
//     // // };
//     // this.form.patchValue({
//     //   name: this.dialogData.entity?.name || '',
//     //   language: this.dialogData.language === 'new' ? '' : this.dialogData.language ?? 'en',
//     //   questions: this.dialogData.entity?.translations?.[this.dialogData.language] || [],
//     // });
//   }
//   //
//   ngAfterViewInit() {
//     const dialogContainer = document.querySelector('.tailwind-slide-panel');
//     setTimeout(() => {
//       dialogContainer?.classList.add('dialog-enter-active');
//     });
//   }
//
//   onAction($event: string) { //TODO DIALOG_ACTION
//     this.error$.set(null);
//     this.loading$.set(true);
//     switch ($event) {
//       case 'close':
//         this.close();
//         break;
//       case 'delete':
//         this.handleDeleteAction();
//         break;
//       case 'save':
//         this.handleSaveAction();
//         break;
//     }
//   }
//
//   private handleSaveAction(): void {
//     const value = this.form.getRawValue();
//     console.log('Class: QuestionnaireDialogComponent, Function: handleSaveAction, Line 166 value' , value);
//     // this.dialogActionEvent.emit({
//     //   action: this.dialogData.mode,
//     //   entity: { ...this.dialogData.entity, ...updatedValue },
//     // });
//   }
//
//   private handleDeleteAction(): void {
//     this.dialogActionEvent.emit({action: this.dialogData.mode, entity: this.dialogData.entity});
//   }
//
//   close() {
//     this.loading$.set(false);
//     const container = document.querySelector('.tailwind-slide-panel');
//     container?.classList.remove('dialog-enter-active');
//     container?.classList.add('dialog-exit-active');
//
//     setTimeout(() => {
//       this.dialogActionEvent.emit({action: DialogMode.CLOSE});
//       this.dialogRef.close();
//     }, 300);
//   }
//
//   errorHappened(error: HttpErrorResponse): void {
//     this.loading$.set(false);
//     this.error$.set(error);
//   }
//
//   private duplicateValidator = (control: AbstractControl) => {
//     return this.dialogData.entities?.find(
//       (entity) =>
//         control.value === entity.name && this.dialogData.entity?.name !== entity.name
//     )
//       ? { duplicate: true }
//       : null;
//   }
// }
//
// export function moveItemInFormArray(
//   formArray: FormArray,
//   fromIndex: number,
//   toIndex: number
// ): void {
//   const dir = toIndex > fromIndex ? 1 : -1;
//
//   const item = formArray.at(fromIndex);
//   for (let i = fromIndex; i * dir < toIndex * dir; i = i + dir) {
//     const current = formArray.at(i + dir);
//     formArray.setControl(i, current);
//   }
//   formArray.setControl(toIndex, item);
// }
