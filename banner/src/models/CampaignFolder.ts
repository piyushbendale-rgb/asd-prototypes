import { CampaignFolderType } from '@/enums/campaigns-folder-type';

export class CampaignFolder {
    constructor(
        public name: string,
        public campaignIds: Array<number>,
        public type: CampaignFolderType, //TODO: Check campaign folder type that default should work
        public id?: number,
    ) { }
}
