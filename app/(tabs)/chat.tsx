import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    StyleSheet,
    FlatList,
    TextInput,
    Pressable,
    KeyboardAvoidingView,
    Platform,
    Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp, FadeIn } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useChat } from '@/hooks/useChat';
import { useTheme } from '@/contexts/ThemeContext';
import { GradientBackground } from '@/components/patterns';
import { BouncyPressable, TypingDots, FadeInView, FloatingElement } from '@/components/animated';
import { Text, Avatar, Card } from '@/components/ui';
import { SPACING, RADIUS } from '@/constants';
import { PALETTE } from '@/constants/colors';

interface Message {
    id: string;
    content: string;
    sender: 'user' | 'ai';
    timestamp: Date;
}

const MessageBubble: React.FC<{ message: Message; isLast: boolean }> = ({ message, isLast }) => {
    const { theme, isDark } = useTheme();
    const isUser = message.sender === 'user';

    return (
        <FadeInView
            direction={isUser ? 'right' : 'left'}
            delay={isLast ? 100 : 0}
            style={[
                styles.messageBubbleContainer,
                isUser ? styles.userMessageContainer : styles.aiMessageContainer,
            ]}
        >
            {!isUser && (
                <Avatar
                    initials="🌿"
                    size="sm"
                    style={styles.aiAvatar}
                />
            )}
            
            <View style={[styles.bubbleWrapper, isUser && styles.userBubbleWrapper]}>
                {isUser ? (
                    <LinearGradient
                        colors={isDark 
                            ? [PALETTE.green[500], PALETTE.green[600]] 
                            : [PALETTE.green[400], PALETTE.green[500]]
                        }
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={[styles.messageBubble, styles.userBubble]}
                    >
                        <Text variant="body1" color={PALETTE.neutral[0]}>
                            {message.content}
                        </Text>
                    </LinearGradient>
                ) : (
                    <View
                        style={[
                            styles.messageBubble,
                            styles.aiBubble,
                            { backgroundColor: theme.card, borderColor: theme.border },
                        ]}
                    >
                        <Text variant="body1" color={theme.text}>
                            {message.content}
                        </Text>
                    </View>
                )}
                
                <Text
                    variant="caption"
                    color={theme.textMuted}
                    style={[styles.timestamp, isUser && styles.userTimestamp]}
                >
                    {new Date(message.timestamp).toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                    })}
                </Text>
            </View>
        </FadeInView>
    );
};

const TypingIndicator: React.FC = () => {
    const { theme } = useTheme();

    return (
        <FadeInView direction="left" style={styles.typingContainer}>
            <Avatar initials="🌿" size="sm" style={styles.aiAvatar} />
            <View style={[styles.typingBubble, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <TypingDots />
            </View>
        </FadeInView>
    );
};

const EmptyChat: React.FC<{ onSuggestionPress: (text: string) => void }> = ({ onSuggestionPress }) => {
    const { theme } = useTheme();

    const suggestions = [
        "What natural remedies help with sleep?",
        "How can I boost my energy naturally?",
        "What supplements should I take daily?",
        "Help me understand my lab results",
    ];

    return (
        <View style={styles.emptyContainer}>
            <FloatingElement distance={8} duration={4000}>
                <View style={styles.emptyIcon}>
                    <Text style={styles.emptyEmoji}>🌿</Text>
                </View>
            </FloatingElement>
            
            <Text variant="h3" weight="bold" align="center" style={styles.emptyTitle}>
                How can I help you today?
            </Text>
            <Text variant="body1" color={theme.textSecondary} align="center" style={styles.emptySubtitle}>
                Ask me anything about natural health and wellness
            </Text>

            <View style={styles.suggestionsContainer}>
                {suggestions.map((suggestion, index) => (
                    <FadeInView key={index} direction="up" delay={index * 100}>
                        <BouncyPressable onPress={() => onSuggestionPress(suggestion)}>
                            <Card variant="outlined" padding="sm" style={styles.suggestionCard}>
                                <Text variant="body2" color={PALETTE.green[400]}>
                                    {suggestion}
                                </Text>
                            </Card>
                        </BouncyPressable>
                    </FadeInView>
                ))}
            </View>
        </View>
    );
};

export default function ChatScreen() {
    const [message, setMessage] = useState('');
    const [currentSessionId, setCurrentSessionId] = useState<string | undefined>();
    const [isTyping, setIsTyping] = useState(false);
    const [localMessages, setLocalMessages] = useState<Message[]>([]);
    
    const flatListRef = useRef<FlatList>(null);
    const inputRef = useRef<TextInput>(null);
    const { theme, isDark } = useTheme();

    const { useSessions, useHistory, sendMessage } = useChat();
    const sessions = useSessions();
    const history = useHistory(currentSessionId || '');

    // Combine history with local messages
    const messages = history.data || localMessages;

    const handleSend = async () => {
        if (!message.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            content: message.trim(),
            sender: 'user',
            timestamp: new Date(),
        };

        setLocalMessages(prev => [...prev, userMessage]);
        setMessage('');
        setIsTyping(true);
        
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        Keyboard.dismiss();

        try {
            const result = await sendMessage.mutateAsync({
                message: message.trim(),
                sessionId: currentSessionId,
            });

            if (result.sessionId && !currentSessionId) {
                setCurrentSessionId(result.sessionId);
            }

            // Add AI response
            if (result.response) {
                const aiMessage: Message = {
                    id: (Date.now() + 1).toString(),
                    content: result.response,
                    sender: 'ai',
                    timestamp: new Date(),
                };
                setLocalMessages(prev => [...prev, aiMessage]);
            }
        } catch (error) {
            console.error('Failed to send message:', error);
            // Add error message
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                content: "Sorry, I couldn't process that. Please try again.",
                sender: 'ai',
                timestamp: new Date(),
            };
            setLocalMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleSuggestionPress = (text: string) => {
        setMessage(text);
        inputRef.current?.focus();
    };

    // Scroll to bottom when messages change
    useEffect(() => {
        if (messages.length > 0) {
            setTimeout(() => {
                flatListRef.current?.scrollToEnd({ animated: true });
            }, 100);
        }
    }, [messages.length, isTyping]);

    return (
        <GradientBackground variant="subtle" animated={false}>
            <SafeAreaView style={styles.container} edges={['top']}>
                {/* Header */}
                <Animated.View
                    entering={FadeIn.duration(400)}
                    style={[styles.header, { borderBottomColor: theme.border }]}
                >
                    <View style={styles.headerLeft}>
                        <Avatar initials="🌿" size="md" gradientBorder />
                        <View style={styles.headerText}>
                            <Text variant="body1" weight="bold">
                                Bare Roots AI
                            </Text>
                            <Text variant="caption" color={PALETTE.green[400]}>
                                Your wellness companion
                            </Text>
                        </View>
                    </View>
                    <BouncyPressable onPress={() => {
                        setLocalMessages([]);
                        setCurrentSessionId(undefined);
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }}>
                        <View style={[styles.newChatButton, { backgroundColor: theme.primaryMuted }]}>
                            <Ionicons name="add" size={20} color={PALETTE.green[400]} />
                        </View>
                    </BouncyPressable>
                </Animated.View>

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.chatContainer}
                    keyboardVerticalOffset={90}
                >
                    {/* Messages */}
                    {messages.length === 0 && !isTyping ? (
                        <EmptyChat onSuggestionPress={handleSuggestionPress} />
                    ) : (
                        <FlatList
                            ref={flatListRef}
                            data={messages}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item, index }) => (
                                <MessageBubble
                                    message={item}
                                    isLast={index === messages.length - 1}
                                />
                            )}
                            contentContainerStyle={styles.messagesContent}
                            showsVerticalScrollIndicator={false}
                            ListFooterComponent={isTyping ? <TypingIndicator /> : null}
                        />
                    )}

                    {/* Input Bar */}
                    <Animated.View
                        entering={FadeInUp.duration(400).delay(200)}
                        style={[
                            styles.inputContainer,
                            { 
                                backgroundColor: theme.card,
                                borderTopColor: theme.border,
                            },
                        ]}
                    >
                        <BouncyPressable
                            onPress={() => {
                                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                                // TODO: Attachment picker
                            }}
                            style={styles.attachButton}
                        >
                            <Ionicons name="add-circle-outline" size={28} color={theme.textMuted} />
                        </BouncyPressable>

                        <TextInput
                            ref={inputRef}
                            style={[
                                styles.input,
                                { 
                                    backgroundColor: theme.backgroundSecondary,
                                    color: theme.text,
                                },
                            ]}
                            placeholder="Ask about your health..."
                            placeholderTextColor={theme.textMuted}
                            value={message}
                            onChangeText={setMessage}
                            multiline
                            maxLength={1000}
                        />

                        <BouncyPressable
                            onPress={handleSend}
                            disabled={!message.trim() || sendMessage.isPending}
                            style={[
                                styles.sendButton,
                                !message.trim() && styles.sendButtonDisabled,
                            ]}
                        >
                            <LinearGradient
                                colors={message.trim() 
                                    ? [PALETTE.green[400], PALETTE.green[500]]
                                    : [theme.border, theme.border]
                                }
                                style={styles.sendButtonGradient}
                            >
                                <Ionicons
                                    name="arrow-up"
                                    size={20}
                                    color={message.trim() ? PALETTE.neutral[0] : theme.textMuted}
                                />
                            </LinearGradient>
                        </BouncyPressable>
                    </Animated.View>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </GradientBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: SPACING.md,
        borderBottomWidth: 1,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
    },
    headerText: {
        marginLeft: SPACING.xs,
    },
    newChatButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    chatContainer: {
        flex: 1,
    },
    messagesContent: {
        padding: SPACING.md,
        paddingBottom: SPACING.lg,
    },
    messageBubbleContainer: {
        flexDirection: 'row',
        marginBottom: SPACING.md,
        alignItems: 'flex-end',
    },
    userMessageContainer: {
        justifyContent: 'flex-end',
    },
    aiMessageContainer: {
        justifyContent: 'flex-start',
    },
    aiAvatar: {
        marginRight: SPACING.sm,
    },
    bubbleWrapper: {
        maxWidth: '80%',
    },
    userBubbleWrapper: {
        alignItems: 'flex-end',
    },
    messageBubble: {
        padding: SPACING.md,
        borderRadius: RADIUS.lg,
    },
    userBubble: {
        borderBottomRightRadius: RADIUS.sm,
    },
    aiBubble: {
        borderBottomLeftRadius: RADIUS.sm,
        borderWidth: 1,
    },
    timestamp: {
        marginTop: SPACING.xs,
    },
    userTimestamp: {
        textAlign: 'right',
    },
    typingContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        marginBottom: SPACING.md,
    },
    typingBubble: {
        padding: SPACING.sm,
        paddingHorizontal: SPACING.md,
        borderRadius: RADIUS.lg,
        borderBottomLeftRadius: RADIUS.sm,
        borderWidth: 1,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: SPACING.xl,
    },
    emptyIcon: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.lg,
    },
    emptyEmoji: {
        fontSize: 40,
    },
    emptyTitle: {
        marginBottom: SPACING.sm,
    },
    emptySubtitle: {
        marginBottom: SPACING.xl,
    },
    suggestionsContainer: {
        width: '100%',
        gap: SPACING.sm,
    },
    suggestionCard: {
        marginBottom: 0,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        padding: SPACING.md,
        paddingBottom: SPACING.lg,
        borderTopWidth: 1,
        gap: SPACING.sm,
    },
    attachButton: {
        padding: SPACING.xs,
    },
    input: {
        flex: 1,
        minHeight: 44,
        maxHeight: 120,
        borderRadius: RADIUS.lg,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        fontSize: 16,
    },
    sendButton: {
        padding: SPACING.xs,
    },
    sendButtonDisabled: {
        opacity: 0.6,
    },
    sendButtonGradient: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
