import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../shared/example-panel/example-panel.component';

@Component({
  selector: 'app-slide-toggle',
  imports: [FormsModule, MaterialModule, PageHeaderComponent, ExamplePanelComponent],
  templateUrl: './slide-toggle.component.html',
})
export class AppSlideToggleComponent {
  emailAlerts = true;
  autoApprove = false;
  maintenanceMode = false;
  compactMode = true;

  emailToggleHtml = `<mat-slide-toggle color="primary" [(ngModel)]="emailAlerts">
  Email alerts
</mat-slide-toggle>`;

  emailToggleTs = `emailAlerts = true;`;

  approveToggleHtml = `<mat-slide-toggle color="accent" [(ngModel)]="autoApprove">
  Auto approve
</mat-slide-toggle>`;

  approveToggleTs = `autoApprove = false;`;

  maintenanceToggleHtml = `<mat-slide-toggle color="warn" [(ngModel)]="maintenanceMode">
  Maintenance mode
</mat-slide-toggle>`;

  maintenanceToggleTs = `maintenanceMode = false;`;

  labelPositionHtml = `<mat-slide-toggle labelPosition="before" [(ngModel)]="compactMode">
  Compact mode
</mat-slide-toggle>`;

  labelPositionTs = `compactMode = true;`;

  disabledToggleHtml = `<mat-slide-toggle disabled checked>
  Locked setting
</mat-slide-toggle>`;

  disabledToggleTs = `export class AppSlideToggleComponent {}`;
}
