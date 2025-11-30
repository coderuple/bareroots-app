import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert } from 'react-native';
import api from '@/services/api';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'expo-router';

export default function HealthProfileScreen() {
    const [ageRange, setAgeRange] = useState('');
    const [sex, setSex] = useState('');
    const [country, setCountry] = useState('');
    const [mainGoals, setMainGoals] = useState(''); // Comma separated for now
    const user = useAuthStore((state) => state.user);
    const router = useRouter();

    const handleSubmit = async () => {
        if (!user) return;
        try {
            await api.post('/users/health-profile', {
                userId: user.id,
                ageRange,
                sex,
                country,
                mainGoals: mainGoals.split(',').map(g => g.trim()),
                menstruatingStatus: 'regular', // Default for MVP
            });
            Alert.alert('Success', 'Profile updated!');
            router.back();
        } catch (error: any) {
            console.error(error);
            Alert.alert('Error', 'Failed to save profile');
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Tell us about you</Text>

            <Text style={styles.label}>Age Range</Text>
            <TextInput style={styles.input} value={ageRange} onChangeText={setAgeRange} placeholder="e.g. 25-34" />

            <Text style={styles.label}>Sex</Text>
            <TextInput style={styles.input} value={sex} onChangeText={setSex} placeholder="female/male" />

            <Text style={styles.label}>Country</Text>
            <TextInput style={styles.input} value={country} onChangeText={setCountry} placeholder="Country" />

            <Text style={styles.label}>Main Goals (comma separated)</Text>
            <TextInput style={styles.input} value={mainGoals} onChangeText={setMainGoals} placeholder="Hormone balance, Sleep..." />

            <Button title="Save Profile" onPress={handleSubmit} color="#4CAF50" />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { padding: 20, backgroundColor: '#fff', flexGrow: 1 },
    title: { fontSize: 24, marginBottom: 20, fontWeight: 'bold' },
    label: { fontSize: 16, marginBottom: 5, fontWeight: '600' },
    input: { borderWidth: 1, borderColor: '#ddd', padding: 10, marginBottom: 15, borderRadius: 8 },
});
