import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../../ui-components/shared/example-panel/example-panel.component';

@Component({
  selector: 'app-horizontal-form',
  imports: [FormsModule, MaterialModule, PageHeaderComponent, ExamplePanelComponent],
  templateUrl: './horizontal.component.html',
})
export class AppHorizontalFormComponent {
  form = {
    name: 'Tanvir Hasan',
    email: 'tanvir@company.io',
    role: 'Manager',
    status: 'Active',
  };

  horizontalHtml = `<div class="row align-items-center">
  <div class="col-md-3"><mat-label>Full Name</mat-label></div>
  <div class="col-md-9">
    <mat-form-field appearance="outline">
      <input matInput [(ngModel)]="form.name" />
    </mat-form-field>
  </div>
</div>`;

  horizontalTs = `form = {
  name: 'Tanvir Hasan',
  email: 'tanvir@company.io',
  role: 'Manager',
  status: 'Active',
};`;
}
