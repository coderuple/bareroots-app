import React, { useEffect } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import Svg, { Path, G, Defs, ClipPath, Rect } from 'react-native-svg';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing,
    interpolate,
} from 'react-native-reanimated';
import { useTheme } from '@/contexts/ThemeContext';
import { PATTERN_TIMING } from '@/constants/animations';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Leaf SVG path - organic leaf shape
const LEAF_PATH = "M12 2C12 2 4 8 4 14C4 18.4183 7.58172 22 12 22C16.4183 22 20 18.4183 20 14C20 8 12 2 12 2ZM12 4.5C12 4.5 17 9 17 14C17 16.7614 14.7614 19 12 19C9.23858 19 7 16.7614 7 14C7 9 12 4.5 12 4.5Z";
const SMALL_LEAF_PATH = "M6 1C6 1 2 4 2 7C2 9.20914 3.79086 11 6 11C8.20914 11 10 9.20914 10 7C10 4 6 1 6 1Z";

interface LeafProps {
    x: number;
    y: number;
    scale: number;
    rotation: number;
    opacity: number;
    animationDelay: number;
}

const AnimatedG = Animated.createAnimatedComponent(G);

const Leaf: React.FC<LeafProps> = ({ x, y, scale, rotation, opacity, animationDelay }) => {
    const { theme, isDark } = useTheme();
    const swayProgress = useSharedValue(0);
    const rotateProgress = useSharedValue(0);

    useEffect(() => {
        // Slow horizontal sway
        swayProgress.value = withRepeat(
            withTiming(1, {
                duration: PATTERN_TIMING.leafSway.duration,
                easing: PATTERN_TIMING.leafSway.easing,
            }),
            -1,
            true
        );
        
        // Very slow rotation
        rotateProgress.value = withRepeat(
            withTiming(1, {
                duration: PATTERN_TIMING.leafRotate.duration,
                easing: PATTERN_TIMING.leafRotate.easing,
            }),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        const translateX = interpolate(swayProgress.value, [0, 1], [-8, 8]);
        const rotationDelta = interpolate(rotateProgress.value, [0, 1], [-5, 5]);
        
        return {
            transform: [
                { translateX: x + translateX },
                { translateY: y },
                { rotate: `${rotation + rotationDelta}deg` },
                { scale },
            ],
        };
    });

    const leafColor = isDark 
        ? `rgba(76, 175, 80, ${opacity * 0.6})` 
        : `rgba(76, 175, 80, ${opacity})`;

    return (
        <AnimatedG style={animatedStyle}>
            <Path
                d={scale > 0.7 ? LEAF_PATH : SMALL_LEAF_PATH}
                fill={leafColor}
            />
        </AnimatedG>
    );
};

// Generate random leaf positions
const generateLeaves = (count: number): LeafProps[] => {
    const leaves: LeafProps[] = [];
    for (let i = 0; i < count; i++) {
        leaves.push({
            x: Math.random() * SCREEN_WIDTH,
            y: Math.random() * SCREEN_HEIGHT,
            scale: 0.4 + Math.random() * 0.8,
            rotation: Math.random() * 360,
            opacity: 0.04 + Math.random() * 0.06, // 0.04-0.10 opacity
            animationDelay: Math.random() * 5000,
        });
    }
    return leaves;
};

interface LeafPatternProps {
    leafCount?: number;
    style?: any;
}

export const LeafPattern: React.FC<LeafPatternProps> = ({ 
    leafCount = 15,
    style,
}) => {
    const leaves = React.useMemo(() => generateLeaves(leafCount), [leafCount]);

    return (
        <View style={[styles.container, style]} pointerEvents="none">
            <Svg width={SCREEN_WIDTH} height={SCREEN_HEIGHT} style={StyleSheet.absoluteFill}>
                {leaves.map((leaf, index) => (
                    <Leaf key={index} {...leaf} />
                ))}
            </Svg>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        overflow: 'hidden',
    },
});

export default LeafPattern;

