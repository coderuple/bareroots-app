import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { useSubscriptionStore } from '../stores/subscription';

interface PaywallProps {
    visible: boolean;
    onDismiss: () => void;
    onUpgrade: () => void;
}

export default function Paywall({ visible, onDismiss, onUpgrade }: PaywallProps) {
    const { tier, offerings } = useSubscriptionStore();

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={onDismiss}
        >
            <View style={styles.overlay}>
                <View style={styles.container}>
                    <ScrollView>
                        {/* Header */}
                        <View style={styles.header}>
                            <Text style={styles.title}>Out of Credits!</Text>
                            <Text style={styles.subtitle}>
                                Upgrade your plan to continue using AI features
                            </Text>
                        </View>

                        {/* Current Status */}
                        <View style={styles.statusCard}>
                            <Text style={styles.statusText}>Current Plan: {tier.toUpperCase()}</Text>
                            <Text style={styles.creditsText}>0 Credits Remaining</Text>
                        </View>

                        {/* Upgrade Options */}
                        <View style={styles.optionsSection}>
                            <Text style={styles.sectionTitle}>Choose Your Plan</Text>

                            {tier === 'free' && (
                                <>
                                    <View style={styles.planCard}>
                                        <Text style={styles.planName}>Basic</Text>
                                        <Text style={styles.planPrice}>$9.99/month</Text>
                                        <Text style={styles.planFeature}>✓ 200 credits/month</Text>
                                        <Text style={styles.planFeature}>✓ 10 saved protocols</Text>
                                        <Text style={styles.planFeature}>✓ Unlimited reminders</Text>
                                    </View>

                                    <View style={[styles.planCard, styles.recommended]}>
                                        <Text style={styles.recommendedBadge}>BEST VALUE</Text>
                                        <Text style={styles.planName}>Pro</Text>
                                        <Text style={styles.planPrice}>$29.99/month</Text>
                                        <Text style={styles.planFeature}>✓ 600 credits/month</Text>
                                        <Text style={styles.planFeature}>✓ 30 saved protocols</Text>
                                        <Text style={styles.planFeature}>✓ Unlimited reminders</Text>
                                        <Text style={styles.planFeature}>✓ Priority support</Text>
                                    </View>
                                </>
                            )}

                            {tier === 'basic' && (
                                <View style={styles.planCard}>
                                    <Text style={styles.planName}>Pro</Text>
                                    <Text style={styles.planPrice}>$29.99/month</Text>
                                    <Text style={styles.planFeature}>✓ 3x more credits (600/month)</Text>
                                    <Text style={styles.planFeature}>✓ 30 saved protocols</Text>
                                    <Text style={styles.planFeature}>✓ Priority support</Text>
                                </View>
                            )}

                            {/* Credit Packs */}
                            <Text style={styles.sectionTitle}>Or Buy Credits</Text>
                            <View style={styles.packRow}>
                                <View style={styles.packCard}>
                                    <Text style={styles.packName}>Small</Text>
                                    <Text style={styles.packCredits}>50 credits</Text>
                                    <Text style={styles.packPrice}>$4.99</Text>
                                </View>
                                <View style={styles.packCard}>
                                    <Text style={styles.packName}>Medium</Text>
                                    <Text style={styles.packCredits}>120 credits</Text>
                                    <Text style={styles.packPrice}>$9.99</Text>
                                    <Text style={styles.bonus}>+20%</Text>
                                </View>
                            </View>
                        </View>

                        {/* Actions */}
                        <TouchableOpacity style={styles.upgradeButton} onPress={onUpgrade}>
                            <Text style={styles.upgradeText}>View All Plans</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.dismissButton} onPress={onDismiss}>
                            <Text style={styles.dismissText}>Maybe Later</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    container: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        maxHeight: '90%',
    },
    header: {
        padding: 20,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
    },
    statusCard: {
        margin: 20,
        padding: 15,
        backgroundColor: '#f5f5f5',
        borderRadius: 8,
        alignItems: 'center',
    },
    statusText: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 5,
    },
    creditsText: {
        fontSize: 14,
        color: '#FF5252',
    },
    optionsSection: {
        padding: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    planCard: {
        borderWidth: 2,
        borderColor: '#ddd',
        borderRadius: 12,
        padding: 20,
        marginBottom: 15,
    },
    recommended: {
        borderColor: '#4CAF50',
        backgroundColor: '#f0f8f0',
    },
    recommendedBadge: {
        position: 'absolute',
        top: -10,
        right: 20,
        backgroundColor: '#4CAF50',
        color: '#fff',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 12,
        fontSize: 12,
        fontWeight: 'bold',
    },
    planName: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    planPrice: {
        fontSize: 18,
        color: '#4CAF50',
        fontWeight: 'bold',
        marginBottom: 10,
    },
    planFeature: {
        fontSize: 14,
        color: '#666',
        marginBottom: 5,
    },
    packRow: {
        flexDirection: 'row',
        gap: 10,
    },
    packCard: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
    },
    packName: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    packCredits: {
        fontSize: 14,
        color: '#666',
        marginBottom: 5,
    },
    packPrice: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#4CAF50',
    },
    bonus: {
        fontSize: 12,
        color: '#FF9800',
        fontWeight: 'bold',
        marginTop: 5,
    },
    upgradeButton: {
        margin: 20,
        backgroundColor: '#4CAF50',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    upgradeText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    dismissButton: {
        marginHorizontal: 20,
        marginBottom: 20,
        padding: 15,
        alignItems: 'center',
    },
    dismissText: {
        color: '#666',
        fontSize: 16,
    },
});
