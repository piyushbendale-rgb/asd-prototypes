import { ExternalAuthStatus } from '@/enums/external-auth-status';

export class ProviderWebsite {
    constructor(
        public name: string,
        public siteId: string,
        public Id: number
    ) { }
}

export class ProviderResponse {
    constructor(
        public provider: string,
        public status: ExternalAuthStatus,
        public websites: ProviderWebsite[],
        public credentials: {
            password: string;
            username: string;
            websiteId: string;
            id: number;
            accessToken: string;
            refreshToken: string;
            created: number;
            expiresIn: number;
            tokenType: string;
            idToken: number;
            version: string;
            appKey: string;
            scope: string;
        },
        public authId?: number,
        public statusMessage?: string
    ) { }
}

export class ProviderState {
    constructor(
        public state: Record<string, ProviderResponse | null>
    ) { }
}
