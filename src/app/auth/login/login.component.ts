import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  @ViewChild('f') loginDetails!: NgForm;
  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  showPassword = false;

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    console.log(this.loginDetails.value);
    console.log('Navigating...');
    this.router.navigate(['/user/dashboard']).then((success) => {
      console.log('Navigation success:', success);
    })
  }

}
