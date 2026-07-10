import { Component, OnInit } from '@angular/core';
import { SupabaseService } from '../Services/supabase.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-credit-score',
  templateUrl: './credit-score.component.html',
  styleUrls: ['./credit-score.component.css']
})
export class CreditScoreComponent implements OnInit {

  score: number | null = null;

  constructor(private supabaseService: SupabaseService,private router: Router) {}

  async ngOnInit() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = user.id;

    if (!userId) {
      alert('User not logged in!');
      return;
    }

    // Fetch credit score from Supabase
    const { data, error } = await this.supabaseService.getCreditScore(userId);

    if (error) {
      console.error(error);
      alert('Error fetching credit score!');
    } else {
this.score = data && data.length > 0 ? data[0].score : 0;    }


  }
  // Determine score category
  getScoreMessage(): string {
    if (this.score === null) return '';
    if (this.score <= 400) return 'Poor';
    if (this.score <= 600) return 'Fair';
    if (this.score <= 750) return 'Good';
    return 'Excellent';
  }

  getScoreClass(): string {
    if (this.score === null) return '';
    if (this.score <= 400) return 'poor';
    if (this.score <= 600) return 'fair';
    if (this.score <= 750) return 'good';
    return 'excellent';
  }

  goBack() {
  this.router.navigate(['/home']); // Navigate back to Home page
}
}
