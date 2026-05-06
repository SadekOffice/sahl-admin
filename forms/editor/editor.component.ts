import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../../ui-components/shared/example-panel/example-panel.component';

@Component({
  selector: 'app-editor-form',
  imports: [FormsModule, MaterialModule, PageHeaderComponent, ExamplePanelComponent],
  templateUrl: './editor.component.html',
})
export class AppEditorFormComponent {
  title = 'Quarterly access review';
  mode = 'body';
  content = 'Summarize the review notes, risks, and next actions for the access committee.';

  editorHtml = `<mat-button-toggle-group [(ngModel)]="mode">
  <mat-button-toggle value="body"><mat-icon>notes</mat-icon></mat-button-toggle>
  <mat-button-toggle value="preview"><mat-icon>visibility</mat-icon></mat-button-toggle>
</mat-button-toggle-group>

<textarea matInput [(ngModel)]="content"></textarea>`;

  editorTs = `title = 'Quarterly access review';
mode = 'body';
content = 'Summarize the review notes...';`;
}
