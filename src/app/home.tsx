import { AppText } from '@/components/common/AppText';
import { Card } from '@/components/common/Card';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { PrimaryButton } from '@/components/common/PrimaryButton';
import { Screen } from '@/components/common/Screen';
import { BorderRadius, Colors, Spacing } from '@/constants/theme';
import { useAuth } from '@/providers/AuthProvider';
import { AuthService } from '@/services/auth.service';
import { SplitService, type SplitExercise } from '@/services/split.service';
import { WorkoutService, type Workout } from '@/services/workout.service';
import {
    Ionicons,
    MaterialCommunityIcons,
} from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    View,
} from 'react-native';

// Helper to format date
const formatDate = (date: Date) => {
  const options: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
};

// Helper to get user display name
const getUserDisplayName = (email: string) => {
  if (!email) return 'User';
  const prefix = email.split('@')[0];
  return prefix.charAt(0).toUpperCase() + prefix.slice(1);
};

// Helper to get user initials
const getUserInitials = (email: string) => {
  if (!email) return '?';
  const prefix = email.split('@')[0];
  return prefix.slice(0, 2).toUpperCase();
};

export default function HomeScreen() {
  const { user } = useAuth();
  const theme = Colors.dark;
  
  const [loading, setLoading] = useState(true);
  const [split, setSplit] = useState<any>(null);
  const [splitExercises, setSplitExercises] = useState<SplitExercise[]>([]);
  const [recentWorkouts, setRecentWorkouts] = useState<Workout[]>([]);
  const [todayDate] = useState(new Date());

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      // Fetch first active split
      const splitResult = await SplitService.getFirstActiveSplit();
      if (splitResult.success && splitResult.data) {
        setSplit(splitResult.data);
        
        // Fetch exercises for that split
        const exercisesResult = await SplitService.getSplitExercises(splitResult.data.id);
        if (exercisesResult.success && exercisesResult.data) {
          setSplitExercises(exercisesResult.data);
        }
      }

      // Fetch recent workouts
      const workoutsResult = await WorkoutService.getRecentWorkouts(5);
      if (workoutsResult.success && workoutsResult.data) {
        setRecentWorkouts(workoutsResult.data);
      }

      setLoading(false);
    };

    fetchData();
  }, []);

  const handleLogout = async () => {
    await AuthService.signOut();
    router.replace('/auth');
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor={theme.background} />
        <Screen style={styles.screenContent}>
          <LoadingSpinner fullScreen />
        </Screen>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={theme.background} />
      <Screen style={styles.screenContent}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.greeting}>
              <AppText variant="h3" style={styles.greetingTitle}>
                Good Morning, {getUserDisplayName(user?.email || '')} 👋
              </AppText>
              <AppText variant="caption" color="muted">
                {formatDate(todayDate)}
              </AppText>
            </View>
            <View style={styles.headerActions}>
              <Pressable style={styles.notificationButton}>
                <Ionicons name="notifications-outline" size={20} color="#64748B" />
                <View style={styles.notificationDot} />
              </Pressable>
              <View style={styles.avatar}>
                <AppText variant="bodySm" style={styles.avatarText}>
                  {getUserInitials(user?.email || '')}
                </AppText>
              </View>
            </View>
          </View>

          {/* Today's Workout Card */}
          {split ? (
            <LinearGradient
              colors={['#1E3A5F', '#2D1B69']}
              style={styles.todayWorkoutCard}
            >
              <View style={styles.todayWorkoutContent}>
                <View style={styles.todayWorkoutHeader}>
                  <View style={styles.todayWorkoutTitle}>
                    <AppText variant="caption" style={styles.todayWorkoutLabel}>
                      Today's Workout
                    </AppText>
                    <AppText variant="body" style={styles.todayWorkoutName}>
                      {split.name}
                    </AppText>
                  </View>
                  <View style={styles.todayWorkoutIcon}>
                    <MaterialCommunityIcons name="dumbbell" size={20} color="#FFFFFF" />
                  </View>
                </View>

                <View style={styles.exerciseTags}>
                  {splitExercises.slice(0, 4).map((item, index) => (
                    <View key={item.id} style={styles.exerciseTag}>
                      <AppText variant="caption" style={styles.exerciseTagText}>
                        {item.exercises.name}
                      </AppText>
                    </View>
                  ))}
                  {splitExercises.length > 4 && (
                    <View style={styles.exerciseTag}>
                      <AppText variant="caption" style={styles.exerciseTagText}>
                        +{splitExercises.length - 4}
                      </AppText>
                    </View>
                  )}
                </View>

                <View style={styles.todayWorkoutAction}>
                  <PrimaryButton
                    onPress={() => {}}
                    style={styles.startWorkoutButton}
                  >
                    Start Workout
                    <Ionicons name="arrow-forward" size={16} color="#FFFFFF" style={{ marginLeft: Spacing.xs }} />
                  </PrimaryButton>
                </View>
              </View>
            </LinearGradient>
          ) : (
            <Card style={styles.emptyCard}>
              <View style={styles.emptyContent}>
                <MaterialCommunityIcons name="dumbbell" size={24} color="#64748B" />
                <AppText variant="body" style={styles.emptyTitle}>
                  No Workout Today
                </AppText>
                <AppText variant="caption" color="muted" style={styles.emptyText}>
                  Create a split to get started
                </AppText>
              </View>
            </Card>
          )}

          {/* Quick Start Button */}
          <PrimaryButton
            onPress={() => {}}
            style={styles.quickStartButton}
          >
            <MaterialCommunityIcons name="lightning-bolt" size={20} color="#FFFFFF" />
            Quick Start Workout
          </PrimaryButton>

          {/* Recent Activity */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <AppText variant="body" style={styles.sectionTitle}>
                Recent Activity
              </AppText>
              <Pressable>
                <AppText variant="bodySm" color="primary">
                  See All
                </AppText>
              </Pressable>
            </View>

            {recentWorkouts.length > 0 ? (
              <View style={styles.activityList}>
                {recentWorkouts.map((workout, index) => (
                  <Card key={workout.id} style={styles.activityCard}>
                    <View style={styles.activityContent}>
                      <View style={[styles.activityDot, { backgroundColor: ['#3B82F6', '#8B5CF6', '#22C55E'][index % 3] }]} />
                      <View style={styles.activityDetails}>
                        <AppText variant="bodySm" style={styles.activityName}>
                          {workout.splits?.name || 'Workout'}
                        </AppText>
                        <AppText variant="caption" color="muted">
                          {new Date(workout.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          {workout.duration ? ` · ${workout.duration} min` : ''}
                        </AppText>
                      </View>
                      <Ionicons name="chevron-forward" size={16} color="#64748B" />
                    </View>
                  </Card>
                ))}
              </View>
            ) : (
              <Card style={styles.emptyCard}>
                <View style={styles.emptyContent}>
                  <MaterialCommunityIcons name="history" size={24} color="#64748B" />
                  <AppText variant="body" style={styles.emptyTitle}>
                    No Workouts Yet
                  </AppText>
                  <AppText variant="caption" color="muted" style={styles.emptyText}>
                    Start your first workout to see your activity
                  </AppText>
                </View>
              </Card>
            )}
          </View>

          {/* Weight Chart Card */}
          <Card style={styles.chartCard}>
            <View style={styles.chartContent}>
              <View style={styles.chartHeader}>
                <AppText variant="body" style={styles.chartTitle}>
                  Body Weight Trend
                </AppText>
                <AppText variant="bodySm" color="primary">
                  -- lb
                </AppText>
              </View>
              <View style={styles.chartContainer}>
                {/* TODO: Add chart using victory-native */}
                <AppText variant="caption" color="muted" style={styles.chartPlaceholder}>
                  Chart will be added here
                </AppText>
              </View>
            </View>
          </Card>

          {/* Logout Button */}
          <PrimaryButton onPress={handleLogout} style={styles.logoutButton}>
            Log Out
          </PrimaryButton>

          {/* Bottom spacer for tab bar */}
          <View style={styles.bottomSpacer} />
        </ScrollView>
      </Screen>

      {/* Tab Bar */}
      <View style={styles.tabBar}>
        <View style={styles.tabBarContent}>
          <Pressable style={[styles.tab, styles.tabActive]}>
            <Ionicons name="home" size={20} color="#3B82F6" />
            <AppText variant="caption" color="primary" style={styles.tabText}>
              Home
            </AppText>
          </Pressable>
          <Pressable style={styles.tab}>
            <MaterialCommunityIcons name="dumbbell" size={20} color="#64748B" />
            <AppText variant="caption" color="muted" style={styles.tabText}>
              Splits
            </AppText>
          </Pressable>
          <Pressable style={styles.tab}>
            <Ionicons name="trending-up" size={20} color="#64748B" />
            <AppText variant="caption" color="muted" style={styles.tabText}>
              Progress
            </AppText>
          </Pressable>
          <Pressable style={styles.tab}>
            <Ionicons name="person" size={20} color="#64748B" />
            <AppText variant="caption" color="muted" style={styles.tabText}>
              Profile
            </AppText>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1A1D26',
  },
  screenContent: {
    paddingBottom: 0,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
  },
  greeting: {
    gap: Spacing.xs,
  },
  greetingTitle: {
    fontWeight: '700',
    fontSize: 22,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  notificationButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#252836',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3B82F6',
    position: 'absolute',
    top: 6,
    right: 6,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  todayWorkoutCard: {
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.lg,
    overflow: 'hidden',
  },
  todayWorkoutContent: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  todayWorkoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  todayWorkoutTitle: {
    gap: Spacing.xs,
  },
  todayWorkoutLabel: {
    color: 'rgba(255,255,255,0.6)',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  todayWorkoutName: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 18,
  },
  todayWorkoutIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.lg,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  exerciseTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  exerciseTag: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 999,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  exerciseTagText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  todayWorkoutAction: {
    alignItems: 'flex-end',
  },
  startWorkoutButton: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    height: 36,
    flexDirection: 'row',
    alignItems: 'center',
  },
  quickStartButton: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontWeight: '700',
    fontSize: 17,
  },
  activityList: {
    gap: Spacing.sm,
  },
  activityCard: {
    padding: 0,
  },
  activityContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
  },
  activityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    flexShrink: 0,
  },
  activityDetails: {
    flex: 1,
    gap: 2,
  },
  activityName: {
    fontWeight: '600',
  },
  emptyCard: {
    marginBottom: Spacing.lg,
  },
  emptyContent: {
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.md,
  },
  emptyTitle: {
    fontWeight: '600',
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
  },
  chartCard: {
    padding: 0,
  },
  chartContent: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chartTitle: {
    fontWeight: '700',
    fontSize: 15,
  },
  chartContainer: {
    height: 128,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartPlaceholder: {
    textAlign: 'center',
  },
  logoutButton: {
    marginBottom: Spacing.lg,
  },
  bottomSpacer: {
    height: 100,
  },
  tabBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(26, 29, 38, 0.95)',
    borderTopWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xl,
  },
  tabBarContent: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tab: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  tabActive: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: BorderRadius.lg,
  },
  tabText: {
    fontSize: 11,
    fontWeight: '500',
  },
});
