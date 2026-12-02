import { Campaign } from '@/models/Campaign';
import { Experiment } from '@/models/Experiment';
import { MigratedResourceType } from '@/enums/migrated-resource-type';

type LegacyExperiment = Experiment & {
    triggerType: Campaign['triggerType'];
    triggers: Campaign['triggers'];
};
export interface MigratedResource {
    id: number;
    siteId: string;
    resourceType: MigratedResourceType;
    sourceId: number;
    data: LegacyExperiment[];
    migratedDate: string;
};
