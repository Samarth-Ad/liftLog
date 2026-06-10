import { supabase } from '@/lib/supabase/supabase';

export interface Split {
  id: string;
  name: string;
  description?: string;
  user_id: string;
  created_at: string;
}

export interface SplitResult {
  success: boolean;
  data?: Split[];
  error?: string;
}

export class SplitService {
  /**
   * Get all splits for the current user
   */
  static async getSplits(): Promise<SplitResult> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('splits')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return { success: true, data: data as Split[] };
    } catch (err) {
      return { success: false, error: (err as Error).message };
    }
  }

  /**
   * Get a single split by ID
   */
  static async getSplitById(id: string): Promise<{ success: boolean; data?: Split; error?: string }> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('splits')
        .select('*')
        .eq('id', id)
        .eq('user_id', user.id)
        .single();
      
      if (error) throw error;
      return { success: true, data: data as Split };
    } catch (err) {
      return { success: false, error: (err as Error).message };
    }
  }
}
