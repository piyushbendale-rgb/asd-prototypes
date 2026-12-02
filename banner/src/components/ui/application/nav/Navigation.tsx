import debounce from 'lodash/debounce';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Header from '@/components/ui/application/top-nav/Index';
import ACMiniLogo from '@/assets/images/logos/ac-mini-logo.svg';
import { Navigation as NavigationType } from '@/models/Navigation';
import { useFeaturePermissions, usePage, useTranslation } from '@/store';
import SubNavigation from '@/components/ui/application/nav/SubNavigation';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import List from '@/components/ui/common/elements/data-display/List/Index';
import CssBaseLine from '@/components/ui/common/elements/utils/CssBaseLine';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ListItemText from '@/components/ui/common/elements/data-display/List/ListItemText';
import ListItemIcon from '@/components/ui/common/elements/data-display/List/ListItemIcon';
import SecondaryNavMenuItems from '@/components/ui/application/nav/SecondaryNavMenuItems/Index';
import { Drawer, DrawerHeader, ListItemButton, NavigationContainer, MenuBox, MarketingIcon } from '@/components/ui/application/nav/styles/Navigation.style';

const Navigation = () => {
    const { translations } = useTranslation();
    const { page: { activeMainNavigationPath, navigation } } = usePage();
    const [hoveredMenu, setHoveredMenu] = useState<NavigationType['key'] | null>(null);
    const hoverTimer = useRef<NodeJS.Timeout | null>(null);
    const { featurePermissions } = useFeaturePermissions();

    const debouncedSetMenu = useMemo(
        () =>
            debounce((menu: NavigationType['key'] | null) => {
                setHoveredMenu(menu);
            }, 200),
        []);

    const handleMenuHover = useCallback(
        (menu: NavigationType['key'] | null) => {
            if (hoveredMenu === null) {
                setHoveredMenu(menu); // immediate set
            } else {
                hoverTimer.current = setTimeout(() => {
                    debouncedSetMenu(menu); // now start 200ms debounce
                }, 200);
            }
        }, [hoveredMenu, debouncedSetMenu]);

    const handleNavContainerMouseLeave = () => {
        setHoveredMenu(null);
        debouncedSetMenu.cancel(); // Cancel pending debounce to avoid setting after reset
    };

    const handleMenuMouseLeave = () => {
        if (hoverTimer.current) {
            clearTimeout(hoverTimer.current);
            hoverTimer.current = null;
        }
    };

    const checkActivePath = (menu: NavigationType['key']) => {
        if (!activeMainNavigationPath) return false;
        if (menu.path === activeMainNavigationPath) return true;
        if (!menu.children || menu.children.length === 0) return false;

        return menu.children
            .some(section => section.children.some(subMenu => activeMainNavigationPath.includes(section.path + subMenu.path)));
    };

    useEffect(() => {
        return () => {
            debouncedSetMenu.cancel();
            if (hoverTimer.current) clearTimeout(hoverTimer.current);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <>
            <CssBaseLine />
            <Header />
            <NavigationContainer
                onMouseLeave={handleNavContainerMouseLeave}
            >
                <Drawer variant="permanent">
                    <DrawerHeader>
                        <Link href='/' data-automationtestid='root-logo'>
                            <ACMiniLogo />
                        </Link>
                    </DrawerHeader>
                    <List>
                        {navigation && Object.keys(navigation).map((key) => {
                            const menu = navigation[key];
                            const IconComponent = Icons[menu.icon];
                            const isActive = checkActivePath(menu);
                            const isHovered = hoveredMenu?.name === menu?.name && !isActive;
                            const automationId = isActive ? { 'data-automationtestid': 'active' } : {};
                            const handleEnter = (e: React.KeyboardEvent) => {
                                if ((e.key === 'Enter')) {
                                    e.preventDefault();
                                    setHoveredMenu(menu);
                                }
                            };

                            const itemContent = (
                                <ListItemButton
                                    disableRipple
                                    isSelected={isActive}
                                    data-automationtestid={menu.name.toLowerCase()}>
                                    <ListItemIcon>
                                        <IconComponent />
                                    </ListItemIcon>
                                    <ListItemText primary={translations.navigation![menu.name]} />
                                    {
                                        menu?.featurePermissions
                                        && menu.featurePermissions.split(',').every((permission) => featurePermissions[permission] !== true)
                                        && menu?.showMarketingIcon === true
                                        && <MarketingIcon><Icons.AddCircleOutlinedMainIcon /></MarketingIcon>
                                    }
                                </ListItemButton>
                            );

                            return (
                                <React.Fragment key={menu.name}>
                                    <Tooltip
                                        title={menu.tooltip ? translations.navigation![menu.name] : ''}
                                        enterNextDelay={500}
                                        placement="right"
                                        PopperProps={{
                                            modifiers: [{ name: 'offset', options: { offset: [0, -30] } }],
                                        }}
                                    >
                                        <Box onMouseLeave={handleMenuMouseLeave}>
                                            {menu.path
                                                ? (
                                                    <Link
                                                        href={menu.path}
                                                        target={menu.target ?? '_self'}
                                                        {...automationId}
                                                        onMouseEnter={() => handleMenuHover(null)}
                                                        onKeyDown={handleEnter}
                                                    >
                                                        {itemContent}
                                                    </Link>
                                                ) : (
                                                    <MenuBox
                                                        isHovered={isHovered}
                                                        {...automationId}
                                                        onKeyDown={handleEnter}
                                                        onClick={() => setHoveredMenu(menu)}
                                                        onMouseEnter={() => handleMenuHover(menu)}
                                                    >
                                                        {itemContent}
                                                    </MenuBox>
                                                )}
                                        </Box>
                                    </Tooltip>
                                </React.Fragment>
                            );
                        })}
                    </List>
                    <Box onMouseEnter={() => handleMenuHover(null)}>
                        <SecondaryNavMenuItems />
                    </Box>
                </Drawer>
                <SubNavigation hoveredMenu={hoveredMenu} />
            </NavigationContainer>
        </>
    );
};

export default Navigation;
