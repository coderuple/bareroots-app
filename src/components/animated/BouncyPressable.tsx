import React from 'react';
import { Pressable, PressableProps, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { SPRING } from '@/constants/animations';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type HapticType = 'light' | 'medium' | 'heavy' | 'none';

interface BouncyPressableProps extends Omit<PressableProps, 'style'> {
    /** Children to render */
    children: React.ReactNode;
    /** Scale when pressed (default 0.95) */
    pressedScale?: number;
    /** Spring configuration */
    springConfig?: typeof SPRING.bounce;
    /** Haptic feedback type */
    haptic?: HapticType;
    /** Style for the pressable */
    style?: ViewStyle | ViewStyle[];
    /** Disabled state */
    disabled?: boolean;
}

const hapticMap = {
    light: Haptics.ImpactFeedbackStyle.Light,
    medium: Haptics.ImpactFeedbackStyle.Medium,
    heavy: Haptics.ImpactFeedbackStyle.Heavy,
};

export const BouncyPressable: React.FC<BouncyPressableProps> = ({
    children,
    pressedScale = 0.95,
    springConfig = SPRING.bounce,
    haptic = 'light',
    style,
    disabled = false,
    onPressIn,
    onPressOut,
    onPress,
    ...props
}) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
        opacity: disabled ? 0.5 : 1,
    }));

    const handlePressIn = (e: any) => {
        scale.value = withSpring(pressedScale, springConfig);
        
        if (haptic !== 'none') {
            Haptics.impactAsync(hapticMap[haptic]);
        }
        
        onPressIn?.(e);
    };

    const handlePressOut = (e: any) => {
        scale.value = withSpring(1, springConfig);
        onPressOut?.(e);
    };

    return (
        <AnimatedPressable
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={onPress}
            disabled={disabled}
            style={[animatedStyle, style]}
            {...props}
        >
            {children}
        </AnimatedPressable>
    );
};

export default BouncyPressable;

