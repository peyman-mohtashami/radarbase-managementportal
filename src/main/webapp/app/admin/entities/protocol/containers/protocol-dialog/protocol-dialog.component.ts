import {
  AfterViewInit,
  Component,
  EventEmitter,
  inject,
  OnInit,
  Output,
  signal
} from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule
} from "@angular/forms";
import {MAT_DIALOG_DATA, MatDialogContent, MatDialogRef} from '@angular/material/dialog';

import {TranslatePipe} from "@ngx-translate/core";
import {MatError, MatFormField, MatHint, MatInput} from "@angular/material/input";
import {MatDivider} from "@angular/material/divider";
import {MatAnchor} from "@angular/material/button";
import {HttpErrorResponse} from "@angular/common/http";
import {debounceTime} from "rxjs/operators";
import {DialogMode} from "../../../../enums/dialog";
import {AppProtocol} from "../../models/protocol";
import {ProtocolConfigService} from "../../services/protocol-config.service";
import {ENTITY_NAME} from "../../../../enums/entities";
import {DialogTitleComponent} from "../../../../components/dialog/dialog-title/dialog-title.component";
import {
  DialogBodyDescriptionComponent
} from "../../../../components/dialog/dialog-body-description/dialog-body-description.component";
import {DialogActionsComponent} from "../../../../components/dialog/dialog-actions/dialog-actions.component";
import {Validator, ValidatorError, ValidatorHint} from "../../../../../shared/utils/validators";
import {MatSlideToggle} from "@angular/material/slide-toggle";
import {MatSelect} from "@angular/material/select";
import {MatOption} from "@angular/material/core";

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
    // FormGroupDirective,
    FormsModule
  ]
})
export class ProtocolDialogComponent implements OnInit, AfterViewInit {
  private configService = inject(ProtocolConfigService);
  private dialogRef = inject(MatDialogRef<ProtocolDialogComponent>);
  public dialogData = inject(MAT_DIALOG_DATA) as {
    mode: DialogMode;
    entity: AppProtocol;
    entities: AppProtocol[];
    language: string;
  };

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

  form?: FormGroup;
  // form = new FormGroup({
  //   id: new FormControl<number | string>({value: "", disabled: true}, {nonNullable: true}),
  //   name: new FormControl<string>("", {validators: [Validator.requiredValidator, Validator.stringIdValidator], nonNullable: true}),
  //   // defaultLanguage: new FormControl({value: this.entity?.languages[0].code || "", disabled: true}, {
  //   //   nonNullable: true
  //   // }),
  //   // defaultLanguage: new FormControl({value: "en", disabled: true}, {
  //   //   nonNullable: true
  //   // }),
  //   // customStartText: new FormGroup({
  //   //   enabled: new FormControl(false, {nonNullable: true}),
  //   //   startText: new FormControl("", {nonNullable: true}),
  //   // }),
  //   startText: new FormGroup({
  //     en: new FormControl<string>("", {nonNullable: true}),
  //   }),
  //   showInCalendar: new FormControl(false, {nonNullable: true}),
  //   isDemo: new FormControl(false, {nonNullable: true}),
  //   order: new FormControl<number | undefined>(undefined, {nonNullable: true}),
  //   questionnaire: new FormGroup({
  //     name: new FormControl<string | undefined>(undefined, {nonNullable: true}),
  //     repository: new FormControl<string | undefined>(undefined, {nonNullable: true}),
  //     avsc: new FormControl<string | undefined>(undefined, {nonNullable: true}),
  //   }),
  //   endText: new FormGroup({
  //     en: new FormControl("", {nonNullable: true}),
  //   }),
  //   warn: new FormGroup({
  //     en: new FormControl("", {nonNullable: true}),
  //   }),
  //   estimatedCompletionTime: new FormControl<number | undefined>(undefined, {nonNullable: true}),
  //   protocol: new FormGroup({
  //     repeatProtocol: new FormGroup({
  //       unit: new FormControl("", {nonNullable: true}),
  //       amount: new FormControl<number | undefined>(undefined, {nonNullable: true}),
  //     }),
  //     repeatQuestionnaire: new FormGroup({
  //       unit: new FormControl("", {nonNullable: true}),
  //       unitsFromZero: new FormControl<number[] | undefined>(undefined, {
  //         nonNullable: true
  //       }),
  //     }),
  //     reminders: new FormGroup({
  //       unit: new FormControl("", {nonNullable: true}),
  //       amount: new FormControl<number | undefined>(undefined, {nonNullable: true}),
  //       repeat: new FormControl<number | undefined>(undefined, {nonNullable: true}),
  //     }),
  //     clinicalProtocol: new FormGroup({
  //       requiresInClinicCompletion: new FormControl(false, {nonNullable: true}),
  //       repeatAfterClinicVisit: new FormGroup({
  //         unit: new FormControl("", {nonNullable: true}),
  //         unitsFromZero: new FormControl<number[] | undefined>(undefined, {nonNullable: true}),
  //       }),
  //     }),
  //     notification: new FormGroup({
  //       title: new FormGroup({
  //         en: new FormControl("", {nonNullable: true}),
  //       }),
  //       text: new FormGroup({
  //         en: new FormControl("", {nonNullable: true}),
  //       })
  //     }),
  //     completionWindow: new FormGroup({
  //       unit: new FormControl<string>("", {nonNullable: true}),
  //       amount: new FormControl<number | undefined>(undefined, {nonNullable: true}),
  //     }),
  //   }),
  // })


  loading$ = signal(false);
  error$ = signal<HttpErrorResponse | null>(null);

  @Output()
  dialogActionEvent = new EventEmitter<{ action: DialogMode, entity?: AppProtocol }>();

  // private formValueChanges?: Signal<any>; // use definite assignment assertion



  // constructor() {
  //   effect(() => {
  //     if (this.formValueChanges?.()) {
  //       this.error$.set(null);
  //     }
  //   });
  // }

  ngOnInit() {
    this.form = new FormGroup({
      id: new FormControl<number | string>({value: "", disabled: true}, {nonNullable: true}),
      name: new FormControl<string>("", {validators: [Validator.requiredValidator, Validator.stringIdValidator], nonNullable: true}),
      // defaultLanguage: new FormControl({value: this.entity?.languages[0].code || "", disabled: true}, {
      //   nonNullable: true
      // }),
      // defaultLanguage: new FormControl({value: "en", disabled: true}, {
      //   nonNullable: true
      // }),
      // customStartText: new FormGroup({
      //   enabled: new FormControl(false, {nonNullable: true}),
      //   startText: new FormControl("", {nonNullable: true}),
      // }),
      startText: new FormGroup({
        [this.dialogData.language]: new FormControl<string>("", {nonNullable: true}),
      }),
      showInCalendar: new FormControl(false, {nonNullable: true}),
      isDemo: new FormControl(false, {nonNullable: true}),
      order: new FormControl<number | undefined>(undefined, {nonNullable: true}),
      questionnaire: new FormGroup({
        name: new FormControl<string | undefined>(undefined, {nonNullable: true}),
        repository: new FormControl<string | undefined>(undefined, {nonNullable: true}),
        avsc: new FormControl<string | undefined>(undefined, {nonNullable: true}),
      }),
      endText: new FormGroup({
        [this.dialogData.language]: new FormControl("", {nonNullable: true}),
      }),
      warn: new FormGroup({
        [this.dialogData.language]: new FormControl("", {nonNullable: true}),
      }),
      estimatedCompletionTime: new FormControl<number | undefined>(undefined, {nonNullable: true}),
      protocol: new FormGroup({
        repeatProtocol: new FormGroup({
          unit: new FormControl("", {nonNullable: true}),
          amount: new FormControl<number | undefined>(undefined, {nonNullable: true}),
        }),
        repeatQuestionnaire: new FormGroup({
          unit: new FormControl("", {nonNullable: true}),
          unitsFromZero: new FormControl<number[] | undefined>(undefined, {
            nonNullable: true
          }),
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
            [this.dialogData.language]: new FormControl("", {nonNullable: true}),
          }),
          text: new FormGroup({
            [this.dialogData.language]: new FormControl("", {nonNullable: true}),
          })
        }),
        completionWindow: new FormGroup({
          unit: new FormControl<string>("", {nonNullable: true}),
          amount: new FormControl<number | undefined>(undefined, {nonNullable: true}),
        }),
      }),
    });

    this.form!.valueChanges.pipe(debounceTime(300)).subscribe(() => {
      this.error$.set(null);
    })
    // this.formValueChanges = toSignal(
    //   this.form!.valueChanges.pipe(debounceTime(300)),
    //   {initialValue: this.form?.getRawValue()}
    // );

    this.form!.controls['name'].addValidators(this.duplicateValidator);
    this.form!.patchValue(this.dialogData.entity);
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
    const updatedEntity: AppProtocol = {
      ...this.dialogData.entity,
      id: value.id,
      name: value.name,
      // showIntroduction: value.s,
      showInCalendar: value.showInCalendar,
      isDemo: value.isDemo,
      order: value.order,
      questionnaire: {
        repository: value.questionnaire.repository,
        name: value.questionnaire.name,
        avsc: value.questionnaire.avsc,
      },
      startText: {...this.dialogData.entity.startText, [this.dialogData.language]: value.startText.en},
      endText: {...this.dialogData.entity.endText, [this.dialogData.language]: value.endText.en},
      warn: {...this.dialogData.entity.warn, [this.dialogData.language]: value.warn.en},
      estimatedCompletionTime: value.estimatedCompletionTime,
      protocol: {
        repeatProtocol: value.protocol.repeatProtocol,
        repeatQuestionnaire: value.protocol.repeatQuestionnaire,
        reminders: {
          ...value.protocol.reminders,
          // title: {
          //   ...this.dialogData.entity.protocol.reminders?.title,
          //   [this.dialogData.language]: value.protocol.reminders.title.en
          // },
          // text: {
          //   ...this.dialogData.entity.protocol.reminders?.text,
          //   [this.dialogData.language]: value.protocol.reminders.text.en
          // }
        },
        clinicalProtocol: value.protocol.clinicalProtocol,
        notification: {
          title: {
            ...this.dialogData.entity.protocol.notification?.title,
            [this.dialogData.language]: value.protocol.notification.title.en
          },
          text: {
            ...this.dialogData.entity.protocol.notification?.text,
            [this.dialogData.language]: value.protocol.notification.text.en
          }
        },
        completionWindow: value.protocol.completionWindow,
      }
    };
    this.dialogActionEvent.emit({
      action: this.dialogData.mode,
      entity: updatedEntity, //{ ...this.dialogData.entity, ...value },
    });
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


  // LANGUAGES = LANGUAGES;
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
}
