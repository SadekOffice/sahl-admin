import { Component } from '@angular/core';
import { MaterialModule } from 'src/app/material.module';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../../ui-components/shared/example-panel/example-panel.component';

@Component({
  selector: 'app-form-buttons',
  imports: [MaterialModule, PageHeaderComponent, ExamplePanelComponent],
  templateUrl: './buttons.component.html',
})
export class AppFormButtonsComponent {
  outlinedHtml = `<button mat-stroked-button class="border-primary text-primary">Primary</button>
<button mat-stroked-button class="border-secondary text-secondary">Secondary</button>
<button mat-stroked-button class="border-warning text-warning">Warning</button>
<button mat-stroked-button class="border-error text-error">Error</button>
<button mat-stroked-button class="border-success text-success">Success</button>
<button mat-stroked-button disabled>Disabled</button>
<button mat-stroked-button color="primary">Link</button>`;

  outlinedTs = `export class AppFormButtonsComponent {}`;

  flatHtml = `<button mat-flat-button class="bg-primary text-white">Primary</button>
<button mat-flat-button class="bg-secondary text-white">Secondary</button>
<button mat-flat-button class="bg-warning text-white">Warning</button>
<button mat-flat-button class="bg-error text-white">Error</button>
<button mat-flat-button class="bg-success text-white">Success</button>
<button mat-flat-button disabled>Disabled</button>
<button mat-flat-button color="primary">Link</button>`;

  flatTs = `export class AppFormButtonsComponent {}`;

  raisedHtml = `<button mat-raised-button color="primary">Primary</button>
<button mat-raised-button color="accent">Secondary</button>
<button mat-raised-button color="warn">Warning</button>
<button mat-raised-button class="bg-error text-white">Error</button>
<button mat-raised-button class="bg-success text-white">Success</button>`;

  raisedTs = `export class AppFormButtonsComponent {}`;

  basicHtml = `<button mat-button color="primary">Primary</button>
<button mat-button color="accent">Secondary</button>
<button mat-button class="text-warning">Warning</button>
<button mat-button color="warn">Error</button>
<button mat-button class="text-success">Success</button>`;

  basicTs = `export class AppFormButtonsComponent {}`;

  iconHtml = `<button mat-icon-button color="primary"><mat-icon>home</mat-icon></button>
<button mat-icon-button color="accent"><mat-icon>tune</mat-icon></button>
<button mat-icon-button><mat-icon>apps</mat-icon></button>
<button mat-icon-button color="warn"><mat-icon>favorite</mat-icon></button>
<button mat-icon-button disabled><mat-icon>chat</mat-icon></button>`;

  iconTs = `export class AppFormButtonsComponent {}`;

  fabHtml = `<button mat-fab color="primary"><mat-icon>delete</mat-icon></button>
<button mat-fab color="accent"><mat-icon>bookmark</mat-icon></button>
<button mat-fab class="bg-warning text-white"><mat-icon>home</mat-icon></button>
<button mat-fab color="warn"><mat-icon>favorite</mat-icon></button>
<button mat-fab class="bg-success text-white"><mat-icon>wifi_tethering</mat-icon></button>
<button mat-fab disabled><mat-icon>accessibility_new</mat-icon></button>`;

  fabTs = `export class AppFormButtonsComponent {}`;

  miniFabHtml = `<button mat-mini-fab color="primary"><mat-icon>delete</mat-icon></button>
<button mat-mini-fab color="accent"><mat-icon>bookmark</mat-icon></button>
<button mat-mini-fab class="bg-warning text-white"><mat-icon>home</mat-icon></button>
<button mat-mini-fab color="warn"><mat-icon>wifi_tethering</mat-icon></button>
<button mat-mini-fab class="bg-success text-white"><mat-icon>home</mat-icon></button>
<button mat-mini-fab disabled><mat-icon>accessibility_new</mat-icon></button>`;

  miniFabTs = `export class AppFormButtonsComponent {}`;

  extendedFabHtml = `<button mat-fab extended color="primary">
  <mat-icon>delete</mat-icon>
  Delete
</button>
<button mat-fab extended color="accent">
  <mat-icon>bookmark</mat-icon>
  Bookmark
</button>
<button mat-fab extended class="bg-light-primary text-primary">
  <mat-icon>home</mat-icon>
  Home
</button>
<button mat-fab extended disabled>
  <mat-icon>favorite</mat-icon>
  Heart
</button>`;

  extendedFabTs = `export class AppFormButtonsComponent {}`;
}
