import { Injectable } from '@angular/core';
import { createClient } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {

  supabaseUrl = 'https://tshenpjanhpwzssmvdcq.supabase.co';
  supabaseKey = 'sb_publishable_mGjRE9JTgSj77avhxB5K1w_BUHacEcR';

  supabase = createClient(this.supabaseUrl, this.supabaseKey);

 
  async applyLoan(userId: number, loanData: any) {
    const { data, error } = await this.supabase
      .from('loans')
      .insert([{ user_id: userId, ...loanData }]);
    return { data, error };
  
  }

  
  async getUserLoans(userId: number) {
    const { data, error } = await this.supabase
      .from('loans')
      .select('*')
      .eq('user_id', userId)
      .order('applied_date', { ascending: false });
    return { data, error };
  }

  
async getCreditScore(userId: number) {
  const { data, error } = await this.supabase
    .from('credit_scores')
    .select('*')
    .eq('user_id', userId)
  return { data, error };
}

async getAllLoans() {
  const { data, error } = await this.supabase
    .from('loans')
    .select(`
      *,
      users (
        full_name,
        email
      )
    `)
    .order('applied_date', { ascending: false });

  return { data, error };
}

async updateLoanStatus(loanId: number, status: string) {
  const { data, error } = await this.supabase
    .from('loans')
    .update({ status: status })
    .eq('id', loanId);

  return { data, error };
}



}
