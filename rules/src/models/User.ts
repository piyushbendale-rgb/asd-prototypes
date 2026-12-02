import { Website } from '@/models/Websites';
import { Timezone } from '@/enums/timezones';
import { UserRole } from '@/enums/user-roles';
import { CountryCode } from '@/enums/country-codes';

export interface User {
    enabled: boolean;
    email: string;
    firstName: string;
    lastName: string;
    companyName: string;
    addressLine1: string;
    addressLine2: string;
    city: string;
    subdivision: string;
    postalCode: string;
    countryCode: CountryCode;
    phoneNumber: string;
    timezoneIdentifier: Timezone | null;
    createdAt: string;
    trialEndAt: string;
    referer: string;
    websites: { [siteId: string]: Pick<Website, 'id' | 'siteId' | 'domainName' | 'name' | 'enabled'> & { 'websiteId': number } }
    websiteRoles: { [siteId: string]: Array<UserRole> };
    notificationSubscriptions: { [siteId: string]: string[] };
    id: number;
    roles?: UserRole[];
    acceptedInvite?: boolean;
    invitationAcceptedAt?: string | null;
    mfaType?: string | null;
}

export type UserManagement = Pick<User, 'email' | 'firstName' | 'lastName' | 'timezoneIdentifier' | 'roles'>;
