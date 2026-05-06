import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { ThemePalette } from '@angular/material/core';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import {
  CdkDrag,
  CdkDragDrop,
  CdkDropList,
  moveItemInArray,
} from '@angular/cdk/drag-drop';
import { MatCardModule } from '@angular/material/card';
import {
  MatChipEditedEvent,
  MatChipInputEvent,
  MatChipsModule,
} from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatButtonModule } from '@angular/material/button';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../shared/example-panel/example-panel.component';

export interface ChipColor {
  name: string;
  color: ThemePalette;
}

export interface Fruit {
  name: string;
}

export interface Vegetable {
  name: string;
}

@Component({
  selector: 'app-chips',
  templateUrl: './chips.component.html',
  styleUrls: ['./chips.component.scss'],
  imports: [
    MatFormFieldModule,
    MatChipsModule,
    MatIconModule,
    MatCardModule,
    CdkDropList,
    CdkDrag,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    PageHeaderComponent,
    ExamplePanelComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppChipsComponent {
  // drag n drop
  readonly vegetables = signal<Vegetable[]>([
    { name: 'apple' },
    { name: 'banana' },
    { name: 'strawberry' },
    { name: 'orange' },
    { name: 'kiwi' },
    { name: 'cherry' },
  ]);

  drop(event: CdkDragDrop<Vegetable[]>) {
    this.vegetables.update((vegetables) => {
      moveItemInArray(vegetables, event.previousIndex, event.currentIndex);
      return [...vegetables];
    });
  }

  //
  // Stacked
  //
  availableColors: ChipColor[] = [
    { name: 'Primary', color: 'primary' },
    { name: 'Accent', color: 'accent' },
    { name: 'Warn', color: 'warn' },
  ];

  //
  //  chips with input
  //
  addOnBlur = true;
  readonly separatorKeysCodes = [ENTER, COMMA] as const;
  fruits: Fruit[] = [{ name: 'Lemon' }, { name: 'Lime' }, { name: 'Apple' }];

  add(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();

    // Add our fruit
    if (value) {
      this.fruits.push({ name: value });
    }

    // Clear the input value
    event.chipInput!.clear();
  }

  remove(fruit: Fruit): void {
    const index = this.fruits.indexOf(fruit);

    if (index >= 0) {
      this.fruits.splice(index, 1);
    }
  }

  edit(fruit: Fruit, event: MatChipEditedEvent) {
    const value = event.value.trim();

    // Remove fruit if it no longer has a name
    if (!value) {
      this.remove(fruit);
      return;
    }

    // Edit existing fruit
    const index = this.fruits.indexOf(fruit);
    if (index >= 0) {
      this.fruits[index].name = value;
    }
  }

  // form control

  readonly keywords = signal(['angular', 'how-to', 'tutorial', 'accessibility']);
  readonly formControl = new FormControl(['angular']);
  selectedPriority = 'High';
  statuses = ['Draft', 'In review', 'Approved', 'Published'];

  announcer = inject(LiveAnnouncer);

  removeKeyword(keyword: string) {
    this.keywords.update(keywords => {
      const index = keywords.indexOf(keyword);
      if (index < 0) {
        return keywords;
      }

      keywords.splice(index, 1);
      this.announcer.announce(`removed ${keyword}`);
      return [...keywords];
    });
  }

  addForm(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();

    // Add our keyword
    if (value) {
      this.keywords.update(keywords => [...keywords, value]);
    }

    // Clear the input value
    event.chipInput!.clear();
  }

  colorChipsHtml = `<mat-chip-set>
  <mat-chip color="primary" highlighted>Active</mat-chip>
  <mat-chip color="accent" highlighted>Invited</mat-chip>
  <mat-chip color="warn" highlighted>Blocked</mat-chip>
</mat-chip-set>`;

  colorChipsTs = `availableColors = [
  { name: 'Primary', color: 'primary' },
  { name: 'Accent', color: 'accent' },
  { name: 'Warn', color: 'warn' },
];`;

  editableChipsHtml = `<mat-form-field appearance="outline">
  <mat-chip-grid #chipGrid>
    @for (fruit of fruits; track fruit.name) {
      <mat-chip-row (removed)="remove(fruit)">
        {{ fruit.name }}
        <button matChipRemove><mat-icon>cancel</mat-icon></button>
      </mat-chip-row>
    }
  </mat-chip-grid>
  <input [matChipInputFor]="chipGrid" (matChipInputTokenEnd)="add($event)" />
</mat-form-field>`;

  editableChipsTs = `fruits = [{ name: 'Lemon' }, { name: 'Lime' }, { name: 'Apple' }];

add(event: MatChipInputEvent): void {
  const value = (event.value || '').trim();
  if (value) {
    this.fruits.push({ name: value });
  }
  event.chipInput!.clear();
}

remove(fruit: Fruit): void {
  const index = this.fruits.indexOf(fruit);
  if (index >= 0) {
    this.fruits.splice(index, 1);
  }
}`;

  dragChipsHtml = `<mat-chip-set cdkDropList cdkDropListOrientation="horizontal" (cdkDropListDropped)="drop($event)">
  @for (vegetable of vegetables(); track vegetable.name) {
    <mat-chip cdkDrag>{{ vegetable.name }}</mat-chip>
  }
</mat-chip-set>`;

  dragChipsTs = `readonly vegetables = signal([
  { name: 'apple' },
  { name: 'banana' },
  { name: 'strawberry' },
]);

drop(event: CdkDragDrop<Vegetable[]>) {
  this.vegetables.update((vegetables) => {
    moveItemInArray(vegetables, event.previousIndex, event.currentIndex);
    return [...vegetables];
  });
}`;

  optionChipsHtml = `<mat-chip-listbox [(ngModel)]="selectedPriority">
  <mat-chip-option value="Low">Low</mat-chip-option>
  <mat-chip-option value="Medium">Medium</mat-chip-option>
  <mat-chip-option value="High">High</mat-chip-option>
</mat-chip-listbox>`;

  optionChipsTs = `selectedPriority = 'High';`;

  disabledChipsHtml = `<mat-chip-set>
  <mat-chip>Active</mat-chip>
  <mat-chip disabled>Disabled</mat-chip>
  <mat-chip>Available</mat-chip>
</mat-chip-set>`;

  disabledChipsTs = `export class AppChipsComponent {}`;

  keywordChipsHtml = `<mat-form-field appearance="outline">
  <mat-chip-grid #keywordGrid>
    @for (keyword of keywords(); track keyword) {
      <mat-chip-row (removed)="removeKeyword(keyword)">
        {{ keyword }}
        <button matChipRemove><mat-icon>cancel</mat-icon></button>
      </mat-chip-row>
    }
  </mat-chip-grid>
</mat-form-field>`;

  keywordChipsTs = `readonly keywords = signal(['angular', 'how-to', 'tutorial']);

removeKeyword(keyword: string) {
  this.keywords.update((keywords) => keywords.filter((item) => item !== keyword));
}`;
}
