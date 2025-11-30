import React from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useTheme } from '@/contexts/ThemeContext';
import { FONTS, TYPOGRAPHY } from '@/constants/typography';

type TextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'body1' | 'body2' | 'caption' | 'label' | 'button';
type FontWeight = 'regular' | 'medium' | 'semiBold' | 'bold' | 'extraBold';
type FontType = 'heading' | 'body';

interface TextProps extends RNTextProps {
    /** Typography variant */
    variant?: TextVariant;
    /** Font weight */
    weight?: FontWeight;
    /** Font type (heading uses Lora, body uses Nunito) */
    fontType?: FontType;
    /** Text color (uses theme if not provided) */
    color?: string;
    /** Text alignment */
    align?: 'left' | 'center' | 'right';
    /** Animate entrance */
    animate?: boolean;
    /** Animation delay */
    animationDelay?: number;
}

const AnimatedText = Animated.createAnimatedComponent(RNText);

export const Text: React.FC<TextProps> = ({
    variant = 'body1',
    weight = 'regular',
    fontType,
    color,
    align = 'left',
    animate = false,
    animationDelay = 0,
    style,
    children,
    ...props
}) => {
    const { theme } = useTheme();

    // Determine font type based on variant if not explicitly set
    const effectiveFontType = fontType || (
        ['h1', 'h2', 'h3', 'h4'].includes(variant) ? 'heading' : 'body'
    );

    // Get font family
    const getFontFamily = () => {
        const fonts = effectiveFontType === 'heading' ? FONTS.heading : FONTS.body;
        switch (weight) {
            case 'extraBold':
                return effectiveFontType === 'body' ? FONTS.body.extraBold : FONTS.body.bold;
            case 'bold':
                return fonts.bold;
            case 'semiBold':
                return fonts.semiBold;
            case 'medium':
                return fonts.medium;
            default:
                return fonts.regular;
        }
    };

    // Get typography styles
    const typographyStyle = TYPOGRAPHY[variant] || TYPOGRAPHY.body1;

    const textStyle = {
        ...typographyStyle,
        fontFamily: getFontFamily(),
        color: color || theme.text,
        textAlign: align,
    };

    if (animate) {
        return (
            <AnimatedText
                entering={FadeIn.delay(animationDelay).duration(400)}
                style={[textStyle, style]}
                {...props}
            >
                {children}
            </AnimatedText>
        );
    }

    return (
        <RNText style={[textStyle, style]} {...props}>
            {children}
        </RNText>
    );
};

export default Text;
