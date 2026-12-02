import { WebsiteType } from '@/enums/websites-type';
import { PlatformType } from '@/enums/platform-type';

export class Website {
    constructor(
        public name: string,
        public siteId: string,
        public platform: PlatformType | '',
        public enabled: boolean,
        public priorityType: WebsiteType,
        public domainName: string,
        public deactivatedAt: string,
        public currencyCode: string,
        public key: string,
        public secretKey: string,
        public id: number,
        public industry?: string,
        public createdAt?: string,
        public catalogWebsiteId?: number,
        public migrationCode?: string,
        public extractorSize?: string,
        public transformerSize?: string
    ) { }
}
