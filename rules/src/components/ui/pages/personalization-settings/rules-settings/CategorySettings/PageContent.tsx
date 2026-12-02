import uniq from 'lodash/uniq';
import React, { /* useEffect, */ useState } from 'react';
import { openSnackbarAction } from '@/store/snackbar/action';
import { ProcessedError } from '@/store/responseHandling/action';
import { PersonalizationCategories } from '@/models/PersonalizationCategories';
import { RootState, useAppDispatch, useAppSelector, /* useSelectedWebsite, */ useTranslation } from '@/store';
import IgnoreAllButton from '@/components/ui/pages/personalization-settings/rules-settings/CategorySettings/IgnoreAllButton';
import IncludeAllButton from '@/components/ui/pages/personalization-settings/rules-settings/CategorySettings/IncludeAllButton';
import CategorySettingsList from '@/components/ui/pages/personalization-settings/rules-settings/CategorySettings/CategorySettingsList';
import { Container, Heading, TopSection } from '@/components/ui/pages/personalization-settings/rules-settings/CategorySettings/styles/Content.style';
import { /* getCategorySettingsAction, */ createOrUpdateCategorySettingsAction, setTableStateAction } from '@/store/personalization-settings-category-settings/action';

const PageContent: React.FC<{}> = () => {
    const { categorySettings, ignoredCategories, tableState } = useAppSelector((state: RootState) => state.personalizationSettingsCategorySettingsState);
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [currentPageCategories, setCurrentPageCategories] = useState<PersonalizationCategories[]>([]);
    const appDispatch = useAppDispatch();
    // const { isLoading } = useAppSelector((state: RootState) => state.personalizationRulesSettingsState);
    // const selectedWebsite = useSelectedWebsite();

    // TODO: Re-enable this tab-level fetch when Category Settings UI is fully decoupled from startup loading.
    // useEffect(() => {
    //     if (selectedWebsite.siteId && !isLoading) {
    //         appDispatch(getCategorySettingsAction());
    //     }
    // }, [appDispatch, isLoading, selectedWebsite]);

    const updateSettings = async (categoryIds: string[]) => {
        setIsSaving(true);
        try {
            await appDispatch(createOrUpdateCategorySettingsAction({
                ...(ignoredCategories ?? { version: 1, categoryIds: [] }),
                categoryIds
            }));
        } finally {
            setIsSaving(false);
        }
    };

    const handleIgnoreAll = async (categoryIds: string[]): Promise<void> => {
        try {
            const updatedCategoryIds = uniq([...(ignoredCategories?.categoryIds ?? []), ...categoryIds]);
            if (updatedCategoryIds.length > 0) {
                await appDispatch(setTableStateAction(categoryIds[0], null, null));
            }
            await updateSettings(updatedCategoryIds);
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(openSnackbarAction('error', errorStringSet));
            await appDispatch(setTableStateAction(null, null, null));
        }
    };

    const handleIncludeAll = async (categoryIds: string[]): Promise<void> => {
        try {
            const includedCategories = (ignoredCategories?.categoryIds ?? []).filter(id => !categoryIds.includes(id));
            if (categoryIds.length > 0) {
                await appDispatch(setTableStateAction(categoryIds[0], null, null));
            }
            await updateSettings(includedCategories);
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(openSnackbarAction('error', errorStringSet));
            await appDispatch(setTableStateAction(null, null, null));
        }
    };

    return (
        <>
            <Container>
                <Heading>{translations.personalizationSettings!.categorySettingsTitle}</Heading>
                <TopSection>
                    <IgnoreAllButton
                        isSaving={isSaving}
                        categories={currentPageCategories}
                        updateSettings={handleIgnoreAll}
                        disabled={currentPageCategories.every(category => category.ignored)}
                    />
                    <IncludeAllButton
                        isSaving={isSaving}
                        categories={currentPageCategories}
                        updateSettings={handleIncludeAll}
                        disabled={!currentPageCategories.some(category => category.ignored)}
                    />
                </TopSection>
            </Container>
            <CategorySettingsList
                categorySettings={categorySettings}
                ignoredCategoryIds={ignoredCategories?.categoryIds ?? []}
                tableState={tableState}
                onCurrentPageCategoriesChange={setCurrentPageCategories}
                updateSettings={updateSettings}
            />
        </>
    );
};

export default PageContent;
