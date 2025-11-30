import React, { useEffect } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    interpolateColor,
    useDerivedValue,
} from 'react-native-reanimated';
import { useTheme } from '@/contexts/ThemeContext';
import { PATTERN_TIMING } from '@/constants/animations';
import { PALETTE } from '@/constants/colors';
import { LeafPattern } from './LeafPattern';
import { WavePattern } from './WavePattern';
import { FloatingLeaves } from './FloatingLeaves';

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

interface GradientBackgroundProps {
    /** Overlay pattern type */
    overlay?: 'none' | 'leaves' | 'waves' | 'floating' | 'all';
    /** Number of leaves for leaf/floating overlay */
    leafCount?: number;
    /** Whether to animate gradient colors */
    animated?: boolean;
    /** Gradient variant */
    variant?: 'default' | 'warm' | 'cool' | 'subtle';
    /** Custom style */
    style?: any;
    /** Children to render on top */
    children?: React.ReactNode;
}

export const GradientBackground: React.FC<GradientBackgroundProps> = ({
    overlay = 'none',
    leafCount = 12,
    animated = true,
    variant = 'default',
    style,
    children,
}) => {
    const { isDark } = useTheme();
    const colorProgress = useSharedValue(0);

    useEffect(() => {
        if (animated) {
            colorProgress.value = withRepeat(
                withTiming(1, {
                    duration: PATTERN_TIMING.gradientShift.duration,
                    easing: PATTERN_TIMING.gradientShift.easing,
                }),
                -1,
                true
            );
        }
    }, [animated]);

    // Define gradient colors based on variant and theme
    const getGradientColors = () => {
        if (isDark) {
            switch (variant) {
                case 'warm':
                    return ['#0a1608', '#1a1a0a', '#0a0a0a'];
                case 'cool':
                    return ['#0a1610', '#0a1a1a', '#0a0a0a'];
                case 'subtle':
                    return ['#0f0f0f', '#0a0a0a', '#050505'];
                default:
                    return ['#0a1608', '#0f1510', '#0a0a0a'];
            }
        } else {
            switch (variant) {
                case 'warm':
                    return ['#fafaf8', '#f8f5f0', '#fef9e7'];
                case 'cool':
                    return ['#f0f7f4', '#f5f8fa', '#fafafa'];
                case 'subtle':
                    return ['#fafafa', '#f8f8f8', '#f5f5f5'];
                default:
                    return ['#f0f7f4', '#fafaf8', '#fef9e7'];
            }
        }
    };

    const animatedStyle = useAnimatedStyle(() => {
        if (!animated) return {};
        
        // Subtle opacity pulse for living feel
        const opacity = 0.97 + colorProgress.value * 0.03;
        
        return {
            opacity,
        };
    });

    const gradientColors = getGradientColors();

    const renderOverlay = () => {
        switch (overlay) {
            case 'leaves':
                return <LeafPattern leafCount={leafCount} />;
            case 'waves':
                return <WavePattern position="bottom" height={250} />;
            case 'floating':
                return <FloatingLeaves leafCount={Math.min(leafCount, 8)} />;
            case 'all':
                return (
                    <>
                        <LeafPattern leafCount={Math.floor(leafCount / 2)} />
                        <WavePattern position="bottom" height={200} />
                        <FloatingLeaves leafCount={Math.min(leafCount, 5)} />
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <View style={[styles.container, style]}>
            <Animated.View style={[StyleSheet.absoluteFill, animatedStyle]}>
                <LinearGradient
                    colors={gradientColors}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={StyleSheet.absoluteFill}
                />
            </Animated.View>
            
            {renderOverlay()}
            
            {children}
        </View>
    );
};

// Preset configurations for common use cases
export const GradientPresets = {
    /** Auth screens - warm with floating leaves */
    auth: {
        overlay: 'floating' as const,
        leafCount: 6,
        variant: 'warm' as const,
        animated: true,
    },
    /** Home dashboard - subtle with bottom waves */
    home: {
        overlay: 'waves' as const,
        variant: 'default' as const,
        animated: true,
    },
    /** Chat screen - minimal, subtle */
    chat: {
        overlay: 'none' as const,
        variant: 'subtle' as const,
        animated: false,
    },
    /** Profile - cool with static leaves */
    profile: {
        overlay: 'leaves' as const,
        leafCount: 10,
        variant: 'cool' as const,
        animated: true,
    },
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});

export default GradientBackground;

