import { supabase } from '@/lib/supabase/supabase';

export interface Exercise {
  id: string;
  name: string;
  category?: string;
  description?: string;
  created_at: string;
}

export interface ExerciseResult {
  success: boolean;
  data?: Exercise[];
  error?: string;
}

export class ExerciseService {
  /**
   * Get all exercises
   */
  static async getExercises(): Promise<ExerciseResult> {
    try {
      const { data, error } = await supabase
        .from('exercises')
        .select('*')
        .order('name');
      
      if (error) throw error;
      return { success: true, data: data as Exercise[] };
    } catch (err) {
      return { success: false, error: (err as Error).message };
    }
  }

  /**
   * Get a single exercise by ID
   */
  static async getExerciseById(id: string): Promise<{ success: boolean; data?: Exercise; error?: string }> {
    try {
      const { data, error } = await supabase
        .from('exercises')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return { success: true, data: data as Exercise };
    } catch (err) {
      return { success: false, error: (err as Error).message };
    }
  }
}
