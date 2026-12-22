import { Router } from '@angular/router';
import { FormGroup, NgForm } from '@angular/forms';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { UserLogin } from '../../model/user';
import { AuthServiceService } from '../../services/auth-service.service';
import { AlertyfyService } from '../../services/alertyfy.service';

@Component({
    selector: 'app-user-login',
    templateUrl: './user-login.component.html',
    styleUrls: ['./user-login.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class UserLoginComponent implements OnInit {

  constructor(
    private authService: AuthServiceService,
    private alertyfy: AlertyfyService,
    private router: Router
  ) { }

  ngOnInit(): void {
  }


  onLogin(loginForm: NgForm) {
    console.log(loginForm.value);
    this.authService.authUser(loginForm.value).subscribe(
      (responce: UserLogin) => {
        const user = responce;
        if (user) {
          console.log(user);
          localStorage.setItem('token', user.token);
          localStorage.setItem('userName', user.userName);
          this.router.navigate(['/']);
          this.alertyfy.success('Login Successful!!!');
        }
      });
  }

}
