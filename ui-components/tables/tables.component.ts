import { SelectionModel } from '@angular/cdk/collections';
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MaterialModule } from 'src/app/material.module';
import { PageHeaderComponent } from 'src/app/shared/components/header/header.component';
import { ExamplePanelComponent } from '../shared/example-panel/example-panel.component';

export interface ProductsData {
  id: number;
  imagePath: string;
  uname: string;
  budget: number;
  priority: string;
}

export interface PeriodicElement {
  [key: string]: string | number;
  name: string;
  position: number;
  weight: number;
  symbol: string;
  category: string;
}

const PRODUCT_DATA: ProductsData[] = [
  {
    id: 1,
    imagePath: 'assets/images/products/product-1.png',
    uname: 'iPhone 13 pro max-Pacific Blue-128GB storage',
    budget: 180,
    priority: 'confirmed',
  },
  {
    id: 2,
    imagePath: 'assets/images/products/product-2.png',
    uname: 'Apple MacBook Pro 13 inch-M1-8/256GB-space',
    budget: 90,
    priority: 'cancelled',
  },
  {
    id: 3,
    imagePath: 'assets/images/products/product-3.png',
    uname: 'PlayStation 5 DualSense Wireless Controller',
    budget: 120,
    priority: 'rejected',
  },
  {
    id: 4,
    imagePath: 'assets/images/products/product-4.png',
    uname: 'Amazon Basics Mesh, Mid-Back, Swivel Office',
    budget: 160,
    priority: 'confirmed',
  },
];

const ELEMENT_DATA: PeriodicElement[] = [
  { position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H', category: 'Reactive nonmetal' },
  { position: 2, name: 'Helium', weight: 4.0026, symbol: 'He', category: 'Noble gas' },
  { position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li', category: 'Alkali metal' },
  { position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be', category: 'Alkaline earth metal' },
  { position: 5, name: 'Boron', weight: 10.811, symbol: 'B', category: 'Metalloid' },
  { position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C', category: 'Reactive nonmetal' },
  { position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N', category: 'Reactive nonmetal' },
  { position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O', category: 'Reactive nonmetal' },
  { position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F', category: 'Reactive nonmetal' },
  { position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne', category: 'Noble gas' },
];

@Component({
  selector: 'app-tables',
  imports: [
    MatTableModule,
    CommonModule,
    MatCardModule,
    MaterialModule,
    MatIconModule,
    MatMenuModule,
    MatButtonModule,
    PageHeaderComponent,
    ExamplePanelComponent,
  ],
  templateUrl: './tables.component.html',
})
export class AppTablesComponent implements AfterViewInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns1: string[] = ['assigned', 'name', 'priority', 'budget'];
  dataSource1 = PRODUCT_DATA;
  elementColumns = ['position', 'name', 'weight', 'symbol'];
  elementData = ELEMENT_DATA;
  dynamicColumns = ['position', 'name', 'weight', 'symbol'];
  footerColumns = ['position', 'name', 'weight', 'symbol'];
  paginatedDataSource = new MatTableDataSource(ELEMENT_DATA);
  sortedDataSource = new MatTableDataSource(ELEMENT_DATA);
  filteredDataSource = new MatTableDataSource(ELEMENT_DATA);
  selectionColumns = ['select', 'position', 'name', 'weight', 'symbol'];
  selection = new SelectionModel<PeriodicElement>(true, []);
  expandedColumns = ['position', 'name', 'weight', 'symbol'];
  expandedDetailColumns = ['expandedDetail'];
  expandedElement: PeriodicElement | null = null;
  multiHeaderGroupColumns = ['identityGroup', 'detailGroup'];
  multiHeaderColumns = ['position', 'name', 'weight', 'symbol'];
  stickyColumns = ['position', 'name', 'weight', 'symbol'];

  ngAfterViewInit(): void {
    this.paginatedDataSource.paginator = this.paginator;
    this.sortedDataSource.sort = this.sort;
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.filteredDataSource.filter = filterValue.trim().toLowerCase();
  }

  getTotalWeight(): number {
    return this.elementData.reduce((total, element) => total + element.weight, 0);
  }

  isAllSelected(): boolean {
    return this.selection.selected.length === this.elementData.length;
  }

  toggleAllRows(): void {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }

    this.selection.select(...this.elementData);
  }

  checkboxLabel(row?: PeriodicElement): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }

    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position}`;
  }

  basicTableHtml = `<table mat-table [dataSource]="elementData" class="w-100">
  <ng-container matColumnDef="position">
    <th mat-header-cell *matHeaderCellDef>No.</th>
    <td mat-cell *matCellDef="let element">{{ element.position }}</td>
  </ng-container>
</table>`;

  basicTableTs = `elementColumns = ['position', 'name', 'weight', 'symbol'];
elementData = ELEMENT_DATA;`;

  dynamicTableHtml = `<table mat-table [dataSource]="elementData" class="w-100">
  @for (column of dynamicColumns; track column) {
    <ng-container [matColumnDef]="column">
      <th mat-header-cell *matHeaderCellDef>{{ column }}</th>
      <td mat-cell *matCellDef="let element">{{ element[column] }}</td>
    </ng-container>
  }
</table>`;

  dynamicTableTs = `dynamicColumns = ['position', 'name', 'weight', 'symbol'];
elementData = ELEMENT_DATA;`;

  productTableHtml = `<table mat-table [dataSource]="dataSource1" class="w-100">
  <!-- Product, payment, status, and actions columns -->
</table>`;

  productTableTs = `displayedColumns1 = ['assigned', 'name', 'priority', 'budget'];
dataSource1 = PRODUCT_DATA;`;

  expandableTableHtml = `<table mat-table [dataSource]="elementData" multiTemplateDataRows>
  <tr mat-row *matRowDef="let row; columns: expandedColumns" (click)="expandedElement = row"></tr>
  <tr mat-row *matRowDef="let row; columns: expandedDetailColumns"></tr>
</table>`;

  expandableTableTs = `expandedColumns = ['position', 'name', 'weight', 'symbol'];
expandedDetailColumns = ['expandedDetail'];
expandedElement: PeriodicElement | null = null;`;

  footerTableHtml = `<table mat-table [dataSource]="elementData">
  <tr mat-header-row *matHeaderRowDef="footerColumns"></tr>
  <tr mat-row *matRowDef="let row; columns: footerColumns"></tr>
  <tr mat-footer-row *matFooterRowDef="footerColumns"></tr>
</table>`;

  footerTableTs = `getTotalWeight(): number {
  return this.elementData.reduce((total, element) => total + element.weight, 0);
}`;

  paginationTableHtml = `<table mat-table [dataSource]="paginatedDataSource"></table>
<mat-paginator [pageSizeOptions]="[5, 10]" showFirstLastButtons></mat-paginator>`;

  paginationTableTs = `@ViewChild(MatPaginator) paginator!: MatPaginator;
paginatedDataSource = new MatTableDataSource(ELEMENT_DATA);

ngAfterViewInit(): void {
  this.paginatedDataSource.paginator = this.paginator;
}`;

  sortingTableHtml = `<table mat-table [dataSource]="sortedDataSource" matSort>
  <th mat-header-cell *matHeaderCellDef mat-sort-header>Name</th>
</table>`;

  sortingTableTs = `@ViewChild(MatSort) sort!: MatSort;
sortedDataSource = new MatTableDataSource(ELEMENT_DATA);

ngAfterViewInit(): void {
  this.sortedDataSource.sort = this.sort;
}`;

  filteringTableHtml = `<mat-form-field appearance="outline">
  <mat-label>Filter</mat-label>
  <input matInput (keyup)="applyFilter($event)" />
</mat-form-field>
<table mat-table [dataSource]="filteredDataSource"></table>`;

  filteringTableTs = `filteredDataSource = new MatTableDataSource(ELEMENT_DATA);

applyFilter(event: Event): void {
  const filterValue = (event.target as HTMLInputElement).value;
  this.filteredDataSource.filter = filterValue.trim().toLowerCase();
}`;

  selectionTableHtml = `<table mat-table [dataSource]="elementData">
  <ng-container matColumnDef="select">
    <th mat-header-cell *matHeaderCellDef>
      <mat-checkbox (change)="toggleAllRows()"></mat-checkbox>
    </th>
  </ng-container>
</table>`;

  selectionTableTs = `selection = new SelectionModel<PeriodicElement>(true, []);

toggleAllRows(): void {
  this.isAllSelected() ? this.selection.clear() : this.selection.select(...this.elementData);
}`;

  multiHeaderTableHtml = `<table mat-table [dataSource]="elementData">
  <ng-container matColumnDef="identityGroup">
    <th mat-header-cell *matHeaderCellDef colspan="2">Identity</th>
  </ng-container>
  <tr mat-header-row *matHeaderRowDef="multiHeaderGroupColumns"></tr>
  <tr mat-header-row *matHeaderRowDef="multiHeaderColumns"></tr>
</table>`;

  multiHeaderTableTs = `multiHeaderGroupColumns = ['identityGroup', 'detailGroup'];
multiHeaderColumns = ['position', 'name', 'weight', 'symbol'];`;

  stickyTableHtml = `<table mat-table [dataSource]="elementData">
  <ng-container matColumnDef="position" sticky>
    <th mat-header-cell *matHeaderCellDef>No.</th>
  </ng-container>
  <tr mat-header-row *matHeaderRowDef="stickyColumns; sticky: true"></tr>
</table>`;

  stickyTableTs = `stickyColumns = ['position', 'name', 'weight', 'symbol'];`;
}
