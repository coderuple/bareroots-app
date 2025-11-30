import React, { useEffect } from 'react';
import { View, StyleSheet, ViewStyle, Dimensions } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing,
    interpolate,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/contexts/ThemeContext';
import { RADIUS } from '@/constants';
import { PALETTE } from '@/constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface SkeletonProps {
    /** Width (number for pixels, string for percentage) */
    width?: number | string;
    /** Height */
    height?: number;
    /** Border radius */
    radius?: keyof typeof RADIUS | number;
    /** Whether it's circular */
    circle?: boolean;
    /** Custom style */
    style?: ViewStyle;
}

export const Skeleton: React.FC<SkeletonProps> = ({
    width = '100%',
    height = 20,
    radius = 'sm',
    circle = false,
    style,
}) => {
    const { isDark } = useTheme();
    const shimmerAnim = useSharedValue(0);

    useEffect(() => {
        shimmerAnim.value = withRepeat(
            withTiming(1, {
                duration: 1500,
                easing: Easing.inOut(Easing.ease),
            }),
            -1,
            false
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        const translateX = interpolate(
            shimmerAnim.value,
            [0, 1],
            [-SCREEN_WIDTH, SCREEN_WIDTH]
        );

        return {
            transform: [{ translateX }],
        };
    });

    const getBorderRadius = () => {
        if (circle) return height / 2;
        if (typeof radius === 'number') return radius;
        return RADIUS[radius];
    };

    const baseColor = isDark ? PALETTE.neutral[800] : PALETTE.neutral[200];
    const shimmerColors = isDark
        ? ['transparent', 'rgba(255,255,255,0.05)', 'transparent']
        : ['transparent', 'rgba(255,255,255,0.6)', 'transparent'];

    const containerWidth = circle ? height : width;

    return (
        <View
            style={[
                styles.container,
                {
                    width: containerWidth,
                    height,
                    borderRadius: getBorderRadius(),
                    backgroundColor: baseColor,
                },
                style,
            ]}
        >
            <Animated.View style={[styles.shimmer, animatedStyle]}>
                <LinearGradient
                    colors={shimmerColors}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[StyleSheet.absoluteFill, { width: SCREEN_WIDTH }]}
                />
            </Animated.View>
        </View>
    );
};

// Preset skeleton components
export const SkeletonText: React.FC<{ lines?: number; lastLineWidth?: string }> = ({
    lines = 3,
    lastLineWidth = '60%',
}) => (
    <View style={styles.textContainer}>
        {Array.from({ length: lines }).map((_, index) => (
            <Skeleton
                key={index}
                height={14}
                width={index === lines - 1 ? lastLineWidth : '100%'}
                style={index > 0 ? styles.textLine : undefined}
            />
        ))}
    </View>
);

export const SkeletonAvatar: React.FC<{ size?: number }> = ({ size = 48 }) => (
    <Skeleton circle height={size} />
);

export const SkeletonCard: React.FC = () => (
    <View style={styles.cardContainer}>
        <View style={styles.cardHeader}>
            <SkeletonAvatar />
            <View style={styles.cardHeaderText}>
                <Skeleton height={14} width="60%" />
                <Skeleton height={12} width="40%" style={{ marginTop: 8 }} />
            </View>
        </View>
        <SkeletonText lines={2} />
    </View>
);

const styles = StyleSheet.create({
    container: {
        overflow: 'hidden',
    },
    shimmer: {
        ...StyleSheet.absoluteFillObject,
    },
    textContainer: {
        gap: 8,
    },
    textLine: {
        marginTop: 0,
    },
    cardContainer: {
        padding: 16,
        gap: 16,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    cardHeaderText: {
        flex: 1,
    },
});

export default Skeleton;

