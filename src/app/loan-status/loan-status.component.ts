import { Component, OnInit } from '@angular/core';
import { SupabaseService } from '../Services/supabase.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loan-status',
  templateUrl: './loan-status.component.html',
  styleUrls: ['./loan-status.component.css']
})
export class LoanStatusComponent implements OnInit {

  loans: any[] = []; 

  constructor(private supabaseService: SupabaseService,private router: Router) {}

  async ngOnInit() {
    
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = user.id;

    if (!userId) {
      alert('User not logged in!');
      return;
    }

    
    const { data, error } = await this.supabaseService.getUserLoans(userId);
    if (error) {
      console.error(error);
      alert('Error fetching loans!');
    } else {
      this.loans = data ?? [];
    }
  }

  goBack() {
  this.router.navigate(['/home']);
}

}
