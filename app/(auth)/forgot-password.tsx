import React, { useState, useRef } from 'react';
import {
    View,
    StyleSheet,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/contexts/ThemeContext';
import { GradientBackground } from '@/components/patterns';
import { FloatingElement } from '@/components/animated';
import { Text, Button, Input, Card, InputRef } from '@/components/ui';
import { SPACING } from '@/constants';
import { PALETTE } from '@/constants/colors';

export default function ForgotPasswordScreen() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const [error, setError] = useState<string>();

    const router = useRouter();
    const { theme } = useTheme();
    const emailRef = useRef<InputRef>(null);

    const validate = () => {
        if (!email) {
            setError('Email is required');
            emailRef.current?.shake();
            return false;
        }
        if (!/\S+@\S+\.\S+/.test(email)) {
            setError('Please enter a valid email');
            emailRef.current?.shake();
            return false;
        }
        return true;
    };

    const handleSendReset = async () => {
        if (!validate()) return;

        setLoading(true);
        try {
            // TODO: Call API to send reset email
            // await apiClient.post('/auth/forgot-password', { email });
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            setSent(true);
        } catch (err: any) {
            Alert.alert(
                'Error',
                err.response?.data?.message || 'Failed to send reset email. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    if (sent) {
        return (
            <GradientBackground overlay="floating" leafCount={4} variant="cool">
                <View style={styles.container}>
                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        <Animated.View
                            entering={FadeInDown.duration(800)}
                            style={styles.successContainer}
                        >
                            <FloatingElement distance={8} duration={3000}>
                                <View style={styles.successIcon}>
                                    <Ionicons name="mail-outline" size={48} color={PALETTE.green[400]} />
                                </View>
                            </FloatingElement>

                            <Text variant="h2" weight="bold" align="center" style={styles.successTitle}>
                                Check Your Email
                            </Text>
                            <Text variant="body1" color={theme.textSecondary} align="center" style={styles.successText}>
                                We've sent password reset instructions to{'\n'}
                                <Text variant="body1" weight="bold" color={theme.text}>
                                    {email}
                                </Text>
                            </Text>

                            <Card variant="outlined" padding="md" style={styles.tipCard}>
                                <Text variant="caption" color={theme.textSecondary} align="center">
                                    Didn't receive the email? Check your spam folder or try again with a different email address.
                                </Text>
                            </Card>

                            <Button
                                title="Back to Login"
                                onPress={() => router.push('/(auth)/login')}
                                style={styles.backButton}
                            />

                            <Button
                                title="Try Again"
                                variant="ghost"
                                onPress={() => setSent(false)}
                            />
                        </Animated.View>
                    </ScrollView>
                </View>
            </GradientBackground>
        );
    }

    return (
        <GradientBackground overlay="leaves" leafCount={8} variant="cool">
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.container}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Header */}
                    <Animated.View
                        entering={FadeInDown.duration(800).delay(200)}
                        style={styles.header}
                    >
                        <FloatingElement distance={6} duration={4000}>
                            <View style={styles.iconContainer}>
                                <Ionicons name="key-outline" size={40} color={PALETTE.green[400]} />
                            </View>
                        </FloatingElement>

                        <Text variant="h1" weight="bold" align="center" style={styles.title}>
                            Reset Password
                        </Text>
                        <Text variant="body1" color={theme.textSecondary} align="center">
                            Enter your email and we'll send you{'\n'}instructions to reset your password
                        </Text>
                    </Animated.View>

                    {/* Form Card */}
                    <Animated.View entering={FadeInUp.duration(800).delay(400)}>
                        <Card variant="elevated" padding="lg" style={styles.formCard}>
                            <Input
                                ref={emailRef}
                                label="Email Address"
                                placeholder="Enter your email"
                                value={email}
                                onChangeText={(text) => {
                                    setEmail(text);
                                    if (error) setError(undefined);
                                }}
                                autoCapitalize="none"
                                keyboardType="email-address"
                                leftIcon="mail-outline"
                                error={error}
                            />

                            <Button
                                title="Send Reset Link"
                                onPress={handleSendReset}
                                loading={loading}
                                style={styles.sendButton}
                            />
                        </Card>
                    </Animated.View>

                    {/* Back to Login */}
                    <Animated.View
                        entering={FadeInUp.duration(800).delay(600)}
                        style={styles.backRow}
                    >
                        <Ionicons name="arrow-back" size={16} color={PALETTE.green[400]} />
                        <Text
                            variant="body2"
                            weight="semiBold"
                            color={PALETTE.green[400]}
                            onPress={() => router.back()}
                            style={styles.backText}
                        >
                            Back to Login
                        </Text>
                    </Animated.View>
                </ScrollView>
            </KeyboardAvoidingView>
        </GradientBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: SPACING.lg,
        paddingTop: 80,
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: SPACING.xl,
    },
    iconContainer: {
        width: 88,
        height: 88,
        borderRadius: 44,
        backgroundColor: 'rgba(76, 175, 80, 0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    title: {
        marginBottom: SPACING.sm,
    },
    formCard: {
        marginBottom: SPACING.lg,
    },
    sendButton: {
        marginTop: SPACING.sm,
    },
    backRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    backText: {
        marginLeft: SPACING.xs,
    },
    successContainer: {
        alignItems: 'center',
    },
    successIcon: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(76, 175, 80, 0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.lg,
    },
    successTitle: {
        marginBottom: SPACING.sm,
    },
    successText: {
        marginBottom: SPACING.xl,
    },
    tipCard: {
        marginBottom: SPACING.xl,
        width: '100%',
    },
    backButton: {
        marginBottom: SPACING.sm,
        width: '100%',
    },
});
