import React from 'react';
import theme from '@/components/theme';
import Divider from '@mui/material/Divider';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import { refreshSessionAction } from '@/store/auth/action';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { Menu as BasicMenu, MenuItem, Loader, IdeaContent } from '@/components/ui/application/top-nav/support-menu/styles/Menu.style';

const Menu: React.FC<
    {
        open: boolean,
        anchorEl: HTMLElement | null
        handleClose: () => void,
    }
> = (
    {
        open,
        anchorEl,
        handleClose,
    }
) => {

        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { isSessionRefreshLoading } = useAppSelector((state: RootState) => state.authState);

        const handleClick = async () => {
            await appDispatch(refreshSessionAction());
            window.open(
                `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/external/aha`,
                '_blank',
                'noopener,noreferrer'
            );
        };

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
                    <Link href={translations.topNavigation!.supportLink} target='_blank'>
                        <MenuItem onClick={handleClose} data-automationtestid='header-link-userAccoutPreferences'  >
                            <Icons.HelpOutline />
                            <Typography>{translations.topNavigation!.support}</Typography>
                        </MenuItem>
                    </Link>
                    <Divider sx={{ borderColor: theme.palette.athos.custom08 }} />
                    <MenuItem
                        onClick={handleClick}
                        data-automationtestid='header-link-userAccountLogout'
                    >
                        {isSessionRefreshLoading
                            ? <Loader><CircularProgress /></Loader>
                            : <Icons.LightbulbOutlined />}
                        <IdeaContent>
                            <Typography>{translations.topNavigation!.ideas}</Typography>
                            <Typography>{translations.topNavigation!.ideasSubtext}</Typography>
                        </IdeaContent>
                    </MenuItem>
                </BasicMenu>
            </React.Fragment>
        );
    };

export default Menu;
