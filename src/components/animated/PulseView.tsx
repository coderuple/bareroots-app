import React, { useEffect } from 'react';
import { ViewProps } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing,
    interpolate,
} from 'react-native-reanimated';
import { PULSE } from '@/constants/animations';

interface PulseViewProps extends ViewProps {
    /** Children to render */
    children: React.ReactNode;
    /** Minimum scale */
    minScale?: number;
    /** Maximum scale */
    maxScale?: number;
    /** Duration of one pulse cycle in ms */
    duration?: number;
    /** Whether pulse is active */
    active?: boolean;
    /** Delay before starting */
    delay?: number;
}

export const PulseView: React.FC<PulseViewProps> = ({
    children,
    minScale = PULSE.gentle.minScale,
    maxScale = PULSE.gentle.maxScale,
    duration = PULSE.gentle.duration,
    active = true,
    delay = 0,
    style,
    ...props
}) => {
    const progress = useSharedValue(0);

    useEffect(() => {
        if (!active) {
            progress.value = 0;
            return;
        }

        const startAnimation = () => {
            progress.value = withRepeat(
                withTiming(1, {
                    duration,
                    easing: Easing.inOut(Easing.sin),
                }),
                -1,
                true
            );
        };

        if (delay > 0) {
            const timeout = setTimeout(startAnimation, delay);
            return () => clearTimeout(timeout);
        } else {
            startAnimation();
        }
    }, [active, duration, delay]);

    const animatedStyle = useAnimatedStyle(() => {
        const scale = interpolate(progress.value, [0, 1], [minScale, maxScale]);

        return {
            transform: [{ scale }],
        };
    });

    return (
        <Animated.View style={[animatedStyle, style]} {...props}>
            {children}
        </Animated.View>
    );
};

export default PulseView;

