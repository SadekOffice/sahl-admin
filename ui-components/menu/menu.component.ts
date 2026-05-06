import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { TablerIconsModule } from 'angular-tabler-icons';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../shared/example-panel/example-panel.component';

@Component({
  selector: 'app-menu',
  imports: [
    MatCardModule,
    MatMenuModule,
    MatIconModule,
    TablerIconsModule,
    MatButtonModule,
    PageHeaderComponent,
    ExamplePanelComponent,
  ],
  templateUrl: './menu.component.html',
})
export class AppMenuComponent {
  constructor() {}

  basicMenuHtml = `<button mat-flat-button color="primary" [matMenuTriggerFor]="menu">
  Actions
</button>

<mat-menu #menu="matMenu">
  <button mat-menu-item>View details</button>
  <button mat-menu-item>Duplicate</button>
</mat-menu>`;

  basicMenuTs = `export class AppMenuComponent {}`;

  iconMenuHtml = `<button mat-icon-button [matMenuTriggerFor]="menu" aria-label="More actions">
  <mat-icon>more_vert</mat-icon>
</button>

<mat-menu #menu="matMenu">
  <button mat-menu-item>
    <mat-icon>edit</mat-icon>
    <span>Edit</span>
  </button>
  <button mat-menu-item>
    <mat-icon>delete</mat-icon>
    <span>Delete</span>
  </button>
</mat-menu>`;

  iconMenuTs = `export class AppMenuComponent {}`;

  positionMenuHtml = `<button mat-stroked-button color="primary" [matMenuTriggerFor]="menu">
  Positioned
</button>

<mat-menu #menu="matMenu" xPosition="before" yPosition="below">
  <button mat-menu-item>Before</button>
  <button mat-menu-item>Below</button>
</mat-menu>`;

  positionMenuTs = `export class AppMenuComponent {}`;

  nestedMenuHtml = `<button mat-flat-button color="primary" [matMenuTriggerFor]="adminMenu">
  Admin Menu
</button>

<mat-menu #adminMenu="matMenu">
  <button mat-menu-item [matMenuTriggerFor]="userMenu">Users</button>
  <button mat-menu-item [matMenuTriggerFor]="reportMenu">Reports</button>
</mat-menu>`;

  nestedMenuTs = `export class AppMenuComponent {}`;

  disabledMenuHtml = `<mat-menu #menu="matMenu">
  <button mat-menu-item>Open</button>
  <button mat-menu-item disabled>Archive</button>
  <button mat-menu-item>Share</button>
</mat-menu>`;

  disabledMenuTs = `export class AppMenuComponent {}`;
}
