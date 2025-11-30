import React, { useEffect } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withTiming,
    Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/contexts/ThemeContext';
import { SPRING, RADIUS } from '@/constants';
import { PALETTE } from '@/constants/colors';

interface ProgressBarProps {
    /** Progress value (0-100) */
    progress: number;
    /** Height of the bar */
    height?: number;
    /** Whether to show gradient fill */
    gradient?: boolean;
    /** Whether to animate changes */
    animated?: boolean;
    /** Show stripes animation */
    striped?: boolean;
    /** Custom track color */
    trackColor?: string;
    /** Custom fill color (ignored if gradient is true) */
    fillColor?: string;
    /** Custom style */
    style?: ViewStyle;
}

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

export const ProgressBar: React.FC<ProgressBarProps> = ({
    progress,
    height = 8,
    gradient = true,
    animated = true,
    striped = false,
    trackColor,
    fillColor,
    style,
}) => {
    const { theme, isDark } = useTheme();
    const progressAnim = useSharedValue(0);

    // Clamp progress between 0 and 100
    const clampedProgress = Math.min(100, Math.max(0, progress));

    useEffect(() => {
        if (animated) {
            progressAnim.value = withSpring(clampedProgress, {
                ...SPRING.gentle,
                overshootClamping: false,
            });
        } else {
            progressAnim.value = clampedProgress;
        }
    }, [clampedProgress, animated]);

    const animatedFillStyle = useAnimatedStyle(() => ({
        width: `${progressAnim.value}%`,
    }));

    const gradientColors = isDark
        ? [PALETTE.green[500], PALETTE.green[400], PALETTE.green[500]]
        : [PALETTE.green[300], PALETTE.green[400], PALETTE.green[500]];

    const defaultTrackColor = isDark ? PALETTE.neutral[800] : PALETTE.neutral[200];
    const defaultFillColor = PALETTE.green[400];

    return (
        <View
            style={[
                styles.track,
                {
                    height,
                    borderRadius: height / 2,
                    backgroundColor: trackColor || defaultTrackColor,
                },
                style,
            ]}
        >
            <Animated.View
                style={[
                    styles.fill,
                    { borderRadius: height / 2 },
                    animatedFillStyle,
                ]}
            >
                {gradient ? (
                    <LinearGradient
                        colors={gradientColors}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={StyleSheet.absoluteFill}
                    />
                ) : (
                    <View
                        style={[
                            StyleSheet.absoluteFill,
                            { backgroundColor: fillColor || defaultFillColor },
                        ]}
                    />
                )}
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    track: {
        width: '100%',
        overflow: 'hidden',
    },
    fill: {
        height: '100%',
        overflow: 'hidden',
    },
});

export default ProgressBar;

