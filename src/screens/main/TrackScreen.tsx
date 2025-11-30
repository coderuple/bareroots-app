import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert, RefreshControl } from 'react-native';
import api from '../../services/api';
import { Ionicons } from '@expo/vector-icons';

export default function TrackScreen() {
    const [symptoms, setSymptoms] = useState<any[]>([]);
    const [habits, setHabits] = useState<any[]>([]);
    const [pills, setPills] = useState<any[]>([]);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setRefreshing(true);
        try {
            const date = new Date().toISOString();
            const [trackResponse, pillsResponse] = await Promise.all([
                api.get(`/tracking/daily?date=${date}`),
                api.get(`/pills/daily?date=${date}`)
            ]);

            setSymptoms(trackResponse.data.symptoms || []);
            setHabits(trackResponse.data.habits || []);
            setPills(pillsResponse.data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setRefreshing(false);
        }
    };

    const togglePill = async (scheduleId: string, currentStatus: boolean) => {
        try {
            await api.post('/pills/log', {
                scheduleId,
                taken: !currentStatus,
                date: new Date().toISOString()
            });
            loadData(); // Refresh to show updated status
        } catch (error) {
            Alert.alert('Error', 'Failed to update pill status');
        }
    };

    return (
        <ScrollView
            contentContainerStyle={styles.container}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadData} />}
        >
            <Text style={styles.headerTitle}>Daily Tracker</Text>
            <Text style={styles.date}>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</Text>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Supplements & Meds</Text>
                {pills.length === 0 ? (
                    <Text style={styles.emptyText}>No pills scheduled for today.</Text>
                ) : (
                    pills.map((pill) => (
                        <View key={pill.id} style={styles.itemRow}>
                            <View>
                                <Text style={styles.itemName}>{pill.pillSupplement.name}</Text>
                                <Text style={styles.itemSub}>{pill.exactTime} • {pill.timeOfDay}</Text>
                            </View>
                            <Switch
                                value={pill.taken}
                                onValueChange={() => togglePill(pill.id, pill.taken)}
                                trackColor={{ false: "#767577", true: "#81c784" }}
                                thumbColor={pill.taken ? "#4CAF50" : "#f4f3f4"}
                            />
                        </View>
                    ))
                )}
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Symptoms</Text>
                {/* Placeholder for symptom tracking UI */}
                <TouchableOpacity style={styles.addButton} onPress={() => Alert.alert('Coming Soon', 'Symptom tracking setup')}>
                    <Ionicons name="add-circle-outline" size={24} color="#4CAF50" />
                    <Text style={styles.addButtonText}>Log Symptom</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Habits</Text>
                {/* Placeholder for habit tracking UI */}
                <TouchableOpacity style={styles.addButton} onPress={() => Alert.alert('Coming Soon', 'Habit tracking setup')}>
                    <Ionicons name="add-circle-outline" size={24} color="#4CAF50" />
                    <Text style={styles.addButtonText}>Add Habit</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { padding: 20, backgroundColor: '#fff', flexGrow: 1 },
    headerTitle: { fontSize: 28, fontWeight: 'bold', marginBottom: 5 },
    date: { fontSize: 16, color: 'gray', marginBottom: 30 },
    section: { marginBottom: 30 },
    sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
    emptyText: { color: 'gray', fontStyle: 'italic' },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    itemName: { fontSize: 16, fontWeight: '600' },
    itemSub: { fontSize: 14, color: 'gray' },
    addButton: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
    addButtonText: { marginLeft: 10, color: '#4CAF50', fontSize: 16, fontWeight: '600' },
});
