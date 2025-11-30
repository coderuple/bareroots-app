import React, { useEffect } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import Animated, {
    useSharedValue,
    useAnimatedProps,
    withRepeat,
    withTiming,
    interpolate,
    Easing,
} from 'react-native-reanimated';
import { useTheme } from '@/contexts/ThemeContext';
import { PATTERN_TIMING } from '@/constants/animations';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const AnimatedPath = Animated.createAnimatedComponent(Path);

interface WaveLayerProps {
    height: number;
    yOffset: number;
    duration: number;
    opacity: number;
    color: string;
    amplitude?: number;
}

const WaveLayer: React.FC<WaveLayerProps> = ({
    height,
    yOffset,
    duration,
    opacity,
    color,
    amplitude = 20,
}) => {
    const progress = useSharedValue(0);
    const waveWidth = SCREEN_WIDTH * 2;

    useEffect(() => {
        progress.value = withRepeat(
            withTiming(1, {
                duration,
                easing: Easing.linear,
            }),
            -1,
            false
        );
    }, [duration]);

    const animatedProps = useAnimatedProps(() => {
        const translateX = interpolate(progress.value, [0, 1], [0, -SCREEN_WIDTH]);
        
        // Generate wave path
        const points: string[] = [];
        const segments = 12;
        
        for (let i = 0; i <= segments * 2; i++) {
            const x = (i / segments) * SCREEN_WIDTH + translateX;
            const y = yOffset + Math.sin((i / segments) * Math.PI * 2) * amplitude;
            
            if (i === 0) {
                points.push(`M ${x} ${y}`);
            } else {
                points.push(`L ${x} ${y}`);
            }
        }
        
        // Close the path at the bottom
        points.push(`L ${waveWidth + translateX} ${height}`);
        points.push(`L ${translateX} ${height}`);
        points.push('Z');
        
        return {
            d: points.join(' '),
        };
    });

    return (
        <AnimatedPath
            animatedProps={animatedProps}
            fill={color}
            opacity={opacity}
        />
    );
};

interface WavePatternProps {
    height?: number;
    position?: 'top' | 'bottom';
    style?: any;
}

export const WavePattern: React.FC<WavePatternProps> = ({
    height = 200,
    position = 'bottom',
    style,
}) => {
    const { isDark } = useTheme();
    
    const baseColor = isDark ? '76, 175, 80' : '76, 175, 80';
    
    const containerStyle = position === 'top' 
        ? { top: 0, transform: [{ rotate: '180deg' }] }
        : { bottom: 0 };

    return (
        <View style={[styles.container, { height }, containerStyle, style]} pointerEvents="none">
            <Svg width={SCREEN_WIDTH} height={height}>
                {/* Back wave - slowest, most transparent */}
                <WaveLayer
                    height={height}
                    yOffset={height * 0.3}
                    duration={PATTERN_TIMING.waveBack.duration}
                    opacity={isDark ? 0.03 : 0.04}
                    color={`rgba(${baseColor}, 1)`}
                    amplitude={25}
                />
                
                {/* Middle wave */}
                <WaveLayer
                    height={height}
                    yOffset={height * 0.5}
                    duration={PATTERN_TIMING.waveMid.duration}
                    opacity={isDark ? 0.05 : 0.06}
                    color={`rgba(${baseColor}, 1)`}
                    amplitude={18}
                />
                
                {/* Front wave - fastest, most visible */}
                <WaveLayer
                    height={height}
                    yOffset={height * 0.7}
                    duration={PATTERN_TIMING.waveFront.duration}
                    opacity={isDark ? 0.07 : 0.08}
                    color={`rgba(${baseColor}, 1)`}
                    amplitude={12}
                />
            </Svg>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        left: 0,
        right: 0,
        overflow: 'hidden',
    },
});

export default WavePattern;

