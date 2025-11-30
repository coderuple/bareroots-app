import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Text } from './Text';
import { useTheme } from '@/contexts/ThemeContext';
import { SPRING, SPACING, RADIUS } from '@/constants';
import { PALETTE } from '@/constants/colors';

interface SimpleSliderProps {
    /** Current value */
    value: number;
    /** Change handler */
    onValueChange: (value: number) => void;
    /** Minimum value */
    min?: number;
    /** Maximum value */
    max?: number;
    /** Step size */
    step?: number;
    /** Label */
    label?: string;
    /** Show value */
    showValue?: boolean;
}

const TRACK_HEIGHT = 8;

export const SimpleSlider: React.FC<SimpleSliderProps> = ({
    value,
    onValueChange,
    min = 0,
    max = 10,
    step = 1,
    label,
    showValue = true,
}) => {
    const { theme, isDark } = useTheme();
    const buttonScale = useSharedValue(1);

    const percentage = ((value - min) / (max - min)) * 100;

    const handleDecrease = () => {
        if (value > min) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onValueChange(Math.max(min, value - step));
        }
    };

    const handleIncrease = () => {
        if (value < max) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onValueChange(Math.min(max, value + step));
        }
    };

    const gradientColors = isDark
        ? [PALETTE.green[500], PALETTE.green[400]]
        : [PALETTE.green[300], PALETTE.green[500]];

    return (
        <View style={styles.container}>
            {(label || showValue) && (
                <View style={styles.labelRow}>
                    {label && (
                        <Text variant="label" color={theme.textSecondary}>
                            {label}
                        </Text>
                    )}
                    {showValue && (
                        <Text variant="label" weight="bold" color={PALETTE.green[400]}>
                            {value}
                        </Text>
                    )}
                </View>
            )}

            <View style={styles.sliderRow}>
                {/* Decrease button */}
                <Pressable
                    onPress={handleDecrease}
                    style={({ pressed }) => [
                        styles.button,
                        { 
                            backgroundColor: isDark ? PALETTE.neutral[700] : PALETTE.neutral[100],
                            opacity: value <= min ? 0.4 : pressed ? 0.7 : 1,
                        },
                    ]}
                    disabled={value <= min}
                >
                    <Ionicons name="remove" size={18} color={theme.text} />
                </Pressable>

                {/* Track */}
                <View style={styles.trackContainer}>
                    <View
                        style={[
                            styles.track,
                            {
                                backgroundColor: isDark
                                    ? PALETTE.neutral[700]
                                    : PALETTE.neutral[200],
                            },
                        ]}
                    />
                    <View style={[styles.filledTrack, { width: `${percentage}%` }]}>
                        <LinearGradient
                            colors={gradientColors}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={StyleSheet.absoluteFill}
                        />
                    </View>
                </View>

                {/* Increase button */}
                <Pressable
                    onPress={handleIncrease}
                    style={({ pressed }) => [
                        styles.button,
                        { 
                            backgroundColor: isDark ? PALETTE.neutral[700] : PALETTE.neutral[100],
                            opacity: value >= max ? 0.4 : pressed ? 0.7 : 1,
                        },
                    ]}
                    disabled={value >= max}
                >
                    <Ionicons name="add" size={18} color={theme.text} />
                </Pressable>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: SPACING.xs,
    },
    labelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.sm,
    },
    sliderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
    },
    button: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    trackContainer: {
        flex: 1,
        height: TRACK_HEIGHT,
        borderRadius: TRACK_HEIGHT / 2,
        overflow: 'hidden',
    },
    track: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: TRACK_HEIGHT / 2,
    },
    filledTrack: {
        height: '100%',
        borderRadius: TRACK_HEIGHT / 2,
        overflow: 'hidden',
    },
});

export default SimpleSlider;

