import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useAuth } from '../../contexts/AuthContext';

export default function HomeScreen({ navigation }: any) {
    const { user } = useAuth();

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.greeting}>Hello, {user?.email?.split('@')[0] || 'Friend'}</Text>
            <Text style={styles.subtitle}>Your naturopathic journey starts here.</Text>

            <View style={styles.actionsGrid}>
                <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Chat')}>
                    <Text style={styles.cardTitle}>Talk to me</Text>
                    <Text style={styles.cardDesc}>AI Health Chat</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('PlanBuilder')}>
                    <Text style={styles.cardTitle}>Plan for me</Text>
                    <Text style={styles.cardDesc}>Generate Protocol</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('TestUpload')}>
                    <Text style={styles.cardTitle}>Analyze Tests</Text>
                    <Text style={styles.cardDesc}>Upload Lab Results</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Track')}>
                    <Text style={styles.cardTitle}>Walk with me</Text>
                    <Text style={styles.cardDesc}>Track Symptoms</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { padding: 20, backgroundColor: '#fff', flexGrow: 1 },
    greeting: { fontSize: 28, fontWeight: 'bold', marginBottom: 5, color: '#333' },
    subtitle: { fontSize: 16, color: 'gray', marginBottom: 30 },
    actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    card: {
        width: '48%',
        backgroundColor: '#f0f8f0',
        padding: 20,
        borderRadius: 15,
        marginBottom: 15,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#2E7D32', marginBottom: 5 },
    cardDesc: { fontSize: 12, color: '#555' },
});
