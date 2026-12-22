import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { AlertyfyService } from '../services/alertyfy.service';

@Component({
    selector: 'app-nav-bar',
    templateUrl: './nav-bar.component.html',
    styleUrls: ['./nav-bar.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class NavBarComponent implements OnInit {

  loggedInUser!: string;
  constructor(private alertyfy: AlertyfyService) { }

  ngOnInit() {
  }

  loggedIn() {
    this.loggedInUser = localStorage.getItem('userName')!;
    return this.loggedInUser;
  }
  onLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    this.alertyfy.success("Logout successful!");
  }

}
