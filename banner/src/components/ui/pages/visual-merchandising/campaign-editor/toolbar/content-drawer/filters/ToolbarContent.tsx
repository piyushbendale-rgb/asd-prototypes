import { isEmpty } from '@/utils/object';
import { useEffect, useState } from 'react';
import Switch from '@/components/ui/common/elements/input/Switch';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { fetchProductFacetsAction } from '@/store/campaign-search-products/action';
import { useAppSelector, useTranslation, RootState, useAppDispatch } from '@/store';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import LockableWrapper from '@/components/ui/pages/visual-merchandising/campaign-editor/LockableWrapper';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction } from '@/store/campaign-editor/action';
import FilterSkeleton from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/filters/FilterSkeleton';
import CustomFilterOrder from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/filters/CustomFilterOrder';
import { Container, FacetSection, FacetLabel, Section, SectionTitle } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/filters/styles/ToolbarContent.style';

const ToolbarContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const {
        childCampaignEditorFormState,
        currentCampaignIndex,
        uiLockState,
        experimentLiveState,
        parentCampaignEditorState,
        activeSearchContext
    } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { triggers, contexts } = parentCampaignEditorState;
    const productFacets = useSyncExternalWindowStore('campaign-productFacets');
    const { facetOrder } = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
    const [isCustomFilterOrderEnabled, enableCustomFilterOrder] = useState(facetOrder ? facetOrder.length > 0 : false);

    useEffect(() => {
        const triggerQuery = triggers[activeSearchContext]?.data.queries?.[0]?.value ?? '';
        const contextQuery = contexts[activeSearchContext]?.data?.queries?.[0]?.query ?? '';

        const triggerFilters = triggers[activeSearchContext]?.data?.filters ?? [];
        const contextFilters = contexts[activeSearchContext]?.data?.filters ?? [];

        appDispatch(fetchProductFacetsAction({
            q: triggerQuery || contextQuery,
            filters: triggerFilters || contextFilters,
            disableMerchandising: true,
        }, { fields: ['groupId'] }));
    }, [appDispatch, activeSearchContext, triggers, contexts]);

    const handleCustomFilterOrderChange = (customFilterEnabled: boolean) => {
        const defaultFacetOrder = (productFacets ?? []).map(f => f.field);
        if (experimentLiveState !== 'EMPTY') {
            appDispatch(setChildCampaignEditorFormAction('FILTERS', { facetOrder: customFilterEnabled ? defaultFacetOrder : [] }));
        } else {
            appDispatch(setParentCampaignEditorFormStateAction('FILTERS', { facetOrder: customFilterEnabled ? defaultFacetOrder : [] }));
        }
        enableCustomFilterOrder(customFilterEnabled);
    };

    return (
        <LockableWrapper isLocked={uiLockState[CampaignEditorSettingsTypes.FILTERS]}>
            <FilterSkeleton loading={isEmpty(productFacets || [])}>
                <Container>
                    <Section>
                        <SectionTitle>{translations.campaignEditor!.filtersCustomFilterLabel}</SectionTitle>
                        <Switch
                            name="customFilterToggleButton"
                            disabled={uiLockState[CampaignEditorSettingsTypes.FILTERS] ?? false}
                            onChange={(_, checked) => handleCustomFilterOrderChange(checked)}
                            checked={isCustomFilterOrderEnabled}
                            labelPlacement='start'
                            label={
                                isCustomFilterOrderEnabled
                                    ? translations.campaignEditor!.filtersTurnOnCustomerFilter
                                    : translations.campaignEditor!.filtersTurnOffCustomerFilter
                            }
                        />
                    </Section>
                    {
                        !isCustomFilterOrderEnabled
                            ? <FacetSection>
                                <FacetLabel>
                                    {translations.campaignEditor!.filtersDefaultFilterLabel}
                                </FacetLabel>
                            </FacetSection>
                            :
                            <CustomFilterOrder />
                    }
                </Container>
            </FilterSkeleton>
        </LockableWrapper >
    );
};

export default ToolbarContent;
