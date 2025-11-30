import React from 'react';
import { View, StyleSheet, ViewProps, Pressable } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme, useThemedShadows } from '@/contexts/ThemeContext';
import { SPRING, SPACING, RADIUS } from '@/constants';

type CardVariant = 'default' | 'elevated' | 'outlined' | 'glass';

interface CardProps extends ViewProps {
    /** Children to render */
    children: React.ReactNode;
    /** Card style variant */
    variant?: CardVariant;
    /** Press handler (makes card pressable) */
    onPress?: () => void;
    /** Padding size */
    padding?: keyof typeof SPACING;
    /** Border radius size */
    radius?: keyof typeof RADIUS;
    /** Disabled state */
    disabled?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const Card: React.FC<CardProps> = ({
    children,
    variant = 'default',
    onPress,
    padding = 'md',
    radius = 'lg',
    disabled = false,
    style,
    ...props
}) => {
    const { theme, isDark } = useTheme();
    const shadows = useThemedShadows();
    const scale = useSharedValue(1);

    const handlePressIn = () => {
        if (onPress && !disabled) {
            scale.value = withSpring(0.98, SPRING.gentle);
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
    };

    const handlePressOut = () => {
        scale.value = withSpring(1, SPRING.gentle);
    };

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
        opacity: disabled ? 0.6 : 1,
    }));

    const getVariantStyles = () => {
        switch (variant) {
            case 'elevated':
                return {
                    backgroundColor: theme.cardElevated,
                    ...shadows.lg,
                };
            case 'outlined':
                return {
                    backgroundColor: 'transparent',
                    borderWidth: 1.5,
                    borderColor: theme.border,
                };
            case 'glass':
                return {
                    backgroundColor: isDark 
                        ? 'rgba(255, 255, 255, 0.05)' 
                        : 'rgba(255, 255, 255, 0.85)',
                    borderWidth: 1,
                    borderColor: isDark 
                        ? 'rgba(255, 255, 255, 0.1)' 
                        : 'rgba(255, 255, 255, 0.3)',
                    ...shadows.sm,
                };
            default:
                return {
                    backgroundColor: theme.card,
                    borderWidth: 1,
                    borderColor: theme.border,
                    ...shadows.md,
                };
        }
    };

    const cardStyles = [
        styles.base,
        getVariantStyles(),
        { 
            padding: SPACING[padding],
            borderRadius: RADIUS[radius],
        },
        style,
    ];

    if (onPress) {
        return (
            <AnimatedPressable
                onPress={onPress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                disabled={disabled}
                style={[animatedStyle, cardStyles]}
                {...props}
            >
                {children}
            </AnimatedPressable>
        );
    }

    return (
        <View style={cardStyles} {...props}>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    base: {
        overflow: 'hidden',
    },
});

export default Card;

