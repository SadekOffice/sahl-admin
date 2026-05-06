import { Component } from '@angular/core';
import { MaterialModule } from 'src/app/material.module';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../shared/example-panel/example-panel.component';

@Component({
  selector: 'app-tabs',
  imports: [MaterialModule, PageHeaderComponent, ExamplePanelComponent],
  templateUrl: './tabs.component.html',
})
export class AppTabsComponent {
  selectedIndex = 0;
  dynamicTabs = ['Overview', 'Members', 'Audit'];

  htmlCode = `<mat-tab-group>
  <mat-tab label="Overview">Overview content</mat-tab>
  <mat-tab label="Activity">Activity content</mat-tab>
  <mat-tab label="Settings">Settings content</mat-tab>
</mat-tab-group>`;

  tsCode = `export class AppTabsComponent {}`;

  dynamicHtml = `<mat-tab-group [(selectedIndex)]="selectedIndex">
  @for (tab of dynamicTabs; track tab) {
    <mat-tab [label]="tab">{{ tab }} content</mat-tab>
  }
</mat-tab-group>`;

  dynamicTs = `selectedIndex = 0;
dynamicTabs = ['Overview', 'Members', 'Audit'];`;

  iconHtml = `<mat-tab-group>
  <mat-tab>
    <ng-template mat-tab-label>
      <mat-icon>person</mat-icon>
      Profile
    </ng-template>
  </mat-tab>
</mat-tab-group>`;

  iconTs = `export class AppTabsComponent {}`;

  disabledHtml = `<mat-tab-group>
  <mat-tab label="Active"></mat-tab>
  <mat-tab label="Disabled" disabled></mat-tab>
</mat-tab-group>`;

  disabledTs = `export class AppTabsComponent {}`;
}
