import { Component } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../shared/example-panel/example-panel.component';
import { MaterialModule } from 'src/app/material.module';

interface Food {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-forms',
  imports: [
    MatFormFieldModule,
    MatSelectModule,
    FormsModule,
    ReactiveFormsModule,
    MatRadioModule,
    MatButtonModule,
    MatCardModule,
    MatInputModule,
    MatCheckboxModule,
    MaterialModule,
    PageHeaderComponent,
    ExamplePanelComponent,
  ],
  templateUrl: './forms.component.html',
})
export class AppFormsComponent {
  country: Food[] = [
    { value: 'steak-0', viewValue: 'USA' },
    { value: 'pizza-1', viewValue: 'India' },
    { value: 'tacos-2', viewValue: 'France' },
    { value: 'tacos-3', viewValue: 'UK' },
  ];

  selectedCountry = this.country[2].value;

  city: Food[] = [
    { value: 'steak-0', viewValue: 'Mexico' },
    { value: 'pizza-1', viewValue: 'Mumbai' },
    { value: 'tacos-2', viewValue: 'Tokyo' },
    { value: 'tacos-3', viewValue: 'New York' },
  ];

  selectedCity = this.city[1].value;

  state: Food[] = [
    { value: 'steak-0', viewValue: 'Cuba' },
    { value: 'pizza-1', viewValue: 'Djibouti' },
    { value: 'tacos-2', viewValue: 'Bulgaria' },
    { value: 'tacos-3', viewValue: 'Cabo Verde' },
  ];

  selectedState = this.state[3].value;
  selectedRole = 'admin';
  notificationChannel = 'email';
  assigneeControl = new FormControl('');
  assignees = ['Ayesha Rahman', 'Sami Ahmed', 'Nora Khan', 'Tanvir Hasan'];

  inputHtml = `<mat-form-field appearance="outline">
  <mat-label>Full Name</mat-label>
  <input matInput placeholder="Enter full name" />
</mat-form-field>

<mat-form-field appearance="outline">
  <mat-label>Email</mat-label>
  <input matInput type="email" placeholder="name@company.com" />
</mat-form-field>`;

  inputTs = `export class AppFormsComponent {}`;

  selectHtml = `<mat-form-field appearance="outline">
  <mat-label>Country</mat-label>
  <mat-select [(value)]="selectedCountry">
    @for (option of country; track option.value) {
      <mat-option [value]="option.value">{{ option.viewValue }}</mat-option>
    }
  </mat-select>
</mat-form-field>`;

  selectTs = `country = [
  { value: 'usa', viewValue: 'USA' },
  { value: 'india', viewValue: 'India' },
  { value: 'france', viewValue: 'France' },
];

selectedCountry = this.country[0].value;`;

  checkboxHtml = `<mat-checkbox color="primary">Send welcome email</mat-checkbox>

<button mat-flat-button color="primary">Submit</button>
<button mat-stroked-button color="warn">Cancel</button>`;

  checkboxTs = `export class AppFormsComponent {}`;

  textareaHtml = `<mat-form-field appearance="outline">
  <mat-label>Notes</mat-label>
  <textarea matInput rows="4" placeholder="Add internal notes"></textarea>
</mat-form-field>`;

  textareaTs = `export class AppFormsComponent {}`;

  radioHtml = `<mat-radio-group [(ngModel)]="selectedRole">
  <mat-radio-button value="admin">Admin</mat-radio-button>
  <mat-radio-button value="manager">Manager</mat-radio-button>
  <mat-radio-button value="viewer">Viewer</mat-radio-button>
</mat-radio-group>`;

  radioTs = `selectedRole = 'admin';`;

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

  prefixSuffixHtml = `<mat-form-field appearance="outline">
  <mat-label>Budget</mat-label>
  <span matTextPrefix>$&nbsp;</span>
  <input matInput type="number" value="2500" />
  <span matTextSuffix>.00</span>
</mat-form-field>`;

  prefixSuffixTs = `export class AppFormsComponent {}`;
}
