import React, { useEffect } from 'react';
import { ViewProps } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withDelay,
    Easing,
    FadeIn,
    FadeInDown,
    FadeInUp,
    FadeInLeft,
    FadeInRight,
} from 'react-native-reanimated';
import { TIMING, STAGGER } from '@/constants/animations';

type Direction = 'up' | 'down' | 'left' | 'right' | 'none';

interface FadeInViewProps extends ViewProps {
    /** Direction to fade in from */
    direction?: Direction;
    /** Delay before animation starts (ms) */
    delay?: number;
    /** Duration of animation (ms) */
    duration?: number;
    /** Distance to travel during fade */
    distance?: number;
    /** Children to render */
    children: React.ReactNode;
}

export const FadeInView: React.FC<FadeInViewProps> = ({
    direction = 'up',
    delay = 0,
    duration = TIMING.normal.duration,
    distance = 20,
    children,
    style,
    ...props
}) => {
    const opacity = useSharedValue(0);
    const translateX = useSharedValue(direction === 'left' ? -distance : direction === 'right' ? distance : 0);
    const translateY = useSharedValue(direction === 'up' ? distance : direction === 'down' ? -distance : 0);

    useEffect(() => {
        const timing = {
            duration,
            easing: Easing.out(Easing.ease),
        };

        opacity.value = withDelay(delay, withTiming(1, timing));
        translateX.value = withDelay(delay, withTiming(0, timing));
        translateY.value = withDelay(delay, withTiming(0, timing));
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [
            { translateX: translateX.value },
            { translateY: translateY.value },
        ],
    }));

    return (
        <Animated.View style={[animatedStyle, style]} {...props}>
            {children}
        </Animated.View>
    );
};

// Entering animations for use with entering prop
export const fadeInEntering = {
    up: (delay = 0) => FadeInUp.delay(delay).duration(400).easing(Easing.out(Easing.ease)),
    down: (delay = 0) => FadeInDown.delay(delay).duration(400).easing(Easing.out(Easing.ease)),
    left: (delay = 0) => FadeInLeft.delay(delay).duration(400).easing(Easing.out(Easing.ease)),
    right: (delay = 0) => FadeInRight.delay(delay).duration(400).easing(Easing.out(Easing.ease)),
    fade: (delay = 0) => FadeIn.delay(delay).duration(400).easing(Easing.out(Easing.ease)),
};

// Staggered list helper
interface StaggeredListProps extends ViewProps {
    children: React.ReactNode[];
    staggerDelay?: number;
    direction?: Direction;
    baseDelay?: number;
}

export const StaggeredList: React.FC<StaggeredListProps> = ({
    children,
    staggerDelay = STAGGER.normal,
    direction = 'up',
    baseDelay = 0,
    style,
    ...props
}) => {
    return (
        <Animated.View style={style} {...props}>
            {React.Children.map(children, (child, index) => (
                <FadeInView
                    direction={direction}
                    delay={baseDelay + index * staggerDelay}
                    key={index}
                >
                    {child}
                </FadeInView>
            ))}
        </Animated.View>
    );
};

export default FadeInView;

