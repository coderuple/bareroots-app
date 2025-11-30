import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../lib/api-client';
import { queryKeys } from '../lib/query-keys';

interface SendMessageData {
    message: string;
    sessionId?: string;
}

export const useChat = () => {
    const queryClient = useQueryClient();

    // Get chat sessions
    const useSessions = (page = 1, limit = 10) => {
        return useQuery({
            queryKey: queryKeys.chat.sessions(page),
            queryFn: async () => {
                const response = await apiClient.get('/chat/sessions', {
                    params: { page, limit },
                });
                return response.data;
            },
        });
    };

    // Get chat history
    const useHistory = (sessionId: string) => {
        return useQuery({
            queryKey: queryKeys.chat.history(sessionId),
            queryFn: async () => {
                const response = await apiClient.get(`/chat/history/${sessionId}`);
                return response.data;
            },
            enabled: !!sessionId,
        });
    };

    // Send message mutation
    const sendMessage = useMutation({
        mutationFn: async (data: SendMessageData) => {
            const response = await apiClient.post('/chat/message', data);
            return response.data;
        },
        onSuccess: (data) => {
            // Invalidate sessions to show new session
            queryClient.invalidateQueries({ queryKey: queryKeys.chat.sessions() });

            // If we have a session ID, invalidate that history
            if (data.sessionId) {
                queryClient.invalidateQueries({
                    queryKey: queryKeys.chat.history(data.sessionId)
                });
            }
        },
    });

    return {
        useSessions,
        useHistory,
        sendMessage,
    };
};
