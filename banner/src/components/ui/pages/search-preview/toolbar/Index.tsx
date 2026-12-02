import MainDrawer from '@/components/ui/common/appshell/MainDrawer';
import { setActiveSectionAction } from '@/store/search-preview/action';
import { useAppDispatch, useAppSelector, useTranslation, RootState } from '@/store';
import { SearchPreviewSettingsTypes } from '@/enums/search-preview-navigation-types';
import ContentDrawer from '@/components/ui/pages/search-preview/toolbar/content-drawer/Index';
import { SearchPreviewSettings } from '@/components/ui/pages/search-preview/toolbar/constants';

const Toolbar = () => {

    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { activeSection, contentDrawerOpen } = useAppSelector((state: RootState) => state.searchPreviewState);

    return (
        <>
            <MainDrawer
                items={SearchPreviewSettings.map(setting => ({
                    ...setting,
                    displayName: translations.searchPreview![`contentDrawerHeaderName-${setting.name}`]
                }))}
                activeSection={activeSection}
                contentDrawerOpen={contentDrawerOpen}
                onClick={(item: { name: SearchPreviewSettingsTypes }) => appDispatch(setActiveSectionAction(item.name))}
            />
            <ContentDrawer />
        </>
    );
};

export default Toolbar;
