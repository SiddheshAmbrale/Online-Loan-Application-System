import { Component } from '@angular/core';
import { AuthService } from 'src/app/Services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'] 
})
export class RegisterComponent {

  user = {
    name: '',
    email: '',
    password: '',
    mobile: ''
  };

  user2={
    confirmPassword: ''
  }

  constructor(private authService: AuthService,private router: Router) {}

  async register() {
    const { data, error } = await this.authService.register(this.user);
    

    if (error) {
      alert('Error: ' + error.message);
    } else {
      alert('User Registered Successfully!');
      this.router.navigate(['/login']);
      console.log(data);
    }
  }
}
