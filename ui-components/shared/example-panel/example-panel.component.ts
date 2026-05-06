import { Component, HostBinding, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from 'src/app/material.module';

@Component({
  selector: 'app-example-panel',
  imports: [CommonModule, MaterialModule],
  templateUrl: './example-panel.component.html',
  styleUrl: './example-panel.component.scss',
})
export class ExamplePanelComponent {
  @Input({ required: true }) title!: string;
  @Input() description = '';
  @Input() htmlCode = '';
  @Input() tsCode = '';
  @Input() span: 'third' | 'half' | 'full' = 'full';

  @HostBinding('class')
  get hostClass(): string {
    return `example-panel example-panel-${this.span}`;
  }
}
