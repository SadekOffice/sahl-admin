import { Component, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MaterialModule } from 'src/app/material.module';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../shared/example-panel/example-panel.component';

type ToastType = 'success' | 'warning' | 'error';

@Component({
  selector: 'app-toastr',
  imports: [MaterialModule, PageHeaderComponent, ExamplePanelComponent],
  templateUrl: './toastr.component.html',
})
export class AppToastrComponent {
  private readonly snackBar = inject(MatSnackBar);

  showToast(type: ToastType): void {
    const messages: Record<ToastType, string> = {
      success: 'User invitation sent',
      warning: 'Storage limit is almost reached',
      error: 'Unable to save changes',
    };

    this.snackBar.open(messages[type], 'Close', {
      duration: 4000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
    });
  }

  showPersistentToast(): void {
    this.snackBar.open('Session timeout warning', 'Extend session', {
      horizontalPosition: 'end',
      verticalPosition: 'top',
    });
  }

  showBottomToast(): void {
    this.snackBar.open('Export started in the background', 'Close', {
      duration: 3500,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
    });
  }

  successToastHtml = `<button mat-flat-button color="primary" (click)="showToast('success')">
  Success Toast
</button>`;

  successToastTs = `showToast(type: 'success' | 'warning' | 'error'): void {
  this.snackBar.open(message, 'Close', {
    duration: 4000,
    horizontalPosition: 'end',
    verticalPosition: 'top',
  });
}`;

  warningToastHtml = `<button mat-flat-button color="accent" (click)="showToast('warning')">
  Warning Toast
</button>`;

  warningToastTs = this.successToastTs;

  errorToastHtml = `<button mat-flat-button color="warn" (click)="showToast('error')">
  Error Toast
</button>`;

  errorToastTs = this.successToastTs;

  persistentToastHtml = `<button mat-stroked-button color="warn" (click)="showPersistentToast()">
  Persistent Toast
</button>`;

  persistentToastTs = `showPersistentToast(): void {
  this.snackBar.open('Session timeout warning', 'Extend session', {
    horizontalPosition: 'end',
    verticalPosition: 'top',
  });
}`;

  bottomToastHtml = `<button mat-stroked-button color="primary" (click)="showBottomToast()">
  Bottom Toast
</button>`;

  bottomToastTs = `showBottomToast(): void {
  this.snackBar.open('Export started in the background', 'Close', {
    duration: 3500,
    horizontalPosition: 'center',
    verticalPosition: 'bottom',
  });
}`;
}
