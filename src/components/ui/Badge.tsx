import React, { useEffect } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing,
    interpolate,
} from 'react-native-reanimated';
import { Text } from './Text';
import { useTheme } from '@/contexts/ThemeContext';
import { SPACING, RADIUS } from '@/constants';
import { PALETTE } from '@/constants/colors';

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info' | 'primary';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
    /** Badge label */
    label?: string;
    /** Badge count (shows number) */
    count?: number;
    /** Badge variant */
    variant?: BadgeVariant;
    /** Badge size */
    size?: BadgeSize;
    /** Whether to pulse (for notifications) */
    pulse?: boolean;
    /** Dot only (no text) */
    dot?: boolean;
    /** Custom style */
    style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({
    label,
    count,
    variant = 'default',
    size = 'md',
    pulse = false,
    dot = false,
    style,
}) => {
    const { theme, isDark } = useTheme();
    const pulseAnim = useSharedValue(0);

    useEffect(() => {
        if (pulse) {
            pulseAnim.value = withRepeat(
                withTiming(1, {
                    duration: 1500,
                    easing: Easing.inOut(Easing.ease),
                }),
                -1,
                true
            );
        }
    }, [pulse]);

    const animatedStyle = useAnimatedStyle(() => {
        if (!pulse) return {};

        const scale = interpolate(pulseAnim.value, [0, 1], [1, 1.1]);
        const opacity = interpolate(pulseAnim.value, [0, 1], [1, 0.8]);

        return {
            transform: [{ scale }],
            opacity,
        };
    });

    const getColors = () => {
        switch (variant) {
            case 'success':
                return { bg: PALETTE.success, text: PALETTE.neutral[0] };
            case 'warning':
                return { bg: PALETTE.warning, text: PALETTE.neutral[900] };
            case 'error':
                return { bg: PALETTE.error, text: PALETTE.neutral[0] };
            case 'info':
                return { bg: PALETTE.info, text: PALETTE.neutral[0] };
            case 'primary':
                return { bg: PALETTE.green[400], text: PALETTE.neutral[0] };
            default:
                return { 
                    bg: isDark ? PALETTE.neutral[700] : PALETTE.neutral[200], 
                    text: theme.text 
                };
        }
    };

    const getSizeStyles = () => {
        if (dot) {
            const dotSizes = { sm: 6, md: 8, lg: 10 };
            return {
                width: dotSizes[size],
                height: dotSizes[size],
                borderRadius: dotSizes[size] / 2,
                padding: 0,
            };
        }

        switch (size) {
            case 'sm':
                return {
                    paddingHorizontal: SPACING.sm,
                    paddingVertical: 2,
                    borderRadius: RADIUS.sm,
                };
            case 'lg':
                return {
                    paddingHorizontal: SPACING.md,
                    paddingVertical: SPACING.xs,
                    borderRadius: RADIUS.md,
                };
            default:
                return {
                    paddingHorizontal: SPACING.sm + 2,
                    paddingVertical: 3,
                    borderRadius: RADIUS.sm,
                };
        }
    };

    const getFontSize = () => {
        switch (size) {
            case 'sm': return 10;
            case 'lg': return 14;
            default: return 12;
        }
    };

    const colors = getColors();
    const sizeStyles = getSizeStyles();
    const displayText = count !== undefined ? (count > 99 ? '99+' : String(count)) : label;

    return (
        <Animated.View
            style={[
                styles.badge,
                { backgroundColor: colors.bg },
                sizeStyles,
                animatedStyle,
                style,
            ]}
        >
            {!dot && displayText && (
                <Text
                    variant="caption"
                    weight="bold"
                    color={colors.text}
                    style={{ fontSize: getFontSize(), lineHeight: getFontSize() + 4 }}
                >
                    {displayText}
                </Text>
            )}
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    badge: {
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'flex-start',
    },
});

export default Badge;

