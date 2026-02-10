import type {OrderState} from "@/hooks/api/types.ts";

export const queryKeys = {
    datasets: {
        all: ['datasets', 'all'] as const,
        base: ['datasets'] as const,
        upsert: ['datasets', 'save'] as const,
        byId: (id: string | number) => ['datasets', 'byId', id] as const,
        search: (query: string) => ['datasets', 'search', query] as const,
    },
    banner: {
        base: ['banner'] as const,
        all: ['banner', 'all'] as const,
        byId: (id: string | number) => ['banner', 'byId', id] as const,
        search: (query: string) => ['banner', 'search', query] as const,
    },
    category: {
        base: ['category'] as const,
        all: ['category', 'all'] as const,
        search(query: string) {
            return ['category', 'search', query] as const
        },
        byId: (id: string) => {
            return ['category', 'byId', id] as const
        }
    },
    coupon: {
        all: ['coupon', 'all'] as const,
    },
    product: {
        all: ['product', 'all'] as const,
        byId: (id: string | number) => ['product', 'byId', id] as const,
        byRoute: (route: string) => ['product', 'byRoute', route] as const,
        homepage: (id: string | number) => ['homepage', 'image', id] as const,
        search: (query: string) => ['product', 'search', query] as const,
    },
    popular: {
        all: ['popular', 'all'] as const,
        byId(id: string | number) {
            return ['popular', 'byId', id] as const
        },
        search(q: string) {
            return ['popular', 'search', q] as const
        }
    },
    topBanner: {
        all: ['topBanner', 'all'] as const,
        byId: (id: string | number) => ['topBanner', 'byId', id] as const,
        search(q: string) {
            return ['topBanner', 'search', q] as const
        },
        base: ['topBanner'] as const,
    },
    news: {
        all: ['news', 'all'] as const,
        byId: (id: string | number) => ['news', 'byId', id] as const,
    },
    order: {
        admin: (page: number, size: number, state?: string) => ['order', 'admin', page, size, state] as const,
        byId: (id: string | number) => ['order', 'byId', id] as const,
        search: (query: string, page: number, size: number) => ['order', 'search', query, page, size] as const,
        all: (page: number, size: number, state: OrderState | '') => ['order', 'all', page, size, state] as const,
        base: ['order'] as const,
    },
    info: {
        whyUs: ['info', 'why-us'] as const,
        userAgreement: ['info', 'user-agreement'] as const,
        privacyPolicy: ['info', 'privacy-policy'] as const,
        kvkk: ['info', 'kvkk-text'] as const,
    },
    footer: {
        socialLinks: ['footer', 'social-links'] as const,
        info: ['footer', 'info'] as const,
    },
    user: {
        all: (page: number, size: number) => ['user', 'all', page, size] as const,
        byId: (id: string | number) => ['user', 'byId', id] as const,
        self: ['user', 'self'] as const,
        search: (query: string, page: number, size: number) => ['user', 'search', query, page, size] as const,
    },
    contact: {
        all: ['contact', 'all'] as const,
        primary: ['contact', 'primary'] as const,
    },
    store: {
        all: ['store', 'all'] as const,
        byId: (id: string | number) => ['store', 'byId', id] as const,
    },

};
