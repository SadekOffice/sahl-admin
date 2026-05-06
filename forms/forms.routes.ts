import { Routes } from '@angular/router';
import { AppFormElementsComponent } from './elements/elements.component';
import { AppFormButtonsComponent } from './buttons/buttons.component';
import { AppVerticalFormComponent } from './vertical/vertical.component';
import { AppHorizontalFormComponent } from './horizontal/horizontal.component';
import { AppEditorFormComponent } from './editor/editor.component';

export const FormsRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        redirectTo: 'elements',
        pathMatch: 'full',
      },
      {
        path: 'elements',
        component: AppFormElementsComponent,
      },
      {
        path: 'buttons',
        component: AppFormButtonsComponent,
      },
      {
        path: 'vertical',
        component: AppVerticalFormComponent,
      },
      {
        path: 'horizontal',
        component: AppHorizontalFormComponent,
      },
      {
        path: 'editor',
        component: AppEditorFormComponent,
      },
    ],
  },
];
