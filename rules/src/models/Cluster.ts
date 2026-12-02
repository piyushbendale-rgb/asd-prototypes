export interface Cluster {
    id: number;
    status: 'active' | 'inactive';
    name: string;
    region: string;
    production: boolean;
    developement: boolean;
    dnsOnly: boolean;
    hydrate: boolean;
    ancillary: boolean;
}
