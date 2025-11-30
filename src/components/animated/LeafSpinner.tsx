import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, G } from 'react-native-svg';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing,
} from 'react-native-reanimated';
import { useTheme } from '@/contexts/ThemeContext';
import { PALETTE } from '@/constants/colors';

interface LeafSpinnerProps {
    /** Size of the spinner */
    size?: number;
    /** Rotation duration in ms */
    duration?: number;
    /** Custom color */
    color?: string;
}

const AnimatedG = Animated.createAnimatedComponent(G);

// Leaf path centered at origin
const LEAF_PATH = "M0 -12C0 -12 -8 -4 -8 4C-8 9.5 -4.4 14 0 14C4.4 14 8 9.5 8 4C8 -4 0 -12 0 -12Z";

export const LeafSpinner: React.FC<LeafSpinnerProps> = ({
    size = 40,
    duration = 2000,
    color,
}) => {
    const { isDark } = useTheme();
    const rotation = useSharedValue(0);

    const leafColor = color || PALETTE.green[400];

    useEffect(() => {
        rotation.value = withRepeat(
            withTiming(360, {
                duration,
                easing: Easing.linear,
            }),
            -1,
            false
        );
    }, [duration]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${rotation.value}deg` }],
    }));

    const centerX = size / 2;
    const centerY = size / 2;

    return (
        <View style={[styles.container, { width: size, height: size }]}>
            <Animated.View style={[styles.spinnerContainer, animatedStyle]}>
                <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                    {/* Multiple leaves arranged in a circle */}
                    {[0, 90, 180, 270].map((angle, index) => (
                        <G
                            key={index}
                            transform={`translate(${centerX}, ${centerY}) rotate(${angle}) translate(0, -${size * 0.15})`}
                            opacity={0.3 + (index * 0.2)} // Varying opacity for depth
                        >
                            <Path
                                d={LEAF_PATH}
                                fill={leafColor}
                                scale={size / 50}
                            />
                        </G>
                    ))}
                </Svg>
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    spinnerContainer: {
        width: '100%',
        height: '100%',
    },
});

export default LeafSpinner;

