import React from 'react';
import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withSequence,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Text } from './Text';
import { useTheme } from '@/contexts/ThemeContext';
import { SPRING, SPACING, RADIUS } from '@/constants';
import { PALETTE } from '@/constants/colors';

interface CheckboxProps {
    /** Checked state */
    checked: boolean;
    /** Change handler */
    onChange: (checked: boolean) => void;
    /** Label text */
    label?: string;
    /** Disabled state */
    disabled?: boolean;
    /** Size */
    size?: 'sm' | 'md' | 'lg';
    /** Custom style */
    style?: ViewStyle;
}

const SIZE_MAP = {
    sm: 18,
    md: 24,
    lg: 30,
};

const AnimatedView = Animated.createAnimatedComponent(Pressable);

export const Checkbox: React.FC<CheckboxProps> = ({
    checked,
    onChange,
    label,
    disabled = false,
    size = 'md',
    style,
}) => {
    const { theme, isDark } = useTheme();
    const scale = useSharedValue(1);
    const checkScale = useSharedValue(checked ? 1 : 0);

    React.useEffect(() => {
        checkScale.value = withSpring(checked ? 1 : 0, SPRING.bounce);
    }, [checked]);

    const handlePress = () => {
        if (disabled) return;

        // Bouncy pop animation
        scale.value = withSequence(
            withSpring(0.85, SPRING.snappy),
            withSpring(1.1, SPRING.bounce),
            withSpring(1, SPRING.gentle)
        );

        Haptics.impactAsync(
            checked 
                ? Haptics.ImpactFeedbackStyle.Light 
                : Haptics.ImpactFeedbackStyle.Medium
        );

        onChange(!checked);
    };

    const animatedBoxStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const animatedCheckStyle = useAnimatedStyle(() => ({
        transform: [{ scale: checkScale.value }],
        opacity: checkScale.value,
    }));

    const dimension = SIZE_MAP[size];
    const iconSize = dimension * 0.7;

    return (
        <Pressable
            onPress={handlePress}
            disabled={disabled}
            style={[styles.container, style]}
        >
            <Animated.View
                style={[
                    styles.checkbox,
                    {
                        width: dimension,
                        height: dimension,
                        borderRadius: RADIUS.sm,
                        borderColor: checked ? PALETTE.green[400] : theme.border,
                        backgroundColor: checked 
                            ? PALETTE.green[400] 
                            : isDark ? PALETTE.neutral[800] : PALETTE.neutral[0],
                    },
                    disabled && styles.disabled,
                    animatedBoxStyle,
                ]}
            >
                <Animated.View style={animatedCheckStyle}>
                    <Ionicons
                        name="checkmark"
                        size={iconSize}
                        color={PALETTE.neutral[0]}
                    />
                </Animated.View>
            </Animated.View>
            
            {label && (
                <Text
                    variant={size === 'sm' ? 'caption' : 'body1'}
                    color={disabled ? theme.textMuted : theme.text}
                    style={styles.label}
                >
                    {label}
                </Text>
            )}
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
    },
    disabled: {
        opacity: 0.5,
    },
    label: {
        marginLeft: SPACING.sm,
    },
});

export default Checkbox;

