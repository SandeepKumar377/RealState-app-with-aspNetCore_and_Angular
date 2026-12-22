import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { IPropertyBase } from '../../model/iPropertyBase';

@Component({
    selector: 'app-property-card',
    templateUrl: './property-card.component.html',
    styleUrls: ['./property-card.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class PropertyCardComponent {
  @Input() property!: IPropertyBase;
  @Input() hideIcons = false;
}
