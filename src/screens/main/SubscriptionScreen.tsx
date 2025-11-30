import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useSubscriptionStore } from '../../stores/subscription';
import { useAuthStore } from '../../stores/auth';

export default function SubscriptionScreen() {
    const user = useAuthStore((state) => state.user);
    const { tier, credits, expiresAt, offerings, isLoading, loadOfferings, purchaseSubscription, restorePurchases } = useSubscriptionStore();

    useEffect(() => {
        loadOfferings();
    }, []);

    const handlePurchase = async (pkg: any) => {
        try {
            await purchaseSubscription(pkg);
            Alert.alert('Success', 'Subscription activated!');
        } catch (error) {
            Alert.alert('Purchase Failed', 'Could not complete purchase. Please try again.');
        }
    };

    const handleRestore = async () => {
        try {
            await restorePurchases();
            Alert.alert('Success', 'Purchases restored!');
        } catch (error) {
            Alert.alert('Restore Failed', 'Could not restore purchases.');
        }
    };

    if (isLoading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#4CAF50" />
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            {/* Current Subscription */}
            <View style={styles.currentSection}>
                <Text style={styles.sectionTitle}>Current Plan</Text>
                <View style={styles.currentCard}>
                    <Text style={styles.tierName}>{tier.toUpperCase()}</Text>
                    <Text style={styles.credits}>{credits} Credits Remaining</Text>
                    {expiresAt && (
                        <Text style={styles.expiresText}>
                            Renews: {expiresAt.toLocaleDateString()}
                        </Text>
                    )}
                </View>
            </View>

            {/* Available Plans */}
            <View style={styles.plansSection}>
                <Text style={styles.sectionTitle}>Upgrade Your Plan</Text>

                {offerings?.current?.availablePackages.map((pkg) => {
                    const isCurrentTier = pkg.identifier.includes(tier);

                    return (
                        <TouchableOpacity
                            key={pkg.identifier}
                            style={[styles.planCard, isCurrentTier && styles.currentPlan]}
                            onPress={() => !isCurrentTier && handlePurchase(pkg)}
                            disabled={isCurrentTier}
                        >
                            <View style={styles.planHeader}>
                                <Text style={styles.planName}>{pkg.product.title}</Text>
                                <Text style={styles.planPrice}>{pkg.product.priceString}/month</Text>
                            </View>
                            <Text style={styles.planDescription}>{pkg.product.description}</Text>
                            {isCurrentTier && (
                                <Text style={styles.currentBadge}>Current Plan</Text>
                            )}
                        </TouchableOpacity>
                    );
                })}
            </View>

            {/* Credit Packs */}
            <View style={styles.packsSection}>
                <Text style={styles.sectionTitle}>Buy Extra Credits</Text>
                <Text style={styles.subtitle}>One-time purchases</Text>

                {/* Credit packs would come from offerings.current.availablePackages filtered by type */}
                <View style={styles.packCard}>
                    <Text style={styles.packName}>Small Pack</Text>
                    <Text style={styles.packCredits}>50 Credits</Text>
                    <Text style={styles.packPrice}>$4.99</Text>
                </View>

                <View style={styles.packCard}>
                    <Text style={styles.packName}>Medium Pack</Text>
                    <Text style={styles.packCredits}>120 Credits</Text>
                    <Text style={styles.packPrice}>$9.99</Text>
                    <Text style={styles.bonus}>+20% Bonus!</Text>
                </View>

                <View style={styles.packCard}>
                    <Text style={styles.packName}>Large Pack</Text>
                    <Text style={styles.packCredits}>300 Credits</Text>
                    <Text style={styles.packPrice}>$19.99</Text>
                    <Text style={styles.bonus}>+50% Bonus!</Text>
                </View>
            </View>

            {/* Restore Purchases */}
            <TouchableOpacity style={styles.restoreButton} onPress={handleRestore}>
                <Text style={styles.restoreText}>Restore Purchases</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    currentSection: {
        padding: 20,
        backgroundColor: '#fff',
        marginBottom: 10,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 15,
    },
    currentCard: {
        backgroundColor: '#4CAF50',
        padding: 20,
        borderRadius: 12,
        alignItems: 'center',
    },
    tierName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 10,
    },
    credits: {
        fontSize: 18,
        color: '#fff',
        marginBottom: 5,
    },
    expiresText: {
        fontSize: 14,
        color: '#fff',
        opacity: 0.8,
    },
    plansSection: {
        padding: 20,
        backgroundColor: '#fff',
        marginBottom: 10,
    },
    planCard: {
        borderWidth: 2,
        borderColor: '#ddd',
        borderRadius: 12,
        padding: 20,
        marginBottom: 15,
    },
    currentPlan: {
        borderColor: '#4CAF50',
        backgroundColor: '#f0f8f0',
    },
    planHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    planName: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    planPrice: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#4CAF50',
    },
    planDescription: {
        fontSize: 14,
        color: '#666',
        marginBottom: 10,
    },
    currentBadge: {
        fontSize: 12,
        color: '#4CAF50',
        fontWeight: 'bold',
    },
    packsSection: {
        padding: 20,
        backgroundColor: '#fff',
        marginBottom: 10,
    },
    packCard: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 15,
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    packName: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    packCredits: {
        fontSize: 14,
        color: '#666',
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
    },
    restoreButton: {
        padding: 15,
        alignItems: 'center',
        marginVertical: 20,
    },
    restoreText: {
        fontSize: 16,
        color: '#4CAF50',
        fontWeight: '600',
    },
});
