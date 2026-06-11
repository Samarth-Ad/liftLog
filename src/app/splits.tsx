import { AppText } from '@/components/common/AppText';
import { Card } from '@/components/common/Card';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { Screen } from '@/components/common/Screen';
import { BorderRadius, Colors, Spacing } from '@/constants/theme';
import { useAuth } from '@/providers/AuthProvider';
import { SplitService, type Split } from '@/services/split.service';
import {
    Ionicons,
} from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SplitsScreen() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [splits, setSplits] = useState<Split[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSplits = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await SplitService.getSplits();
        if (!result.success) {
          setError(result.error || 'Failed to load splits');
          return;
        }
        setSplits(result.data || []);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchSplits();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor={Colors.dark.background} />
        <Screen style={styles.screenContent}>
          <LoadingSpinner fullScreen />
        </Screen>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor={Colors.dark.background} />
        <Screen style={styles.screenContent}>
          <View style={styles.errorContainer}>
            <AppText variant="body" style={styles.errorText}>
              {error}
            </AppText>
          </View>
        </Screen>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.dark.background} />
      <Screen style={styles.screenContent}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <AppText variant="h3" style={styles.title}>
              Progress
            </AppText>
            <Pressable style={styles.settingsButton}>
              <Ionicons name="options-outline" size={20} color="#CBD5E1" />
            </Pressable>
          </View>

          {/* Muscle Group Tabs */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.muscleGroupScrollContent}
            style={styles.muscleGroupScroll}
          >
            <View style={styles.muscleGroupTabs}>
              <Pressable style={styles.muscleGroupTabActive}>
                <AppText variant="bodySm" style={styles.muscleGroupTabTextActive}>
                  Chest
                </AppText>
                <View style={styles.muscleGroupTabIndicator} />
              </Pressable>
              <Pressable style={styles.muscleGroupTab}>
                <AppText variant="bodySm" style={styles.muscleGroupTabText}>
                  Back
                </AppText>
                <View style={styles.muscleGroupTabIndicatorInactive} />
              </Pressable>
              <Pressable style={styles.muscleGroupTab}>
                <AppText variant="bodySm" style={styles.muscleGroupTabText}>
                  Shoulders
                </AppText>
                <View style={styles.muscleGroupTabIndicatorInactive} />
              </Pressable>
              <Pressable style={styles.muscleGroupTab}>
                <AppText variant="bodySm" style={styles.muscleGroupTabText}>
                  Arms
                </AppText>
                <View style={styles.muscleGroupTabIndicatorInactive} />
              </Pressable>
              <Pressable style={styles.muscleGroupTab}>
                <AppText variant="bodySm" style={styles.muscleGroupTabText}>
                  Legs
                </AppText>
                <View style={styles.muscleGroupTabIndicatorInactive} />
              </Pressable>
              <Pressable style={styles.muscleGroupTab}>
                <AppText variant="bodySm" style={styles.muscleGroupTabText}>
                  Full Body
                </AppText>
                <View style={styles.muscleGroupTabIndicatorInactive} />
              </Pressable>
            </View>
          </ScrollView>

          {/* Time Range Buttons */}
          <View style={styles.timeRangeContainer}>
            <Pressable style={styles.timeRangeButton}>
              <AppText variant="caption" style={styles.timeRangeButtonText}>
                1W
              </AppText>
            </Pressable>
            <Pressable style={styles.timeRangeButtonActive}>
              <AppText variant="caption" style={styles.timeRangeButtonTextActive}>
                1M
              </AppText>
            </Pressable>
            <Pressable style={styles.timeRangeButton}>
              <AppText variant="caption" style={styles.timeRangeButtonText}>
                3M
              </AppText>
            </Pressable>
            <Pressable style={styles.timeRangeButton}>
              <AppText variant="caption" style={styles.timeRangeButtonText}>
                6M
              </AppText>
            </Pressable>
            <Pressable style={styles.timeRangeButton}>
              <AppText variant="caption" style={styles.timeRangeButtonText}>
                1Y
              </AppText>
            </Pressable>
          </View>

          {/* Total Volume Chart Card */}
          <Card style={styles.chartCard}>
            <View style={styles.chartCardHeader}>
              <View style={styles.chartCardTitleRow}>
                <AppText variant="body" style={styles.chartCardTitle}>
                  Total Volume (kg)
                </AppText>
                <Ionicons name="information-circle-outline" size={14} color="#64748B" />
              </View>
              <AppText variant="caption" style={styles.chartCardChange}>
                +12.4%
              </AppText>
            </View>
            <View style={styles.chartContainer}>
              <AppText variant="caption" color="muted" style={styles.chartPlaceholder}>
                Chart will be added here
              </AppText>
            </View>
          </Card>

          {/* Estimated 1RM Chart Card */}
          <Card style={styles.chartCard}>
            <View style={styles.chartCardHeader}>
              <View style={styles.chartCardTitleColumn}>
                <AppText variant="body" style={styles.chartCardTitle}>
                  Estimated 1RM — Bench Press
                </AppText>
                <AppText variant="caption" color="muted" style={styles.chartCardSubtitle}>
                  Epley formula: 1RM = w × (1 + reps / 30)
                </AppText>
              </View>
            </View>
            <View style={styles.chartContainer}>
              <AppText variant="caption" color="muted" style={styles.chartPlaceholder}>
                Chart will be added here
              </AppText>
            </View>
          </Card>

          {/* Exercises Section */}
          <View style={styles.exercisesSection}>
            <View style={styles.exercisesHeader}>
              <AppText variant="body" style={styles.exercisesTitle}>
                Exercises
              </AppText>
              <AppText variant="caption" color="muted">
                Tap to explore
              </AppText>
            </View>

            <Pressable style={styles.exerciseItem}>
              <View style={styles.exerciseItemContent}>
                <View style={styles.exerciseItemInfo}>
                  <AppText variant="bodySm" style={styles.exerciseItemName}>
                    Bench Press
                  </AppText>
                  <AppText variant="caption" color="muted">
                    108 kg est. 1RM
                  </AppText>
                </View>
                <View style={styles.exerciseItemChart}>
                  <AppText variant="caption" color="muted">
                    Chart
                  </AppText>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#64748B" />
              </View>
            </Pressable>

            <Pressable style={styles.exerciseItem}>
              <View style={styles.exerciseItemContent}>
                <View style={styles.exerciseItemInfo}>
                  <AppText variant="bodySm" style={styles.exerciseItemName}>
                    Incline DB Press
                  </AppText>
                  <AppText variant="caption" color="muted">
                    42 kg est. 1RM
                  </AppText>
                </View>
                <View style={styles.exerciseItemChart}>
                  <AppText variant="caption" color="muted">
                    Chart
                  </AppText>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#64748B" />
              </View>
            </Pressable>

            <Pressable style={styles.exerciseItem}>
              <View style={styles.exerciseItemContent}>
                <View style={styles.exerciseItemInfo}>
                  <AppText variant="bodySm" style={styles.exerciseItemName}>
                    Cable Fly
                  </AppText>
                  <AppText variant="caption" color="muted">
                    28 kg est. 1RM
                  </AppText>
                </View>
                <View style={styles.exerciseItemChart}>
                  <AppText variant="caption" color="muted">
                    Chart
                  </AppText>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#64748B" />
              </View>
            </Pressable>
          </View>

          {/* Splits Section */}
          {splits.length > 0 && (
            <View style={styles.splitsSection}>
              <View style={styles.splitsHeader}>
                <AppText variant="body" style={styles.splitsTitle}>
                  Splits
                </AppText>
              </View>
              {splits.map((split) => (
                <Pressable key={split.id} style={styles.splitItem}>
                  <View style={styles.splitItemContent}>
                    <View style={styles.splitItemInfo}>
                      <AppText variant="bodySm" style={styles.splitItemName}>
                        {split.name}
                      </AppText>
                      {split.description && (
                        <AppText variant="caption" color="muted">
                          {split.description}
                        </AppText>
                      )}
                    </View>
                    <Ionicons name="chevron-forward" size={20} color="#64748B" />
                  </View>
                </Pressable>
              ))}
            </View>
          )}

          {/* Empty State for Splits */}
          {splits.length === 0 && (
            <Card style={styles.emptyCard}>
              <View style={styles.emptyContainer}>
                <Ionicons name="barbell-outline" size={40} color="#64748B" />
                <AppText variant="body" style={styles.emptyTitle}>
                  No Splits Yet
                </AppText>
                <AppText variant="caption" color="muted" style={styles.emptyText}>
                  Create your first workout split to get started
                </AppText>
              </View>
            </Card>
          )}

          {/* Bottom Spacer */}
          <View style={styles.bottomSpacer} />
        </ScrollView>
      </Screen>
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
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    fontWeight: '700',
    fontSize: 24,
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#252836',
    justifyContent: 'center',
    alignItems: 'center',
  },
  muscleGroupScroll: {
    marginHorizontal: -Spacing.lg,
    marginBottom: Spacing.lg,
  },
  muscleGroupScrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  muscleGroupTabs: {
    flexDirection: 'row',
    gap: Spacing.xl,
  },
  muscleGroupTab: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: Spacing.xs,
    flexShrink: 0,
  },
  muscleGroupTabActive: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: Spacing.xs,
    flexShrink: 0,
  },
  muscleGroupTabText: {
    color: '#64748B',
    fontWeight: '500',
  },
  muscleGroupTabTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  muscleGroupTabIndicator: {
    height: 2,
    width: 24,
    borderRadius: 1,
    backgroundColor: '#3B82F6',
  },
  muscleGroupTabIndicatorInactive: {
    height: 2,
    width: 24,
    borderRadius: 1,
    backgroundColor: 'transparent',
  },
  timeRangeContainer: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  timeRangeButton: {
    flex: 1,
    backgroundColor: '#252836',
    borderRadius: 999,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
  },
  timeRangeButtonActive: {
    flex: 1,
    backgroundColor: '#3B82F6',
    borderRadius: 999,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
  },
  timeRangeButtonText: {
    color: '#64748B',
    fontWeight: '600',
  },
  timeRangeButtonTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  chartCard: {
    padding: Spacing.md,
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  chartCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  chartCardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  chartCardTitleColumn: {
    flexDirection: 'column',
    gap: Spacing.xs,
  },
  chartCardTitle: {
    fontWeight: '700',
  },
  chartCardSubtitle: {
    fontSize: 10,
  },
  chartCardChange: {
    color: '#3B82F6',
    fontWeight: '600',
  },
  chartContainer: {
    height: 160,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartPlaceholder: {
    textAlign: 'center',
  },
  exercisesSection: {
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  exercisesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  exercisesTitle: {
    fontWeight: '700',
    fontSize: 18,
  },
  exerciseItem: {
    backgroundColor: '#252836',
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
  },
  exerciseItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  exerciseItemInfo: {
    flex: 1,
    gap: 2,
  },
  exerciseItemName: {
    fontWeight: '600',
  },
  exerciseItemChart: {
    width: 64,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  splitsSection: {
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  splitsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  splitsTitle: {
    fontWeight: '700',
    fontSize: 18,
  },
  splitItem: {
    backgroundColor: '#252836',
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
  },
  splitItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  splitItemInfo: {
    flex: 1,
    gap: 2,
  },
  splitItemName: {
    fontWeight: '600',
  },
  emptyCard: {
    padding: Spacing.xl,
  },
  emptyContainer: {
    alignItems: 'center',
    gap: Spacing.md,
  },
  emptyTitle: {
    fontWeight: '700',
    fontSize: 18,
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
  },
  errorText: {
    textAlign: 'center',
  },
  bottomSpacer: {
    height: 100,
  },
});
