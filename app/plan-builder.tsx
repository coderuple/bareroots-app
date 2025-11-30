import React, { useState, useEffect } from 'react';
import {
    View,
    StyleSheet,
    ScrollView,
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import api from '@/services/api';
import { useTheme } from '@/contexts/ThemeContext';
import { GradientBackground, FloatingLeaves } from '@/components/patterns';
import { BouncyPressable, FadeInView, PulseView } from '@/components/animated';
import { Text, Card, Button, Input, Badge, ProgressBar } from '@/components/ui';
import { SPACING, RADIUS } from '@/constants';
import { PALETTE } from '@/constants/colors';

interface Protocol {
    id: string;
    name: string;
    createdAt: string;
    goalsPlainText: string;
    currentWeek?: number;
    totalWeeks?: number;
    status?: 'active' | 'completed' | 'paused';
}

// Mock data for display
const MOCK_PROTOCOLS: Protocol[] = [
    {
        id: '1',
        name: 'Better Sleep Protocol',
        createdAt: new Date().toISOString(),
        goalsPlainText: 'Improve sleep quality and establish healthy bedtime routines with adaptogenic herbs.',
        currentWeek: 2,
        totalWeeks: 4,
        status: 'active',
    },
    {
        id: '2',
        name: 'Energy & Vitality',
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        goalsPlainText: 'Boost natural energy levels through nutrition and herbal supplementation.',
        currentWeek: 4,
        totalWeeks: 4,
        status: 'completed',
    },
];

export default function PlanBuilderScreen() {
    const [goal, setGoal] = useState('');
    const [duration, setDuration] = useState<2 | 4 | 6>(4);
    const [loading, setLoading] = useState(false);
    const [plans, setPlans] = useState<Protocol[]>(MOCK_PROTOCOLS);
    const { theme, isDark } = useTheme();
    const router = useRouter();

    useEffect(() => {
        loadPlans();
    }, []);

    const loadPlans = async () => {
        try {
            const response = await api.get('/protocols');
            if (response?.data) {
                setPlans(response.data);
            }
        } catch (error) {
            console.error('Failed to load protocols:', error);
            // Keep mock data on error
        }
    };

    const handleGenerate = async () => {
        if (!goal.trim()) {
            Alert.alert('Missing Goal', 'Please describe your health goal.');
            return;
        }

        setLoading(true);
        try {
            await api.post('/protocols/generate', { goal, duration });
            Alert.alert('Success! 🌿', 'Your personalized protocol has been created.');
            setGoal('');
            loadPlans();
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to generate plan. Please check your credits.');
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status?: string) => {
        switch (status) {
            case 'active':
                return PALETTE.green[400];
            case 'completed':
                return PALETTE.gold[500];
            case 'paused':
                return PALETTE.neutral[400];
            default:
                return PALETTE.green[400];
        }
    };

    const getStatusLabel = (status?: string) => {
        switch (status) {
            case 'active':
                return 'In Progress';
            case 'completed':
                return 'Completed';
            case 'paused':
                return 'Paused';
            default:
                return 'Active';
        }
    };

    return (
        <GradientBackground>
            <FloatingLeaves count={4} />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    {/* Header Section */}
                    <FadeInView direction="down" delay={0}>
                        <View style={styles.header}>
                            <View style={[styles.iconContainer, { backgroundColor: PALETTE.green[100] }]}>
                                <Ionicons name="flask" size={32} color={PALETTE.green[500]} />
                            </View>
                            <Text variant="h2" weight="bold" style={styles.title}>
                                AI Protocol Builder
                            </Text>
                            <Text variant="body1" color={theme.textSecondary} align="center">
                                Generate a personalized naturopathic plan based on your health profile and goals
                            </Text>
                        </View>
                    </FadeInView>

                    {/* Create New Protocol Card */}
                    <FadeInView direction="up" delay={100}>
                        <Card style={styles.createCard}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="sparkles" size={20} color={PALETTE.gold[500]} />
                                <Text variant="h4" weight="bold">
                                    Create New Protocol
                                </Text>
                            </View>

                            <Input
                                label="Health Goal"
                                placeholder="e.g., Better sleep, more energy, hormone balance..."
                                value={goal}
                                onChangeText={setGoal}
                                leftIcon="leaf-outline"
                                multiline
                            />

                            {/* Duration Selector */}
                            <View style={styles.durationSection}>
                                <Text variant="label" weight="semiBold" style={styles.durationLabel}>
                                    Protocol Duration
                                </Text>
                                <View style={styles.durationOptions}>
                                    {([2, 4, 6] as const).map((weeks) => (
                                        <BouncyPressable
                                            key={weeks}
                                            onPress={() => setDuration(weeks)}
                                        >
                                            <View
                                                style={[
                                                    styles.durationOption,
                                                    {
                                                        backgroundColor: duration === weeks
                                                            ? PALETTE.green[400]
                                                            : isDark ? PALETTE.neutral[800] : PALETTE.neutral[100],
                                                        borderColor: duration === weeks
                                                            ? PALETTE.green[400]
                                                            : theme.border,
                                                    },
                                                ]}
                                            >
                                                <Text
                                                    variant="body1"
                                                    weight="bold"
                                                    color={duration === weeks ? '#fff' : theme.text}
                                                >
                                                    {weeks}
                                                </Text>
                                                <Text
                                                    variant="caption"
                                                    color={duration === weeks ? 'rgba(255,255,255,0.8)' : theme.textSecondary}
                                                >
                                                    weeks
                                                </Text>
                                            </View>
                                        </BouncyPressable>
                                    ))}
                                </View>
                            </View>

                            {/* Credit Info */}
                            <View style={[styles.creditInfo, { backgroundColor: isDark ? PALETTE.neutral[800] : PALETTE.green[50] }]}>
                                <Ionicons name="diamond" size={16} color={PALETTE.gold[500]} />
                                <Text variant="body2" color={theme.textSecondary}>
                                    This will use <Text weight="bold" color={PALETTE.green[500]}>10 credits</Text>
                                </Text>
                            </View>

                            <Button
                                title={loading ? 'Generating...' : 'Generate Protocol'}
                                onPress={handleGenerate}
                                loading={loading}
                                icon="sparkles"
                                style={styles.generateButton}
                            />
                        </Card>
                    </FadeInView>

                    {/* Your Protocols Section */}
                    <FadeInView direction="up" delay={200}>
                        <View style={styles.sectionHeader}>
                            <Text variant="h4" weight="bold">
                                Your Protocols
                            </Text>
                            <Badge variant="neutral" size="sm">
                                {plans.length}
                            </Badge>
                        </View>

                        {plans.length === 0 ? (
                            <Card style={styles.emptyCard}>
                                <Ionicons name="document-outline" size={48} color={theme.textTertiary} />
                                <Text variant="body1" color={theme.textSecondary} align="center" style={styles.emptyText}>
                                    No protocols yet. Create your first one above!
                                </Text>
                            </Card>
                        ) : (
                            plans.map((plan, index) => (
                                <FadeInView key={plan.id} direction="up" delay={300 + index * 100}>
                                    <BouncyPressable onPress={() => {}}>
                                        <Card style={styles.protocolCard}>
                                            <View style={styles.protocolHeader}>
                                                <View style={styles.protocolTitleRow}>
                                                    <View
                                                        style={[
                                                            styles.statusDot,
                                                            { backgroundColor: getStatusColor(plan.status) },
                                                        ]}
                                                    />
                                                    <Text variant="h4" weight="bold" style={styles.protocolTitle}>
                                                        {plan.name}
                                                    </Text>
                                                </View>
                                                <Badge
                                                    variant={plan.status === 'completed' ? 'success' : 'primary'}
                                                    size="sm"
                                                >
                                                    {getStatusLabel(plan.status)}
                                                </Badge>
                                            </View>

                                            <Text
                                                variant="body2"
                                                color={theme.textSecondary}
                                                numberOfLines={2}
                                                style={styles.protocolDesc}
                                            >
                                                {plan.goalsPlainText}
                                            </Text>

                                            {plan.currentWeek && plan.totalWeeks && (
                                                <View style={styles.progressSection}>
                                                    <View style={styles.progressHeader}>
                                                        <Text variant="caption" color={theme.textSecondary}>
                                                            Week {plan.currentWeek} of {plan.totalWeeks}
                                                        </Text>
                                                        <Text variant="caption" weight="bold" color={PALETTE.green[400]}>
                                                            {Math.round((plan.currentWeek / plan.totalWeeks) * 100)}%
                                                        </Text>
                                                    </View>
                                                    <ProgressBar
                                                        progress={(plan.currentWeek / plan.totalWeeks) * 100}
                                                        height={6}
                                                    />
                                                </View>
                                            )}

                                            <View style={styles.protocolFooter}>
                                                <View style={styles.dateRow}>
                                                    <Ionicons name="calendar-outline" size={14} color={theme.textTertiary} />
                                                    <Text variant="caption" color={theme.textTertiary}>
                                                        {new Date(plan.createdAt).toLocaleDateString('en-US', {
                                                            month: 'short',
                                                            day: 'numeric',
                                                            year: 'numeric',
                                                        })}
                                                    </Text>
                                                </View>
                                                <View style={styles.viewButton}>
                                                    <Text variant="caption" weight="semiBold" color={PALETTE.green[400]}>
                                                        View Details
                                                    </Text>
                                                    <Ionicons name="chevron-forward" size={14} color={PALETTE.green[400]} />
                                                </View>
                                            </View>
                                        </Card>
                                    </BouncyPressable>
                                </FadeInView>
                            ))
                        )}
                    </FadeInView>

                    {/* Tips Section */}
                    <FadeInView direction="up" delay={500}>
                        <Card style={[styles.tipCard, { backgroundColor: isDark ? PALETTE.neutral[800] : PALETTE.green[50] }]}>
                            <View style={styles.tipHeader}>
                                <Ionicons name="bulb" size={20} color={PALETTE.gold[500]} />
                                <Text variant="body2" weight="bold" color={PALETTE.gold[600]}>
                                    Pro Tip
                                </Text>
                            </View>
                            <Text variant="body2" color={theme.textSecondary}>
                                Be specific with your health goals for better results. Include symptoms, desired outcomes, and any lifestyle factors.
                            </Text>
                        </Card>
                    </FadeInView>
                </ScrollView>
            </KeyboardAvoidingView>
        </GradientBackground>
    );
}

const styles = StyleSheet.create({
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        padding: SPACING.lg,
        paddingTop: SPACING.xl,
        paddingBottom: SPACING.xxl * 2,
    },
    header: {
        alignItems: 'center',
        marginBottom: SPACING.xl,
    },
    iconContainer: {
        width: 64,
        height: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    title: {
        marginBottom: SPACING.xs,
    },
    createCard: {
        marginBottom: SPACING.xl,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
        marginBottom: SPACING.md,
    },
    durationSection: {
        marginBottom: SPACING.md,
    },
    durationLabel: {
        marginBottom: SPACING.sm,
    },
    durationOptions: {
        flexDirection: 'row',
        gap: SPACING.sm,
    },
    durationOption: {
        flex: 1,
        paddingVertical: SPACING.md,
        paddingHorizontal: SPACING.lg,
        borderRadius: RADIUS.md,
        borderWidth: 1,
        alignItems: 'center',
        minWidth: 80,
    },
    creditInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
        padding: SPACING.sm,
        borderRadius: RADIUS.sm,
        marginBottom: SPACING.md,
    },
    generateButton: {
        marginTop: SPACING.sm,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: SPACING.md,
    },
    emptyCard: {
        alignItems: 'center',
        paddingVertical: SPACING.xxl,
    },
    emptyText: {
        marginTop: SPACING.md,
    },
    protocolCard: {
        marginBottom: SPACING.md,
    },
    protocolHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: SPACING.sm,
    },
    protocolTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: SPACING.sm,
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    protocolTitle: {
        flex: 1,
    },
    protocolDesc: {
        marginBottom: SPACING.md,
    },
    progressSection: {
        marginBottom: SPACING.md,
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.xs,
    },
    protocolFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: SPACING.sm,
        borderTopWidth: 1,
        borderTopColor: 'rgba(0,0,0,0.05)',
    },
    dateRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.xs,
    },
    viewButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
    },
    tipCard: {
        marginTop: SPACING.lg,
    },
    tipHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
        marginBottom: SPACING.xs,
    },
});
