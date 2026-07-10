import { Component } from '@angular/core';
import { AuthService } from '../Services/auth.service';
import { Router } from '@angular/router';
import emailjs from 'emailjs-com';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
   styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = '';
  password = '';
  userName: string = '';

  constructor(private authService: AuthService,private router: Router) {}

  async login() {
  const { data, error } = await this.authService.login(this.email, this.password);

  if (error || !data) {
    alert("Invalid Email or Password!");
  } else {

    
    localStorage.setItem('user', JSON.stringify(data));

    
    this.userName = data.name;

    alert("Login Success!");

    
    if (data.role === 'admin') {
      this.router.navigate(['/admin']);
    } else {
      this.router.navigate(['/home']);
    }

    
    this.sendLoginEmail(this.email, this.userName);

    console.log("User Data:", data);
  }
}

  sendLoginEmail(userEmail: string, userName: string) {

  emailjs.send(
    'service_26cb91l',     // Service ID
    'template_d35sfmr',    // Template ID
    {
      name: userName,
      email: userEmail
    },
    'bwe4-UQmXCMl2w-jT'       //Public Key
  )
  .then((response) => {
    console.log('Email sent successfully', response.status);
  })
  .catch((error) => {
    console.log('Email failed', error);
  });

}

}
