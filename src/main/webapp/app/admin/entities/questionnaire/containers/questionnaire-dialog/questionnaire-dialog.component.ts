import {
  AfterViewInit,
  Component,
  effect,
  EventEmitter,
  inject,
  OnInit,
  Output,
  signal, untracked
} from '@angular/core';
import {
  AbstractControl,
  FormArray, FormControl,
  FormGroup, ReactiveFormsModule,
} from "@angular/forms";
import {MAT_DIALOG_DATA, MatDialogContent, MatDialogRef} from '@angular/material/dialog';

import {Validator, ValidatorError, ValidatorHint} from '../../../../../shared/utils/validators';
// import {MatOption} from '@angular/material/core';
import {TranslatePipe} from "@ngx-translate/core";
import {MatFormField, MatHint, MatInput} from "@angular/material/input";
// import {QuestionComponent} from "../../components/question/question.component";
// import {MatSelect} from "@angular/material/select";
import {ENTITY_NAME} from "../../../../enums/entities";
// import {MatSlideToggle} from "@angular/material/slide-toggle";
// import {AppProtocol} from "../../../protocol/models/protocol";
import {HttpErrorResponse} from "@angular/common/http";
import {toSignal} from "@angular/core/rxjs-interop";
import {debounceTime} from "rxjs/operators";
import {DialogMode} from "../../../../enums/dialog";
import {QuestionnaireConfigService} from "../../services/questionnaire-config.service";
import {AppQuestion, AppQuestionnaire, ISO_LANGUAGES, RadarQuestion} from "../../models/questionnaire";
import {
  DialogBodyDescriptionComponent
} from "../../../../components/dialog/dialog-body-description/dialog-body-description.component";
import {DialogTitleComponent} from "../../../../components/dialog/dialog-title/dialog-title.component";
import {DialogActionsComponent} from "../../../../components/dialog/dialog-actions/dialog-actions.component";
import QuestionComponent from "../../components/question/question.component";
import {JsonPipe} from "@angular/common";
import {
  MatSelectAutocompleteComponent
} from "../../../../../shared/components/mat-select-autocomplete/mat-select-autocomplete.component";
import {RadarOption} from "../../../../../shared/components/mat-dynamic-input/mat-dynamic-input.component";
import {MatSelect} from "@angular/material/select";
import {MatOption} from "@angular/material/core";
// import {QuestionComponent} from "../../components/question/question.component";

export interface RadarCondition {
  conditionField: string;
  conditionOperator: string;
  conditionValue: string;
}
@Component({
  selector: 'rb-questionnaire-dialog',
  templateUrl: './questionnaire-dialog.component.html',
  imports: [
    TranslatePipe,
    MatDialogContent,
    ReactiveFormsModule,
    MatFormField,
    MatInput,
    // MatHint,
    // MatSelect,
    // MatOption,
    // QuestionComponent,
    // MatSlideToggle,
    DialogBodyDescriptionComponent,
    DialogTitleComponent,
    DialogActionsComponent,
    // MatHint,
    QuestionComponent,
    // JsonPipe,
    MatSelectAutocompleteComponent,
    // MatSelect,
    // MatOption,
    QuestionComponent,
  ]
})
export class QuestionnaireDialogComponent implements OnInit, AfterViewInit {
  private configService = inject(QuestionnaireConfigService);
  private dialogRef = inject(MatDialogRef<QuestionnaireDialogComponent>);
  public dialogData = inject(MAT_DIALOG_DATA) as {
    mode: DialogMode;
    entity: AppQuestionnaire;
    entities: AppQuestionnaire[];
    // language: string;
  };

  protected readonly ENTITY_NAME = ENTITY_NAME;
  protected readonly DialogMode = DialogMode;
  protected readonly ValidatorHint = ValidatorHint;
  protected readonly ValidatorError = ValidatorError;
  protected readonly ISO_LANGUAGES = ISO_LANGUAGES;
  protected readonly DEFAULT_LANG = {id: 'en', _name: 'English'};

  units = [
    { name: 'min', label: 'Minute' },
    { name: 'hour', label: 'Hour' },
    { name: 'day', label: 'Day' },
    { name: 'week', label: 'Week' },
    { name: 'month', label: 'Month' },
    { name: 'year', label: 'Year' },
  ];

  formFields = this.configService.getFormFields();

  form = new FormGroup({
    name: new FormControl<string>('', {validators: [Validator.requiredValidator, Validator.stringIdValidator], nonNullable: true}),
    languages: new FormControl<RadarOption[]>([this.DEFAULT_LANG], {nonNullable: true}),
    //
    // language: new FormControl<string | undefined>({value: undefined, disabled: this.dialogData.language === 'en'}, {nonNullable: true}),
    questions: new FormControl<AppQuestion[]>([])
  })


  loading$ = signal(false);
  error$ = signal<HttpErrorResponse | null>(null);

  @Output()
  dialogActionEvent = new EventEmitter<{ action: DialogMode, entity?: AppQuestionnaire }>();

  private readonly formValueChanges = toSignal(
    this.form.valueChanges.pipe(debounceTime(300)),
    {initialValue: this.form.getRawValue()}
  );

  constructor() {
    effect(() => {
      if (this.formValueChanges?.()) {
        this.error$.set(null);
      }
    });
  }

  ngOnInit() {
    this.form.controls.name.addValidators(this.duplicateValidator);

    // this.form.controls.languages.valueChanges.subscribe((languages: RadarOption[]) => {
    //   this.updateNameControls(languages);
    // });

    console.log('Class: QuestionnaireDialogComponent, Function: ngOnInit, Line 136 this.dialogData.entity' , this.dialogData.entity);
    const updatedEntity: AppQuestionnaire = {
      ...this.dialogData.entity,
    };
    // const lang = ISO_LANGUAGES.find(l => l.id === this.dialogData.language);
    // const defaultLang = ISO_LANGUAGES.find(l => l.id === 'en');
    this.form.controls.languages.setValue(updatedEntity._languages ?? [this.DEFAULT_LANG]);
    // this.updateNameControls(updatedEntity._languages ?? []);

    this.form.patchValue(updatedEntity);
    // this.form.patchValue({
    //   name: this.dialogData.entity?.name || '',
    //   language: this.dialogData.language === 'new' ? '' : this.dialogData.language ?? 'en',
    //   // language: this.dialogData.language === 'new' ? undefined : lang ?? defaultLang ?? {id: 'en', _name: 'English'},
    //   // questions: this.dialogData.entity?.translations?.[this.dialogData.language] || [],
    //   questions: this.dialogData.language === 'new' ? this.dialogData.entity?.translations['en'] : this.dialogData.entity?.translations?.[this.dialogData.language],
    // });
  }

  // updateNameControls(languages: RadarOption[]) {
  //   const startTextGroup = this.form.controls.startText as FormGroup;
  //
  //   Object.keys(startTextGroup.controls).forEach(lang => {
  //     if (!languages.find(l => l.id === lang)) {
  //       startTextGroup.removeControl(lang);
  //     }
  //   });
  //
  //   languages.forEach(lang => {
  //     if (!startTextGroup.controls[lang.id]) {
  //       startTextGroup.addControl(lang.id.toString(), new FormControl(''));
  //     }
  //   });
  //
  //   const endTextGroup = this.form.controls.endText as FormGroup;
  //
  //   Object.keys(endTextGroup.controls).forEach(lang => {
  //     if (!languages.find(l => l.id === lang)) {
  //       endTextGroup.removeControl(lang);
  //     }
  //   });
  //
  //   languages.forEach(lang => {
  //     if (!endTextGroup.controls[lang.id]) {
  //       endTextGroup.addControl(lang.id.toString(), new FormControl(''));
  //     }
  //   });
  //
  //   const warnGroup = this.form.controls.warn as FormGroup;
  //
  //   Object.keys(warnGroup.controls).forEach(lang => {
  //     if (!languages.find(l => l.id === lang)) {
  //       warnGroup.removeControl(lang);
  //     }
  //   });
  //
  //   languages.forEach(lang => {
  //     if (!warnGroup.controls[lang.id]) {
  //       warnGroup.addControl(lang.id.toString(), new FormControl(''));
  //     }
  //   });
  //
  //   const notificationTitleGroup = this.form.controls.protocol.controls.notification.controls.title as FormGroup;
  //
  //   Object.keys(notificationTitleGroup.controls).forEach(lang => {
  //     if (!languages.find(l => l.id === lang)) {
  //       notificationTitleGroup.removeControl(lang);
  //     }
  //   });
  //
  //   languages.forEach(lang => {
  //     if (!notificationTitleGroup.controls[lang.id]) {
  //       notificationTitleGroup.addControl(lang.id.toString(), new FormControl(''));
  //     }
  //   });
  //
  //   const notificationTextGroup = this.form.controls.protocol.controls.notification.controls.text as FormGroup;
  //
  //   Object.keys(notificationTextGroup.controls).forEach(lang => {
  //     if (!languages.find(l => l.id === lang)) {
  //       notificationTextGroup.removeControl(lang);
  //     }
  //   });
  //
  //   languages.forEach(lang => {
  //     if (!notificationTextGroup.controls[lang.id]) {
  //       notificationTextGroup.addControl(lang.id.toString(), new FormControl(''));
  //     }
  //   });
  // }

  // updateNameControls(languages: RadarOption[]) {
  //   const startTextGroup = this.form.controls.startText as FormGroup;
  //
  //   Object.keys(startTextGroup.controls).forEach(lang => {
  //     if (!languages.find(l => l.id === lang)) {
  //       startTextGroup.removeControl(lang);
  //     }
  //   });
  //
  //   languages.forEach(lang => {
  //     if (!startTextGroup.controls[lang.id]) {
  //       startTextGroup.addControl(lang.id.toString(), new FormControl(''));
  //     }
  //   });
  //
  //   const endTextGroup = this.form.controls.endText as FormGroup;
  //
  //   Object.keys(endTextGroup.controls).forEach(lang => {
  //     if (!languages.find(l => l.id === lang)) {
  //       endTextGroup.removeControl(lang);
  //     }
  //   });
  //
  //   languages.forEach(lang => {
  //     if (!endTextGroup.controls[lang.id]) {
  //       endTextGroup.addControl(lang.id.toString(), new FormControl(''));
  //     }
  //   });
  //
  //   const warnGroup = this.form.controls.warn as FormGroup;
  //
  //   Object.keys(warnGroup.controls).forEach(lang => {
  //     if (!languages.find(l => l.id === lang)) {
  //       warnGroup.removeControl(lang);
  //     }
  //   });
  //
  //   languages.forEach(lang => {
  //     if (!warnGroup.controls[lang.id]) {
  //       warnGroup.addControl(lang.id.toString(), new FormControl(''));
  //     }
  //   });
  //
  //   const notificationTitleGroup = this.form.controls.protocol.controls.notification.controls.title as FormGroup;
  //
  //   Object.keys(notificationTitleGroup.controls).forEach(lang => {
  //     if (!languages.find(l => l.id === lang)) {
  //       notificationTitleGroup.removeControl(lang);
  //     }
  //   });
  //
  //   languages.forEach(lang => {
  //     if (!notificationTitleGroup.controls[lang.id]) {
  //       notificationTitleGroup.addControl(lang.id.toString(), new FormControl(''));
  //     }
  //   });
  //
  //   const notificationTextGroup = this.form.controls.protocol.controls.notification.controls.text as FormGroup;
  //
  //   Object.keys(notificationTextGroup.controls).forEach(lang => {
  //     if (!languages.find(l => l.id === lang)) {
  //       notificationTextGroup.removeControl(lang);
  //     }
  //   });
  //
  //   languages.forEach(lang => {
  //     if (!notificationTextGroup.controls[lang.id]) {
  //       notificationTextGroup.addControl(lang.id.toString(), new FormControl(''));
  //     }
  //   });
  // }

  ngAfterViewInit() {
    const dialogContainer = document.querySelector('.tailwind-slide-panel');
    setTimeout(() => {
      dialogContainer?.classList.add('dialog-enter-active');
    });
  }

  onAction($event: string) { //TODO DIALOG_ACTION
    this.error$.set(null);
    this.loading$.set(true);
    switch ($event) {
      case 'close':
        this.close();
        break;
      case 'delete':
        this.handleDeleteAction();
        break;
      case 'save':
        this.handleSaveAction();
        break;
    }
  }

  private handleSaveAction(): void {
    const value = this.form.getRawValue();
    console.log('Class: QuestionnaireDialogComponent, Function: handleSaveAction, Line 166 value' , value);
    // this.dialogActionEvent.emit({
    //   action: this.dialogData.mode,
    //   entity: { ...this.dialogData.entity, ...updatedValue },
    // });
  }

  private handleDeleteAction(): void {
    this.dialogActionEvent.emit({action: this.dialogData.mode, entity: this.dialogData.entity});
  }

  close() {
    this.loading$.set(false);
    const container = document.querySelector('.tailwind-slide-panel');
    container?.classList.remove('dialog-enter-active');
    container?.classList.add('dialog-exit-active');

    setTimeout(() => {
      this.dialogActionEvent.emit({action: DialogMode.CLOSE});
      this.dialogRef.close();
    }, 300);
  }

  errorHappened(error: HttpErrorResponse): void {
    this.loading$.set(false);
    this.error$.set(error);
  }

  private duplicateValidator = (control: AbstractControl) => {
    return this.dialogData.entities?.find(
      (entity) =>
        control.value === entity.name && this.dialogData.entity?.name !== entity.name
    )
      ? { duplicate: true }
      : null;
  };

}

export function moveItemInFormArray(
  formArray: FormArray,
  fromIndex: number,
  toIndex: number
): void {
  const dir = toIndex > fromIndex ? 1 : -1;

  const item = formArray.at(fromIndex);
  for (let i = fromIndex; i * dir < toIndex * dir; i = i + dir) {
    const current = formArray.at(i + dir);
    formArray.setControl(i, current);
  }
  formArray.setControl(toIndex, item);
}
