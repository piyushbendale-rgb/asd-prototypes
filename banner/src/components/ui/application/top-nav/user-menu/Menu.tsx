import React from 'react';
import { useRouter } from 'next/router';
import { UserRole } from '@/enums/user-roles';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import SignoutMenuItem from '@/components/ui/application/top-nav/user-menu/SignoutMenuItem';
import ClearAppCacheMenuItem from '@/components/ui/application/top-nav/user-menu/ClearAppCacheMenuItem';
import { Avatar, Menu as BasicMenu, MenuItem, UserAccount } from '@/components/ui/application/top-nav/user-menu/styles/Menu.style';

const Menu: React.FC<
    {
        open: boolean,
        anchorEl: HTMLElement | null,
        handleClose: () => void,
    }
> = (
    {
        open,
        anchorEl,
        handleClose,
    }
) => {
        const { translations } = useTranslation();
        const { authUser } = useAppSelector((state: RootState) => state.authState);
        const router = useRouter();
        const checkActivePath = (path: string) => router.asPath.startsWith(path);

        return (
            <React.Fragment>
                <BasicMenu
                    open={open}
                    id="account-menu"
                    anchorEl={anchorEl}
                    onClose={handleClose}
                    data-automationtestid='header-link-userMenu'
                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                >
                    <MenuItem onClick={handleClose}>
                        <UserAccount>
                            <Avatar>
                                {((authUser?.firstName?.charAt(0) ?? '') + (authUser?.lastName?.charAt(0) ?? '')).toUpperCase()}
                            </Avatar>
                            <Box>
                                <Typography>
                                    <EllipsisTooltip>
                                        {((authUser?.firstName ?? '') + ' ' + (authUser?.lastName ?? ''))}
                                    </EllipsisTooltip>
                                </Typography>
                                <Typography>
                                    <EllipsisTooltip>
                                        {authUser?.email ?? ''}
                                    </EllipsisTooltip>
                                </Typography>
                            </Box>
                        </UserAccount>
                    </MenuItem>
                    <MenuItem
                        isSelected={checkActivePath('/my-account')}
                        onClick={() => router.push('/my-account?tab=user-profile')}
                        data-automationtestid='header-link-userAccoutPreferences'>
                        <Icons.AccountCircleOutlined />
                        <Typography>{translations.topNavigation!.userMenuAccountPreferences}</Typography>
                    </MenuItem>
                    <SecuredRoleBasedAccess
                        orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}
                        siteRoles={[UserRole.ROLE_BILLING]}
                    >
                        <MenuItem
                            isSelected={checkActivePath('/user-management')}
                            onClick={() => router.push('/user-management')}
                            data-automationtestid='header-link-userAccoutPreferences'>
                            <Icons.PersonAddAltOutlined />
                            <Typography>{translations.topNavigation!.userManagement}</Typography>
                        </MenuItem>
                    </SecuredRoleBasedAccess>
                    <MenuItem
                        isSelected={checkActivePath('/internal-ips')}
                        onClick={() => router.push('/internal-ips')}
                    >
                        <Icons.LanguageRounded />
                        <Typography>{translations.topNavigation!.internalUserIPs}</Typography>
                    </MenuItem>
                    <ClearAppCacheMenuItem />
                    <SignoutMenuItem />
                </BasicMenu>
            </React.Fragment>
        );
    };

export default Menu;
