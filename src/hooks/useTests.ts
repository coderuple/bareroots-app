import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../lib/api-client';
import { queryKeys } from '../lib/query-keys';

interface ParseTestData {
    rawText: string;
}

export const useTests = () => {
    const queryClient = useQueryClient();

    // Get user tests
    const useTestsList = (page = 1, limit = 10) => {
        return useQuery({
            queryKey: queryKeys.tests.list(page),
            queryFn: async () => {
                const response = await apiClient.get('/tests', {
                    params: { page, limit },
                });
                return response.data;
            },
        });
    };

    // Parse test results
    const parseTests = useMutation({
        mutationFn: async (data: ParseTestData) => {
            const response = await apiClient.post('/tests/parse', data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.tests.all });
        },
    });

    return {
        useTestsList,
        parseTests,
    };
};
