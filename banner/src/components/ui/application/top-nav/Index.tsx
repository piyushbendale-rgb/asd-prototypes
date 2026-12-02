import React from 'react';
import { UserRole } from '@/enums/user-roles';
import Info from '@/components/ui/application/top-nav/info/Index';
import UserMenu from '@/components/ui/application/top-nav/user-menu/Index';
import SupportMenu from '@/components/ui/application/top-nav/support-menu/Index';
import IndexStatus from '@/components/ui/application/top-nav/index-status/Index';
import WebsiteSelector from '@/components/ui/application/website-selector/Index';
import SystemStatus from '@/components/ui/application/top-nav/system-status/Index';
import Notifications from '@/components/ui/application/top-nav/notifications/Index';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { AppBar, Toolbar, TopNavItems } from '@/components/ui/application/top-nav/styles/Index.style';

const TopNav: React.FC<{}> = () => {
    //TODO: Disabled menu support that will implement along with Auth & Payment Module.
    //TODO: Explore if Chat-Only Option is required. Dependency Service Plan
    return (
        <AppBar>
            <Toolbar>
                <WebsiteSelector />
            </Toolbar>
            <Toolbar>
                <TopNavItems>
                    {/* TODO: This is a admin only feature */}
                    <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}>
                        <Info />
                    </SecuredRoleBasedAccess>
                    {/* TODO: Replace coming soon popup with index-status popup */}
                    {/* TODO: Admin has overrideSmcLockout (manual unlock by admin), or Chargebee subscription is neither paused nor canceled.*/}
                    <IndexStatus />
                    {/* TODO: Admin has overrideSmcLockout (manual unlock by admin), or Chargebee subscription is neither paused nor canceled.*/}
                    <SystemStatus />
                    <SupportMenu />
                    <Notifications />
                    <UserMenu />
                </TopNavItems>
            </Toolbar>
        </AppBar>
    );
};

export default TopNav;
