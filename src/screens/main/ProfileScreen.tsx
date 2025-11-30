import React from 'react';
import { View, Text, StyleSheet, Button, ScrollView } from 'react-native';
import { useAuth } from '../../contexts/AuthContext';

export default function ProfileScreen({ navigation }: any) {
    const { user, logout } = useAuth();

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.header}>
                <Text style={styles.name}>{user?.email}</Text>
                <Text style={styles.role}>{user?.role}</Text>
            </View>

            <View style={styles.section}>
                <Button title="Edit Health Profile" onPress={() => navigation.navigate('HealthProfile')} />
            </View>

            <View style={styles.section}>
                <Button title="Manage Subscription" onPress={() => { }} color="#4CAF50" />
            </View>

            <View style={styles.section}>
                <Button title="Logout" onPress={logout} color="#FF5252" />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { padding: 20, backgroundColor: '#fff', flexGrow: 1 },
    header: { alignItems: 'center', marginBottom: 30 },
    name: { fontSize: 20, fontWeight: 'bold' },
    role: { fontSize: 14, color: 'gray' },
    section: { marginBottom: 20 },
});
