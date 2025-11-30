import React, { useState } from 'react';
import {
    View,
    StyleSheet,
    ScrollView,
    TextInput,
    Dimensions,
    RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/contexts/ThemeContext';
import { GradientBackground } from '@/components/patterns';
import { BouncyPressable, FadeInView } from '@/components/animated';
import { Text, Card, Badge, Skeleton, SkeletonText } from '@/components/ui';
import { SPACING, RADIUS } from '@/constants';
import { PALETTE } from '@/constants/colors';

const { width } = Dimensions.get('window');
const HERB_CARD_WIDTH = (width - SPACING.lg * 2 - SPACING.md) / 2;

type ContentCategory = 'all' | 'herbs' | 'supplements' | 'articles' | 'recipes';

interface HerbData {
    id: string;
    name: string;
    benefit: string;
    emoji: string;
}

interface ArticleData {
    id: string;
    title: string;
    excerpt: string;
    readTime: string;
    category: string;
}

const CategoryChip: React.FC<{
    label: string;
    active: boolean;
    onPress: () => void;
}> = ({ label, active, onPress }) => {
    const { theme } = useTheme();

    return (
        <BouncyPressable onPress={onPress} pressedScale={0.95}>
            <View
                style={[
                    styles.categoryChip,
                    {
                        backgroundColor: active ? PALETTE.green[400] : theme.card,
                        borderColor: active ? PALETTE.green[400] : theme.border,
                    },
                ]}
            >
                <Text
                    variant="caption"
                    weight="semiBold"
                    color={active ? PALETTE.neutral[0] : theme.text}
                >
                    {label}
                </Text>
            </View>
        </BouncyPressable>
    );
};

const HerbCard: React.FC<{ herb: HerbData; delay: number }> = ({ herb, delay }) => {
    const { theme } = useTheme();

    return (
        <FadeInView direction="up" delay={delay}>
            <BouncyPressable onPress={() => {}}>
                <Card
                    variant="default"
                    padding="md"
                    style={[styles.herbCard, { width: HERB_CARD_WIDTH }]}
                >
                    <View style={styles.herbEmoji}>
                        <Text style={styles.herbEmojiText}>{herb.emoji}</Text>
                    </View>
                    <Text variant="body1" weight="bold" align="center" style={styles.herbName}>
                        {herb.name}
                    </Text>
                    <Text
                        variant="caption"
                        color={theme.textMuted}
                        align="center"
                        numberOfLines={2}
                    >
                        {herb.benefit}
                    </Text>
                </Card>
            </BouncyPressable>
        </FadeInView>
    );
};

const ArticleCard: React.FC<{ article: ArticleData; delay: number }> = ({ article, delay }) => {
    const { theme } = useTheme();

    return (
        <FadeInView direction="up" delay={delay}>
            <BouncyPressable onPress={() => {}}>
                <Card variant="default" padding="md" style={styles.articleCard}>
                    <View style={styles.articleContent}>
                        <Badge label={article.category} variant="primary" size="sm" />
                        <Text variant="body1" weight="bold" style={styles.articleTitle}>
                            {article.title}
                        </Text>
                        <Text
                            variant="body2"
                            color={theme.textSecondary}
                            numberOfLines={2}
                        >
                            {article.excerpt}
                        </Text>
                        <View style={styles.articleMeta}>
                            <Ionicons name="time-outline" size={14} color={theme.textMuted} />
                            <Text variant="caption" color={theme.textMuted}>
                                {article.readTime}
                            </Text>
                        </View>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={theme.textMuted} />
                </Card>
            </BouncyPressable>
        </FadeInView>
    );
};

export default function LearnScreen() {
    const { theme, isDark } = useTheme();
    const [searchQuery, setSearchQuery] = useState('');
    const [category, setCategory] = useState<ContentCategory>('all');
    const [refreshing, setRefreshing] = useState(false);

    const categories: { key: ContentCategory; label: string }[] = [
        { key: 'all', label: 'All' },
        { key: 'herbs', label: 'Herbs' },
        { key: 'supplements', label: 'Supplements' },
        { key: 'articles', label: 'Articles' },
        { key: 'recipes', label: 'Recipes' },
    ];

    // Mock data
    const herbs: HerbData[] = [
        { id: '1', name: 'Ashwagandha', benefit: 'Reduces stress and anxiety', emoji: '🌿' },
        { id: '2', name: 'Turmeric', benefit: 'Anti-inflammatory powerhouse', emoji: '🧡' },
        { id: '3', name: 'Ginger', benefit: 'Aids digestion and immunity', emoji: '🫚' },
        { id: '4', name: 'Ginseng', benefit: 'Boosts energy and focus', emoji: '🌱' },
    ];

    const articles: ArticleData[] = [
        {
            id: '1',
            title: 'Understanding Adaptogens',
            excerpt: 'How adaptogenic herbs help your body manage stress naturally and restore balance.',
            readTime: '5 min read',
            category: 'Herbs',
        },
        {
            id: '2',
            title: 'The Gut-Brain Connection',
            excerpt: 'Discover how your digestive health directly impacts your mental wellbeing.',
            readTime: '7 min read',
            category: 'Wellness',
        },
        {
            id: '3',
            title: 'Natural Sleep Remedies',
            excerpt: 'Effective natural approaches to improve your sleep quality without medication.',
            readTime: '6 min read',
            category: 'Sleep',
        },
    ];

    const onRefresh = async () => {
        setRefreshing(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setRefreshing(false);
    };

    return (
        <GradientBackground variant="default" animated>
            <SafeAreaView style={styles.container} edges={['top']}>
                {/* Header */}
                <Animated.View
                    entering={FadeIn.duration(400)}
                    style={styles.header}
                >
                    <Text variant="h2" weight="bold">
                        Learn
                    </Text>
                    <Text variant="body1" color={theme.textSecondary}>
                        Discover natural wellness wisdom
                    </Text>
                </Animated.View>

                {/* Search Bar */}
                <Animated.View
                    entering={FadeInDown.duration(400).delay(100)}
                    style={styles.searchContainer}
                >
                    <View
                        style={[
                            styles.searchBar,
                            { backgroundColor: theme.card, borderColor: theme.border },
                        ]}
                    >
                        <Ionicons name="search-outline" size={20} color={theme.textMuted} />
                        <TextInput
                            style={[styles.searchInput, { color: theme.text }]}
                            placeholder="Search herbs, articles..."
                            placeholderTextColor={theme.textMuted}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                        />
                        {searchQuery.length > 0 && (
                            <BouncyPressable onPress={() => setSearchQuery('')}>
                                <Ionicons name="close-circle" size={20} color={theme.textMuted} />
                            </BouncyPressable>
                        )}
                    </View>
                </Animated.View>

                {/* Category Chips */}
                <Animated.View entering={FadeInDown.duration(400).delay(200)}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.categoriesContainer}
                    >
                        {categories.map((cat) => (
                            <CategoryChip
                                key={cat.key}
                                label={cat.label}
                                active={category === cat.key}
                                onPress={() => setCategory(cat.key)}
                            />
                        ))}
                    </ScrollView>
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
                    {/* Featured Card */}
                    <FadeInView direction="up" delay={300}>
                        <BouncyPressable onPress={() => {}}>
                            <Card variant="elevated" style={styles.featuredCard}>
                                <LinearGradient
                                    colors={isDark 
                                        ? [PALETTE.green[700], PALETTE.green[800]]
                                        : [PALETTE.green[400], PALETTE.green[500]]
                                    }
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={styles.featuredGradient}
                                >
                                    <Badge label="Featured" variant="warning" size="sm" />
                                    <Text
                                        variant="h3"
                                        weight="bold"
                                        color={PALETTE.neutral[0]}
                                        style={styles.featuredTitle}
                                    >
                                        Complete Guide to Adaptogens
                                    </Text>
                                    <Text
                                        variant="body2"
                                        color="rgba(255,255,255,0.8)"
                                    >
                                        Master the art of stress management with nature's most powerful herbs
                                    </Text>
                                    <View style={styles.featuredMeta}>
                                        <Ionicons name="time-outline" size={14} color="rgba(255,255,255,0.7)" />
                                        <Text variant="caption" color="rgba(255,255,255,0.7)">
                                            10 min read
                                        </Text>
                                    </View>
                                </LinearGradient>
                            </Card>
                        </BouncyPressable>
                    </FadeInView>

                    {/* Popular Herbs */}
                    <View style={styles.sectionHeader}>
                        <Text variant="h4" weight="bold">
                            Popular Herbs
                        </Text>
                        <Text variant="caption" color={PALETTE.green[400]}>
                            See All
                        </Text>
                    </View>

                    <View style={styles.herbsGrid}>
                        {herbs.map((herb, index) => (
                            <HerbCard key={herb.id} herb={herb} delay={400 + index * 100} />
                        ))}
                    </View>

                    {/* Latest Articles */}
                    <View style={styles.sectionHeader}>
                        <Text variant="h4" weight="bold">
                            Latest Articles
                        </Text>
                        <Text variant="caption" color={PALETTE.green[400]}>
                            See All
                        </Text>
                    </View>

                    {articles.map((article, index) => (
                        <ArticleCard
                            key={article.id}
                            article={article}
                            delay={600 + index * 100}
                        />
                    ))}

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
    searchContainer: {
        paddingHorizontal: SPACING.lg,
        marginBottom: SPACING.md,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 48,
        borderRadius: RADIUS.md,
        borderWidth: 1,
        paddingHorizontal: SPACING.md,
        gap: SPACING.sm,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
    },
    categoriesContainer: {
        paddingHorizontal: SPACING.lg,
        gap: SPACING.sm,
        marginBottom: SPACING.md,
    },
    categoryChip: {
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        borderRadius: RADIUS.full,
        borderWidth: 1,
    },
    scrollContent: {
        padding: SPACING.lg,
        paddingTop: 0,
    },
    featuredCard: {
        marginBottom: SPACING.lg,
        overflow: 'hidden',
    },
    featuredGradient: {
        padding: SPACING.lg,
        minHeight: 180,
    },
    featuredTitle: {
        marginTop: SPACING.md,
        marginBottom: SPACING.sm,
    },
    featuredMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.xs,
        marginTop: SPACING.md,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.md,
        marginTop: SPACING.sm,
    },
    herbsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.md,
        marginBottom: SPACING.lg,
    },
    herbCard: {
        alignItems: 'center',
    },
    herbEmoji: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.sm,
    },
    herbEmojiText: {
        fontSize: 28,
    },
    herbName: {
        marginBottom: SPACING.xs,
    },
    articleCard: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    articleContent: {
        flex: 1,
    },
    articleTitle: {
        marginTop: SPACING.sm,
        marginBottom: SPACING.xs,
    },
    articleMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.xs,
        marginTop: SPACING.sm,
    },
    bottomSpacer: {
        height: 100,
    },
});
