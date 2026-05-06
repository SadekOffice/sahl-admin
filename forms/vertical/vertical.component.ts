import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MaterialModule } from 'src/app/material.module';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../../ui-components/shared/example-panel/example-panel.component';

@Component({
  selector: 'app-vertical-form',
  imports: [FormsModule, MaterialModule, PageHeaderComponent, ExamplePanelComponent],
  providers: [provideNativeDateAdapter()],
  templateUrl: './vertical.component.html',
})
export class AppVerticalFormComponent {
  form = {
    name: 'Nora Khan',
    email: 'nora@company.io',
    role: 'Editor',
    date: new Date(),
    notes: '',
    active: true,
  };

  verticalHtml = `<form>
  <mat-form-field appearance="outline">
    <mat-label>Full Name</mat-label>
    <input matInput [(ngModel)]="form.name" name="name" />
  </mat-form-field>
</form>`;

  verticalTs = `form = {
  name: 'Nora Khan',
  email: 'nora@company.io',
  role: 'Editor',
  date: new Date(),
  active: true,
};`;

  accountHtml = `<form>
  <!-- Account fields stacked vertically for focused entry -->
</form>`;

  accountTs = this.verticalTs;
}
