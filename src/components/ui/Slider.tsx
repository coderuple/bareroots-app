import React, { useState } from 'react';
import { View, StyleSheet, ViewStyle, LayoutChangeEvent } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    runOnJS,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Text } from './Text';
import { useTheme } from '@/contexts/ThemeContext';
import { SPRING, SPACING, RADIUS } from '@/constants';
import { PALETTE } from '@/constants/colors';

interface SliderProps {
    /** Current value (0-100 or custom range) */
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
    /** Show value label */
    showValue?: boolean;
    /** Value formatter */
    formatValue?: (value: number) => string;
    /** Disabled state */
    disabled?: boolean;
    /** Custom style */
    style?: ViewStyle;
}

const TRACK_HEIGHT = 6;
const THUMB_SIZE = 24;

export const Slider: React.FC<SliderProps> = ({
    value,
    onValueChange,
    min = 0,
    max = 100,
    step = 1,
    label,
    showValue = true,
    formatValue = (v) => String(Math.round(v)),
    disabled = false,
    style,
}) => {
    const { theme, isDark } = useTheme();
    const [trackWidth, setTrackWidth] = useState(0);
    
    const thumbScale = useSharedValue(1);
    const isPressed = useSharedValue(false);

    // Calculate position from value
    const valueToPosition = (val: number) => {
        const percentage = (val - min) / (max - min);
        return percentage * trackWidth;
    };

    // Calculate value from position
    const positionToValue = (pos: number) => {
        const percentage = Math.max(0, Math.min(1, pos / trackWidth));
        const rawValue = min + percentage * (max - min);
        const steppedValue = Math.round(rawValue / step) * step;
        return Math.max(min, Math.min(max, steppedValue));
    };

    const triggerHaptic = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    };

    const updateValue = (newValue: number) => {
        if (newValue !== value) {
            runOnJS(triggerHaptic)();
            onValueChange(newValue);
        }
    };

    const panGesture = Gesture.Pan()
        .onBegin(() => {
            isPressed.value = true;
            thumbScale.value = withSpring(1.2, SPRING.bounce);
        })
        .onUpdate((event) => {
            if (disabled) return;
            const newPosition = Math.max(0, Math.min(trackWidth, event.x));
            const newValue = positionToValue(newPosition);
            runOnJS(updateValue)(newValue);
        })
        .onEnd(() => {
            isPressed.value = false;
            thumbScale.value = withSpring(1, SPRING.bounce);
        });

    const tapGesture = Gesture.Tap()
        .onStart((event) => {
            if (disabled) return;
            const newValue = positionToValue(event.x);
            runOnJS(updateValue)(newValue);
            thumbScale.value = withSpring(1.15, SPRING.snappy);
        })
        .onEnd(() => {
            thumbScale.value = withSpring(1, SPRING.bounce);
        });

    const gesture = Gesture.Race(panGesture, tapGesture);

    const animatedThumbStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: valueToPosition(value) - THUMB_SIZE / 2 },
            { scale: thumbScale.value },
        ],
    }));

    const handleLayout = (event: LayoutChangeEvent) => {
        setTrackWidth(event.nativeEvent.layout.width);
    };

    const percentage = ((value - min) / (max - min)) * 100;

    const gradientColors = isDark
        ? [PALETTE.green[500], PALETTE.green[400]]
        : [PALETTE.green[300], PALETTE.green[500]];

    return (
        <View style={[styles.container, style]}>
            {(label || showValue) && (
                <View style={styles.labelRow}>
                    {label && (
                        <Text variant="label" color={theme.textSecondary}>
                            {label}
                        </Text>
                    )}
                    {showValue && (
                        <Text variant="label" weight="bold" color={PALETTE.green[400]}>
                            {formatValue(value)}
                        </Text>
                    )}
                </View>
            )}
            
            <GestureDetector gesture={gesture}>
                <View style={styles.sliderContainer} onLayout={handleLayout}>
                    {/* Track background */}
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
                    
                    {/* Filled track */}
                    <View style={[styles.filledTrack, { width: `${percentage}%` }]}>
                        <LinearGradient
                            colors={gradientColors}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={StyleSheet.absoluteFill}
                        />
                    </View>
                    
                    {/* Thumb */}
                    <Animated.View
                        style={[
                            styles.thumb,
                            {
                                backgroundColor: PALETTE.green[400],
                                borderColor: PALETTE.neutral[0],
                                shadowColor: PALETTE.green[400],
                            },
                            disabled && styles.thumbDisabled,
                            animatedThumbStyle,
                        ]}
                    />
                </View>
            </GestureDetector>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: SPACING.sm,
    },
    labelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.sm,
    },
    sliderContainer: {
        height: THUMB_SIZE + 8,
        justifyContent: 'center',
    },
    track: {
        height: TRACK_HEIGHT,
        borderRadius: TRACK_HEIGHT / 2,
        width: '100%',
    },
    filledTrack: {
        position: 'absolute',
        height: TRACK_HEIGHT,
        borderRadius: TRACK_HEIGHT / 2,
        overflow: 'hidden',
    },
    thumb: {
        position: 'absolute',
        width: THUMB_SIZE,
        height: THUMB_SIZE,
        borderRadius: THUMB_SIZE / 2,
        borderWidth: 3,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    thumbDisabled: {
        opacity: 0.5,
    },
});

export default Slider;

