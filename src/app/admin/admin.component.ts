import { Component, OnInit } from '@angular/core';
import { AuthService } from '../Services/auth.service';
import { Router } from '@angular/router';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {

  loans: any[] = [];

  constructor(private authService: AuthService, private router: Router) {}

  async ngOnInit() {
    await this.getAllLoans();
  }

  
  async getAllLoans() {
    const { data, error } = await this.authService.getAllLoans();
    if (error) {
      console.error('Error fetching loans:', error);
    } else {
      this.loans = data || [];
      console.log('Loans:', this.loans);
    }
  }

  
  async updateStatus(loanId: number, newStatus: string, userId: number) {
    try {
      
      const { error: updateError } = await this.authService.updateLoanStatus(loanId, newStatus);
      if (updateError) {
        console.error('Error updating loan:', updateError);
        alert('Failed to update loan status');
        return;
      }

     
      const { data: user, error: userError } = await this.authService.getUserById(userId);
      if (userError || !user) {
        console.error('Error fetching user:', userError);
        alert('Loan status updated but failed to fetch user email');
        await this.getAllLoans();
        return;
      }

     
if (!user.email) {
  console.error('User email is empty:', user);
  alert('Loan status updated, but user email is missing');
  await this.getAllLoans();
  return;
}

      
      const templateParams = {
        to_email: user.email,
        user_name: user.name || 'User',
        loan_status: newStatus,
        loan_id: loanId
      };

      
      emailjs.send('service_r8zp1wx', 'template_rzzkhl9', templateParams, 'A5jo8WvHKn-vJ9fK_')
        .then((res) => {
          console.log('Email sent successfully!', res.status, res.text);
          alert(`Loan ${newStatus} and email sent to user!`);
        })
        .catch((err) => {
          console.error('Email send error:', err);
          alert(`Loan ${newStatus} updated, but failed to send email.`);
        });

     
      await this.getAllLoans();

    } catch (err) {
      console.error('Unexpected error:', err);
      alert('Something went wrong!');
    }
  }

 
  logout() {
    localStorage.removeItem('adminToken');
    this.router.navigate(['/login']);
  }

}