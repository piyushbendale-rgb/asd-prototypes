import SearchConfigurationName from '@/enums/search-configuration-name';
import SearchConfigurationType from '@/enums/search-configuration-type';

export class SearchConfiguration {
    constructor(
        public name: SearchConfigurationName,
        public type: SearchConfigurationType,
        public value: string | null,
        public feedId: number,
        public id?: number,
    ) { }
};
