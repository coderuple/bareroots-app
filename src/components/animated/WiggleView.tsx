import React, { useImperativeHandle, forwardRef } from 'react';
import { ViewProps } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSequence,
    withTiming,
    Easing,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { SHAKE } from '@/constants/animations';

export interface WiggleViewRef {
    wiggle: () => void;
    shake: () => void;
}

interface WiggleViewProps extends ViewProps {
    /** Children to render */
    children: React.ReactNode;
    /** Whether to trigger haptic on wiggle */
    haptic?: boolean;
}

export const WiggleView = forwardRef<WiggleViewRef, WiggleViewProps>(({
    children,
    haptic = true,
    style,
    ...props
}, ref) => {
    const translateX = useSharedValue(0);
    const rotation = useSharedValue(0);

    const shake = () => {
        const { distance, duration, oscillations } = SHAKE.horizontal;
        const segmentDuration = duration / (oscillations * 2);
        
        if (haptic) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        }

        translateX.value = withSequence(
            ...Array(oscillations).fill(null).flatMap((_, i) => [
                withTiming(i % 2 === 0 ? distance : -distance, { 
                    duration: segmentDuration,
                    easing: Easing.inOut(Easing.ease),
                }),
                withTiming(i % 2 === 0 ? -distance : distance, { 
                    duration: segmentDuration,
                    easing: Easing.inOut(Easing.ease),
                }),
            ]),
            withTiming(0, { duration: segmentDuration })
        );
    };

    const wiggle = () => {
        const { rotation: rotationAmount, duration, oscillations } = SHAKE.wiggle;
        const segmentDuration = duration / (oscillations * 2);
        
        if (haptic) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }

        rotation.value = withSequence(
            ...Array(oscillations).fill(null).flatMap((_, i) => [
                withTiming(i % 2 === 0 ? rotationAmount : -rotationAmount, { 
                    duration: segmentDuration,
                    easing: Easing.inOut(Easing.ease),
                }),
                withTiming(i % 2 === 0 ? -rotationAmount : rotationAmount, { 
                    duration: segmentDuration,
                    easing: Easing.inOut(Easing.ease),
                }),
            ]),
            withTiming(0, { duration: segmentDuration })
        );
    };

    useImperativeHandle(ref, () => ({
        wiggle,
        shake,
    }));

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: translateX.value },
            { rotate: `${rotation.value}deg` },
        ],
    }));

    return (
        <Animated.View style={[animatedStyle, style]} {...props}>
            {children}
        </Animated.View>
    );
});

WiggleView.displayName = 'WiggleView';

export default WiggleView;

