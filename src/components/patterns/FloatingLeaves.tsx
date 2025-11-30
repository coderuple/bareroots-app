import React, { useEffect, useMemo } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import Svg, { Path, G } from 'react-native-svg';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    withDelay,
    interpolate,
    Easing,
} from 'react-native-reanimated';
import { useTheme } from '@/contexts/ThemeContext';
import { PATTERN_TIMING } from '@/constants/animations';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Multiple leaf shapes for variety
const LEAF_PATHS = [
    // Simple leaf
    "M12 2C12 2 4 8 4 14C4 18.4183 7.58172 22 12 22C16.4183 22 20 18.4183 20 14C20 8 12 2 12 2Z",
    // Rounded leaf
    "M10 1C10 1 3 6 3 11C3 14.866 6.13401 18 10 18C13.866 18 17 14.866 17 11C17 6 10 1 10 1Z",
    // Elongated leaf
    "M8 0C8 0 2 8 2 16C2 20.4183 4.80761 24 8 24C11.1924 24 14 20.4183 14 16C14 8 8 0 8 0Z",
];

interface FloatingLeafData {
    id: number;
    startX: number;
    startY: number;
    size: number;
    pathIndex: number;
    riseDuration: number;
    rotateDuration: number;
    driftAmplitude: number;
    driftDuration: number;
    delay: number;
    opacity: number;
}

const AnimatedG = Animated.createAnimatedComponent(G);

const FloatingLeaf: React.FC<{ leaf: FloatingLeafData }> = ({ leaf }) => {
    const { isDark } = useTheme();
    
    const riseProgress = useSharedValue(0);
    const rotateProgress = useSharedValue(0);
    const driftProgress = useSharedValue(0);

    useEffect(() => {
        // Slow rise from bottom to top
        riseProgress.value = withDelay(
            leaf.delay,
            withRepeat(
                withTiming(1, {
                    duration: leaf.riseDuration,
                    easing: Easing.linear,
                }),
                -1,
                false
            )
        );
        
        // Continuous rotation
        rotateProgress.value = withDelay(
            leaf.delay,
            withRepeat(
                withTiming(1, {
                    duration: leaf.rotateDuration,
                    easing: Easing.linear,
                }),
                -1,
                false
            )
        );
        
        // Horizontal drift (sine wave)
        driftProgress.value = withDelay(
            leaf.delay,
            withRepeat(
                withTiming(1, {
                    duration: leaf.driftDuration,
                    easing: PATTERN_TIMING.floatDrift.easing,
                }),
                -1,
                true
            )
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        // Rise from bottom (start at screen height + offset, end above screen)
        const translateY = interpolate(
            riseProgress.value,
            [0, 1],
            [SCREEN_HEIGHT + 50, -100]
        );
        
        // Horizontal drift
        const translateX = leaf.startX + interpolate(
            driftProgress.value,
            [0, 1],
            [-leaf.driftAmplitude, leaf.driftAmplitude]
        );
        
        // Full rotation
        const rotation = interpolate(rotateProgress.value, [0, 1], [0, 360]);
        
        // Fade in at bottom, fade out at top
        const opacity = interpolate(
            riseProgress.value,
            [0, 0.1, 0.9, 1],
            [0, leaf.opacity, leaf.opacity, 0]
        );

        return {
            transform: [
                { translateX },
                { translateY },
                { rotate: `${rotation}deg` },
                { scale: leaf.size },
            ],
            opacity,
        };
    });

    const leafColor = isDark 
        ? `rgba(76, 175, 80, 0.5)` 
        : `rgba(76, 175, 80, 0.8)`;

    return (
        <AnimatedG style={animatedStyle}>
            <Path
                d={LEAF_PATHS[leaf.pathIndex]}
                fill={leafColor}
            />
        </AnimatedG>
    );
};

// Generate random floating leaves
const generateFloatingLeaves = (count: number): FloatingLeafData[] => {
    return Array.from({ length: count }, (_, i) => ({
        id: i,
        startX: Math.random() * SCREEN_WIDTH,
        startY: SCREEN_HEIGHT + Math.random() * 200, // Start below screen
        size: 0.5 + Math.random() * 0.7, // 0.5x to 1.2x
        pathIndex: Math.floor(Math.random() * LEAF_PATHS.length),
        riseDuration: 25000 + Math.random() * 10000, // 25-35 seconds
        rotateDuration: 35000 + Math.random() * 10000, // 35-45 seconds
        driftAmplitude: 20 + Math.random() * 30, // 20-50px drift
        driftDuration: 12000 + Math.random() * 6000, // 12-18 seconds
        delay: Math.random() * 15000, // 0-15s delay for stagger
        opacity: 0.15 + Math.random() * 0.25, // 0.15-0.40 opacity
    }));
};

interface FloatingLeavesProps {
    leafCount?: number;
    style?: any;
}

export const FloatingLeaves: React.FC<FloatingLeavesProps> = ({
    leafCount = 6,
    style,
}) => {
    const leaves = useMemo(() => generateFloatingLeaves(leafCount), [leafCount]);

    return (
        <View style={[styles.container, style]} pointerEvents="none">
            <Svg 
                width={SCREEN_WIDTH} 
                height={SCREEN_HEIGHT} 
                style={StyleSheet.absoluteFill}
            >
                {leaves.map((leaf) => (
                    <FloatingLeaf key={leaf.id} leaf={leaf} />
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

export default FloatingLeaves;

