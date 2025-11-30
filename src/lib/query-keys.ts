export const queryKeys = {
    auth: {
        profile: ['auth', 'profile'] as const,
    },
    chat: {
        all: ['chat'] as const,
        sessions: (page?: number) => ['chat', 'sessions', { page }] as const,
        history: (sessionId: string) => ['chat', 'history', sessionId] as const,
    },
    tests: {
        all: ['tests'] as const,
        list: (page?: number) => ['tests', { page }] as const,
        detail: (id: string) => ['tests', id] as const,
    },
    protocols: {
        all: ['protocols'] as const,
        list: (page?: number) => ['protocols', { page }] as const,
        detail: (id: string) => ['protocols', id] as const,
    },
    tracking: {
        trackers: ['tracking', 'trackers'] as const,
        daily: (date: string) => ['tracking', 'daily', date] as const,
    },
    pills: {
        supplements: ['pills', 'supplements'] as const,
        daily: (date: string) => ['pills', 'daily', date] as const,
    },
};
