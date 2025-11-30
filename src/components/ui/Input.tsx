import React, { useState, useRef, useImperativeHandle, forwardRef } from 'react';
import {
    TextInput,
    TextInputProps,
    View,
    StyleSheet,
    Pressable,
} from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withSequence,
    interpolateColor,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Text } from './Text';
import { useTheme } from '@/contexts/ThemeContext';
import { SPACING, RADIUS } from '@/constants';
import { PALETTE } from '@/constants/colors';

const AnimatedView = Animated.createAnimatedComponent(View);

export interface InputRef {
    focus: () => void;
    blur: () => void;
    shake: () => void;
}

interface InputProps extends TextInputProps {
    /** Label text */
    label?: string;
    /** Error message */
    error?: string;
    /** Helper text */
    helper?: string;
    /** Left icon */
    leftIcon?: keyof typeof Ionicons.glyphMap;
    /** Right icon */
    rightIcon?: keyof typeof Ionicons.glyphMap;
    /** Right icon press handler */
    onRightIconPress?: () => void;
    /** Disabled state */
    disabled?: boolean;
}

export const Input = forwardRef<InputRef, InputProps>(({
    label,
    error,
    helper,
    leftIcon,
    rightIcon,
    onRightIconPress,
    secureTextEntry,
    disabled = false,
    style,
    onFocus,
    onBlur,
    ...props
}, ref) => {
    const { theme, isDark } = useTheme();
    const [isFocused, setIsFocused] = useState(false);
    const [isSecure, setIsSecure] = useState(secureTextEntry);
    const inputRef = useRef<TextInput>(null);
    
    const focusAnim = useSharedValue(0);
    const shakeAnim = useSharedValue(0);

    useImperativeHandle(ref, () => ({
        focus: () => inputRef.current?.focus(),
        blur: () => inputRef.current?.blur(),
        shake: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
            shakeAnim.value = withSequence(
                withTiming(10, { duration: 50 }),
                withTiming(-10, { duration: 50 }),
                withTiming(10, { duration: 50 }),
                withTiming(-10, { duration: 50 }),
                withTiming(0, { duration: 50 })
            );
        },
    }));

    const handleFocus = (e: any) => {
        setIsFocused(true);
        focusAnim.value = withTiming(1, { duration: 200 });
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onFocus?.(e);
    };

    const handleBlur = (e: any) => {
        setIsFocused(false);
        focusAnim.value = withTiming(0, { duration: 200 });
        onBlur?.(e);
    };

    const toggleSecure = () => {
        setIsSecure(!isSecure);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    };

    const animatedContainerStyle = useAnimatedStyle(() => {
        const borderColor = error
            ? PALETTE.error
            : interpolateColor(
                focusAnim.value,
                [0, 1],
                [theme.border, PALETTE.green[400]]
            );

        return {
            borderColor,
            transform: [{ translateX: shakeAnim.value }],
        };
    });

    const iconColor = isFocused ? PALETTE.green[400] : theme.textMuted;

    return (
        <View style={[styles.container, style]}>
            {label && (
                <Text
                    variant="caption"
                    weight="semiBold"
                    color={isFocused ? PALETTE.green[400] : theme.textSecondary}
                    style={styles.label}
                >
                    {label.toUpperCase()}
                </Text>
            )}
            
            <AnimatedView style={[
                styles.inputContainer,
                { backgroundColor: theme.card },
                animatedContainerStyle,
            ]}>
                {leftIcon && (
                    <Ionicons
                        name={leftIcon}
                        size={20}
                        color={iconColor}
                        style={styles.leftIcon}
                    />
                )}
                
                <TextInput
                    ref={inputRef}
                    style={[
                        styles.input,
                        { color: theme.text },
                        leftIcon && styles.inputWithLeftIcon,
                        (rightIcon || secureTextEntry) && styles.inputWithRightIcon,
                    ]}
                    placeholderTextColor={theme.textMuted}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    secureTextEntry={isSecure}
                    editable={!disabled}
                    {...props}
                />
                
                {secureTextEntry && (
                    <Pressable onPress={toggleSecure} style={styles.rightIcon}>
                        <Ionicons
                            name={isSecure ? 'eye-outline' : 'eye-off-outline'}
                            size={20}
                            color={theme.textMuted}
                        />
                    </Pressable>
                )}
                
                {rightIcon && !secureTextEntry && (
                    <Pressable onPress={onRightIconPress} style={styles.rightIcon}>
                        <Ionicons name={rightIcon} size={20} color={theme.textMuted} />
                    </Pressable>
                )}
            </AnimatedView>
            
            {(error || helper) && (
                <View style={styles.messageContainer}>
                    {error && (
                        <View style={styles.errorRow}>
                            <Ionicons name="alert-circle" size={14} color={PALETTE.error} />
                            <Text variant="caption" color={PALETTE.error} style={styles.messageText}>
                                {error}
                            </Text>
                        </View>
                    )}
                    {helper && !error && (
                        <Text variant="caption" color={theme.textMuted} style={styles.messageText}>
                            {helper}
                        </Text>
                    )}
                </View>
            )}
        </View>
    );
});

Input.displayName = 'Input';

const styles = StyleSheet.create({
    container: {
        marginBottom: SPACING.md,
    },
    label: {
        marginBottom: SPACING.xs,
        marginLeft: SPACING.xs,
        letterSpacing: 0.5,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1.5,
        borderRadius: RADIUS.md,
        overflow: 'hidden',
    },
    input: {
        flex: 1,
        height: 52,
        paddingHorizontal: SPACING.md,
        fontSize: 16,
    },
    inputWithLeftIcon: {
        paddingLeft: SPACING.xs,
    },
    inputWithRightIcon: {
        paddingRight: SPACING.xs,
    },
    leftIcon: {
        marginLeft: SPACING.md,
    },
    rightIcon: {
        padding: SPACING.md,
    },
    messageContainer: {
        marginTop: SPACING.xs,
        marginLeft: SPACING.xs,
    },
    errorRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    messageText: {
        marginLeft: 2,
    },
});

export default Input;
