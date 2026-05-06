import { Component, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { MatCardModule } from '@angular/material/card';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../shared/example-panel/example-panel.component';

@Component({
  selector: 'app-badge',
  templateUrl: './badge.component.html',
  imports: [
    MatBadgeModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    PageHeaderComponent,
    ExamplePanelComponent,
  ],
})
export class AppBadgeComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}

  hidden = false;

  toggleBadgeVisibility() {
    this.hidden = !this.hidden;
  }

  textBadgeHtml = `<div matBadge="4" matBadgeOverlap="false" class="d-inline">
  Text with a badge
</div>`;

  textBadgeTs = `export class AppBadgeComponent {}`;

  sizeBadgeHtml = `<div matBadge="1" matBadgeSize="small" class="d-inline">
  Small badge
</div>

<div matBadge="1" matBadgeSize="large" class="d-inline">
  Large badge
</div>`;

  sizeBadgeTs = `export class AppBadgeComponent {}`;

  buttonBadgeHtml = `<button mat-flat-button color="primary" matBadge="8" matBadgeColor="accent">
  Review
</button>`;

  buttonBadgeTs = `export class AppBadgeComponent {}`;

  iconBadgeHtml = `<button mat-icon-button matBadge="6" matBadgeColor="warn">
  <mat-icon>notifications</mat-icon>
</button>`;

  iconBadgeTs = `export class AppBadgeComponent {}`;

  toggleBadgeHtml = `<button
  mat-stroked-button
  color="primary"
  matBadge="7"
  [matBadgeHidden]="hidden"
  (click)="toggleBadgeVisibility()">
  Toggle
</button>`;

  toggleBadgeTs = `hidden = false;

toggleBadgeVisibility() {
  this.hidden = !this.hidden;
}`;

  colorBadgeHtml = `<button mat-icon-button matBadge="3" matBadgeColor="primary">
  <mat-icon>task_alt</mat-icon>
</button>

<button mat-icon-button matBadge="2" matBadgeColor="accent">
  <mat-icon>chat</mat-icon>
</button>

<button mat-icon-button matBadge="1" matBadgeColor="warn">
  <mat-icon>priority_high</mat-icon>
</button>`;

  colorBadgeTs = `export class AppBadgeComponent {}`;

  positionBadgeHtml = `<button mat-flat-button matBadge="4" matBadgePosition="before">
  Before
</button>

<button mat-flat-button matBadge="4" matBadgePosition="after">
  After
</button>`;

  positionBadgeTs = `export class AppBadgeComponent {}`;

  overlapBadgeHtml = `<button mat-icon-button matBadge="9" matBadgeOverlap="true">
  <mat-icon>shopping_cart</mat-icon>
</button>

<button mat-icon-button matBadge="9" matBadgeOverlap="false">
  <mat-icon>shopping_cart</mat-icon>
</button>`;

  overlapBadgeTs = `export class AppBadgeComponent {}`;
}
