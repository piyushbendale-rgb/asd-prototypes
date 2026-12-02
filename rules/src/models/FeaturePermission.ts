import FeaturePermissionName from '@/enums/feature-permission-name';

export class FeaturePermission {
    constructor(
        public name: FeaturePermissionName,
        public enabled: boolean
    ) { }
};
