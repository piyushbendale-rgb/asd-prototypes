import { DataSyncInfoStatus } from '@/enums/data-sync-info-status';
export class ProcessStep {
    constructor(
        public status: DataSyncInfoStatus,
        public message: string,
        public startDate: string,
        public endDate: string | null,
        public recordCount: number,
        public runTime: number | null
    ) { }
}
export class DataSyncInfo {
    constructor(
        public extract: ProcessStep,
        public transform: ProcessStep,
        public load: ProcessStep
    ) { }
}
