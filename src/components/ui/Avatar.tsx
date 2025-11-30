import React, { useEffect } from 'react';
import { View, StyleSheet, ViewStyle, Image } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing,
    interpolate,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Text } from './Text';
import { useTheme } from '@/contexts/ThemeContext';
import { PALETTE } from '@/constants/colors';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
    /** Image source */
    source?: { uri: string } | number;
    /** Fallback initials (shown if no image) */
    initials?: string;
    /** Avatar size */
    size?: AvatarSize;
    /** Show gradient border */
    gradientBorder?: boolean;
    /** Animate with breathing glow */
    glow?: boolean;
    /** Custom style */
    style?: ViewStyle;
}

const SIZE_MAP = {
    xs: 24,
    sm: 32,
    md: 48,
    lg: 64,
    xl: 96,
};

const FONT_SIZE_MAP = {
    xs: 10,
    sm: 12,
    md: 18,
    lg: 24,
    xl: 36,
};

const BORDER_WIDTH_MAP = {
    xs: 1.5,
    sm: 2,
    md: 2.5,
    lg: 3,
    xl: 4,
};

export const Avatar: React.FC<AvatarProps> = ({
    source,
    initials,
    size = 'md',
    gradientBorder = false,
    glow = false,
    style,
}) => {
    const { isDark } = useTheme();
    const glowAnim = useSharedValue(0);

    const dimension = SIZE_MAP[size];
    const fontSize = FONT_SIZE_MAP[size];
    const borderWidth = BORDER_WIDTH_MAP[size];

    useEffect(() => {
        if (glow) {
            glowAnim.value = withRepeat(
                withTiming(1, {
                    duration: 3000,
                    easing: Easing.inOut(Easing.sin),
                }),
                -1,
                true
            );
        }
    }, [glow]);

    const animatedStyle = useAnimatedStyle(() => {
        if (!glow) return {};

        const scale = interpolate(glowAnim.value, [0, 1], [1, 1.05]);
        const shadowOpacity = interpolate(glowAnim.value, [0, 1], [0.2, 0.5]);

        return {
            transform: [{ scale }],
            shadowOpacity,
        };
    });

    const gradientColors = isDark
        ? [PALETTE.green[400], PALETTE.green[600], PALETTE.green[400]]
        : [PALETTE.green[300], PALETTE.green[500], PALETTE.green[300]];

    const innerSize = gradientBorder ? dimension - borderWidth * 2 : dimension;

    const renderContent = () => {
        if (source) {
            return (
                <Image
                    source={source}
                    style={[
                        styles.image,
                        { width: innerSize, height: innerSize, borderRadius: innerSize / 2 },
                    ]}
                />
            );
        }

        return (
            <View
                style={[
                    styles.initialsContainer,
                    {
                        width: innerSize,
                        height: innerSize,
                        borderRadius: innerSize / 2,
                    },
                ]}
            >
                <LinearGradient
                    colors={gradientColors}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={StyleSheet.absoluteFill}
                />
                <Text
                    variant="body1"
                    weight="bold"
                    color={PALETTE.neutral[0]}
                    style={{ fontSize }}
                >
                    {initials?.slice(0, 2).toUpperCase() || '?'}
                </Text>
            </View>
        );
    };

    if (gradientBorder) {
        return (
            <Animated.View
                style={[
                    styles.container,
                    {
                        width: dimension,
                        height: dimension,
                        borderRadius: dimension / 2,
                        shadowColor: PALETTE.green[400],
                        shadowOffset: { width: 0, height: 2 },
                        shadowRadius: 8,
                        shadowOpacity: glow ? 0.3 : 0,
                    },
                    animatedStyle,
                    style,
                ]}
            >
                <LinearGradient
                    colors={gradientColors}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[
                        styles.gradientBorder,
                        { borderRadius: dimension / 2 },
                    ]}
                >
                    {renderContent()}
                </LinearGradient>
            </Animated.View>
        );
    }

    return (
        <Animated.View
            style={[
                styles.container,
                {
                    width: dimension,
                    height: dimension,
                    borderRadius: dimension / 2,
                    shadowColor: PALETTE.green[400],
                    shadowOffset: { width: 0, height: 2 },
                    shadowRadius: 8,
                    shadowOpacity: glow ? 0.3 : 0,
                },
                animatedStyle,
                style,
            ]}
        >
            {renderContent()}
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        overflow: 'hidden',
    },
    gradientBorder: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        resizeMode: 'cover',
    },
    initialsContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
});

export default Avatar;

