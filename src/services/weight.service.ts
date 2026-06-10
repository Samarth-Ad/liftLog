import { supabase } from '@/lib/supabase/supabase';

export interface WeightEntry {
  id: string;
  user_id: string;
  weight: number;
  date: string;
  created_at: string;
}

export interface WeightResult {
  success: boolean;
  data?: WeightEntry[];
  error?: string;
}

export class WeightService {
  /**
   * Get the latest weight entry for the current user
   */
  static async getLatestWeight(): Promise<{ success: boolean; data?: WeightEntry; error?: string }> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('weight_entries')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false })
        .limit(1)
        .single();
      
      if (error && error.code !== 'PGRST116') throw error;
      return { success: true, data: data as WeightEntry };
    } catch (err) {
      return { success: false, error: (err as Error).message };
    }
  }

  /**
   * Get all weight entries for the current user
   */
  static async getWeightHistory(limit: number = 30): Promise<WeightResult> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('weight_entries')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false })
        .limit(limit);
      
      if (error) throw error;
      return { success: true, data: data as WeightEntry[] };
    } catch (err) {
      return { success: false, error: (err as Error).message };
    }
  }
}
