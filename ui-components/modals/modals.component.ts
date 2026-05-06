import { Component, TemplateRef, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MaterialModule } from 'src/app/material.module';
import { ModalsComponent as SharedModal } from 'src/app/shared/components/modals/modals.component';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../shared/example-panel/example-panel.component';

@Component({
  selector: 'app-ui-modals',
  imports: [
    FormsModule,
    MaterialModule,
    PageHeaderComponent,
    ExamplePanelComponent,
  ],
  templateUrl: './modals.component.html',
})
export class AppUiModalsComponent {
  private readonly dialog = inject(MatDialog);

  userForm = {
    name: 'Alex Johnson',
    email: 'alex@company.io',
    role: 'Manager',
    department: 'Engineering',
  };

  settingsForm = {
    emailAlerts: true,
    twoFactor: false,
    visibility: 'Team',
  };

  requestForm = {
    requester: 'Ayesha Rahman',
    accessType: 'Finance reports',
    priority: 'Medium',
    reason: 'Quarterly audit preparation',
  };

  lastAction = 'No modal submitted yet';

  openTemplateModal(
    template: TemplateRef<unknown>,
    config: {
      title: string;
      subTitle: string;
      headerIcon: string;
      submitLabel?: string;
      cancelLabel?: string;
      width?: string;
      maxWidth?: string;
    },
  ): void {
    this.dialog.open(SharedModal, {
      width: config.width || '520px',
      maxWidth: config.maxWidth || '95vw',
      data: {
        title: config.title,
        subTitle: config.subTitle,
        headerIcon: config.headerIcon,
        submitLabel: config.submitLabel,
        cancelLabel: config.cancelLabel,
        template,
      },
    }).afterClosed().subscribe((result) => {
      if (result === 'confirmed') {
        this.lastAction = `${config.title} submitted`;
      }
    });
  }

  basicModalHtml = `<button mat-flat-button color="primary" (click)="openTemplateModal(infoTemplate, config)">
  Open Modal
</button>

<ng-template #infoTemplate>
  <p>Use shared modal content here.</p>
</ng-template>`;

  basicModalTs = `openTemplateModal(template: TemplateRef<unknown>, config: ModalConfig): void {
  this.dialog.open(SharedModal, {
    width: '520px',
    data: { ...config, template },
  });
}`;

  formModalHtml = `<button mat-flat-button color="primary" (click)="openTemplateModal(userFormTemplate, config)">
  Edit User
</button>

<ng-template #userFormTemplate>
  <mat-form-field appearance="outline">
    <mat-label>Full Name</mat-label>
    <input matInput [(ngModel)]="userForm.name" />
  </mat-form-field>
</ng-template>`;

  formModalTs = `userForm = {
  name: 'Alex Johnson',
  email: 'alex@company.io',
  role: 'Manager',
  department: 'Engineering',
};`;

  settingsModalHtml = `<ng-template #settingsTemplate>
  <mat-slide-toggle [(ngModel)]="settingsForm.emailAlerts">Email alerts</mat-slide-toggle>
  <mat-slide-toggle [(ngModel)]="settingsForm.twoFactor">Two factor</mat-slide-toggle>
</ng-template>`;

  settingsModalTs = `settingsForm = {
  emailAlerts: true,
  twoFactor: false,
  visibility: 'Team',
};`;

  confirmModalHtml = `<ng-template #confirmTemplate>
  <p>This action removes access but keeps audit history.</p>
</ng-template>`;

  confirmModalTs = `this.dialog.open(SharedModal, {
  data: {
    title: 'Deactivate user',
    submitLabel: 'Deactivate',
    template,
  },
});`;

  wideModalHtml = `<ng-template #requestTemplate>
  <div class="row">
    <div class="col-md-6">Requester field</div>
    <div class="col-md-6">Access type field</div>
  </div>
</ng-template>`;

  wideModalTs = `this.dialog.open(SharedModal, {
  width: '760px',
  maxWidth: '95vw',
  data: { title: 'Access request', template },
});`;
}
