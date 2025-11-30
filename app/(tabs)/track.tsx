import React, { useState } from 'react';
import {
    View,
    StyleSheet,
    ScrollView,
    RefreshControl,
    Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/contexts/ThemeContext';
import { GradientBackground } from '@/components/patterns';
import { BouncyPressable, FadeInView, LeafSpinner } from '@/components/animated';
import { Text, Card, Checkbox, Badge, ProgressBar } from '@/components/ui';
import { SimpleSlider } from '@/components/ui/SimpleSlider';
import { SPACING, RADIUS } from '@/constants';
import { PALETTE } from '@/constants/colors';

// Get day names for week selector
const getDayName = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short' }).charAt(0);
};

const getWeekDates = () => {
    const today = new Date();
    const dates = [];
    for (let i = -3; i <= 3; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        dates.push(date);
    }
    return dates;
};

interface SymptomData {
    id: string;
    name: string;
    value: number;
    icon: keyof typeof Ionicons.glyphMap;
}

interface HabitData {
    id: string;
    name: string;
    done: boolean;
    streak?: number;
}

interface SupplementData {
    id: string;
    name: string;
    dosage: string;
    time: string;
    taken: boolean;
}

export default function TrackScreen() {
    const { theme, isDark } = useTheme();
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [refreshing, setRefreshing] = useState(false);
    const weekDates = getWeekDates();

    // Mock data - replace with real data from hooks
    const [symptoms, setSymptoms] = useState<SymptomData[]>([
        { id: '1', name: 'Energy Level', value: 6, icon: 'flash-outline' },
        { id: '2', name: 'Sleep Quality', value: 8, icon: 'moon-outline' },
        { id: '3', name: 'Mood', value: 7, icon: 'happy-outline' },
        { id: '4', name: 'Stress', value: 4, icon: 'pulse-outline' },
    ]);

    const [habits, setHabits] = useState<HabitData[]>([
        { id: '1', name: 'Morning meditation', done: true, streak: 7 },
        { id: '2', name: '30 min exercise', done: false },
        { id: '3', name: '8 glasses of water', done: true, streak: 12 },
        { id: '4', name: 'No caffeine after 2pm', done: false },
    ]);

    const [supplements, setSupplements] = useState<{
        morning: SupplementData[];
        evening: SupplementData[];
    }>({
        morning: [
            { id: '1', name: 'Vitamin D3', dosage: '5000 IU', time: '8:00 AM', taken: true },
            { id: '2', name: 'Omega-3', dosage: '1000mg', time: '8:00 AM', taken: true },
            { id: '3', name: 'B-Complex', dosage: '1 capsule', time: '8:00 AM', taken: false },
        ],
        evening: [
            { id: '4', name: 'Magnesium Glycinate', dosage: '400mg', time: '8:00 PM', taken: false },
            { id: '5', name: 'Ashwagandha', dosage: '600mg', time: '8:00 PM', taken: false },
        ],
    });

    const updateSymptom = (id: string, value: number) => {
        setSymptoms(prev => prev.map(s => s.id === id ? { ...s, value } : s));
    };

    const toggleHabit = (id: string) => {
        setHabits(prev => prev.map(h => h.id === id ? { ...h, done: !h.done } : h));
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    };

    const toggleSupplement = (id: string, period: 'morning' | 'evening') => {
        setSupplements(prev => ({
            ...prev,
            [period]: prev[period].map(s => s.id === id ? { ...s, taken: !s.taken } : s),
        }));
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setRefreshing(false);
    };

    const isToday = (date: Date) => {
        const today = new Date();
        return date.toDateString() === today.toDateString();
    };

    const isSelected = (date: Date) => {
        return date.toDateString() === selectedDate.toDateString();
    };

    // Calculate completion stats
    const habitsCompleted = habits.filter(h => h.done).length;
    const supplementsTaken = [...supplements.morning, ...supplements.evening].filter(s => s.taken).length;
    const totalSupplements = supplements.morning.length + supplements.evening.length;

    return (
        <GradientBackground variant="default" animated>
            <SafeAreaView style={styles.container} edges={['top']}>
                {/* Header */}
                <Animated.View
                    entering={FadeIn.duration(400)}
                    style={styles.header}
                >
                    <Text variant="h2" weight="bold">
                        Daily Tracker
                    </Text>
                    <Text variant="body1" color={theme.textSecondary}>
                        {selectedDate.toLocaleDateString('en-US', {
                            weekday: 'long',
                            month: 'long',
                            day: 'numeric',
                        })}
                    </Text>
                </Animated.View>

                {/* Week Selector */}
                <Animated.View
                    entering={FadeInDown.duration(400).delay(100)}
                    style={styles.weekSelector}
                >
                    {weekDates.map((date, index) => (
                        <BouncyPressable
                            key={index}
                            onPress={() => setSelectedDate(date)}
                            style={styles.dayButton}
                        >
                            <View
                                style={[
                                    styles.dayCircle,
                                    isSelected(date) && { backgroundColor: PALETTE.green[400] },
                                    isToday(date) && !isSelected(date) && {
                                        borderWidth: 2,
                                        borderColor: PALETTE.green[400],
                                    },
                                ]}
                            >
                                <Text
                                    variant="caption"
                                    weight="bold"
                                    color={isSelected(date) ? PALETTE.neutral[0] : theme.textMuted}
                                >
                                    {getDayName(date)}
                                </Text>
                                <Text
                                    variant="body2"
                                    weight="bold"
                                    color={isSelected(date) ? PALETTE.neutral[0] : theme.text}
                                >
                                    {date.getDate()}
                                </Text>
                            </View>
                        </BouncyPressable>
                    ))}
                </Animated.View>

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
                    {/* Quick Stats */}
                    <FadeInView direction="up" delay={200}>
                        <View style={styles.statsRow}>
                            <Card variant="default" padding="md" style={styles.statCard}>
                                <Text variant="caption" color={theme.textMuted}>
                                    Habits
                                </Text>
                                <Text variant="h4" weight="bold" color={PALETTE.green[400]}>
                                    {habitsCompleted}/{habits.length}
                                </Text>
                            </Card>
                            <Card variant="default" padding="md" style={styles.statCard}>
                                <Text variant="caption" color={theme.textMuted}>
                                    Supplements
                                </Text>
                                <Text variant="h4" weight="bold" color={PALETTE.green[400]}>
                                    {supplementsTaken}/{totalSupplements}
                                </Text>
                            </Card>
                        </View>
                    </FadeInView>

                    {/* Symptoms Section */}
                    <FadeInView direction="up" delay={300}>
                        <View style={styles.sectionHeader}>
                            <Text variant="h4" weight="bold">
                                How are you feeling?
                            </Text>
                        </View>
                        <Card variant="default" padding="md">
                            {symptoms.map((symptom, index) => (
                                <View
                                    key={symptom.id}
                                    style={[
                                        styles.symptomItem,
                                        index < symptoms.length - 1 && {
                                            borderBottomWidth: 1,
                                            borderBottomColor: theme.border,
                                            paddingBottom: SPACING.md,
                                            marginBottom: SPACING.md,
                                        },
                                    ]}
                                >
                                    <View style={styles.symptomHeader}>
                                        <View style={styles.symptomLabel}>
                                            <Ionicons
                                                name={symptom.icon}
                                                size={20}
                                                color={PALETTE.green[400]}
                                            />
                                            <Text variant="body1" weight="medium">
                                                {symptom.name}
                                            </Text>
                                        </View>
                                        <Text variant="h4" weight="bold" color={PALETTE.green[400]}>
                                            {symptom.value}
                                        </Text>
                                    </View>
                                    <SimpleSlider
                                        value={symptom.value}
                                        onValueChange={(v) => updateSymptom(symptom.id, v)}
                                        min={1}
                                        max={10}
                                        step={1}
                                        showValue={false}
                                    />
                                </View>
                            ))}
                        </Card>
                    </FadeInView>

                    {/* Habits Section */}
                    <FadeInView direction="up" delay={400}>
                        <View style={styles.sectionHeader}>
                            <Text variant="h4" weight="bold">
                                Daily Habits
                            </Text>
                            <ProgressBar
                                progress={(habitsCompleted / habits.length) * 100}
                                height={4}
                                style={styles.habitProgress}
                            />
                        </View>
                        <Card variant="default" padding="md">
                            {habits.map((habit, index) => (
                                <BouncyPressable
                                    key={habit.id}
                                    onPress={() => toggleHabit(habit.id)}
                                    style={[
                                        styles.habitItem,
                                        index < habits.length - 1 && {
                                            borderBottomWidth: 1,
                                            borderBottomColor: theme.border,
                                        },
                                    ]}
                                >
                                    <View style={styles.habitLeft}>
                                        <Checkbox
                                            checked={habit.done}
                                            onChange={() => toggleHabit(habit.id)}
                                            size="md"
                                        />
                                        <Text
                                            variant="body1"
                                            weight={habit.done ? 'regular' : 'medium'}
                                            style={habit.done && styles.habitDone}
                                        >
                                            {habit.name}
                                        </Text>
                                    </View>
                                    {habit.streak && habit.streak > 1 && (
                                        <Badge
                                            label={`🔥 ${habit.streak}`}
                                            variant="warning"
                                            size="sm"
                                        />
                                    )}
                                </BouncyPressable>
                            ))}
                        </Card>
                    </FadeInView>

                    {/* Supplements Section */}
                    <FadeInView direction="up" delay={500}>
                        <View style={styles.sectionHeader}>
                            <Text variant="h4" weight="bold">
                                Supplements
                            </Text>
                        </View>

                        {/* Morning */}
                        <Card variant="default" padding="md" style={styles.supplementCard}>
                            <View style={styles.supplementHeader}>
                                <View style={styles.supplementTime}>
                                    <Ionicons name="sunny-outline" size={20} color={PALETTE.gold.main} />
                                    <Text variant="label" weight="semiBold">
                                        Morning
                                    </Text>
                                </View>
                                <Text variant="caption" color={theme.textMuted}>
                                    8:00 AM
                                </Text>
                            </View>
                            {supplements.morning.map((supp, index) => (
                                <BouncyPressable
                                    key={supp.id}
                                    onPress={() => toggleSupplement(supp.id, 'morning')}
                                    style={[
                                        styles.supplementItem,
                                        index < supplements.morning.length - 1 && {
                                            borderBottomWidth: 1,
                                            borderBottomColor: theme.border,
                                        },
                                    ]}
                                >
                                    <View style={styles.supplementLeft}>
                                        <Checkbox
                                            checked={supp.taken}
                                            onChange={() => toggleSupplement(supp.id, 'morning')}
                                        />
                                        <View>
                                            <Text
                                                variant="body1"
                                                weight="medium"
                                                style={supp.taken && styles.supplementDone}
                                            >
                                                {supp.name}
                                            </Text>
                                            <Text variant="caption" color={theme.textMuted}>
                                                {supp.dosage}
                                            </Text>
                                        </View>
                                    </View>
                                </BouncyPressable>
                            ))}
                        </Card>

                        {/* Evening */}
                        <Card variant="default" padding="md" style={styles.supplementCard}>
                            <View style={styles.supplementHeader}>
                                <View style={styles.supplementTime}>
                                    <Ionicons name="moon-outline" size={20} color={PALETTE.info} />
                                    <Text variant="label" weight="semiBold">
                                        Evening
                                    </Text>
                                </View>
                                <Text variant="caption" color={theme.textMuted}>
                                    8:00 PM
                                </Text>
                            </View>
                            {supplements.evening.map((supp, index) => (
                                <BouncyPressable
                                    key={supp.id}
                                    onPress={() => toggleSupplement(supp.id, 'evening')}
                                    style={[
                                        styles.supplementItem,
                                        index < supplements.evening.length - 1 && {
                                            borderBottomWidth: 1,
                                            borderBottomColor: theme.border,
                                        },
                                    ]}
                                >
                                    <View style={styles.supplementLeft}>
                                        <Checkbox
                                            checked={supp.taken}
                                            onChange={() => toggleSupplement(supp.id, 'evening')}
                                        />
                                        <View>
                                            <Text
                                                variant="body1"
                                                weight="medium"
                                                style={supp.taken && styles.supplementDone}
                                            >
                                                {supp.name}
                                            </Text>
                                            <Text variant="caption" color={theme.textMuted}>
                                                {supp.dosage}
                                            </Text>
                                        </View>
                                    </View>
                                </BouncyPressable>
                            ))}
                        </Card>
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
    header: {
        padding: SPACING.lg,
        paddingBottom: SPACING.md,
    },
    weekSelector: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingHorizontal: SPACING.md,
        marginBottom: SPACING.md,
    },
    dayButton: {
        alignItems: 'center',
    },
    dayCircle: {
        width: 44,
        height: 56,
        borderRadius: RADIUS.md,
        alignItems: 'center',
        justifyContent: 'center',
    },
    scrollContent: {
        padding: SPACING.lg,
        paddingTop: 0,
    },
    statsRow: {
        flexDirection: 'row',
        gap: SPACING.md,
        marginBottom: SPACING.lg,
    },
    statCard: {
        flex: 1,
        alignItems: 'center',
    },
    sectionHeader: {
        marginBottom: SPACING.md,
        marginTop: SPACING.md,
    },
    symptomItem: {},
    symptomHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.sm,
    },
    symptomLabel: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
    },
    habitProgress: {
        marginTop: SPACING.sm,
        width: 100,
    },
    habitItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: SPACING.md,
    },
    habitLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
    },
    habitDone: {
        textDecorationLine: 'line-through',
        opacity: 0.6,
    },
    supplementCard: {
        marginBottom: SPACING.md,
    },
    supplementHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.md,
        paddingBottom: SPACING.sm,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.05)',
    },
    supplementTime: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
    },
    supplementItem: {
        paddingVertical: SPACING.sm,
    },
    supplementLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
    },
    supplementDone: {
        textDecorationLine: 'line-through',
        opacity: 0.6,
    },
    bottomSpacer: {
        height: 100,
    },
});
