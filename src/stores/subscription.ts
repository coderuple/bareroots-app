import { create } from 'zustand';
import Purchases, { PurchasesOfferings, PurchasesPackage, CustomerInfo } from 'react-native-purchases';
import { Platform } from 'react-native';

interface SubscriptionState {
    tier: 'free' | 'basic' | 'pro';
    credits: number;
    expiresAt: Date | null;
    offerings: PurchasesOfferings | null;
    isLoading: boolean;

    // Actions
    initialize: (userId: string) => Promise<void>;
    loadOfferings: () => Promise<void>;
    purchaseSubscription: (pkg: PurchasesPackage) => Promise<void>;
    purchaseCreditPack: (pkg: PurchasesPackage) => Promise<void>;
    restorePurchases: () => Promise<void>;
    updateFromCustomerInfo: (info: CustomerInfo) => void;
}

export const useSubscriptionStore = create<SubscriptionState>((set, get) => ({
    tier: 'free',
    credits: 0,
    expiresAt: null,
    offerings: null,
    isLoading: false,

    initialize: async (userId: string) => {
        try {
            set({ isLoading: true });

            // Configure RevenueCat
            const apiKey = Platform.OS === 'ios'
                ? process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY
                : process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY;

            if (!apiKey) {
                console.warn('RevenueCat API key not configured');
                return;
            }

            await Purchases.configure({ apiKey, appUserID: userId });

            // Load customer info
            const customerInfo = await Purchases.getCustomerInfo();
            get().updateFromCustomerInfo(customerInfo);

            // Load offerings
            await get().loadOfferings();
        } catch (error) {
            console.error('Failed to initialize RevenueCat:', error);
        } finally {
            set({ isLoading: false });
        }
    },

    loadOfferings: async () => {
        try {
            const offerings = await Purchases.getOfferings();
            set({ offerings });
        } catch (error) {
            console.error('Failed to load offerings:', error);
        }
    },

    purchaseSubscription: async (pkg: PurchasesPackage) => {
        try {
            set({ isLoading: true });
            const { customerInfo } = await Purchases.purchasePackage(pkg);
            get().updateFromCustomerInfo(customerInfo);
        } catch (error: any) {
            if (error.userCancelled) {
                console.log('User cancelled purchase');
            } else {
                console.error('Purchase failed:', error);
                throw error;
            }
        } finally {
            set({ isLoading: false });
        }
    },

    purchaseCreditPack: async (pkg: PurchasesPackage) => {
        try {
            set({ isLoading: true });
            const { customerInfo } = await Purchases.purchasePackage(pkg);
            get().updateFromCustomerInfo(customerInfo);
        } catch (error: any) {
            if (error.userCancelled) {
                console.log('User cancelled purchase');
            } else {
                console.error('Purchase failed:', error);
                throw error;
            }
        } finally {
            set({ isLoading: false });
        }
    },

    restorePurchases: async () => {
        try {
            set({ isLoading: true });
            const customerInfo = await Purchases.restorePurchases();
            get().updateFromCustomerInfo(customerInfo);
        } catch (error) {
            console.error('Failed to restore purchases:', error);
            throw error;
        } finally {
            set({ isLoading: false });
        }
    },

    updateFromCustomerInfo: (info: CustomerInfo) => {
        // Determine tier from active entitlements
        let tier: 'free' | 'basic' | 'pro' = 'free';
        let expiresAt: Date | null = null;

        if (info.entitlements.active['pro']) {
            tier = 'pro';
            expiresAt = info.entitlements.active['pro'].expirationDate
                ? new Date(info.entitlements.active['pro'].expirationDate)
                : null;
        } else if (info.entitlements.active['basic']) {
            tier = 'basic';
            expiresAt = info.entitlements.active['basic'].expirationDate
                ? new Date(info.entitlements.active['basic'].expirationDate)
                : null;
        }

        set({ tier, expiresAt });
    },
}));
