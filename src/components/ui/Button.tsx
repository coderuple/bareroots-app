import React, { useRef } from 'react';
import { StyleSheet, Pressable, ActivityIndicator, ViewStyle } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Text } from './Text';
import { WiggleView, WiggleViewRef } from '../animated/WiggleView';
import { useTheme } from '@/contexts/ThemeContext';
import { SPRING, SPACING, RADIUS } from '@/constants';
import { PALETTE } from '@/constants/colors';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
    /** Button label */
    title: string;
    /** Press handler */
    onPress?: () => void;
    /** Button style variant */
    variant?: ButtonVariant;
    /** Button size */
    size?: ButtonSize;
    /** Loading state */
    loading?: boolean;
    /** Disabled state */
    disabled?: boolean;
    /** Left icon */
    leftIcon?: keyof typeof Ionicons.glyphMap;
    /** Right icon */
    rightIcon?: keyof typeof Ionicons.glyphMap;
    /** Full width */
    fullWidth?: boolean;
    /** Custom style */
    style?: ViewStyle;
    /** Trigger wiggle animation (for errors) */
    error?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    leftIcon,
    rightIcon,
    fullWidth = true,
    style,
    error = false,
}) => {
    const { theme, isDark } = useTheme();
    const scale = useSharedValue(1);
    const wiggleRef = useRef<WiggleViewRef>(null);

    // Trigger wiggle when error prop changes to true
    React.useEffect(() => {
        if (error) {
            wiggleRef.current?.wiggle();
        }
    }, [error]);

    const handlePressIn = () => {
        scale.value = withSpring(0.96, SPRING.snappy);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    };

    const handlePressOut = () => {
        scale.value = withSpring(1, SPRING.bounce);
    };

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
        opacity: disabled ? 0.5 : 1,
    }));

    // Size configurations
    const sizeConfig = {
        sm: { height: 40, paddingHorizontal: SPACING.md, iconSize: 18, fontSize: 14 },
        md: { height: 52, paddingHorizontal: SPACING.lg, iconSize: 20, fontSize: 16 },
        lg: { height: 60, paddingHorizontal: SPACING.xl, iconSize: 22, fontSize: 18 },
    };

    const { height, paddingHorizontal, iconSize, fontSize } = sizeConfig[size];

    // Get colors based on variant
    const getColors = () => {
        switch (variant) {
            case 'primary':
                return {
                    bg: isDark ? PALETTE.green[500] : PALETTE.green[400],
                    text: PALETTE.neutral[0],
                    gradient: isDark 
                        ? [PALETTE.green[500], PALETTE.green[600], PALETTE.green[700]]
                        : [PALETTE.green[300], PALETTE.green[400], PALETTE.green[500]],
                };
            case 'secondary':
                return {
                    bg: isDark ? PALETTE.neutral[700] : PALETTE.neutral[800],
                    text: PALETTE.neutral[0],
                    gradient: null,
                };
            case 'outline':
                return {
                    bg: 'transparent',
                    text: theme.primary,
                    gradient: null,
                    border: theme.primary,
                };
            case 'ghost':
                return {
                    bg: 'transparent',
                    text: theme.primary,
                    gradient: null,
                };
            default:
                return { bg: theme.primary, text: PALETTE.neutral[0], gradient: null };
        }
    };

    const colors = getColors();

    const containerStyle: ViewStyle = {
        height,
        paddingHorizontal,
        borderRadius: RADIUS.full,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: SPACING.sm,
        width: fullWidth ? '100%' : undefined,
        backgroundColor: colors.gradient ? undefined : colors.bg,
        borderWidth: variant === 'outline' ? 2 : 0,
        borderColor: colors.border,
    };

    const renderContent = () => (
        <>
            {leftIcon && !loading && (
                <Ionicons name={leftIcon} size={iconSize} color={colors.text} />
            )}
            {loading ? (
                <ActivityIndicator color={colors.text} size="small" />
            ) : (
                <Text
                    variant="button"
                    weight="semiBold"
                    color={colors.text}
                    style={{ fontSize }}
                >
                    {title}
                </Text>
            )}
            {rightIcon && !loading && (
                <Ionicons name={rightIcon} size={iconSize} color={colors.text} />
            )}
        </>
    );

    const buttonContent = variant === 'primary' ? (
        <LinearGradient
            colors={colors.gradient || [colors.bg, colors.bg]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[containerStyle, styles.gradientContainer]}
        >
            {renderContent()}
        </LinearGradient>
    ) : (
        <Animated.View style={containerStyle}>
            {renderContent()}
        </Animated.View>
    );

    return (
        <WiggleView ref={wiggleRef} style={style}>
            <AnimatedPressable
                onPress={onPress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                disabled={disabled || loading}
                style={animatedStyle}
            >
                {buttonContent}
            </AnimatedPressable>
        </WiggleView>
    );
};

const styles = StyleSheet.create({
    gradientContainer: {
        overflow: 'hidden',
    },
});

export default Button;
