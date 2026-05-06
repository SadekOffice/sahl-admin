import { Component, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MaterialModule } from 'src/app/material.module';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../shared/example-panel/example-panel.component';

@Component({
  selector: 'app-snackbar',
  imports: [MaterialModule, PageHeaderComponent, ExamplePanelComponent],
  templateUrl: './snackbar.component.html',
})
export class AppSnackbarComponent {
  private readonly snackBar = inject(MatSnackBar);
  horizontalPosition: 'start' | 'center' | 'end' | 'left' | 'right' = 'end';
  verticalPosition: 'top' | 'bottom' = 'bottom';

  openSnackBar(): void {
    this.snackBar.open('Profile updated successfully', 'Dismiss', {
      duration: 3500,
      horizontalPosition: 'end',
      verticalPosition: 'bottom',
    });
  }

  openActionSnackBar(): void {
    const ref = this.snackBar.open('Draft saved', 'Undo', {
      duration: 5000,
      horizontalPosition: 'end',
      verticalPosition: 'bottom',
    });

    ref.onAction().subscribe(() => {
      this.snackBar.open('Save undone', 'Close', { duration: 2500 });
    });
  }

  openPositionedSnackBar(): void {
    this.snackBar.open('Position changed', 'Close', {
      duration: 3000,
      horizontalPosition: this.horizontalPosition,
      verticalPosition: this.verticalPosition,
    });
  }

  htmlCode = `<button mat-flat-button color="primary" (click)="openSnackBar()">
  Show Snackbar
</button>`;

  tsCode = `private readonly snackBar = inject(MatSnackBar);

openSnackBar(): void {
  this.snackBar.open('Profile updated successfully', 'Dismiss', {
    duration: 3500,
    horizontalPosition: 'end',
    verticalPosition: 'bottom',
  });
}`;

  actionHtml = `<button mat-flat-button color="primary" (click)="openActionSnackBar()">
  Show With Action
</button>`;

  actionTs = `openActionSnackBar(): void {
  const ref = this.snackBar.open('Draft saved', 'Undo', { duration: 5000 });
  ref.onAction().subscribe(() => this.snackBar.open('Save undone', 'Close'));
}`;

  positionHtml = `<button mat-flat-button color="primary" (click)="openPositionedSnackBar()">
  Show Positioned
</button>`;

  positionTs = `horizontalPosition = 'end';
verticalPosition = 'bottom';

openPositionedSnackBar(): void {
  this.snackBar.open('Position changed', 'Close', {
    horizontalPosition: this.horizontalPosition,
    verticalPosition: this.verticalPosition,
  });
}`;
}
