import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    withDelay,
    Easing,
    interpolate,
} from 'react-native-reanimated';
import { useTheme } from '@/contexts/ThemeContext';
import { TYPING_DOTS } from '@/constants/animations';
import { PALETTE } from '@/constants/colors';

interface TypingDotsProps {
    /** Dot size */
    dotSize?: number;
    /** Spacing between dots */
    spacing?: number;
    /** Jump height */
    jumpHeight?: number;
    /** Animation duration per dot */
    duration?: number;
    /** Stagger delay between dots */
    staggerDelay?: number;
    /** Custom color */
    color?: string;
}

const Dot: React.FC<{
    size: number;
    jumpHeight: number;
    duration: number;
    delay: number;
    color: string;
}> = ({ size, jumpHeight, duration, delay, color }) => {
    const progress = useSharedValue(0);

    useEffect(() => {
        progress.value = withDelay(
            delay,
            withRepeat(
                withTiming(1, {
                    duration,
                    easing: Easing.inOut(Easing.ease),
                }),
                -1,
                true
            )
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        const translateY = interpolate(progress.value, [0, 0.5, 1], [0, -jumpHeight, 0]);
        const scale = interpolate(progress.value, [0, 0.5, 1], [1, 1.1, 1]);
        const opacity = interpolate(progress.value, [0, 0.5, 1], [0.5, 1, 0.5]);

        return {
            transform: [
                { translateY },
                { scale },
            ],
            opacity,
        };
    });

    return (
        <Animated.View
            style={[
                styles.dot,
                {
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    backgroundColor: color,
                },
                animatedStyle,
            ]}
        />
    );
};

export const TypingDots: React.FC<TypingDotsProps> = ({
    dotSize = TYPING_DOTS.dotSize,
    spacing = TYPING_DOTS.dotSpacing,
    jumpHeight = TYPING_DOTS.jumpHeight,
    duration = TYPING_DOTS.duration,
    staggerDelay = TYPING_DOTS.stagger,
    color,
}) => {
    const { theme } = useTheme();
    const dotColor = color || PALETTE.green[400];

    return (
        <View style={[styles.container, { gap: spacing }]}>
            {[0, 1, 2].map((index) => (
                <Dot
                    key={index}
                    size={dotSize}
                    jumpHeight={jumpHeight}
                    duration={duration}
                    delay={index * staggerDelay}
                    color={dotColor}
                />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 8,
    },
    dot: {
        // Base styles applied inline
    },
});

export default TypingDots;

