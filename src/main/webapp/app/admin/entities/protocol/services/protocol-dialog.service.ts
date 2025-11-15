import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {DialogMode} from '../../../enums/dialog';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import {HttpErrorResponse} from '@angular/common/http';
import {ActivatedRoute, Router} from '@angular/router';
import {Observable, of} from 'rxjs';
import {AppProtocol} from "../models/protocol";
import {ProtocolService} from "./protocol.service";
import {ProtocolDialogComponent} from "../containers/protocol-all-langs-dialog/protocol-dialog.component";
import {AppConfig} from "../../config/models/config";
import {
  ConfigPublishDialogComponent
} from "../../config/containers/config-publish-dialog/config-publish-dialog.component";

export interface UpdateTrigger {
  mode: DialogMode | string;
  entity?: AppProtocol;
}

@Injectable({providedIn: 'root'})
export class ProtocolDialogService {
  private entityService = inject(ProtocolService);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private dialog = inject(MatDialog);

  dialogUpdateEvent$: WritableSignal<UpdateTrigger | undefined> = signal(undefined);

  openDialog(mode: DialogMode, entity: AppProtocol | undefined, entities: AppProtocol[]) {
    if (mode !== DialogMode.ADD && !entity) {
      this.clearFragmentUrl();
      return;
    }

    const dialogRef = this.createDialogRef(mode, entity, entities);

    const dialogActionSubscription = dialogRef.componentInstance.dialogActionEvent.subscribe({
      next: (value: { action: DialogMode; entity: AppProtocol }) => {
        this.dialogUpdateEvent$.set({mode, entity: entity ? value.entity : this.entityService.toAppModel(value.entity)});
        dialogRef.close();
        // this.processDialogAction(value.action, value.entity).subscribe({
        //   next: (res) => {
        //     const entity = res ?? value.entity;
        //     this.dialogUpdateEvent$.set({mode, entity: {...entity}})
        //     dialogRef.close();
        //   },
        //   error: (error: HttpErrorResponse) => dialogRef.componentInstance.errorHappened(error),
        // });
      }
    });

    dialogRef.afterClosed().subscribe(() => {
      dialogActionSubscription.unsubscribe();
    });
  }

  // private processDialogAction(actionType: DialogMode, entity: AppProtocol): Observable<AppProtocol | void> {
  //   switch (actionType) {
  //     case DialogMode.ADD:
  //       return this.entityService.add(entity);
  //     case DialogMode.EDIT:
  //       return this.entityService.update(entity);
  //     case DialogMode.DELETE:
  //       return this.entityService.delete(entity);
  //     default:
  //       this.clearFragmentUrl();
  //       return of();
  //   }
  // }

  clearFragmentUrl() {
    this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParamsHandling: 'preserve',
      fragment: undefined // Explicitly remove the fragment
    }).then();
  }

  createDialogRef(mode: DialogMode, entity: AppProtocol | undefined, entities: AppProtocol[]): MatDialogRef<ProtocolDialogComponent> {
    switch (mode) {
      case DialogMode.DELETE:
        return this.dialog.open(ProtocolDialogComponent, {
          data: {mode, entity, entities},
          width: '50%',
          hasBackdrop: true,
          disableClose: true,
          autoFocus: false,
          restoreFocus: false
        });
      default:
        return this.dialog.open(ProtocolDialogComponent, {
          data: {mode, entity, entities},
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

  openPublishDialog(mode: "publish" | "discard", entities: AppProtocol[], clientId: string, projectId?: string, subjectId?: string) {
    const dialogRef = this.createPublishDialogRef(mode, entities);

    const dialogActionSubscription = dialogRef.componentInstance.dialogActionEvent.subscribe({
      next: (value: { action: DialogMode | string; entity: AppConfig }) => {
        if (value.action === 'publish') {
          if (entities) {
            this.entityService.publish1(entities, clientId, projectId, subjectId).subscribe({
              next: (res) => {
                this.dialogUpdateEvent$.set({mode: 'published', entity: undefined});
                dialogRef.close();
              },
              error: (error: HttpErrorResponse) => dialogRef.componentInstance.errorHappened(error),
            })
          }
        } else if (value.action === 'discard') {
          this.dialogUpdateEvent$.set({mode: 'discarded', entity: undefined});
          dialogRef.close();
        }
      }
    });

    dialogRef.afterClosed().subscribe(() => {
      dialogActionSubscription.unsubscribe();
    });
  }

  createPublishDialogRef(mode: "publish" | "discard", entities?: AppProtocol[]): MatDialogRef<ConfigPublishDialogComponent> {
    return this.dialog.open(ConfigPublishDialogComponent, {
      data: {mode, entities},
      // panelClass: 'tailwind-slide-panel',
      width: '50%',
      // height: '100vh',
      // position: {right: '0'},
      hasBackdrop: true,
      disableClose: true,
      autoFocus: false,
      restoreFocus: false
    });
  }
}
