import { Component } from '@angular/core';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatButtonModule} from '@angular/material/button';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../shared/example-panel/example-panel.component';

@Component({
  selector: 'app-tooltips',
  imports: [
    MatFormFieldModule,
    MatSelectModule,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatTooltipModule,
    MatCardModule,
    MatInputModule,
    MatCheckboxModule,
    MatIconModule,
    PageHeaderComponent,
    ExamplePanelComponent,
  ],
  templateUrl: './tooltips.component.html',
})
export class AppTooltipsComponent {
  //  disabled
  disabled = new FormControl(false);

  // show and hide
  showDelay = new FormControl(1000);
  hideDelay2 = new FormControl(2000);

  // change message
  message = new FormControl('Info about the action');

  basicTooltipHtml = `<button
  mat-flat-button
  color="primary"
  matTooltip="Create a new record"
  matTooltipPosition="above">
  Create
</button>`;

  basicTooltipTs = `export class AppTooltipsComponent {}`;

  dynamicTooltipHtml = `<mat-form-field appearance="outline">
  <mat-label>Tooltip message</mat-label>
  <input matInput [formControl]="message" />
</mat-form-field>

<button mat-stroked-button color="primary" [matTooltip]="message.value || ''">
  Hover for custom message
</button>`;

  dynamicTooltipTs = `message = new FormControl('Info about the action');
disabled = new FormControl(false);`;

  positionTooltipHtml = `<button mat-stroked-button matTooltip="Shown above" matTooltipPosition="above">
  Above
</button>

<button mat-stroked-button matTooltip="Shown below" matTooltipPosition="below">
  Below
</button>`;

  positionTooltipTs = `export class AppTooltipsComponent {}`;

  delayTooltipHtml = `<button
  mat-flat-button
  matTooltip="Delayed tooltip"
  [matTooltipShowDelay]="showDelay.value || 0"
  [matTooltipHideDelay]="hideDelay2.value || 0">
  Hover with delay
</button>`;

  delayTooltipTs = `showDelay = new FormControl(1000);
hideDelay2 = new FormControl(2000);`;

  disabledTooltipHtml = `<mat-checkbox [formControl]="disabled">Disable tooltip</mat-checkbox>

<button mat-flat-button matTooltip="Tooltip can be disabled" [matTooltipDisabled]="disabled.value">
  Hover me
</button>`;

  disabledTooltipTs = `disabled = new FormControl(false);`;
}
