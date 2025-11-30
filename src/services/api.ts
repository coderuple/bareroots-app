// Stub API module for mobile AuthContext
// Provides a minimal implementation to satisfy imports.
// In a real app you would replace this with your actual API client.

const api = {
    get: async (...args: any[]) => {
        console.warn('api.get called with', args);
        return Promise.resolve(null);
    },
    post: async (...args: any[]) => {
        console.warn('api.post called with', args);
        return Promise.resolve(null);
    },
    // Add other HTTP methods as needed.
};

export const setAuthToken = (token: string) => {
    // No-op for mobile development; could store token locally if needed.
    console.log('setAuthToken called with', token);
};

export default api;
