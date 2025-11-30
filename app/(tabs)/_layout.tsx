import React from 'react';
import { View, StyleSheet, Pressable, Platform } from 'react-native';
import { Tabs } from 'expo-router';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    interpolate,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/contexts/ThemeContext';
import { Text } from '@/components/ui';
import { SPRING, SPACING, RADIUS } from '@/constants';
import { PALETTE } from '@/constants/colors';

interface TabIconProps {
    name: keyof typeof Ionicons.glyphMap;
    focused: boolean;
    color: string;
    label: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const TabIcon: React.FC<TabIconProps> = ({ name, focused, color, label }) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }],
        };
    });

    return (
        <Animated.View style={[styles.tabIconContainer, animatedStyle]}>
            <Ionicons name={name} size={24} color={color} />
            {focused && (
                <Animated.View style={styles.activeIndicator}>
                    <View style={[styles.activeDot, { backgroundColor: PALETTE.green[400] }]} />
                </Animated.View>
            )}
        </Animated.View>
    );
};

const CustomTabBar: React.FC<{
    state: any;
    descriptors: any;
    navigation: any;
}> = ({ state, descriptors, navigation }) => {
    const { theme, isDark } = useTheme();

    return (
        <View style={styles.tabBarWrapper}>
            <BlurView
                intensity={isDark ? 40 : 80}
                tint={isDark ? 'dark' : 'light'}
                style={styles.blurContainer}
            >
                <View
                    style={[
                        styles.tabBar,
                        {
                            backgroundColor: isDark 
                                ? 'rgba(10, 10, 10, 0.85)' 
                                : 'rgba(255, 255, 255, 0.85)',
                            borderTopColor: theme.border,
                        },
                    ]}
                >
                    {state.routes.map((route: any, index: number) => {
                        const { options } = descriptors[route.key];
                        const label = options.title || route.name;
                        const isFocused = state.index === index;

                        const getIconName = (): keyof typeof Ionicons.glyphMap => {
                            switch (route.name) {
                                case 'index':
                                    return isFocused ? 'home' : 'home-outline';
                                case 'chat':
                                    return isFocused ? 'chatbubbles' : 'chatbubbles-outline';
                                case 'track':
                                    return isFocused ? 'list' : 'list-outline';
                                case 'learn':
                                    return isFocused ? 'book' : 'book-outline';
                                case 'profile':
                                    return isFocused ? 'person' : 'person-outline';
                                default:
                                    return 'ellipse-outline';
                            }
                        };

                        const onPress = () => {
                            const event = navigation.emit({
                                type: 'tabPress',
                                target: route.key,
                                canPreventDefault: true,
                            });

                            if (!isFocused && !event.defaultPrevented) {
                                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                                navigation.navigate(route.name);
                            }
                        };

                        const onLongPress = () => {
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                            navigation.emit({
                                type: 'tabLongPress',
                                target: route.key,
                            });
                        };

                        const color = isFocused ? PALETTE.green[400] : theme.textMuted;

                        return (
                            <TabBarButton
                                key={route.key}
                                onPress={onPress}
                                onLongPress={onLongPress}
                                isFocused={isFocused}
                                iconName={getIconName()}
                                label={label}
                                color={color}
                            />
                        );
                    })}
                </View>
            </BlurView>
        </View>
    );
};

const TabBarButton: React.FC<{
    onPress: () => void;
    onLongPress: () => void;
    isFocused: boolean;
    iconName: keyof typeof Ionicons.glyphMap;
    label: string;
    color: string;
}> = ({ onPress, onLongPress, isFocused, iconName, label, color }) => {
    const scale = useSharedValue(1);
    const { theme } = useTheme();

    const handlePressIn = () => {
        scale.value = withSpring(0.9, SPRING.snappy);
    };

    const handlePressOut = () => {
        scale.value = withSpring(1, SPRING.bounce);
    };

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    return (
        <AnimatedPressable
            onPress={onPress}
            onLongPress={onLongPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            style={[styles.tabButton, animatedStyle]}
        >
            <Ionicons name={iconName} size={24} color={color} />
            <Text
                variant="caption"
                weight={isFocused ? 'semiBold' : 'regular'}
                color={color}
                style={styles.tabLabel}
            >
                {label}
            </Text>
            {isFocused && (
                <Animated.View style={styles.activeIndicator}>
                    <View style={[styles.activeDot, { backgroundColor: PALETTE.green[400] }]} />
                </Animated.View>
            )}
        </AnimatedPressable>
    );
};

export default function TabLayout() {
    const { theme, isDark } = useTheme();

    return (
        <Tabs
            tabBar={(props) => <CustomTabBar {...props} />}
            screenOptions={{
                headerShown: false,
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                }}
            />
            <Tabs.Screen
                name="chat"
                options={{
                    title: 'Chat',
                }}
            />
            <Tabs.Screen
                name="track"
                options={{
                    title: 'Track',
                }}
            />
            <Tabs.Screen
                name="learn"
                options={{
                    title: 'Learn',
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    tabBarWrapper: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    blurContainer: {
        overflow: 'hidden',
    },
    tabBar: {
        flexDirection: 'row',
        paddingBottom: Platform.OS === 'ios' ? 24 : 12,
        paddingTop: 12,
        paddingHorizontal: SPACING.md,
        borderTopWidth: 0.5,
    },
    tabButton: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: SPACING.xs,
    },
    tabIconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabLabel: {
        marginTop: 4,
        fontSize: 10,
    },
    activeIndicator: {
        position: 'absolute',
        top: -8,
        alignItems: 'center',
    },
    activeDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
    },
});
