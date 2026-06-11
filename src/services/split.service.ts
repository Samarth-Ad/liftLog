import { supabase } from '@/lib/supabase/supabase';

export interface Split {
  id: string;
  name: string;
  description?: string;
  user_id: string;
  created_at: string;
  active?: boolean;
}

export interface SplitExercise {
  id: string;
  split_id: string;
  exercise_id: string;
  order: number;
  exercises: {
    id: string;
    name: string;
    category?: string;
    description?: string;
  };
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
   * Get the first active split for the current user
   */
  static async getFirstActiveSplit(): Promise<{ success: boolean; data?: Split; error?: string }> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      let query = supabase
        .from('splits')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1);

      // Try to get active split first, if available
      // @ts-ignore - column might not exist yet
      const { data: activeData, error: activeError } = await query.clone().eq('active', true).single();
      
      if (!activeError && activeData) {
        return { success: true, data: activeData as Split };
      }

      // If no active split, get the first one
      const { data, error } = await query.single();
      
      if (error && error.code !== 'PGRST116') throw error;
      return { success: true, data: data as Split };
    } catch (err) {
      return { success: false, error: (err as Error).message };
    }
  }

  /**
   * Get exercises for a specific split
   */
  static async getSplitExercises(splitId: string): Promise<{ success: boolean; data?: SplitExercise[]; error?: string }> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('split_exercises')
        .select(`
          id,
          split_id,
          exercise_id,
          order,
          exercises (
            id,
            name,
            category,
            description
          )
        `)
        .eq('split_id', splitId)
        .order('order', { ascending: true });
      
      if (error) throw error;
      return { success: true, data: (data as unknown as SplitExercise[]) || [] };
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
      
      if (error && error.code !== 'PGRST116') throw error;
      return { success: true, data: data as Split || {} };
    } catch (err) {
      return { success: false, error: (err as Error).message };
    }
  }
}
