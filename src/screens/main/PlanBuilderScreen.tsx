import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import api from '../../services/api';

export default function PlanBuilderScreen({ navigation }: any) {
    const [goal, setGoal] = useState('');
    const [loading, setLoading] = useState(false);
    const [plans, setPlans] = useState<any[]>([]);

    useEffect(() => {
        loadPlans();
    }, []);

    const loadPlans = async () => {
        try {
            const response = await api.get('/protocols');
            setPlans(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleGenerate = async () => {
        if (!goal.trim()) {
            Alert.alert('Error', 'Please enter a health goal.');
            return;
        }

        setLoading(true);
        try {
            await api.post('/protocols/generate', { goal });
            Alert.alert('Success', 'Protocol plan generated!');
            setGoal('');
            loadPlans();
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to generate plan. Check your credits.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>AI Protocol Builder</Text>
            <Text style={styles.subtitle}>Generate a 4-week naturopathic plan based on your profile and tests.</Text>

            <View style={styles.form}>
                <Text style={styles.label}>Main Health Goal</Text>
                <TextInput
                    style={styles.input}
                    value={goal}
                    onChangeText={setGoal}
                    placeholder="e.g. Improve energy, fix digestion..."
                />
                <Button
                    title={loading ? "Generating..." : "Generate Plan (10 Credits)"}
                    onPress={handleGenerate}
                    disabled={loading}
                    color="#4CAF50"
                />
            </View>

            <Text style={styles.sectionTitle}>Your Plans</Text>
            {plans.map((plan) => (
                <View key={plan.id} style={styles.planCard}>
                    <Text style={styles.planTitle}>{plan.name}</Text>
                    <Text style={styles.planDate}>{new Date(plan.createdAt).toLocaleDateString()}</Text>
                    <Text numberOfLines={2} style={styles.planDesc}>{plan.goalsPlainText}</Text>
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { padding: 20, backgroundColor: '#fff', flexGrow: 1 },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
    subtitle: { fontSize: 16, color: 'gray', marginBottom: 20 },
    form: { marginBottom: 30 },
    label: { fontSize: 16, fontWeight: '600', marginBottom: 5 },
    input: { borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 8, marginBottom: 15 },
    sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
    planCard: {
        padding: 15,
        borderWidth: 1,
        borderColor: '#eee',
        borderRadius: 10,
        marginBottom: 10,
        backgroundColor: '#f9f9f9',
    },
    planTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
    planDate: { fontSize: 12, color: 'gray', marginBottom: 5 },
    planDesc: { fontSize: 14, color: '#555' },
});
