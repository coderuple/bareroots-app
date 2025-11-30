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
import { FLOAT } from '@/constants/animations';

interface FloatingElementProps extends ViewProps {
    /** Children to render */
    children: React.ReactNode;
    /** Floating distance in pixels */
    distance?: number;
    /** Duration of one float cycle in ms */
    duration?: number;
    /** Whether to also rotate slightly */
    rotate?: boolean;
    /** Rotation amount in degrees */
    rotationAmount?: number;
    /** Delay before starting animation */
    delay?: number;
}

export const FloatingElement: React.FC<FloatingElementProps> = ({
    children,
    distance = FLOAT.gentle.distance,
    duration = FLOAT.gentle.duration,
    rotate = false,
    rotationAmount = 3,
    delay = 0,
    style,
    ...props
}) => {
    const progress = useSharedValue(0);

    useEffect(() => {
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
    }, [duration, delay]);

    const animatedStyle = useAnimatedStyle(() => {
        const translateY = interpolate(progress.value, [0, 1], [0, -distance]);
        const rotation = rotate 
            ? interpolate(progress.value, [0, 0.5, 1], [-rotationAmount, rotationAmount, -rotationAmount])
            : 0;

        return {
            transform: [
                { translateY },
                { rotate: `${rotation}deg` },
            ],
        };
    });

    return (
        <Animated.View style={[animatedStyle, style]} {...props}>
            {children}
        </Animated.View>
    );
};

export default FloatingElement;

