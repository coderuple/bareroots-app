import React, { useImperativeHandle, forwardRef } from 'react';
import { ViewProps } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSequence,
    withSpring,
    withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { SPRING, SUCCESS_POP } from '@/constants/animations';

export interface SuccessPopRef {
    pop: () => void;
}

interface SuccessPopProps extends ViewProps {
    /** Children to render */
    children: React.ReactNode;
    /** Scale amount for pop */
    popScale?: number;
    /** Duration of the pop */
    duration?: number;
    /** Whether to trigger haptic */
    haptic?: boolean;
}

export const SuccessPop = forwardRef<SuccessPopRef, SuccessPopProps>(({
    children,
    popScale = SUCCESS_POP.scale,
    duration = SUCCESS_POP.duration,
    haptic = true,
    style,
    ...props
}, ref) => {
    const scale = useSharedValue(1);

    const pop = () => {
        if (haptic) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }

        scale.value = withSequence(
            withSpring(popScale, SPRING.snappy),
            withSpring(1, SPRING.bounce)
        );
    };

    useImperativeHandle(ref, () => ({
        pop,
    }));

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    return (
        <Animated.View style={[animatedStyle, style]} {...props}>
            {children}
        </Animated.View>
    );
});

SuccessPop.displayName = 'SuccessPop';

export default SuccessPop;

