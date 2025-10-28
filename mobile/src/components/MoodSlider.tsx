import React, { useState } from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { getTheme } from '../utils/theme';

interface MoodSliderProps {
  value: number;
  onChange: (value: number) => void;
}

const moodEmojis = {
  '-2': '😢',
  '-1': '😔',
  '0': '😐',
  '1': '🙂',
  '2': '😊',
};

export const MoodSlider: React.FC<MoodSliderProps> = ({ value, onChange }) => {
  const colorScheme = useColorScheme();
  const theme = getTheme(colorScheme === 'dark' ? 'dark' : 'light');
  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>How are you feeling?</Text>
      <View style={styles.emojiContainer}>
        {([-2, -1, 0, 1, 2] as const).map((mood) => (
          <Text
            key={mood}
            style={[styles.emoji, value === mood && styles.selectedEmoji]}
            onPress={() => onChange(mood)}
            accessibilityRole="button"
            accessibilityLabel={`Mood level ${mood}`}
          >
            {moodEmojis[mood.toString() as keyof typeof moodEmojis]}
          </Text>
        ))}
      </View>
      <View style={styles.labelContainer}>
        <Text style={styles.endLabel}>Very Low</Text>
        <Text style={styles.endLabel}>Very Good</Text>
      </View>
    </View>
  );
};

const createStyles = (theme: ReturnType<typeof getTheme>) =>
  StyleSheet.create({
    container: {
      padding: theme.spacing.lg,
    },
    label: {
      ...theme.typography.h3,
      color: theme.colors.textPrimary,
      marginBottom: theme.spacing.lg,
      textAlign: 'center',
    },
    emojiContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: theme.spacing.sm,
    },
    emoji: {
      fontSize: 40,
      padding: theme.spacing.sm,
      opacity: 0.4,
    },
    selectedEmoji: {
      opacity: 1,
      transform: [{ scale: 1.2 }],
    },
    labelContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: theme.spacing.sm,
    },
    endLabel: {
      ...theme.typography.caption,
      color: theme.colors.textSecondary,
    },
  });
