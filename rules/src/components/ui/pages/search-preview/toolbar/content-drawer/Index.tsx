import React from 'react';
import { toggleContentDrawer } from '@/store/search-preview/slice';
import { RootState, useAppDispatch, useAppSelector } from '@/store';
import NestedDrawer from '@/components/ui/common/appshell/NestedDrawer';
import { SearchPreviewSettingsTypes } from '@/enums/search-preview-navigation-types';
import Fields from '@/components/ui/pages/search-preview/toolbar/content-drawer/fields/Index';
import Sources from '@/components/ui/pages/search-preview/toolbar/content-drawer/sources/Index';
import Options from '@/components/ui/pages/search-preview/toolbar/content-drawer/options/Index';
import { IconButton } from '@/components/ui/pages/search-preview/toolbar/content-drawer/styles/Index.style';

const SEARCH_PREVIEW_SECONDARY_DRAWER_WIDTH = 288;

const ContentDrawer = () => {
    const appDispatch = useAppDispatch();
    const { activeSection, contentDrawerOpen } = useAppSelector((state: RootState) => state.searchPreviewState);
    const toggleDrawer = () => appDispatch(toggleContentDrawer(!contentDrawerOpen));

    return (
        //TODO: to discuss with harshal and harsimran for removing drawer width variable instead can use style component for assigning width changes
        <NestedDrawer
            drawerWidth={SEARCH_PREVIEW_SECONDARY_DRAWER_WIDTH}
            contentDrawerOpen={contentDrawerOpen}
        >
            <IconButton
                icon={'FirstPage'}
                onClick={toggleDrawer}
            />
            {activeSection === SearchPreviewSettingsTypes.OPTIONS && (<Options />)}
            {activeSection === SearchPreviewSettingsTypes.FIELDS && (<Fields />)}
            {activeSection === SearchPreviewSettingsTypes.SOURCES && (<Sources />)}
        </NestedDrawer>
    );
};

export default ContentDrawer;
