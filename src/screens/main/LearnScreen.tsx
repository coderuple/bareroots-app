import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function LearnScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Learn</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 24 },
});
