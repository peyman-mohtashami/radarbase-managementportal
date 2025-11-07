import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {DialogMode} from '../../../enums/dialog';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import {HttpErrorResponse} from '@angular/common/http';
import {ActivatedRoute, Router} from '@angular/router';
import {Observable, of} from 'rxjs';
import {AppQuestionnaire} from "../models/questionnaire";
import {QuestionnaireService} from "./questionnaire.service";
import {QuestionnaireDialogComponent} from "../containers/questionnaire-dialog/questionnaire-dialog.component";

export interface UpdateTrigger {
  mode: DialogMode;
  entity: AppQuestionnaire;
}

@Injectable({providedIn: 'root'})
export class QuestionnaireDialogService {
  private entityService = inject(QuestionnaireService);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private dialog = inject(MatDialog);

  dialogUpdateEvent$: WritableSignal<UpdateTrigger | undefined> = signal(undefined);

  openDialog(mode: DialogMode, entity: AppQuestionnaire | undefined, entities: AppQuestionnaire[], language: string = 'en') {
    if (mode !== DialogMode.ADD && !entity) {
      this.clearFragmentUrl();
      return;
    }

    const dialogRef = this.createDialogRef(mode, entity, entities, language);

    const dialogActionSubscription = dialogRef.componentInstance.dialogActionEvent.subscribe({
      next: (value: { action: DialogMode; entity: AppQuestionnaire }) => {
        this.processDialogAction(value.action, value.entity).subscribe({
          next: (res) => {
            const entity = res ?? value.entity;
            this.dialogUpdateEvent$.set({mode, entity: {...entity}})
            dialogRef.close();
          },
          error: (error: HttpErrorResponse) => dialogRef.componentInstance.errorHappened(error),
        });
      }
    });

    dialogRef.afterClosed().subscribe(() => {
      dialogActionSubscription.unsubscribe();
    });
  }

  private processDialogAction(actionType: DialogMode, entity: AppQuestionnaire): Observable<AppQuestionnaire | void> {
    switch (actionType) {
      case DialogMode.ADD:
        return this.entityService.add(entity);
      case DialogMode.EDIT:
        return this.entityService.update(entity);
      case DialogMode.DELETE:
        return this.entityService.delete(entity);
      default:
        this.clearFragmentUrl();
        return of();
    }
  }

  clearFragmentUrl() {
    this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParamsHandling: 'preserve',
      fragment: undefined // Explicitly remove the fragment
    }).then();
  }

  createDialogRef(mode: DialogMode, entity: AppQuestionnaire | undefined, entities: AppQuestionnaire[], language: string): MatDialogRef<QuestionnaireDialogComponent> {
    switch (mode) {
      case DialogMode.DELETE:
        return this.dialog.open(QuestionnaireDialogComponent, {
          data: {mode, entity, entities, language},
          width: '50%',
          hasBackdrop: true,
          disableClose: true,
          autoFocus: false,
          restoreFocus: false
        });
      default:
        return this.dialog.open(QuestionnaireDialogComponent, {
          data: {mode, entity, entities, language},
          panelClass: 'tailwind-slide-panel',
          width: '80%',
          height: '100vh',
          position: {right: '0'},
          hasBackdrop: true,
          disableClose: true,
          autoFocus: false,
          restoreFocus: false
        });
    }

  }
}
