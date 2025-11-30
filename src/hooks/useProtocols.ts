import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../lib/api-client';
import { queryKeys } from '../lib/query-keys';

interface GenerateProtocolData {
    goal: string;
}

export const useProtocols = () => {
    const queryClient = useQueryClient();

    // Get user protocols
    const useProtocolsList = (page = 1, limit = 10) => {
        return useQuery({
            queryKey: queryKeys.protocols.list(page),
            queryFn: async () => {
                const response = await apiClient.get('/protocols', {
                    params: { page, limit },
                });
                return response.data;
            },
        });
    };

    // Generate protocol
    const generateProtocol = useMutation({
        mutationFn: async (data: GenerateProtocolData) => {
            const response = await apiClient.post('/protocols/generate', data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.protocols.all });
        },
    });

    return {
        useProtocolsList,
        generateProtocol,
    };
};
