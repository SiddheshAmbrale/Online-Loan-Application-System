import { Component } from '@angular/core';
import { SupabaseService } from '../Services/supabase.service';
import { Router } from '@angular/router';
import emailjs from 'emailjs-com';

@Component({
  selector: 'app-apply-loan',
  templateUrl: './apply-loan.component.html',
  styleUrls: ['./apply-loan.component.css']
})
export class ApplyLoanComponent {
  loanType: string = '';
  amount: number | null = null;
  tenure: number | null = null;
  income: number | null = null;

  constructor(private supabaseService: SupabaseService,private router: Router) {}

  async onSubmit() {
    if (!this.loanType || !this.amount || !this.tenure) {
      alert("Please fill all required fields!");
      return;
    }

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = user.id;

    if (!userId) {
      alert("User not logged in!");
      return;
    }

    
    const loanData = {
      loan_type: this.loanType,
      amount: this.amount,
      tenure: this.tenure,
      monthly_income: this.income
    };

   
    const { data, error } = await this.supabaseService.applyLoan(userId, loanData);

    if (error) {
      console.error(error);
      alert("Error submitting loan application!");
    } else {
      this.router.navigate(['/home']);
      alert("Loan Application Submitted Successfully!");
      this.sendLoanEmail(user.email, user.name);

      
      this.loanType = '';
      this.amount = null;
      this.tenure = null;
      this.income = null;
    }
  }

  goBack() {
  this.router.navigate(['/home']); 
}

 sendLoanEmail(userEmail: string, userName: string) {

    emailjs.send(
      'service_e4lep87',
      'template_7b1maem',
      {
        name: userName,
        email: userEmail,
        loan_type: this.loanType,
        amount: this.amount,
        tenure: this.tenure
      },
      'bwe4-UQmXCMl2w-jT'
    ).then(() => {
      console.log("Loan email sent");
    }).catch((err) => {
      console.log("Loan email failed", err);
    });
  }

}
