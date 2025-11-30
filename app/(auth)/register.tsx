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
import { useAuthStore } from '@/stores/auth';
import { useTheme } from '@/contexts/ThemeContext';
import { GradientBackground } from '@/components/patterns';
import { PulseView, FloatingElement } from '@/components/animated';
import { Text, Button, Input, Card, ProgressBar, InputRef } from '@/components/ui';
import { SPACING } from '@/constants';
import { PALETTE } from '@/constants/colors';

export default function RegisterScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<{
        email?: string;
        password?: string;
        confirmPassword?: string;
    }>({});

    const register = useAuthStore((state) => state.register);
    const router = useRouter();
    const { theme } = useTheme();

    const emailRef = useRef<InputRef>(null);
    const passwordRef = useRef<InputRef>(null);
    const confirmRef = useRef<InputRef>(null);

    // Calculate password strength
    const getPasswordStrength = () => {
        if (!password) return 0;
        let strength = 0;
        if (password.length >= 6) strength += 25;
        if (password.length >= 8) strength += 25;
        if (/[A-Z]/.test(password)) strength += 25;
        if (/[0-9!@#$%^&*]/.test(password)) strength += 25;
        return strength;
    };

    const passwordStrength = getPasswordStrength();

    const getStrengthLabel = () => {
        if (passwordStrength <= 25) return 'Weak';
        if (passwordStrength <= 50) return 'Fair';
        if (passwordStrength <= 75) return 'Good';
        return 'Strong';
    };

    const getStrengthColor = () => {
        if (passwordStrength <= 25) return PALETTE.error;
        if (passwordStrength <= 50) return PALETTE.warning;
        if (passwordStrength <= 75) return PALETTE.info;
        return PALETTE.success;
    };

    const validate = () => {
        const newErrors: typeof errors = {};

        if (!email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Please enter a valid email';
        }

        if (!password) {
            newErrors.password = 'Password is required';
        } else if (password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (!confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors(newErrors);

        if (newErrors.email) emailRef.current?.shake();
        if (newErrors.password) passwordRef.current?.shake();
        if (newErrors.confirmPassword) confirmRef.current?.shake();

        return Object.keys(newErrors).length === 0;
    };

    const handleRegister = async () => {
        if (!validate()) return;

        setLoading(true);
        try {
            await register(email, password);
            // Navigation handled by auth state change
        } catch (error: any) {
            Alert.alert(
                'Registration Failed',
                error.response?.data?.message || 'Something went wrong. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <GradientBackground overlay="floating" leafCount={5} variant="warm">
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.container}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Logo & Header */}
                    <Animated.View
                        entering={FadeInDown.duration(800).delay(200)}
                        style={styles.header}
                    >
                        <FloatingElement distance={6} duration={4000}>
                            <PulseView minScale={0.98} maxScale={1.02} duration={3000}>
                                <View style={styles.logoContainer}>
                                    <Text style={styles.logoEmoji}>🌱</Text>
                                </View>
                            </PulseView>
                        </FloatingElement>

                        <Text variant="h1" weight="bold" align="center" style={styles.title}>
                            Create Account
                        </Text>
                        <Text variant="body1" color={theme.textSecondary} align="center">
                            Start your natural wellness journey
                        </Text>
                    </Animated.View>

                    {/* Form Card */}
                    <Animated.View entering={FadeInUp.duration(800).delay(400)}>
                        <Card variant="elevated" padding="lg" style={styles.formCard}>
                            <Input
                                ref={emailRef}
                                label="Email"
                                placeholder="Enter your email"
                                value={email}
                                onChangeText={(text) => {
                                    setEmail(text);
                                    if (errors.email) setErrors({ ...errors, email: undefined });
                                }}
                                autoCapitalize="none"
                                keyboardType="email-address"
                                leftIcon="mail-outline"
                                error={errors.email}
                            />

                            <Input
                                ref={passwordRef}
                                label="Password"
                                placeholder="Create a password"
                                value={password}
                                onChangeText={(text) => {
                                    setPassword(text);
                                    if (errors.password) setErrors({ ...errors, password: undefined });
                                }}
                                secureTextEntry
                                leftIcon="lock-closed-outline"
                                error={errors.password}
                            />

                            {/* Password Strength Indicator */}
                            {password.length > 0 && (
                                <View style={styles.strengthContainer}>
                                    <ProgressBar
                                        progress={passwordStrength}
                                        height={4}
                                        gradient={false}
                                        fillColor={getStrengthColor()}
                                    />
                                    <Text
                                        variant="caption"
                                        color={getStrengthColor()}
                                        style={styles.strengthLabel}
                                    >
                                        {getStrengthLabel()}
                                    </Text>
                                </View>
                            )}

                            <Input
                                ref={confirmRef}
                                label="Confirm Password"
                                placeholder="Confirm your password"
                                value={confirmPassword}
                                onChangeText={(text) => {
                                    setConfirmPassword(text);
                                    if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: undefined });
                                }}
                                secureTextEntry
                                leftIcon="lock-closed-outline"
                                error={errors.confirmPassword}
                            />

                            {/* Terms */}
                            <Text
                                variant="caption"
                                color={theme.textMuted}
                                align="center"
                                style={styles.terms}
                            >
                                By creating an account, you agree to our{' '}
                                <Text variant="caption" color={PALETTE.green[400]}>
                                    Terms of Service
                                </Text>{' '}
                                and{' '}
                                <Text variant="caption" color={PALETTE.green[400]}>
                                    Privacy Policy
                                </Text>
                            </Text>

                            {/* Register Button */}
                            <Button
                                title="Create Account"
                                onPress={handleRegister}
                                loading={loading}
                                style={styles.registerButton}
                            />

                            {/* Divider */}
                            <View style={styles.divider}>
                                <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
                                <Text variant="caption" color={theme.textMuted} style={styles.dividerText}>
                                    or
                                </Text>
                                <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
                            </View>

                            {/* Social Buttons */}
                            <Button
                                title="Continue with Apple"
                                variant="secondary"
                                leftIcon="logo-apple"
                                onPress={() => Alert.alert('Coming Soon', 'Apple Sign-In will be available soon.')}
                                style={styles.socialButton}
                            />

                            <Button
                                title="Continue with Google"
                                variant="outline"
                                leftIcon="logo-google"
                                onPress={() => Alert.alert('Coming Soon', 'Google Sign-In will be available soon.')}
                            />
                        </Card>
                    </Animated.View>

                    {/* Login Link */}
                    <Animated.View
                        entering={FadeInUp.duration(800).delay(600)}
                        style={styles.loginRow}
                    >
                        <Text variant="body2" color={theme.textSecondary}>
                            Already have an account?{' '}
                        </Text>
                        <Text
                            variant="body2"
                            weight="bold"
                            color={PALETTE.green[400]}
                            onPress={() => router.push('/(auth)/login')}
                        >
                            Sign In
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
        paddingTop: 60,
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: SPACING.xl,
    },
    logoContainer: {
        width: 88,
        height: 88,
        borderRadius: 44,
        backgroundColor: 'rgba(76, 175, 80, 0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    logoEmoji: {
        fontSize: 44,
    },
    title: {
        marginBottom: SPACING.xs,
    },
    formCard: {
        marginBottom: SPACING.lg,
    },
    strengthContainer: {
        marginTop: -SPACING.sm,
        marginBottom: SPACING.md,
    },
    strengthLabel: {
        marginTop: SPACING.xs,
        textAlign: 'right',
    },
    terms: {
        marginBottom: SPACING.lg,
        lineHeight: 18,
    },
    registerButton: {
        marginBottom: SPACING.sm,
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: SPACING.lg,
    },
    dividerLine: {
        flex: 1,
        height: 1,
    },
    dividerText: {
        marginHorizontal: SPACING.md,
    },
    socialButton: {
        marginBottom: SPACING.sm,
    },
    loginRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
});
