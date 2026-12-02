import React from 'react';
import { UserRole } from '@/enums/user-roles';
import { useUserOrgRoles, useUserSiteRoles } from '@/store';

const withRoleGuard = () => {
    const EnhancedComponent: React.FC<
        {
            orgRoles?: Array<UserRole>;
            siteRoles?: Array<UserRole>;
            fallback?: React.ReactNode;
            children: React.ReactNode;
        }
    > = (
        {
            orgRoles,
            siteRoles,
            fallback = null,
            children
        }
    ) => {
            const orgLevelRoles = useUserOrgRoles();
            const siteLevelRoles = useUserSiteRoles();

            const hasOrgAccess = orgRoles?.some((role) => orgLevelRoles?.includes(role)) ?? false;
            const hasSiteAccess = siteRoles?.some((role) => siteLevelRoles?.includes(role)) ?? false;

            const hasAccess = hasOrgAccess || hasSiteAccess;
            if (!hasAccess) return <>{fallback}</>;

            return <>{children}</>;
        };

    EnhancedComponent.displayName = 'SecuredRoleBasedAccess';

    return EnhancedComponent;
};

// Usage
const SecuredRoleBasedAccess = withRoleGuard();

export default SecuredRoleBasedAccess;
