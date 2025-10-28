import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useColorScheme,
} from 'react-native';
import { getTheme } from '../utils/theme';

export const HomeScreen: React.FC = () => {
  const colorScheme = useColorScheme();
  const theme = getTheme(colorScheme === 'dark' ? 'dark' : 'light');
  const styles = createStyles(theme);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to AURA</Text>
        <Text style={styles.subtitle}>How are you feeling today?</Text>
      </View>

      <TouchableOpacity
        style={styles.checkInButton}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel="Quick mood check-in"
      >
        <Text style={styles.checkInButtonText}>Quick Check-In</Text>
        <Text style={styles.checkInButtonSubtext}>Track your mood in 10 seconds</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today's Summary</Text>
        <Text style={styles.cardText}>No episodes recorded today</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Suggested Practice</Text>
        <Text style={styles.cardText}>
          Try a 2-minute breathing exercise to start your day calmly
        </Text>
        <TouchableOpacity style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Start Practice</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const createStyles = (theme: ReturnType<typeof getTheme>) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      padding: theme.spacing.lg,
      paddingTop: theme.spacing.xl,
    },
    title: {
      ...theme.typography.h1,
      color: theme.colors.textPrimary,
      marginBottom: theme.spacing.sm,
    },
    subtitle: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
    },
    checkInButton: {
      backgroundColor: theme.colors.primary,
      marginHorizontal: theme.spacing.lg,
      marginBottom: theme.spacing.lg,
      padding: theme.spacing.lg,
      borderRadius: theme.borderRadius.lg,
      minHeight: theme.minTouchTarget,
      justifyContent: 'center',
      ...theme.shadows.md,
    },
    checkInButtonText: {
      ...theme.typography.h2,
      color: '#FFFFFF',
      textAlign: 'center',
      marginBottom: theme.spacing.xs,
    },
    checkInButtonSubtext: {
      ...theme.typography.bodySmall,
      color: '#FFFFFF',
      textAlign: 'center',
      opacity: 0.9,
    },
    card: {
      backgroundColor: theme.colors.surface,
      marginHorizontal: theme.spacing.lg,
      marginBottom: theme.spacing.md,
      padding: theme.spacing.lg,
      borderRadius: theme.borderRadius.lg,
      ...theme.shadows.sm,
    },
    cardTitle: {
      ...theme.typography.h3,
      color: theme.colors.textPrimary,
      marginBottom: theme.spacing.sm,
    },
    cardText: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
      lineHeight: 24,
    },
    secondaryButton: {
      backgroundColor: theme.colors.secondary,
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
      marginTop: theme.spacing.md,
      minHeight: theme.minTouchTarget,
      justifyContent: 'center',
    },
    secondaryButtonText: {
      ...theme.typography.body,
      color: '#FFFFFF',
      textAlign: 'center',
      fontWeight: '600',
    },
  });
