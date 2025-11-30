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
import { Text, Button, Input, Card, InputRef } from '@/components/ui';
import { SPACING, RADIUS } from '@/constants';
import { PALETTE } from '@/constants/colors';

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
    
    const login = useAuthStore((state) => state.login);
    const router = useRouter();
    const { theme } = useTheme();
    
    const emailRef = useRef<InputRef>(null);
    const passwordRef = useRef<InputRef>(null);

    const validate = () => {
        const newErrors: { email?: string; password?: string } = {};
        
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
        
        setErrors(newErrors);
        
        if (newErrors.email) emailRef.current?.shake();
        if (newErrors.password) passwordRef.current?.shake();
        
        return Object.keys(newErrors).length === 0;
    };

    const handleLogin = async () => {
        if (!validate()) return;

        setLoading(true);
        try {
            await login(email, password);
        } catch (error: any) {
            Alert.alert(
                'Login Failed',
                error.response?.data?.message || 'Invalid credentials. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <GradientBackground overlay="floating" leafCount={6} variant="warm">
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
                                    <Text style={styles.logoEmoji}>🌿</Text>
                                </View>
                            </PulseView>
                        </FloatingElement>
                        
                        <Text variant="h1" weight="bold" align="center" style={styles.title}>
                            Welcome Back
                        </Text>
                        <Text variant="body1" color={theme.textSecondary} align="center">
                            Continue your wellness journey
                        </Text>
                    </Animated.View>

                    {/* Form Card */}
                    <Animated.View entering={FadeInUp.duration(800).delay(400)}>
                        <Card variant="elevated" padding="lg" style={styles.formCard}>
                            {/* Form Fields */}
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
                                placeholder="Enter your password"
                                value={password}
                                onChangeText={(text) => {
                                    setPassword(text);
                                    if (errors.password) setErrors({ ...errors, password: undefined });
                                }}
                                secureTextEntry
                                leftIcon="lock-closed-outline"
                                error={errors.password}
                            />

                            {/* Forgot Password */}
                            <Text
                                variant="caption"
                                weight="semiBold"
                                color={PALETTE.green[400]}
                                align="right"
                                onPress={() => router.push('/(auth)/forgot-password')}
                                style={styles.forgotPassword}
                            >
                                Forgot Password?
                            </Text>

                            {/* Login Button */}
                            <Button
                                title="Sign In"
                                onPress={handleLogin}
                                loading={loading}
                                style={styles.loginButton}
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

                    {/* Sign Up Link */}
                    <Animated.View
                        entering={FadeInUp.duration(800).delay(600)}
                        style={styles.signupRow}
                    >
                        <Text variant="body2" color={theme.textSecondary}>
                            Don't have an account?{' '}
                        </Text>
                        <Text
                            variant="body2"
                            weight="bold"
                            color={PALETTE.green[400]}
                            onPress={() => router.push('/(auth)/register')}
                        >
                            Sign Up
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
    forgotPassword: {
        marginBottom: SPACING.lg,
        padding: SPACING.xs,
    },
    loginButton: {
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
    signupRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
});
