import { Component, inject } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MaterialModule } from 'src/app/material.module';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../shared/example-panel/example-panel.component';

@Component({
  selector: 'app-confirm-dialog-preview',
  imports: [MaterialModule],
  template: `
    <h2 mat-dialog-title>Archive user?</h2>
    <mat-dialog-content>
      This keeps the profile for audit history, but removes sign-in access.
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-flat-button color="primary" [mat-dialog-close]="true">Archive</button>
    </mat-dialog-actions>
  `,
})
export class ConfirmDialogPreviewComponent {}

@Component({
  selector: 'app-info-dialog-preview',
  imports: [MaterialModule],
  template: `
    <h2 mat-dialog-title>Invite sent</h2>
    <mat-dialog-content>
      The user will receive an email invitation with setup instructions.
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-flat-button color="primary" mat-dialog-close>Done</button>
    </mat-dialog-actions>
  `,
})
export class InfoDialogPreviewComponent {}

@Component({
  selector: 'app-panel-dialog-preview',
  imports: [MaterialModule],
  template: `
    <h2 mat-dialog-title>Create access request</h2>
    <mat-dialog-content>
      <div class="row">
        <div class="col-md-6">
          <mat-form-field appearance="outline" class="w-100">
            <mat-label>User</mat-label>
            <input matInput value="Ayesha Rahman" />
          </mat-form-field>
        </div>
        <div class="col-md-6">
          <mat-form-field appearance="outline" class="w-100">
            <mat-label>Role</mat-label>
            <mat-select value="manager">
              <mat-option value="admin">Admin</mat-option>
              <mat-option value="manager">Manager</mat-option>
              <mat-option value="viewer">Viewer</mat-option>
            </mat-select>
          </mat-form-field>
        </div>
      </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-flat-button color="primary" mat-dialog-close>Create</button>
    </mat-dialog-actions>
  `,
})
export class PanelDialogPreviewComponent {}

@Component({
  selector: 'app-dialog',
  imports: [MaterialModule, PageHeaderComponent, ExamplePanelComponent],
  templateUrl: './dialog.component.html',
})
export class AppDialogComponent {
  private readonly dialog = inject(MatDialog);
  result = 'No action yet';

  openDialog(): void {
    const dialogRef: MatDialogRef<ConfirmDialogPreviewComponent, boolean> =
      this.dialog.open(ConfirmDialogPreviewComponent, {
        width: '420px',
      });

    dialogRef.afterClosed().subscribe((confirmed) => {
      this.result = confirmed ? 'User archived' : 'Dialog cancelled';
    });
  }

  openInfoDialog(): void {
    this.dialog.open(InfoDialogPreviewComponent, {
      width: '380px',
    });
  }

  openPanelDialog(): void {
    this.dialog.open(PanelDialogPreviewComponent, {
      width: '720px',
      maxWidth: '95vw',
    });
  }

  htmlCode = `<button mat-flat-button color="primary" (click)="openDialog()">
  Open Dialog
</button>`;

  tsCode = `private readonly dialog = inject(MatDialog);

openDialog(): void {
  this.dialog.open(ConfirmDialogPreviewComponent, {
    width: '420px',
  });
}`;

  infoHtml = `<button mat-stroked-button color="primary" (click)="openInfoDialog()">
  Open Info Dialog
</button>`;

  infoTs = `openInfoDialog(): void {
  this.dialog.open(InfoDialogPreviewComponent, {
    width: '380px',
  });
}`;

  panelHtml = `<button mat-flat-button color="primary" (click)="openPanelDialog()">
  Open Form Dialog
</button>`;

  panelTs = `openPanelDialog(): void {
  this.dialog.open(PanelDialogPreviewComponent, {
    width: '720px',
    maxWidth: '95vw',
  });
}`;
}
