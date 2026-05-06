import { Component } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MaterialModule } from 'src/app/material.module';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../../ui-components/shared/example-panel/example-panel.component';

@Component({
  selector: 'app-form-elements',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MaterialModule,
    PageHeaderComponent,
    ExamplePanelComponent,
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './elements.component.html',
})
export class AppFormElementsComponent {
  assigneeControl = new FormControl('');
  assignees = ['Ayesha Rahman', 'Sami Ahmed', 'Nora Khan', 'Tanvir Hasan'];
  selectedRole = 'manager';
  selectedDepartment = 'engineering';
  selectedStatus = 'active';
  selectedDate = new Date();
  rangeStart = new Date();
  rangeEnd = new Date(new Date().setDate(new Date().getDate() + 7));
  reminderDate = new Date(new Date().setDate(new Date().getDate() + 2));
  enabled = true;
  notifications = true;
  score = 68;

  inputHtml = `<mat-form-field appearance="outline">
  <mat-label>Full Name</mat-label>
  <input matInput placeholder="Ayesha Rahman" />
</mat-form-field>

<mat-form-field appearance="outline">
  <mat-label>Notes</mat-label>
  <textarea matInput rows="3"></textarea>
</mat-form-field>`;

  inputTs = `export class AppFormElementsComponent {}`;

  selectHtml = `<mat-form-field appearance="outline">
  <mat-label>Role</mat-label>
  <mat-select [(ngModel)]="selectedRole">
    <mat-option value="manager">Manager</mat-option>
  </mat-select>
</mat-form-field>`;

  selectTs = `selectedRole = 'manager';
selectedDepartment = 'engineering';`;

  autocompleteHtml = `<mat-form-field appearance="outline">
  <mat-label>Assignee</mat-label>
  <input matInput [formControl]="assigneeControl" [matAutocomplete]="auto" />
  <mat-autocomplete #auto="matAutocomplete">
    @for (assignee of assignees; track assignee) {
      <mat-option [value]="assignee">{{ assignee }}</mat-option>
    }
  </mat-autocomplete>
</mat-form-field>`;

  autocompleteTs = `assigneeControl = new FormControl('');
assignees = ['Ayesha Rahman', 'Sami Ahmed', 'Nora Khan', 'Tanvir Hasan'];`;

  checkboxRadioHtml = `<mat-checkbox [(ngModel)]="notifications">Notifications</mat-checkbox>

<mat-radio-group [(ngModel)]="selectedStatus">
  <mat-radio-button value="active">Active</mat-radio-button>
  <mat-radio-button value="paused">Paused</mat-radio-button>
</mat-radio-group>`;

  checkboxRadioTs = `notifications = true;
selectedStatus = 'active';`;

  datepickerHtml = `<mat-form-field appearance="outline">
  <mat-label>Choose date</mat-label>
  <input matInput [matDatepicker]="picker" [(ngModel)]="selectedDate" />
  <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>
  <mat-datepicker #picker></mat-datepicker>
</mat-form-field>`;

  datepickerTs = `selectedDate = new Date();`;

  dateRangeHtml = `<mat-form-field appearance="outline">
  <mat-label>Campaign range</mat-label>
  <mat-date-range-input [rangePicker]="rangePicker">
    <input matStartDate [(ngModel)]="rangeStart" />
    <input matEndDate [(ngModel)]="rangeEnd" />
  </mat-date-range-input>
  <mat-datepicker-toggle matIconSuffix [for]="rangePicker"></mat-datepicker-toggle>
  <mat-date-range-picker #rangePicker></mat-date-range-picker>
</mat-form-field>`;

  dateRangeTs = `rangeStart = new Date();
rangeEnd = new Date(new Date().setDate(new Date().getDate() + 7));`;

  sliderToggleHtml = `<mat-slide-toggle [(ngModel)]="enabled">Enabled</mat-slide-toggle>

<mat-slider min="0" max="100">
  <input matSliderThumb [(ngModel)]="score" />
</mat-slider>`;

  sliderToggleTs = `enabled = true;
score = 68;`;

  allElementsHtml = `<form>
  <!-- Inputs, select, autocomplete, datepicker, checkbox, radio, toggle, slider, buttons -->
</form>`;

  allElementsTs = `selectedRole = 'manager';
notifications = true;
selectedDate = new Date();
score = 68;`;
}
