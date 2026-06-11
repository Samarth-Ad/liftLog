import { supabase } from '@/lib/supabase/supabase';

export interface Workout {
  id: string;
  user_id: string;
  split_id?: string;
  date: string;
  notes?: string;
  created_at: string;
  duration?: number;
  splits?: {
    id: string;
    name: string;
  };
}

export interface WorkoutResult {
  success: boolean;
  data?: Workout[];
  error?: string;
}

export class WorkoutService {
  /**
   * Get today's workout for the current user
   */
  static async getTodaysWorkout(): Promise<{ success: boolean; data?: Workout; error?: string }> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const today = new Date().toISOString().split('T')[0];
      const { data, error } = await supabase
        .from('workouts')
        .select('*, splits (id, name)')
        .eq('user_id', user.id)
        .gte('date', today)
        .lte('date', `${today}T23:59:59.999Z`)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();
      
      if (error && error.code !== 'PGRST116') throw error;
      return { success: true, data: data as Workout };
    } catch (err) {
      return { success: false, error: (err as Error).message };
    }
  }

  /**
   * Get recent workouts for the current user
   */
  static async getRecentWorkouts(limit: number = 5): Promise<WorkoutResult> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('workouts')
        .select('*, splits (id, name)')
        .eq('user_id', user.id)
        .order('date', { ascending: false })
        .limit(limit);
      
      if (error) throw error;
      return { success: true, data: data as Workout[] };
    } catch (err) {
      return { success: false, error: (err as Error).message };
    }
  }

  /**
   * Get a single workout by ID
   */
  static async getWorkoutById(id: string): Promise<{ success: boolean; data?: Workout; error?: string }> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('workouts')
        .select('*, splits (id, name)')
        .eq('id', id)
        .eq('user_id', user.id)
        .single();
      
      if (error) throw error;
      return { success: true, data: data as Workout };
    } catch (err) {
      return { success: false, error: (err as Error).message };
    }
  }
}
