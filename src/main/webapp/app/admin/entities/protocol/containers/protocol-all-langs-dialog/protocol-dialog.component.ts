import {
  AfterViewInit,
  Component, effect,
  EventEmitter,
  inject,
  OnInit,
  Output,
  signal,
} from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup, FormsModule,
  ReactiveFormsModule
} from "@angular/forms";
import {MAT_DIALOG_DATA, MatDialogContent, MatDialogRef, MatDialogTitle} from '@angular/material/dialog';

import {TranslatePipe} from "@ngx-translate/core";
import {MatError, MatFormField, MatHint, MatInput} from "@angular/material/input";
import {MatDivider} from "@angular/material/divider";
import {MatAnchor, MatIconButton} from "@angular/material/button";
import {HttpErrorResponse} from "@angular/common/http";
import {DialogMode} from "../../../../enums/dialog";
import {AppProtocol} from "../../models/protocol";
import {ProtocolConfigService} from "../../services/protocol-config.service";
import {ENTITY_NAME} from "../../../../enums/entities";
import {
  DialogBodyDescriptionComponent
} from "../../../../components/dialog/dialog-body-description/dialog-body-description.component";
import {DialogActionsComponent} from "../../../../components/dialog/dialog-actions/dialog-actions.component";
import {
  Validator as CustomValidator,
  Validator,
  ValidatorError,
  ValidatorHint
} from "../../../../../shared/utils/validators";
import {MatSlideToggle} from "@angular/material/slide-toggle";
import {MatSelect} from "@angular/material/select";
import {MatOption} from "@angular/material/core";
import {
  MatSelectAutocompleteComponent
} from "../../../../../shared/components/mat-select-autocomplete/mat-select-autocomplete.component";
import {DEFAULT_LANGUAGE, ISO_LANGUAGES} from "../../../questionnaire/models/questionnaire";
import {RadarOption} from "../../../../../shared/components/mat-dynamic-input/mat-dynamic-input.component";
import {EditorComponent} from "ngx-monaco-editor-v2";
import {MatTooltip} from "@angular/material/tooltip";
import {toSignal} from "@angular/core/rxjs-interop";
import {debounceTime} from "rxjs/operators";

import {ProtocolStateService} from "./services/protocol-state.service";
import {TextFormGroupComponent} from "./components/custom-form-controls/text-form-group/text-form-group.component";
import {UNITS} from "./models/unit";
import {
  TimeFromZeroFormArrayComponent
} from "./components/custom-form-controls/time-from-zero-form-array/time-from-zero-form-array.component";
import {Store} from "@ngrx/store";

@Component({
  selector: 'rb-protocol-dialog',
  templateUrl: './protocol-dialog.component.html',
  imports: [
    MatDialogContent,
    DialogBodyDescriptionComponent,
    ReactiveFormsModule,
    MatFormField,
    TranslatePipe,
    MatHint,
    MatInput,
    MatError,
    MatDivider,
    DialogActionsComponent,
    MatAnchor,
    DialogBodyDescriptionComponent,
    DialogActionsComponent,
    MatSelect,
    MatOption,
    MatSlideToggle,
    MatSelectAutocompleteComponent,
    MatIconButton,
    // MatSuffix,
    // TimePipe,
    FormsModule,
    MatDialogTitle,
    EditorComponent,
    MatTooltip,
    TextFormGroupComponent,
    TimeFromZeroFormArrayComponent,
  ]
})
export class ProtocolDialogComponent implements OnInit, AfterViewInit {
  protocolStateService = inject(ProtocolStateService);

  private store = inject(Store);
  private configService = inject(ProtocolConfigService);
  private dialogRef = inject(MatDialogRef<ProtocolDialogComponent>);
  public dialogData = inject(MAT_DIALOG_DATA) as {
    mode: DialogMode;
    entity: AppProtocol;
    entities: AppProtocol[];
    // language: string;
  };

  protected readonly ENTITY_NAME = ENTITY_NAME;
  protected readonly DialogMode = DialogMode;
  protected readonly ValidatorHint = ValidatorHint;
  protected readonly ValidatorError = ValidatorError;

  protected readonly UNITS = UNITS;
  protected readonly ISO_LANGUAGES = ISO_LANGUAGES;
  protected readonly DEFAULT_LANG = DEFAULT_LANGUAGE;

  editorOptions = {
    language: 'json',
    automaticLayout: true,
    scrollBeyondLastLine: false,
    wordWrap: 'on'
  };
  protected showCode = false;

  updatedValue?: any;
  updatedCode: string = '';

  tableFields = this.configService.getTableFields();
  formFields = this.configService.getFormFields();

  form = new FormGroup({
    name: new FormControl<string>('', {
      validators: [Validator.requiredValidator, Validator.stringIdValidator],
      nonNullable: true
    }),
    languages: new FormControl<RadarOption[]>([this.DEFAULT_LANG], {nonNullable: true}),
    onDemand: new FormControl<boolean>(false, {nonNullable: true}),
    showInCalendar: new FormControl<boolean>(false, {nonNullable: true}),
    isDemo: new FormControl<boolean>(false, {nonNullable: true}),
    order: new FormControl<number | undefined>(undefined, {nonNullable: true}),
    questionnaire: new FormGroup({
      name: new FormControl<string>('', {validators: [Validator.requiredValidator], nonNullable: true}),
      // repository: new FormControl<string>(''),
      avsc: new FormControl<string>('questionnaire', {nonNullable: true}),
    }),
    showIntroduction: new FormControl<boolean>(false, {nonNullable: true}),
    estimatedCompletionTime: new FormControl<number>(NaN, {nonNullable: true}),

    startText: new FormControl<Record<string, any>>({}, {nonNullable: true}),
    endText: new FormControl<Record<string, any>>({}, {nonNullable: true}),
    warn: new FormControl<Record<string, any>>({}, {nonNullable: true}),

    protocol: new FormGroup({
      repeatProtocol: new FormGroup({
        unit: new FormControl("", {validators: Validator.requiredValidator, nonNullable: true}),
        amount: new FormControl<number>(NaN, {validators: Validator.requiredValidator, nonNullable: true}),
      }, {validators: Validator.requiredValidator}),
      repeatQuestionnaire: new FormGroup({
        unit: new FormControl("", {validators: Validator.requiredValidator, nonNullable: true}),
        unitsFromZero: new FormControl<number[]>([], {validators: [CustomValidator.requiredValidator], nonNullable: true}), //new FormArray<FormControl<number>>([]),
      }),
      completionWindow: new FormGroup({
        unit: new FormControl("", {validators: Validator.requiredValidator, nonNullable: true}),
        amount: new FormControl<number>(NaN, {validators: Validator.requiredValidator, nonNullable: true}),
      }, {validators: Validator.requiredValidator}),
    //   clinicalProtocol: new FormGroup({
    //     requiresInClinicCompletion: new FormControl(false),
    //     repeatAfterClinicVisit: new FormGroup({
    //       unit: new FormControl("", {validators: Validator.requiredValidator}),
    //       unitsFromZero: new FormControl<number[] | undefined>(undefined, {nonNullable: true}),
    //     }),
    //   }),
      notification: new FormGroup({
        title: new FormControl<Record<string, any>>({}, {nonNullable: true}),
        text: new FormControl<Record<string, any>>({}, {nonNullable: true}),
      }),
      reminders: new FormGroup({
        unit: new FormControl("", {nonNullable: true}),
        amount: new FormControl<number>(NaN, {nonNullable: true}),
        repeat: new FormControl<number>(0, {validators: [Validator.requiredValidator], nonNullable: true}),
      }),
    }),
  })

  loading$ = signal(false);
  error$ = signal<HttpErrorResponse | null>(null);

  @Output()
  dialogActionEvent = new EventEmitter<{ action: DialogMode, entity?: AppProtocol }>();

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

    const updatedEntity = {
      ...this.dialogData.entity,
    };

    // this.form.controls.languages.setValue(updatedEntity._languages ?? [this.DEFAULT_LANG]);
    this.form.patchValue({
      ...updatedEntity,
    });


  }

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
      case 'edit':
        this.handleSaveAction();
        break;
    }
  }

  private handleSaveAction(): void {
    const value = this.form.getRawValue();
    console.log('Class: ProtocolDialogComponent, Function: handleSaveAction, Line 220 value', value);
    const updatedEntity = {
      ...this.dialogData.entity,
      ...value,
    };
    const t = updatedEntity.protocol;
    this.dialogActionEvent.emit({
      action: this.dialogData.mode,
      entity: updatedEntity, //{...this.dialogData.entity, ...this.form.value}, //, project: this.dialogData.project}, // TODO if project is not set (DialogMode ADD)
    });
    // const updatedValue = {
    //   ...value,
    //   startText: {...this.dialogData.entity?.startText, [value?.language]: value.startText.translation},
    //   endText: {...this.dialogData.entity?.endText, [value?.language]: value.endText.translation},
    //   warn: {...this.dialogData.entity?.warn, [value?.language]: value.warn.translation},
    //   protocol: {
    //     ...value?.protocol,
    //     notification: {
    //       title: {
    //         ...this.dialogData.entity?.protocol.notification?.title,
    //         [value?.language]: value.protocol.notification.title.translation
    //       },
    //       text: {
    //         ...this.dialogData.entity?.protocol.notification?.text,
    //         [value?.language]: value.protocol.notification.text.translation
    //       }
    //     },
    //   }
    // };
    // console.log('Class: ProtocolDialogComponent, Function: handleSaveAction, Line 242 updatedValue' , updatedValue);
    // console.log('Class: ProtocolDialogComponent, Function: handleSaveAction, Line 243 { ...this.dialogData.entity, ...updatedValue }' , { ...this.dialogData.entity, ...updatedValue });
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
      ? {duplicate: true}
      : null;
  };

  protected toggleCodeView() {
    const value = this.form.getRawValue();
    const json = {...value, languages: undefined};
    this.updatedValue = {...value, _name: value.name , _search: value.name};
    this.updatedCode = JSON.stringify(json, null, 2);
    this.showCode = !this.showCode
  }


}
