import { Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private supabase: SupabaseService) {}

  register(user: any) {
    return this.supabase.supabase
      .from('users')
      .insert([user]);
  }

  login(email: string, password: string) {
  return this.supabase.supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .eq('password', password)
    .single();
}

async getAllLoans() {
    return await this.supabase.supabase
      .from('loans')
      .select('*')
      .order('id', { ascending: false });
  }

  
  async updateLoanStatus(id: number, status: string) {
    return await this.supabase.supabase
      .from('loans')
      .update({ status: status })
      .eq('id', id);
  }

 
async getUserById(userId: number) {
  const { data, error } = await this.supabase.supabase
    .from('users')
    .select('name, email')
    .eq('id', userId)
    .single();
  console.log('Fetched user:', data); 
  return { data, error };
}

}
