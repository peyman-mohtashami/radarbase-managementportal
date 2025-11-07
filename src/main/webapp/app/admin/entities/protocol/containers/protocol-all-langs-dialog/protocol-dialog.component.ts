import {
  AfterViewInit,
  Component, effect,
  EventEmitter,
  inject,
  OnInit,
  Output,
  signal, untracked
} from '@angular/core';
import {
  AbstractControl, FormArray,
  FormControl,
  FormGroup, FormsModule,
  ReactiveFormsModule
} from "@angular/forms";
import {MAT_DIALOG_DATA, MatDialogContent, MatDialogRef} from '@angular/material/dialog';

import {TranslatePipe} from "@ngx-translate/core";
import {MatError, MatFormField, MatHint, MatInput, MatLabel, MatSuffix} from "@angular/material/input";
import {MatDivider} from "@angular/material/divider";
import {MatAnchor, MatButton, MatIconButton} from "@angular/material/button";
import {HttpErrorResponse} from "@angular/common/http";
import {debounceTime, isEmpty} from "rxjs/operators";
import {DialogMode} from "../../../../enums/dialog";
import {AppProtocol} from "../../models/protocol";
import {ProtocolConfigService} from "../../services/protocol-config.service";
import {ENTITY_NAME} from "../../../../enums/entities";
import {DialogTitleComponent} from "../../../../components/dialog/dialog-title/dialog-title.component";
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
import {toSignal} from "@angular/core/rxjs-interop";
import {
  MatSelectAutocompleteComponent
} from "../../../../../shared/components/mat-select-autocomplete/mat-select-autocomplete.component";
import {ISO_LANGUAGES, RadarQuestion} from "../../../questionnaire/models/questionnaire";
import {RadarOption} from "../../../../../shared/components/mat-dynamic-input/mat-dynamic-input.component";
import {MatIcon} from "@angular/material/icon";
import {DEFAULT_LANGUAGES} from "../../../../../core/locale/consts/default-languages.const";
import {DhmsPipe} from "../../../../../shared/pipes/dhms.pipe";
import {TimePipe} from "../../../../../shared/pipes/time.pipe";
import {DatePipe} from "@angular/common";

@Component({
  selector: 'rb-protocol-dialog',
  templateUrl: './protocol-dialog.component.html',
  imports: [
    DialogTitleComponent,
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
    DialogTitleComponent,
    DialogBodyDescriptionComponent,
    DialogActionsComponent,
    MatSelect,
    MatOption,
    MatSlideToggle,
    MatSelectAutocompleteComponent,
    MatIconButton,
    MatIcon,
    MatButton,
    DhmsPipe,
    MatSuffix,
    TimePipe,
    MatLabel,
    FormsModule,
    DatePipe,
  ]
})
export class ProtocolDialogComponent implements OnInit, AfterViewInit {
  selectedProtocol: string = 'Http://';
  value: string = '';
  selectedDomain: string = '.com';


  private configService = inject(ProtocolConfigService);
  private dialogRef = inject(MatDialogRef<ProtocolDialogComponent>);
  public dialogData = inject(MAT_DIALOG_DATA) as {
    mode: DialogMode;
    entity: AppProtocol;
    entities: AppProtocol[];
    language: string;
  };

  protected readonly DEFAULT_LANG = {id: 'en', _name: 'English'};
  protected readonly ENTITY_NAME = ENTITY_NAME;
  protected readonly DialogMode = DialogMode;
  protected readonly ValidatorHint = ValidatorHint;
  protected readonly ValidatorError = ValidatorError;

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
    // id: new FormControl<number | string>({value: "", disabled: true}, {nonNullable: true}),
    name: new FormControl<string>('', {validators: [Validator.requiredValidator, Validator.stringIdValidator], nonNullable: true}),
    languages: new FormControl<RadarOption[]>([this.DEFAULT_LANG], {nonNullable: true}),
    _onDemand: new FormControl<boolean>(false, {nonNullable: true}),
    showInCalendar: new FormControl(false, {nonNullable: true}),
    isDemo: new FormControl(false, {nonNullable: true}),
    order: new FormControl<number | undefined>(undefined, {nonNullable: true}),
    questionnaire: new FormGroup({
      name: new FormControl<string | undefined>(undefined, {nonNullable: true}),
      repository: new FormControl<string | undefined>(undefined, {nonNullable: true}),
      avsc: new FormControl<string | undefined>(undefined, {nonNullable: true}),
    }),
    showIntroduction: new FormControl(false, {nonNullable: true}),
    startText: new FormGroup({[this.DEFAULT_LANG.id]: new FormControl("")}), //new FormGroup({translation: new FormControl<string>("", {nonNullable: true})}),
    endText: new FormGroup({[this.DEFAULT_LANG.id]: new FormControl("")}),
    warn: new FormGroup({[this.DEFAULT_LANG.id]: new FormControl("")}),
    estimatedCompletionTime: new FormControl<number | undefined>(undefined, {nonNullable: true}),
    protocol: new FormGroup({
      repeatProtocol: new FormGroup({
        unit: new FormControl("", {nonNullable: true}),
        amount: new FormControl<number | undefined>(undefined, {nonNullable: true}),
      }),
      repeatQuestionnaire: new FormGroup({
        unit: new FormControl("", {nonNullable: true}),
        // unitsFromZero: new FormControl<number[] | undefined>(undefined, {
        //   nonNullable: true
        // }),
        unitsFromZero: new FormArray<FormControl<number | undefined>>([]),
      }),
      reminders: new FormGroup({
        unit: new FormControl("", {nonNullable: true}),
        amount: new FormControl<number | undefined>(undefined, {nonNullable: true}),
        repeat: new FormControl<number | undefined>(undefined, {nonNullable: true}),
      }),
      clinicalProtocol: new FormGroup({
        requiresInClinicCompletion: new FormControl(false, {nonNullable: true}),
        repeatAfterClinicVisit: new FormGroup({
          unit: new FormControl("", {nonNullable: true}),
          unitsFromZero: new FormControl<number[] | undefined>(undefined, {nonNullable: true}),
        }),
      }),
      notification: new FormGroup({
        title: new FormGroup({
          translation: new FormControl("", {nonNullable: true}),
        }),
        text: new FormGroup({
          translation: new FormControl("", {nonNullable: true}),
        })
      }),
      completionWindow: new FormGroup({
        unit: new FormControl<string>("", {nonNullable: true}),
        amount: new FormControl<number | undefined>(undefined, {nonNullable: true}),
      }),
    }),
  })


  loading$ = signal(false);
  error$ = signal<HttpErrorResponse | null>(null);

  @Output()
  dialogActionEvent = new EventEmitter<{ action: DialogMode, entity?: AppProtocol }>();

  // private formValueChanges?: Signal<any>; // use definite assignment assertion
  // private readonly formValueChanges = toSignal(
  //   this.form.valueChanges.pipe(debounceTime(300)),
  //   {initialValue: this.form.getRawValue()}
  // );
  //
  // private readonly formLanguageValueChanges = toSignal(
  //   this.form.controls.language?.valueChanges.pipe(debounceTime(300)),
  //   {initialValue: this.form.controls.language?.value}
  // )


  // constructor() {
  //   effect(() => {
  //     if (this.formValueChanges()) {
  //       this.error$.set(null);
  //     }
  //     if (this.formLanguageValueChanges()) {
  //       untracked(() => {
  //         console.log('Class: ProtocolDialogComponent, Function: , Line 175 this.formLanguageValueChanges()' , this.formLanguageValueChanges());
  //         this.formLanguageValueChanges().forEach((value) => {
  //           this.form.controls.startText.addControl(value.id.toString(), new FormControl<string>(""))
  //         })
  //       })
  //
  //     }
  //   });
  // }

  ngOnInit() {
    this.form.controls.languages.valueChanges.subscribe((languages: RadarOption[]) => {
      this.updateNameControls(languages);
    });
    this.form.controls.name.addValidators(this.duplicateValidator);
    const updatedEntity = {
      ...this.dialogData.entity,
    };

    // const t = ISO_LANGUAGES.reduce((acc: any, cur) => {
    //   acc[cur.id] = cur;
    //   return acc;
    // }, {})
    // console.log('Class: ProtocolDialogComponent, Function: ngOnInit, Line 200  t' ,  t);
    console.log('Class: ProtocolDialogComponent, Function: ngOnInit, Line 181 updatedEntity' , updatedEntity);
    // if (this.dialogData.entity) {
    // //   // updatedEntity.startText['translation'] = this.dialogData.entity.startText?.[this.dialogData.language];
    // //   updatedEntity.endText['translation'] = this.dialogData.entity.endText?.[this.dialogData.language];
    // //   updatedEntity.warn['translation'] = this.dialogData.entity.warn?.[this.dialogData.language];
    // //   if (updatedEntity.protocol.notification) {
    // //     if (updatedEntity.protocol.notification.title) {
    // //       updatedEntity.protocol.notification.title['translation'] = updatedEntity.protocol.notification.title[this.dialogData.language];
    // //     }
    // //     if (updatedEntity.protocol.notification.text) {
    // //       updatedEntity.protocol.notification.text['translation'] = updatedEntity.protocol.notification.text[this.dialogData.language];
    // //     }
    // //   }
    // }
    // console.log('Class: ProtocolDialogComponent, Function: ngOnInit, Line 209' , Object.keys(this.dialogData.entity.startText));
    // updatedEntity['languages'] = Object.keys(this.dialogData.entity.startText); //this.dialogData.language === 'new' ? '' : this.dialogData.language ?? 'en';
    // console.log('Class: ProtocolDialogComponent, Function: ngOnInit, Line 211 updatedEntity' , updatedEntity);
    // const languages = this.dialogData.entity._languages?.map(l => ({id: l, _name: l}));
    console.log('Class: ProtocolDialogComponent, Function: ngOnInit, Line 213 updatedEntity._languages' , updatedEntity._languages);
    this.form.controls.languages.setValue(updatedEntity._languages ?? [this.DEFAULT_LANG]);
    this.updateNameControls(updatedEntity._languages ?? []);
    updatedEntity.protocol.repeatQuestionnaire?.unitsFromZero?.forEach(i => this.addTime(i));
    this.form.patchValue({...updatedEntity, languages: updatedEntity._languages, _onDemand: updatedEntity.type === 'on_demand'});


  }

  updateNameControls(languages: RadarOption[]) {
    const startTextGroup = this.form.controls.startText as FormGroup;

    Object.keys(startTextGroup.controls).forEach(lang => {
      if (!languages.find(l => l.id === lang)) {
        startTextGroup.removeControl(lang);
      }
    });

    languages.forEach(lang => {
      if (!startTextGroup.controls[lang.id]) {
        startTextGroup.addControl(lang.id.toString(), new FormControl(''));
      }
    });

    const endTextGroup = this.form.controls.endText as FormGroup;

    Object.keys(endTextGroup.controls).forEach(lang => {
      if (!languages.find(l => l.id === lang)) {
        endTextGroup.removeControl(lang);
      }
    });

    languages.forEach(lang => {
      if (!endTextGroup.controls[lang.id]) {
        endTextGroup.addControl(lang.id.toString(), new FormControl(''));
      }
    });

    const warnGroup = this.form.controls.warn as FormGroup;

    Object.keys(warnGroup.controls).forEach(lang => {
      if (!languages.find(l => l.id === lang)) {
        warnGroup.removeControl(lang);
      }
    });

    languages.forEach(lang => {
      if (!warnGroup.controls[lang.id]) {
        warnGroup.addControl(lang.id.toString(), new FormControl(''));
      }
    });

    const notificationTitleGroup = this.form.controls.protocol.controls.notification.controls.title as FormGroup;

    Object.keys(notificationTitleGroup.controls).forEach(lang => {
      if (!languages.find(l => l.id === lang)) {
        notificationTitleGroup.removeControl(lang);
      }
    });

    languages.forEach(lang => {
      if (!notificationTitleGroup.controls[lang.id]) {
        notificationTitleGroup.addControl(lang.id.toString(), new FormControl(''));
      }
    });

    const notificationTextGroup = this.form.controls.protocol.controls.notification.controls.text as FormGroup;

    Object.keys(notificationTextGroup.controls).forEach(lang => {
      if (!languages.find(l => l.id === lang)) {
        notificationTextGroup.removeControl(lang);
      }
    });

    languages.forEach(lang => {
      if (!notificationTextGroup.controls[lang.id]) {
        notificationTextGroup.addControl(lang.id.toString(), new FormControl(''));
      }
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
        this.handleSaveAction();
        break;
    }
  }

  private handleSaveAction(): void {
    const value = this.form?.getRawValue();
    console.log('Class: ProtocolDialogComponent, Function: handleSaveAction, Line 220 value' , value);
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
      ? { duplicate: true }
      : null;
  };

  selectedLanguage = 'en'

  addTime(time?: number, index?: number) {
    const formArray = this.form.controls.protocol.controls.repeatQuestionnaire.controls.unitsFromZero;
    const newControl = this.newTime(time);

    if (index !== undefined && index >= 0 && index <= formArray.length) {
      formArray.insert(index, newControl);
    } else {
      formArray.push(newControl);
    }
  }
  // addTime(time?: number, index?: number) {
  //   this.form.controls.protocol.controls.repeatQuestionnaire.controls.unitsFromZero.push(this.newTime(time));
  //   // this.questions.push(this.newQuestion(q));
  // }

  newTime(time?: number) {
    return new FormControl<number | undefined>(time, {nonNullable: true});
  }

  removeTime(i: number) {
    console.log('Class: QuestionComponent, Function: removeQuestion, Line 245 i' , i);
    this.form.controls.protocol.controls.repeatQuestionnaire.controls.unitsFromZero.removeAt(i);
    // this.questions.removeAt(i);
  }


  //
  // questionTypes = [
  //   { name: 'radio', label: 'Radio' },
  //   { name: 'checkbox', label: 'Checkbox' },
  //   { name: 'text', label: 'Text Input' },
  //   { name: 'range', label: 'Range' },
  //   { name: 'slider', label: 'Slider' },
  //   { name: 'info', label: 'Info' },
  //   { name: 'audio', label: 'Audio' },
  //   { name: 'timed', label: 'Timed' },
  //   { name: 'range-info', label: 'Range Info' },
  //   { name: 'radio-matrix', label: 'Radio-Matrix' },
  //   { name: 'datepicker', label: 'Date Input' },
  // ];
  //


  // override form = new FormGroup({
  //   id: new FormControl<number | string>({value: "", disabled: true}),
  //   name: new FormControl(this.entity?.name || "", {
  //     validators: [Validator.requiredValidator, Validator.stringIdValidator],
  //     nonNullable: true
  //   }),
  //   // defaultLanguage: new FormControl({value: this.entity?.languages[0].code || "", disabled: true}, {
  //   //   nonNullable: true
  //   // }),
  //   defaultLanguage: new FormControl({value: "en", disabled: true}, {
  //     nonNullable: true
  //   }),
  //   customStartText: new FormGroup({
  //     enabled: new FormControl(this.entity?.customStartText.enabled || false, {
  //       nonNullable: true
  //     }),
  //     startText: new FormControl(this.entity?.customStartText.startText || "", {
  //       nonNullable: true
  //     }),
  //   }),
  //   showInCalendar: new FormControl(this.entity?.showInCalendar || false, {
  //     nonNullable: true
  //   }),
  //   isDemo: new FormControl(this.entity?.isDemo || false, {
  //     nonNullable: true
  //   }),
  //   order: new FormControl(this.entity?.order || "", {
  //     nonNullable: true
  //   }),
  //   questionnaire: new FormGroup({
  //     name: new FormControl(this.entity?.questionnaire.name || "", {
  //       nonNullable: true
  //     }),
  //     avsc: new FormControl(this.entity?.questionnaire.avsc || "", {
  //       nonNullable: true
  //     }),
  //   }),
  //   customEndText: new FormGroup({
  //     enabled: new FormControl(this.entity?.customEndText.enabled || false, {
  //       nonNullable: true
  //     }),
  //     endText: new FormControl(this.entity?.customEndText.endText || "", {
  //       nonNullable: true
  //     }),
  //   }),
  //   customWarnText: new FormGroup({
  //     enabled: new FormControl(this.entity?.customWarnText.enabled || false, {
  //       nonNullable: true
  //     }),
  //     warn: new FormControl(this.entity?.customWarnText.warn || "", {
  //       nonNullable: true
  //     }),
  //   }),
  //   estimatedCompletionTime: new FormControl(this.entity?.estimatedCompletionTime || "", {
  //     nonNullable: true
  //   }),
  //   customProtocol: new FormGroup({
  //     repeatProtocol: new FormGroup({
  //       enabled: new FormControl(this.entity?.customProtocol.repeatProtocol.enabled || false, {
  //         nonNullable: true,
  //       }),
  //       unit: new FormControl(this.entity?.customProtocol.repeatProtocol.unit || "", {
  //         nonNullable: true,
  //       }),
  //       amount: new FormControl(this.entity?.customProtocol.repeatProtocol.amount || "", {
  //         nonNullable: true,
  //       }),
  //     }),
  //     repeatQuestionnaire: new FormGroup({
  //       times: new FormControl(this.entity?.customProtocol.repeatQuestionnaire.times || "", {
  //         nonNullable: true
  //       }),
  //       unit: new FormControl(this.entity?.customProtocol.repeatQuestionnaire.unit || "", {
  //         nonNullable: true
  //       }),
  //       // unitsFromZero: new FormControl(this.entity.customProtocol.repeatQuestionnaire || undefined, {
  //       //   nonNullable: true
  //       // }),
  //     }),
  //     reminders: new FormGroup({
  //       enabled: new FormControl(this.entity?.customProtocol.reminders.enabled || false, {
  //         nonNullable: true
  //       }),
  //       unit: new FormControl(this.entity?.customProtocol.reminders.unit || "", {
  //         nonNullable: true
  //       }),
  //       amount: new FormControl(this.entity?.customProtocol.reminders.amount || "", {
  //         nonNullable: true
  //       }),
  //       repeat: new FormControl(this.entity?.customProtocol.reminders.repeat || "", {
  //         nonNullable: true
  //       }),
  //     }),
  //     clinicalProtocol: new FormGroup({
  //       enabled: new FormControl(this.entity?.customProtocol.clinicalProtocol.enabled || false, {
  //         nonNullable: true
  //       }),
  //       requiresInClinicCompletion: new FormControl(this.entity?.customProtocol.clinicalProtocol.requiresInClinicCompletion || false, {
  //         nonNullable: true
  //       }),
  //       repeatAfterClinicVisit: new FormGroup({
  //         enabled: new FormControl(this.entity?.customProtocol.clinicalProtocol.repeatAfterClinicVisit?.enabled || false, {
  //           nonNullable: true
  //         }),
  //         unit: new FormControl(this.entity?.customProtocol.clinicalProtocol.repeatAfterClinicVisit?.unit || "", {
  //           nonNullable: true
  //         }),
  //         unitsFromZero: new FormControl(this.entity?.customProtocol.clinicalProtocol.repeatAfterClinicVisit?.unitsFromZero || "", {
  //           nonNullable: true
  //         }),
  //       }),
  //     }),
  //     notification: new FormGroup({
  //       enabled: new FormControl(this.entity?.customProtocol.notification.enabled || false, {
  //         nonNullable: true
  //       }),
  //       title: new FormControl(this.entity?.customProtocol.notification.title || "", {
  //         nonNullable: true
  //       }),
  //       text: new FormControl(this.entity?.customProtocol.notification.text || "", {
  //         nonNullable: true
  //       }),
  //     }),
  //     completionWindow: new FormGroup({
  //       enabled: new FormControl(this.entity?.customProtocol.completionWindow.enabled || false, {
  //         nonNullable: true
  //       }),
  //       unit: new FormControl(this.entity?.customProtocol.completionWindow.unit || "", {
  //         nonNullable: true
  //       }),
  //       amount: new FormControl(this.entity?.customProtocol.completionWindow.amount || "", {
  //         nonNullable: true
  //       }),
  //     }),
  //   }),
  // })

  // entities;// = this.data.entities;
  //
  // file?: Blob;
  //
  // downloadJsonHref?: SafeUrl;
  //
  // constructor(
  //   router: Router,
  //   dialogRef: MatDialogRef<ProtocolDialogComponent>,
  //   @Inject(MAT_DIALOG_DATA)
  //   public override data: {
  //     mode: string;
  //     entity: AppProtocol;
  //     entities: AppProtocol[];
  //     questionnaires: AppQuestionnaire[];
  //   },
  //   // currentLocaleService: LocaleService,
  //   store: Store,
  //   dateAdapter: DateAdapter<any>,
  //   private sanitizer: DomSanitizer,
  // ) {
  //   super(router, dialogRef, data, store, dateAdapter);
  //   this.entities = this.data.entities;
  // }
  //
  // override ngOnInit() {
  //   super.ngOnInit();
  //   this.createExport();
  // }
  //
  // override ngOnDestroy() {
  //   super.ngOnDestroy();
  // }
  //
  // reset() {
  //   this.form.reset();
  // }
  //
  // onFileSelected(e: any) {
  //   console.log("file changed")
  //   this.file = e.target.files[0];
  //   this.updateEntities(this.file);
  // }
  //
  // updateEntities(file?: Blob) {
  //   console.log("upload file")
  //   const fileReader = new FileReader();
  //   fileReader.onload = (e) => {
  //     console.log(fileReader.result);
  //     if (fileReader.result) {
  //       try {
  //         const entity: RadarProtocol = JSON.parse(fileReader.result as string);
  //         // this.entities = entities.map(entity => ({...entity, changed: true}))
  //         this.form.patchValue(toAppProtocol(entity));
  //         // this.checkIfChangeHappened(true);
  //         // this.dataSource.data = this.entities;
  //       } catch (error: unknown) {
  //         console.log(error)
  //       }
  //     }
  //
  //   }
  //   if (file) {
  //     fileReader.readAsText(file);
  //   }
  // }
  //
  // private createExport() {
  //   const configJson = JSON.stringify(toRadarProtocol(this.entity), null, 2);
  //   const blob = new Blob([configJson], { type: 'text/json' });
  //   const uri = URL.createObjectURL(blob);
  //   this.downloadJsonHref = this.sanitizer.bypassSecurityTrustUrl(uri);
  // }
  protected readonly ISO_LANGUAGES = ISO_LANGUAGES;
}
