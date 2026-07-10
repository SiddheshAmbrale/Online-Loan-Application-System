import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  userName: string = '';

  constructor(private router: Router) {}

  ngOnInit() {
    // Get user data from localStorage
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.userName = user.name || '';
  }

  logout() {
    localStorage.removeItem('user'); // Clear logged-in user
    this.router.navigate(['/login']); // Navigate to login page
  }
}
