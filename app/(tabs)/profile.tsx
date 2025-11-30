import React, { useState } from 'react';
import {
    View,
    StyleSheet,
    ScrollView,
    Switch,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useAuthStore } from '@/stores/auth';
import { useTheme } from '@/contexts/ThemeContext';
import { GradientBackground, LeafPattern } from '@/components/patterns';
import { BouncyPressable, FadeInView, FloatingElement } from '@/components/animated';
import { Text, Card, Avatar, Badge, Button, ProgressBar } from '@/components/ui';
import { SPACING, RADIUS } from '@/constants';
import { PALETTE } from '@/constants/colors';

interface SettingsRowProps {
    icon: keyof typeof Ionicons.glyphMap;
    label: string;
    value?: string;
    onPress?: () => void;
    showChevron?: boolean;
    rightElement?: React.ReactNode;
    delay?: number;
}

const SettingsRow: React.FC<SettingsRowProps> = ({
    icon,
    label,
    value,
    onPress,
    showChevron = true,
    rightElement,
    delay = 0,
}) => {
    const { theme } = useTheme();

    return (
        <FadeInView direction="right" delay={delay}>
            <BouncyPressable
                onPress={onPress}
                disabled={!onPress}
                style={[styles.settingsRow, { borderBottomColor: theme.border }]}
            >
                <View style={styles.settingsLeft}>
                    <View style={[styles.settingsIcon, { backgroundColor: theme.primaryMuted }]}>
                        <Ionicons name={icon} size={20} color={PALETTE.green[400]} />
                    </View>
                    <Text variant="body1">{label}</Text>
                </View>
                <View style={styles.settingsRight}>
                    {value && (
                        <Text variant="body2" color={theme.textMuted}>
                            {value}
                        </Text>
                    )}
                    {rightElement}
                    {showChevron && onPress && (
                        <Ionicons name="chevron-forward" size={20} color={theme.textMuted} />
                    )}
                </View>
            </BouncyPressable>
        </FadeInView>
    );
};

export default function ProfileScreen() {
    const { user, logout } = useAuthStore();
    const router = useRouter();
    const { theme, isDark, toggleTheme, mode, setMode } = useTheme();
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);

    const userName = user?.email?.split('@')[0] || 'User';
    const userInitials = userName.slice(0, 2).toUpperCase();

    // Mock subscription data
    const subscription = {
        tier: 'free' as const,
        credits: 18,
        maxCredits: 25,
    };

    const handleLogout = () => {
        Alert.alert(
            'Log Out',
            'Are you sure you want to log out?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Log Out',
                    style: 'destructive',
                    onPress: async () => {
                        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                        await logout();
                    },
                },
            ]
        );
    };

    const handleThemeChange = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        toggleTheme();
    };

    return (
        <GradientBackground variant="cool" overlay="leaves" leafCount={8}>
            <SafeAreaView style={styles.container} edges={['top']}>
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    {/* Profile Header */}
                    <Animated.View
                        entering={FadeIn.duration(600)}
                        style={styles.header}
                    >
                        <FloatingElement distance={4} duration={4000}>
                            <Avatar
                                initials={userInitials}
                                size="xl"
                                gradientBorder
                                glow
                            />
                        </FloatingElement>
                        <Text variant="h3" weight="bold" style={styles.userName}>
                            {userName}
                        </Text>
                        <Text variant="body1" color={theme.textSecondary}>
                            {user?.email}
                        </Text>
                    </Animated.View>

                    {/* Subscription Card */}
                    <FadeInView direction="up" delay={200}>
                        <Card variant="elevated" style={styles.subscriptionCard}>
                            <LinearGradient
                                colors={isDark
                                    ? [PALETTE.neutral[800], PALETTE.neutral[900]]
                                    : [PALETTE.neutral[0], PALETTE.neutral[50]]
                                }
                                style={styles.subscriptionGradient}
                            >
                                <View style={styles.subscriptionHeader}>
                                    <View style={styles.subscriptionInfo}>
                                        <View style={styles.tierRow}>
                                            <Ionicons
                                                name="sparkles"
                                                size={20}
                                                color={PALETTE.gold.main}
                                            />
                                            <Text variant="label" weight="bold">
                                                {subscription.tier === 'free' ? 'Free Plan' : 'Pro Plan'}
                                            </Text>
                                        </View>
                                        <Text variant="body2" color={theme.textSecondary}>
                                            {subscription.credits} credits remaining
                                        </Text>
                                    </View>
                                    <Badge label="Upgrade" variant="primary" pulse />
                                </View>
                                <ProgressBar
                                    progress={(subscription.credits / subscription.maxCredits) * 100}
                                    height={6}
                                    style={styles.creditsProgress}
                                />
                            </LinearGradient>
                        </Card>
                    </FadeInView>

                    {/* Account Settings */}
                    <FadeInView direction="up" delay={300}>
                        <Text variant="label" weight="semiBold" color={theme.textMuted} style={styles.sectionTitle}>
                            ACCOUNT
                        </Text>
                        <Card variant="default" padding="sm">
                            <SettingsRow
                                icon="person-outline"
                                label="Health Profile"
                                onPress={() => router.push('/health-profile')}
                                delay={350}
                            />
                            <SettingsRow
                                icon="notifications-outline"
                                label="Notifications"
                                showChevron={false}
                                rightElement={
                                    <Switch
                                        value={notificationsEnabled}
                                        onValueChange={(value) => {
                                            setNotificationsEnabled(value);
                                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                                        }}
                                        trackColor={{ false: theme.border, true: PALETTE.green[400] }}
                                        thumbColor={PALETTE.neutral[0]}
                                    />
                                }
                                delay={400}
                            />
                            <SettingsRow
                                icon="medical-outline"
                                label="My Supplements"
                                onPress={() => {}}
                                delay={450}
                            />
                            <SettingsRow
                                icon="download-outline"
                                label="Export Data"
                                onPress={() => Alert.alert('Coming Soon', 'Data export will be available soon.')}
                                delay={500}
                            />
                        </Card>
                    </FadeInView>

                    {/* Appearance */}
                    <FadeInView direction="up" delay={400}>
                        <Text variant="label" weight="semiBold" color={theme.textMuted} style={styles.sectionTitle}>
                            APPEARANCE
                        </Text>
                        <Card variant="default" padding="sm">
                            <SettingsRow
                                icon={isDark ? 'moon-outline' : 'sunny-outline'}
                                label="Dark Mode"
                                showChevron={false}
                                rightElement={
                                    <Switch
                                        value={isDark}
                                        onValueChange={handleThemeChange}
                                        trackColor={{ false: theme.border, true: PALETTE.green[400] }}
                                        thumbColor={PALETTE.neutral[0]}
                                    />
                                }
                                delay={550}
                            />
                        </Card>
                    </FadeInView>

                    {/* Support */}
                    <FadeInView direction="up" delay={500}>
                        <Text variant="label" weight="semiBold" color={theme.textMuted} style={styles.sectionTitle}>
                            SUPPORT
                        </Text>
                        <Card variant="default" padding="sm">
                            <SettingsRow
                                icon="help-circle-outline"
                                label="Help & FAQ"
                                onPress={() => {}}
                                delay={600}
                            />
                            <SettingsRow
                                icon="mail-outline"
                                label="Contact Us"
                                onPress={() => {}}
                                delay={650}
                            />
                            <SettingsRow
                                icon="star-outline"
                                label="Rate the App"
                                onPress={() => {}}
                                delay={700}
                            />
                            <SettingsRow
                                icon="document-text-outline"
                                label="Terms of Service"
                                onPress={() => {}}
                                delay={750}
                            />
                            <SettingsRow
                                icon="shield-outline"
                                label="Privacy Policy"
                                onPress={() => {}}
                                delay={800}
                            />
                        </Card>
                    </FadeInView>

                    {/* Logout Button */}
                    <FadeInView direction="up" delay={600}>
                        <Button
                            title="Log Out"
                            variant="outline"
                            leftIcon="log-out-outline"
                            onPress={handleLogout}
                            style={styles.logoutButton}
                        />
                    </FadeInView>

                    {/* App Version */}
                    <FadeInView direction="up" delay={700}>
                        <Text
                            variant="caption"
                            color={theme.textMuted}
                            align="center"
                            style={styles.version}
                        >
                            Bare Roots v1.0.0
                        </Text>
                    </FadeInView>

                    {/* Bottom spacing */}
                    <View style={styles.bottomSpacer} />
                </ScrollView>
            </SafeAreaView>
        </GradientBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: SPACING.lg,
    },
    header: {
        alignItems: 'center',
        marginBottom: SPACING.xl,
        paddingTop: SPACING.lg,
    },
    userName: {
        marginTop: SPACING.md,
        marginBottom: SPACING.xs,
    },
    subscriptionCard: {
        marginBottom: SPACING.lg,
        overflow: 'hidden',
    },
    subscriptionGradient: {
        padding: SPACING.lg,
    },
    subscriptionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: SPACING.md,
    },
    subscriptionInfo: {},
    tierRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.xs,
        marginBottom: SPACING.xs,
    },
    creditsProgress: {
        marginTop: SPACING.sm,
    },
    sectionTitle: {
        marginTop: SPACING.lg,
        marginBottom: SPACING.sm,
        marginLeft: SPACING.xs,
        letterSpacing: 0.5,
    },
    settingsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: SPACING.md,
        paddingHorizontal: SPACING.sm,
        borderBottomWidth: 1,
    },
    settingsLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.md,
    },
    settingsIcon: {
        width: 36,
        height: 36,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    settingsRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
    },
    logoutButton: {
        marginTop: SPACING.xl,
    },
    version: {
        marginTop: SPACING.lg,
    },
    bottomSpacer: {
        height: 100,
    },
});
