import { User, Session, AuthError } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase/supabase';

export interface AuthResult {
  success: boolean;
  data?: { user: User | null; session: Session | null };
  error?: string;
}

export class AuthService {
  /**
   * Sign in with email and password
   */
  static async signInWithPassword(email: string, password: string): Promise<AuthResult> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return { success: true, data };
    } catch (err) {
      return { success: false, error: (err as AuthError).message };
    }
  }

  /**
   * Sign up with email and password
   */
  static async signUp(email: string, password: string): Promise<AuthResult> {
    try {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) throw error;
      return { success: true, data };
    } catch (err) {
      return { success: false, error: (err as AuthError).message };
    }
  }

  /**
   * Sign out the current user
   */
  static async signOut(): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      return { success: true };
    } catch (err) {
      return { success: false, error: (err as AuthError).message };
    }
  }

  /**
   * Get current session
   */
  static async getSession(): Promise<AuthResult> {
    try {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error) throw error;
      return { success: true, data: { user: session?.user ?? null, session } };
    } catch (err) {
      return { success: false, error: (err as AuthError).message };
    }
  }
}
