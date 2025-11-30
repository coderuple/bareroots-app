import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView } from 'react-native';
import api from '@/services/api';
import { useRouter } from 'expo-router';

export default function TestUploadScreen() {
    const [text, setText] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleUpload = async () => {
        if (!text.trim()) {
            Alert.alert('Error', 'Please paste your test results.');
            return;
        }

        setLoading(true);
        try {
            await api.post('/tests/parse', { text });
            Alert.alert('Success', 'Test results parsed and saved!');
            router.back();
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to parse results. Check your credits.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Upload Test Results</Text>
            <Text style={styles.subtitle}>Paste the text from your lab report below. AI will extract the data.</Text>

            <TextInput
                style={styles.input}
                value={text}
                onChangeText={setText}
                placeholder="Paste results here..."
                multiline
                numberOfLines={10}
            />

            <Button
                title={loading ? "Processing..." : "Parse Results (5 Credits)"}
                onPress={handleUpload}
                disabled={loading}
                color="#4CAF50"
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { padding: 20, backgroundColor: '#fff', flexGrow: 1 },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
    subtitle: { fontSize: 16, color: 'gray', marginBottom: 20 },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 15,
        minHeight: 200,
        marginBottom: 20,
        textAlignVertical: 'top',
    },
});
