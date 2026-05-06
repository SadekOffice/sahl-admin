import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../shared/example-panel/example-panel.component';

@Component({
  selector: 'app-slider',
  imports: [FormsModule, MaterialModule, PageHeaderComponent, ExamplePanelComponent],
  templateUrl: './slider.component.html',
})
export class AppSliderComponent {
  priority = 64;
  budget = 4200;
  minAccess = 20;
  maxAccess = 80;

  prioritySliderHtml = `<mat-slider min="0" max="100" step="1" discrete>
  <input matSliderThumb [(ngModel)]="priority" />
</mat-slider>`;

  prioritySliderTs = `priority = 64;`;

  budgetSliderHtml = `<mat-slider min="1000" max="10000" step="100" discrete>
  <input matSliderThumb [(ngModel)]="budget" />
</mat-slider>`;

  budgetSliderTs = `budget = 4200;`;

  rangeSliderHtml = `<mat-slider min="0" max="100" step="5">
  <input matSliderStartThumb [(ngModel)]="minAccess" />
  <input matSliderEndThumb [(ngModel)]="maxAccess" />
</mat-slider>`;

  rangeSliderTs = `minAccess = 20;
maxAccess = 80;`;

  disabledSliderHtml = `<mat-slider min="0" max="100" disabled>
  <input matSliderThumb value="45" />
</mat-slider>`;

  disabledSliderTs = `export class AppSliderComponent {}`;
}
