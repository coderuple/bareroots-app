import React from 'react';
import {
    View,
    StyleSheet,
    ScrollView,
    Dimensions,
    RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '@/stores/auth';
import { useTheme } from '@/contexts/ThemeContext';
import { GradientBackground, WavePattern } from '@/components/patterns';
import { BouncyPressable, FadeInView, FloatingElement } from '@/components/animated';
import { Text, Card, Avatar, ProgressBar, Badge } from '@/components/ui';
import { SPACING, RADIUS } from '@/constants';
import { PALETTE } from '@/constants/colors';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - SPACING.lg * 2 - SPACING.md) / 2;

interface QuickActionProps {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    subtitle: string;
    color: string;
    onPress: () => void;
    delay?: number;
}

const QuickAction: React.FC<QuickActionProps> = ({
    icon,
    title,
    subtitle,
    color,
    onPress,
    delay = 0,
}) => {
    const { theme, isDark } = useTheme();

    return (
        <FadeInView direction="up" delay={delay}>
            <BouncyPressable onPress={onPress} haptic="light">
                <Card
                    variant="elevated"
                    padding="md"
                    style={[styles.quickAction, { width: CARD_WIDTH }]}
                >
                    <View style={[styles.quickActionIcon, { backgroundColor: `${color}15` }]}>
                        <Ionicons name={icon} size={28} color={color} />
                    </View>
                    <Text variant="body1" weight="bold" style={styles.quickActionTitle}>
                        {title}
                    </Text>
                    <Text variant="caption" color={theme.textMuted}>
                        {subtitle}
                    </Text>
                </Card>
            </BouncyPressable>
        </FadeInView>
    );
};

export default function HomeScreen() {
    const user = useAuthStore((state) => state.user);
    const router = useRouter();
    const { theme, isDark } = useTheme();
    const [refreshing, setRefreshing] = React.useState(false);

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 17) return 'Good afternoon';
        return 'Good evening';
    };

    const userName = user?.email?.split('@')[0] || 'Friend';
    const userInitials = userName.slice(0, 2).toUpperCase();

    const onRefresh = async () => {
        setRefreshing(true);
        // TODO: Refresh data
        await new Promise(resolve => setTimeout(resolve, 1000));
        setRefreshing(false);
    };

    // Mock data - replace with real data from hooks
    const credits = { used: 7, total: 25 };
    const todaysTasks = [
        { id: '1', title: 'Take Vitamin D', time: '8:00 AM', done: true },
        { id: '2', title: 'Morning meditation', time: '9:00 AM', done: false },
        { id: '3', title: 'Log symptoms', time: 'Anytime', done: false },
    ];

    return (
        <GradientBackground variant="default" animated>
            <SafeAreaView style={styles.container} edges={['top']}>
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                            tintColor={PALETTE.green[400]}
                        />
                    }
                >
                    {/* Header */}
                    <Animated.View
                        entering={FadeInDown.duration(600)}
                        style={styles.header}
                    >
                        <View style={styles.headerText}>
                            <Text variant="h3" weight="bold">
                                {getGreeting()},
                            </Text>
                            <View style={styles.nameRow}>
                                <Text variant="h2" weight="bold" color={PALETTE.green[400]}>
                                    {userName}
                                </Text>
                                <FloatingElement distance={4} duration={3000}>
                                    <Text style={styles.waveEmoji}>👋</Text>
                                </FloatingElement>
                            </View>
                        </View>
                        <BouncyPressable onPress={() => router.push('/(tabs)/profile')}>
                            <Avatar
                                initials={userInitials}
                                size="lg"
                                gradientBorder
                                glow
                            />
                        </BouncyPressable>
                    </Animated.View>

                    {/* Credits Card */}
                    <FadeInView direction="up" delay={100}>
                        <Card variant="elevated" padding="lg" style={styles.creditsCard}>
                            <View style={styles.creditsHeader}>
                                <View style={styles.creditsInfo}>
                                    <View style={styles.creditsIconRow}>
                                        <Ionicons name="sparkles" size={20} color={PALETTE.gold.main} />
                                        <Text variant="label" weight="semiBold" style={styles.creditsLabel}>
                                            AI Credits
                                        </Text>
                                    </View>
                                    <Text variant="h3" weight="bold">
                                        {credits.total - credits.used}
                                        <Text variant="body2" color={theme.textMuted}>
                                            {' '}/ {credits.total} remaining
                                        </Text>
                                    </Text>
                                </View>
                                <BouncyPressable onPress={() => {}}>
                                    <Badge label="Upgrade" variant="primary" />
                                </BouncyPressable>
                            </View>
                            <ProgressBar
                                progress={((credits.total - credits.used) / credits.total) * 100}
                                height={6}
                                style={styles.creditsProgress}
                            />
                        </Card>
                    </FadeInView>

                    {/* Quick Actions */}
                    <View style={styles.sectionHeader}>
                        <Text variant="h4" weight="bold">
                            Quick Actions
                        </Text>
                    </View>

                    <View style={styles.quickActionsGrid}>
                        <QuickAction
                            icon="chatbubbles-outline"
                            title="Talk to me"
                            subtitle="AI Health Chat"
                            color={PALETTE.green[400]}
                            onPress={() => router.push('/(tabs)/chat')}
                            delay={200}
                        />
                        <QuickAction
                            icon="calendar-outline"
                            title="Plan for me"
                            subtitle="Build Protocol"
                            color={PALETTE.info}
                            onPress={() => router.push('/plan-builder')}
                            delay={300}
                        />
                        <QuickAction
                            icon="flask-outline"
                            title="Analyze Tests"
                            subtitle="Lab Results"
                            color={PALETTE.warning}
                            onPress={() => router.push('/test-upload')}
                            delay={400}
                        />
                        <QuickAction
                            icon="footsteps-outline"
                            title="Walk with me"
                            subtitle="Track Symptoms"
                            color={PALETTE.green[500]}
                            onPress={() => router.push('/(tabs)/track')}
                            delay={500}
                        />
                    </View>

                    {/* Today's Tasks */}
                    <View style={styles.sectionHeader}>
                        <Text variant="h4" weight="bold">
                            Today's Tasks
                        </Text>
                        <Text variant="caption" color={PALETTE.green[400]}>
                            See All
                        </Text>
                    </View>

                    <FadeInView direction="up" delay={600}>
                        <Card variant="default" padding="md">
                            {todaysTasks.map((task, index) => (
                                <BouncyPressable
                                    key={task.id}
                                    onPress={() => {}}
                                    style={[
                                        styles.taskItem,
                                        index < todaysTasks.length - 1 && {
                                            borderBottomWidth: 1,
                                            borderBottomColor: theme.border,
                                        },
                                    ]}
                                >
                                    <View style={styles.taskLeft}>
                                        <View
                                            style={[
                                                styles.taskCheckbox,
                                                {
                                                    backgroundColor: task.done
                                                        ? PALETTE.green[400]
                                                        : 'transparent',
                                                    borderColor: task.done
                                                        ? PALETTE.green[400]
                                                        : theme.border,
                                                },
                                            ]}
                                        >
                                            {task.done && (
                                                <Ionicons name="checkmark" size={14} color="#fff" />
                                            )}
                                        </View>
                                        <View>
                                            <Text
                                                variant="body1"
                                                weight="medium"
                                                style={task.done && styles.taskDone}
                                            >
                                                {task.title}
                                            </Text>
                                            <Text variant="caption" color={theme.textMuted}>
                                                {task.time}
                                            </Text>
                                        </View>
                                    </View>
                                    <Ionicons
                                        name="chevron-forward"
                                        size={20}
                                        color={theme.textMuted}
                                    />
                                </BouncyPressable>
                            ))}
                        </Card>
                    </FadeInView>

                    {/* Active Protocol Placeholder */}
                    <View style={styles.sectionHeader}>
                        <Text variant="h4" weight="bold">
                            Active Protocol
                        </Text>
                    </View>

                    <FadeInView direction="up" delay={700}>
                        <Card
                            variant="outlined"
                            padding="lg"
                            onPress={() => router.push('/plan-builder')}
                            style={styles.protocolCard}
                        >
                            <View style={styles.protocolEmpty}>
                                <FloatingElement distance={6} duration={4000}>
                                    <View style={styles.protocolIcon}>
                                        <Ionicons name="leaf-outline" size={32} color={PALETTE.green[400]} />
                                    </View>
                                </FloatingElement>
                                <Text variant="body1" weight="semiBold" align="center">
                                    No active protocol
                                </Text>
                                <Text variant="caption" color={theme.textMuted} align="center">
                                    Tap to create your personalized wellness plan
                                </Text>
                            </View>
                        </Card>
                    </FadeInView>

                    {/* Bottom spacing for tab bar */}
                    <View style={styles.bottomSpacer} />
                </ScrollView>

                {/* Wave pattern at bottom */}
                <WavePattern height={120} position="bottom" />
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
        paddingBottom: 140,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: SPACING.lg,
    },
    headerText: {
        flex: 1,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
    },
    waveEmoji: {
        fontSize: 24,
    },
    creditsCard: {
        marginBottom: SPACING.lg,
    },
    creditsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: SPACING.md,
    },
    creditsInfo: {
        flex: 1,
    },
    creditsIconRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.xs,
        marginBottom: SPACING.xs,
    },
    creditsLabel: {
        color: PALETTE.gold.main,
    },
    creditsProgress: {
        marginTop: SPACING.sm,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.md,
        marginTop: SPACING.md,
    },
    quickActionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.md,
    },
    quickAction: {
        alignItems: 'center',
    },
    quickActionIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.sm,
    },
    quickActionTitle: {
        marginBottom: 2,
    },
    taskItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: SPACING.md,
    },
    taskLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.md,
    },
    taskCheckbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    taskDone: {
        textDecorationLine: 'line-through',
        opacity: 0.6,
    },
    protocolCard: {
        borderStyle: 'dashed',
    },
    protocolEmpty: {
        alignItems: 'center',
        paddingVertical: SPACING.lg,
    },
    protocolIcon: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    bottomSpacer: {
        height: SPACING.xl,
    },
});
