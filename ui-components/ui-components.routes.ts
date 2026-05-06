import { Routes } from '@angular/router';

// ui
import { AppBadgeComponent } from './badge/badge.component';
import { AppChipsComponent } from './chips/chips.component';
import { AppListsComponent } from './lists/lists.component';
import { AppMenuComponent } from './menu/menu.component';
import { AppTooltipsComponent } from './tooltips/tooltips.component';
import { AppTablesComponent } from './tables/tables.component';
import { AppDialogComponent } from './dialog/dialog.component';
import { AppSlideToggleComponent } from './slide-toggle/slide-toggle.component';
import { AppSliderComponent } from './slider/slider.component';
import { AppSnackbarComponent } from './snackbar/snackbar.component';
import { AppTabsComponent } from './tabs/tabs.component';
import { AppToastrComponent } from './toastr/toastr.component';
import { AppUiModalsComponent } from './modals/modals.component';

export const UiComponentsRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'badge',
        component: AppBadgeComponent,
      },
      {
        path: 'chips',
        component: AppChipsComponent,
      },
      {
        path: 'lists',
        component: AppListsComponent,
      },
      {
        path: 'menu',
        component: AppMenuComponent,
      },
      {
        path: 'tooltips',
        component: AppTooltipsComponent,
      },
      {
        path: 'tables',
        component: AppTablesComponent,
      },
      {
        path: 'dialog',
        component: AppDialogComponent,
      },
      {
        path: 'slide-toggle',
        component: AppSlideToggleComponent,
      },
      {
        path: 'slider',
        component: AppSliderComponent,
      },
      {
        path: 'snackbar',
        component: AppSnackbarComponent,
      },
      {
        path: 'tabs',
        component: AppTabsComponent,
      },
      {
        path: 'toastr',
        component: AppToastrComponent,
      },
      {
        path: 'modals',
        component: AppUiModalsComponent,
      },
    ],
  },
];
