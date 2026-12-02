// PROTOTYPE: modified from management-console@01ecf895d — renders an optional `leaf.adornment`
// (rule count / update-status badge) through nav/LeafAdornment.tsx, and hides admin-only leaves unless the
// prototype controls' "Signed in as admin" is on.
import * as React from 'react';
import { useRouter } from 'next/router';
import { LeafAdornment } from '@/components/ui/application/nav/LeafAdornment';
import { useTweak } from '@/prototype/tweaks/tweaks';
import { isEmpty } from '@/utils/object';
import { NavigationItem } from '@/models/Navigation';
import Icons from '@/components/ui/common/elements/Icons';
import useKeyboardShortcutHandler from '@/hooks/useKeyboardShortcutHandler';
import ListItemIcon from '@/components/ui/common/elements/data-display/List/ListItemIcon';
import ListItemText from '@/components/ui/common/elements/data-display/List/ListItemText';
import { Link, ListItemButton, ListDescription, AdminIcon } from '@/components/ui/application/nav/styles/RenderLeaf.style';
import { useTranslation, useSelectedWebsite, useAppSelector, RootState, useSearchConfigurations, useFeaturePermissions } from '@/store';

export const RenderLeaf: React.FC<
    {
        leaf: NavigationItem,
        sectionPath: string,
    }
> = (
    {
        leaf,
        sectionPath
    }
) => {
        const router = useRouter();
        const leafPath = sectionPath + leaf.path;
        const isActivePath = router.asPath.split('?')?.[0] === leafPath.split('?')?.[0];
        const IconComponent = Icons[leaf.icon];
        const isMenuDisabled = leaf.disableMenu;
        const { translations } = useTranslation();
        const selectedWebsite = useSelectedWebsite();
        const { isLoading } = useAppSelector((state: RootState) => state.websitesState);
        const { searchConfigurations } = useSearchConfigurations();
        const { featurePermissions } = useFeaturePermissions();
        const handleLeafKeyDown = useKeyboardShortcutHandler({ bindings: [{ key: 'Enter', preventDefault: true }] });
        const isAdmin = useTweak('isAdmin');

        if (leaf.isAdminOnly && !isAdmin) return null;

        //check if sub-menu dependes on search configuration
        if (
            leaf?.searchConfiguration
            && !isEmpty(searchConfigurations)
            && searchConfigurations[leaf.searchConfiguration]
            && searchConfigurations[leaf.searchConfiguration].value !== (leaf?.searchConfigurationEnableValue ?? '')
        ) return null;

        //check if sub-menu depends on feature permission
        if (
            leaf?.featurePermissions
            && leaf.featurePermissions.split(',').every((permission) => featurePermissions[permission] !== true)
            && leaf?.showMarketingIcon !== true
        ) return null;

        return (
            <>
                <Link
                    key={leaf.name}
                    target={leaf.target}
                    href={leafPath?.replace('__site__Id', selectedWebsite.siteId) ?? '/'}
                    sx={leaf.target === '_blank' && isLoading ? { pointerEvents: 'none' } : {}}
                    isActive={isActivePath}
                    showIcon={leaf.showLinkIcon}
                    isMenuDisabled={isMenuDisabled}
                    {...(isMenuDisabled && { 'prefetch': false })}
                    {...(isActivePath ? { 'data-automationtestid': 'active' } : {})}
                    onKeyDown={isActivePath ? handleLeafKeyDown : undefined}
                >
                    <ListItemButton
                        isActive={isActivePath}
                        key={leaf.name}
                        data-automationtestid={leaf.name.toLowerCase()}
                    >
                        <ListItemIcon><IconComponent /></ListItemIcon>
                        <ListItemText
                            primary={translations.navigation![leaf.name]}
                            {...(leaf.adornment && { primaryTypographyProps: { noWrap: true }, sx: { minWidth: 0 } })}
                        />
                        {leaf.adornment && <LeafAdornment kind={leaf.adornment} />}
                        {leaf.isAdminOnly && <AdminIcon><Icons.LockOutlined /></AdminIcon>}
                        {
                            leaf?.featurePermissions
                            && leaf.featurePermissions.split(',').every((permission) => featurePermissions[permission] !== true)
                            && leaf?.showMarketingIcon === true
                            && <Icons.AddCircleOutlined />
                        }
                    </ListItemButton>
                    {leaf.description && <ListDescription>{translations.navigation![leaf.description]}</ListDescription>}
                </Link>
            </>
        );
    };
