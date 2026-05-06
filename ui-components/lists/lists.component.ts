import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import {MatIconModule} from '@angular/material/icon';
import {DatePipe} from '@angular/common';
import { MaterialModule } from 'src/app/material.module';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../shared/example-panel/example-panel.component';


export interface Section {
  name: string;
  updated: Date;
}

@Component({
  selector: 'app-lists',
  imports: [
    MatListModule,
    MatCardModule,
    DatePipe,
    MatIconModule,
    MaterialModule,
    PageHeaderComponent,
    ExamplePanelComponent,
  ],
  templateUrl: './lists.component.html',
})
export class AppListsComponent {
  constructor() {}

  typesOfShoes: string[] = ['Loafers', 'Sneakers'];
  tasks = [
    { title: 'Approve finance role', owner: 'Ayesha', status: 'Due today' },
    { title: 'Review permissions', owner: 'Sami', status: 'Tomorrow' },
    { title: 'Publish audit report', owner: 'Nora', status: 'Friday' },
  ];

  folders: Section[] = [
    {
      name: 'Photos',
      updated: new Date('1/1/25'),
    },
    {
      name: 'Recipes',
      updated: new Date('1/17/25'),
    },
    {
      name: 'Work',
      updated: new Date('1/28/25'),
    },
  ];
  notes: Section[] = [
    {
      name: 'Vacation Itinerary',
      updated: new Date('2/20/25'),
    },
    {
      name: 'Kitchen Remodel',
      updated: new Date('1/18/25'),
    },
  ];

  basicListHtml = `<mat-list role="list">
  <mat-list-item role="listitem">Item 1</mat-list-item>
  <mat-list-item role="listitem">Item 2</mat-list-item>
  <mat-list-item role="listitem">Item 3</mat-list-item>
</mat-list>`;

  basicListTs = `export class AppListsComponent {}`;

  twoLineListHtml = `<mat-list>
  <mat-list-item>
    <span matListItemTitle>Title</span>
    <span matListItemLine>Second line</span>
  </mat-list-item>
</mat-list>`;

  twoLineListTs = `export class AppListsComponent {}`;

  sectionListHtml = `<mat-list>
  <div mat-subheader>Folders</div>
  @for (folder of folders; track folder.name) {
    <mat-list-item>
      <mat-icon matListItemIcon>folder</mat-icon>
      <div matListItemTitle>{{ folder.name }}</div>
      <div matListItemLine>{{ folder.updated | date }}</div>
    </mat-list-item>
  }
</mat-list>`;

  sectionListTs = `folders = [
  { name: 'Photos', updated: new Date('1/1/25') },
  { name: 'Recipes', updated: new Date('1/17/25') },
  { name: 'Work', updated: new Date('1/28/25') },
];`;

  selectionListHtml = `<mat-selection-list #shoes>
  @for (shoe of typesOfShoes; track shoe) {
    <mat-list-option>{{ shoe }}</mat-list-option>
  }
</mat-selection-list>

<p>Selected: {{ shoes.selectedOptions.selected.length }}</p>`;

  selectionListTs = `typesOfShoes = ['Loafers', 'Sneakers'];`;

  actionListHtml = `<mat-list>
  @for (task of tasks; track task.title) {
    <mat-list-item>
      <mat-icon matListItemIcon>task_alt</mat-icon>
      <div matListItemTitle>{{ task.title }}</div>
      <button mat-icon-button matListItemMeta><mat-icon>more_vert</mat-icon></button>
    </mat-list-item>
  }
</mat-list>`;

  actionListTs = `tasks = [
  { title: 'Approve finance role', owner: 'Ayesha', status: 'Due today' },
  { title: 'Review permissions', owner: 'Sami', status: 'Tomorrow' },
];`;

  navListHtml = `<mat-nav-list>
  <a mat-list-item href="#">
    <mat-icon matListItemIcon>dashboard</mat-icon>
    <span matListItemTitle>Dashboard</span>
  </a>
</mat-nav-list>`;

  navListTs = `export class AppListsComponent {}`;
}
