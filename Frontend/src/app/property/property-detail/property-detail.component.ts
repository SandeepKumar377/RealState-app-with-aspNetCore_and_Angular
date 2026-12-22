import { Property } from './../../model/property';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HousingService } from '../../services/housing.service';

@Component({
    selector: 'app-property-detail',
    templateUrl: './property-detail.component.html',
    styleUrls: ['./property-detail.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class PropertyDetailComponent implements OnInit {

  public propertyId!: number;
  property = new Property();
  readonly galleryImages = [
    'assets/Images/HomeLibrary1.jpg',
    'assets/Images/HomeLibrary2.jpg',
    'assets/Images/HomeLibrary3.jpg',
    'assets/Images/HomeLibrary4.jpg'
  ];
  selectedGalleryImage = this.galleryImages[0];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private housingService: HousingService
  ) { }



  ngOnInit(): void {
    this.propertyId = +this.route.snapshot.params['id'];

    this.route.data.subscribe((data) => {
      this.property = data['prp'];
    }
    );

    this.property.age = this.housingService.getPropertyAge(this.property.estPossessionOn!);

  }

  selectGalleryImage(image: string): void {
    this.selectedGalleryImage = image;
  }
}
