import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useChat } from '../../hooks/useChat';

export default function ChatScreen() {
    const [message, setMessage] = useState('');
    const [currentSessionId, setCurrentSessionId] = useState<string | undefined>();

    const { useSessions, useHistory, sendMessage } = useChat();
    const sessions = useSessions();
    const history = useHistory(currentSessionId || '');

    const handleSend = async () => {
        if (!message.trim()) return;

        try {
            const result = await sendMessage.mutateAsync({
                message: message.trim(),
                sessionId: currentSessionId,
            });

            // Set session ID from response if it's a new session
            if (result.sessionId && !currentSessionId) {
                setCurrentSessionId(result.sessionId);
            }

            setMessage('');
        } catch (error) {
            console.error('Failed to send message:', error);
        }
    };

    if (sessions.isLoading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#4CAF50" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>AI Health Chat</Text>

            {/* Chat history */}
            {history.data && (
                <FlatList
                    data={history.data}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <View style={[
                            styles.message,
                            item.sender === 'user' ? styles.userMessage : styles.aiMessage
                        ]}>
                            <Text style={styles.messageText}>{item.content}</Text>
                        </View>
                    )}
                    style={styles.messageList}
                />
            )}

            {/* Input area */}
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Ask about your health..."
                    value={message}
                    onChangeText={setMessage}
                    multiline
                />
                <Button
                    title={sendMessage.isPending ? "..." : "Send"}
                    onPress={handleSend}
                    disabled={sendMessage.isPending || !message.trim()}
                    color="#4CAF50"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 24, fontWeight: 'bold', padding: 20, textAlign: 'center' },
    messageList: { flex: 1, padding: 10 },
    message: { padding: 12, marginVertical: 4, borderRadius: 12, maxWidth: '80%' },
    userMessage: { alignSelf: 'flex-end', backgroundColor: '#4CAF50' },
    aiMessage: { alignSelf: 'flex-start', backgroundColor: '#f0f0f0' },
    messageText: { fontSize: 16 },
    inputContainer: { flexDirection: 'row', padding: 10, borderTopWidth: 1, borderColor: '#ddd' },
    input: { flex: 1, borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 8, marginRight: 10 },
});
