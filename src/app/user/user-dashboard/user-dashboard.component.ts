import { Component, DoCheck, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent implements OnInit, DoCheck {

  isOpen = false;
  activeIndex = 0;
  constructor(private router: Router) { }



  menu = ['Home', "Schedule", 'Live Match', 'Tournament', 'UpComing', 'rules', 'Ledger', 'Password', 'Entertainment', 'Settings', 'Logout']

  ngOnInit(): void {
    // this.activeIndex = this.router.url.split('/')
    // console.log(this.router.url.split('/')[2]);


  }

  ngDoCheck(): void {
    let routeText = this.router.url.split('/')[2];
    console.log(routeText);

    switch (routeText) {
      case 'dashboard':
        this.activeIndex = 0;
        break;
      case 'schedule':
        this.activeIndex = 0;
        break;
      case 'matches':
        this.activeIndex = 2;
        break;
      case 'tournaments':
        this.activeIndex = 3;
        break;
      case 'upcoming':
        this.activeIndex = 4;
        break;
      case 'rules':
        this.activeIndex = 5;
        break;
      case 'ledger':
        this.activeIndex = 6;
        break;
      case 'password':
        this.activeIndex = 7;
        break;
      case 'entertainments':
        this.activeIndex = 8;
        break;
      case 'settings':
        this.activeIndex = 9;
        break;
      case 'logout':
        this.activeIndex = 10;
        break;
    }
  }

  onLogout() {
    this.router.navigate(['login'])
  }


  toggleSidebar() {
    this.isOpen = !this.isOpen;
  }

  setActive(index: number) {
    this.activeIndex = index;
    // this.router.navigate(['/user/'])
    switch (index) {
      case 0:
        this.router.navigate(['/user/dashboard'])
        break;
      case 1:
        this.router.navigate(['/user/dashboard'])
        break;
      case 2:
        this.router.navigate(['/user/matches'])
        break;
      case 3:
        this.router.navigate(['/user/tournaments'])
        break;
      case 4:
        this.router.navigate(['/user/dashboard'])
        break;
      case 5:
        this.router.navigate(['/user/rules'])
        break;
      case 6:
        this.router.navigate(['/user/password'])
        break;
      case 7:
        this.router.navigate(['/user/dashboard'])
        break;
      case 8:
        this.router.navigate(['/user/dashboard'])
        break;
      case 9:
        this.router.navigate(['/user/dashboard'])
        break;
      case 10:
        this.router.navigate(['/login'])
        break;
    }
    this.isOpen = false;
  }

}
